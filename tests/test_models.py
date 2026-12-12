"""Which folder the engine loads, how a folder from elsewhere is checked and
chosen, and how a model is fetched file by file, gone on with, paused, given up."""
from __future__ import annotations

import json
import shutil
import sys
import threading
import unittest
from collections import namedtuple
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))

from support import BIG, MARKS, Case, ServerCase, a_manifest, an_entry, make_model, manifests_in, wait_until  # noqa: E402

from cellgemma_web import models  # noqa: E402
from cellgemma_web.config import DEFAULT_ENDPOINT, PREFERRED_VARIANT  # noqa: E402
from cellgemma_web.models import ModelManager, check_folder, looks_like_model, name_of  # noqa: E402
from cellgemma_web.sidecar import Said  # noqa: E402

Room = namedtuple("Room", "total used free")


class Told:
    """What the page would be told, kept instead of sent."""

    def __init__(self) -> None:
        self.events: list[tuple[str, dict]] = []

    def publish(self, event: str, data: str) -> None:
        self.events.append((event, json.loads(data)))

    def states(self) -> list[str]:
        return [status["state"] for _, status in self.events]


class WhichModelTests(Case):
    def manager(self) -> ModelManager:
        return ModelManager(self.paths, Told(), manifests_dir=self.tmp / "no-manifests")

    def test_with_nothing_there_no_model_is_chosen(self) -> None:
        self.assertEqual(self.manager().chosen(), (None, ""))

    def test_the_folder_chosen_last_time_is_the_one_loaded(self) -> None:
        self.manager().use(str(self.model))
        # Said by a server started after, not by the one that was told.
        self.assertEqual(self.manager().chosen(), (str(self.model), "上次选的文件夹"))

    def test_a_folder_chosen_last_time_that_is_gone_is_passed_over(self) -> None:
        self.manager().use(str(self.model))
        shutil.rmtree(self.model)
        self.assertEqual(self.manager().chosen(), (None, ""))

    def test_what_the_environment_names_comes_first(self) -> None:
        other = make_model(self.tmp / "other-model")
        self.manager().use(str(self.model))
        with mock.patch.dict(models.os.environ, {"CELLGEMMA_MODEL": str(other)}):
            self.assertEqual(self.manager().chosen(), (str(other), "环境变量 CELLGEMMA_MODEL"))
            # It is not taken at its word: a folder that is not a model is passed over.
            with mock.patch.dict(models.os.environ, {"CELLGEMMA_MODEL": str(self.tmp / "gone")}):
                self.assertEqual(self.manager().chosen(), (str(self.model), "上次选的文件夹"))

    def test_a_model_put_in_the_data_directory_is_found(self) -> None:
        make_model(self.paths.data / "model")
        self.assertEqual(self.manager().chosen(), (str(self.paths.data / "model"), "数据目录里的 model/"))


class FolderTests(Case):
    def test_a_folder_is_checked_against_a_list(self) -> None:
        content = {"config.json": b'{"a": 1}', "decoders/tahoe.npz": bytes(range(256)) * 4}
        folder = self.tmp / "checked"
        for name, data in content.items():
            (folder / name).parent.mkdir(parents=True, exist_ok=True)
            (folder / name).write_bytes(data)
        manifest = a_manifest("4bit", [an_entry(name, data) for name, data in content.items()])

        check = check_folder(folder, manifest)
        self.assertEqual((check["ok"], check["checked"], check["problems"]), (True, 2, []))

        # One byte elsewhere in a file: it is a different file.
        (folder / "decoders/tahoe.npz").write_bytes(b"x" + content["decoders/tahoe.npz"][1:])
        self.assertEqual(
            check_folder(folder, manifest)["problems"], [{"path": "decoders/tahoe.npz", "problem": "different"}]
        )
        (folder / "decoders/tahoe.npz").unlink()
        self.assertEqual(
            check_folder(folder, manifest)["problems"], [{"path": "decoders/tahoe.npz", "problem": "missing"}]
        )

    def test_what_the_list_calls_optional_is_not_needed(self) -> None:
        files = [an_entry("config.json", b'{"a": 1}'), dict(an_entry("LICENSE", b"MIT"), optional=True)]
        manifest = a_manifest("4bit", files)
        folder = self.tmp / "with-and-without"
        folder.mkdir()
        (folder / "config.json").write_bytes(b'{"a": 1}')
        # Without it, and with one that is not the one listed: whole all the same.
        check = check_folder(folder, manifest)
        self.assertEqual((check["ok"], check["checked"], check["problems"]), (True, 1, []))
        (folder / "LICENSE").write_bytes(b"Something else")
        check = check_folder(folder, manifest)
        self.assertEqual((check["ok"], check["checked"], check["problems"]), (True, 1, []))
        (folder / "LICENSE").write_bytes(b"MIT")
        self.assertEqual(check_folder(folder, manifest)["checked"], 2)

    def test_what_makes_a_folder_a_model_folder(self) -> None:
        self.assertTrue(looks_like_model(self.model))
        (self.model / "decoders").rmdir()
        self.assertFalse(looks_like_model(self.model))
        self.assertFalse(looks_like_model(self.tmp / "no-such-folder"))

    def test_a_folder_given_by_hand_is_verified_against_the_lists(self) -> None:
        content = {"config.json": b'{"a": 1}', "weights.safetensors": bytes(256)}
        manifest = a_manifest("4bit", [an_entry(name, data) for name, data in content.items()])
        manager = ModelManager(self.paths, Told(), manifests_dir=manifests_in(self.tmp / "manifests", manifest))
        folder = make_model(self.tmp / "from-elsewhere")
        for name, data in content.items():
            (folder / name).write_bytes(data)

        check = manager.verify(str(folder))
        self.assertEqual((check["ok"], check["variant"], check["title"], check["checked"]), (True, "4bit", "Model 4bit", 2))

        # A file not as long as the list says: a different file.
        (folder / "weights.safetensors").write_bytes(b"")
        check = manager.verify(str(folder))
        self.assertEqual((check["ok"], check["problems"]), (False, [{"path": "weights.safetensors", "problem": "different"}]))
        # ~ stands for the home folder, as it does on the command line.
        with mock.patch.object(Path, "expanduser", return_value=folder):
            self.assertFalse(manager.verify("~/a-model")["ok"])

    def test_a_folder_that_is_no_model_is_not_verified_nor_chosen(self) -> None:
        manager = ModelManager(self.paths, Told(), manifests_dir=self.tmp / "no-manifests")
        with self.assertRaises(Said) as caught:
            manager.verify(str(self.tmp / "no-such-folder"))
        self.assertEqual(caught.exception.zh, f"没有这个文件夹：{self.tmp / 'no-such-folder'}")
        with self.assertRaises(Said) as caught:
            manager.verify(str(self.tmp))
        self.assertIn("config.json", caught.exception.en)
        with self.assertRaises(Said):
            manager.use(str(self.tmp))

    def test_choosing_a_folder_makes_it_the_one_loaded(self) -> None:
        manager = ModelManager(self.paths, Told(), manifests_dir=self.tmp / "no-manifests")
        self.assertEqual(manager.use(str(self.model)), str(self.model))
        self.assertEqual(manager.chosen(), (str(self.model), "上次选的文件夹"))
        self.assertEqual(json.loads(self.paths.choice.read_text(encoding="utf-8")), {"model_dir": str(self.model)})

    def test_the_catalog_names_the_models_with_the_one_tried_first(self) -> None:
        files = [an_entry(name, b"{}") for name in MARKS]
        listed = manifests_in(self.tmp / "manifests", a_manifest("bf16", files), a_manifest("4bit", files))
        manager = ModelManager(self.paths, Told(), manifests_dir=listed)

        catalog = manager.catalog()
        self.assertEqual([variant["id"] for variant in catalog["variants"]], [PREFERRED_VARIANT, "bf16"])
        self.assertEqual([variant["installed"] for variant in catalog["variants"]], [False, False])
        self.assertEqual(catalog["default_endpoint"], DEFAULT_ENDPOINT)
        self.assertEqual(catalog["models_dir"], str(self.paths.models))
        four = catalog["variants"][0]
        self.assertEqual((four["repo"], four["revision"], four["bytes"], four["files"]), ("someone/model-4bit", "0" * 40, 6, 3))
        self.assertEqual(four["dir"], str(self.paths.models / "model-4bit"))

        # Every file of the list there, as long as the list says: installed.
        folder = manager.folder_of(manager.manifest_of("4bit"))
        folder.mkdir(parents=True)
        for name in MARKS:
            (folder / name).write_bytes(b"{}")
        (folder / "decoders").mkdir()
        self.assertEqual([variant["installed"] for variant in manager.catalog()["variants"]], [True, False])
        self.assertEqual(manager.chosen(), (str(folder), "下载的模型"))


class NameTests(unittest.TestCase):
    def test_a_model_s_folder_is_called_as_the_last_part_of_its_repository(self) -> None:
        self.assertEqual(name_of("someone/model-4bit"), "model-4bit")
        self.assertEqual(name_of("someone/model-4bit/"), "model-4bit")


class DownloadTests(ServerCase):
    def setUp(self) -> None:
        super().setUp()
        self.told = Told()

    def a_manager(self, *manifests: dict) -> ModelManager:
        """A manager that offers these models. What it starts is stopped
        after the test, before the folder it writes in is removed."""
        self.manager = ModelManager(self.paths, self.told, manifests_dir=manifests_in(self.tmp / "manifests", *manifests))
        self.addCleanup(self.end_download)
        return self.manager

    def end_download(self) -> None:
        for held in self.held:
            held.set()
        self.manager.pause()
        thread = self.manager._thread
        if thread is not None:
            thread.join(timeout=10)

    def ended(self) -> dict:
        """The status once the download has ended, however it ended."""
        self.assertTrue(wait_until(lambda: not self.manager.at_work()), "the download did not end")
        return self.manager.status

    def model_files(self) -> list[dict]:
        """The files of a model that looks like one: what marks a model folder,
        and a decoder of two mebibytes."""
        return [self.put(name, b"{}") for name in MARKS] + [self.put("decoders/tahoe.npz", BIG)]

    def test_a_model_is_fetched_file_by_file_and_the_page_is_told(self) -> None:
        manifest = a_manifest("4bit", self.model_files())
        manager = self.a_manager(manifest)

        status = manager.start("4bit", self.url)
        self.assertEqual((status["state"], status["variant"], status["endpoint"]), ("downloading", "4bit", self.url))
        self.assertEqual(status["total_bytes"], manifest["bytes"])

        status = self.ended()
        self.assertEqual(status["state"], "done")
        self.assertEqual((status["total"], status["error"]), (manifest["bytes"], None))
        folder = self.paths.models / "model-4bit"
        self.assertEqual(
            sorted(path.relative_to(folder).as_posix() for path in folder.rglob("*")),
            ["config.json", "controls_sample.json", "decoders", "decoders/tahoe.npz", "tokenizer.json"],
        )
        self.assertEqual((folder / "decoders/tahoe.npz").read_bytes(), BIG)
        # Told as it came: first at work, then checking, in the end done.
        states = self.told.states()
        self.assertEqual(states[0], "downloading")
        self.assertIn("verifying", states)
        self.assertEqual(states[-1], "done")
        self.assertEqual({event for event, _ in self.told.events}, {"model-download-progress"})
        # A model the engine can load now, and the one offered the next time:
        # a download leaves its folder as the one chosen last.
        self.assertEqual(manager.chosen(), (str(folder), "上次选的文件夹"))
        self.assertEqual(manager.remembered(), str(folder))
        self.assertEqual(manager.catalog()["variants"][0]["installed"], True)

    def test_what_a_pause_kept_is_gone_on_with(self) -> None:
        manifest = a_manifest("4bit", self.model_files())
        self.a_manager(manifest)
        folder = self.paths.models / "model-4bit" / "decoders"
        folder.mkdir(parents=True)
        (folder / "tahoe.npz.part").write_bytes(BIG[:1000])

        self.manager.start("4bit", self.url)
        self.assertEqual(self.ended()["state"], "done")

        self.assertEqual((folder / "tahoe.npz").read_bytes(), BIG)
        self.assertFalse((folder / "tahoe.npz.part").exists())
        # The source was asked for what was still to come, not for the file anew.
        self.assertEqual(self.asked_for, [None, None, None, "bytes=1000-"])

    def test_a_part_whole_is_not_fetched_again_and_one_too_long_is_made_anew(self) -> None:
        manifest = a_manifest("4bit", [self.put("a.bin", BIG), self.put("b.bin", b"other")])
        self.a_manager(manifest)
        folder = self.paths.models / "model-4bit"
        folder.mkdir(parents=True)
        (folder / "a.bin.part").write_bytes(BIG)
        (folder / "b.bin.part").write_bytes(b"other, and more than the file")

        self.manager.start("4bit", self.url)
        status = self.ended()

        self.assertEqual(status["state"], "done")
        self.assertEqual((folder / "a.bin").read_bytes(), BIG)
        self.assertEqual((folder / "b.bin").read_bytes(), b"other")
        self.assertEqual(status["total"], manifest["bytes"])
        # The whole part was checked where it lay; the other was asked for anew,
        # not gone on with.
        self.assertEqual(self.asked_for, [None])

    def test_a_file_that_does_not_match_the_list_is_not_kept(self) -> None:
        wrong = dict(self.put("weights.bin", BIG), sha256="0" * 64)
        small = self.put("config.json", b"{}")
        manager = self.a_manager(a_manifest("4bit", [small, wrong]))
        folder = self.paths.models / "model-4bit"

        manager.start("4bit", self.url)
        status = self.ended()
        self.assertEqual(status["state"], "failed")
        self.assertTrue(status["error"].startswith("weights.bin 与清单不一致"), status["error"])
        self.assertFalse((folder / "weights.bin").exists())
        self.assertFalse((folder / "weights.bin.part").exists())
        # What was right before is still there: only the other is fetched anew.
        self.assertEqual((folder / "config.json").read_bytes(), b"{}")

        # With a list that tells of the file as it is: the one that failed is
        # fetched, the one that was right is not asked for again.
        right = a_manifest("4bit", [small, self.put("weights.bin", BIG)])
        self.manager = ModelManager(self.paths, self.told, manifests_dir=manifests_in(self.tmp / "right", right))
        self.manager.start("4bit", self.url)
        self.assertEqual(self.ended()["state"], "done")
        self.assertEqual(len(self.asked_for), 3)

    def test_an_optional_file_the_source_does_not_have_is_done_without(self) -> None:
        needed = self.put("config.json", b"{}")
        optional = dict(self.put("LICENSE", b"MIT"), optional=True)
        listed = manifests_in(self.tmp / "manifests", a_manifest("4bit", [needed, optional]))
        self.a_manager(a_manifest("4bit", [needed, optional]))
        folder = self.paths.models / "model-4bit"
        self.manager.start("4bit", self.url)
        self.assertEqual(self.ended()["state"], "done")
        self.assertEqual((folder / "LICENSE").read_bytes(), b"MIT")

        # A source without it: the model is whole all the same.
        (self.folder / "LICENSE").unlink()
        (folder / "LICENSE").unlink()
        self.manager = ModelManager(self.paths, self.told, manifests_dir=listed)
        self.manager.start("4bit", self.url)
        status = self.ended()
        self.assertEqual((status["state"], status["error"]), ("done", None))
        self.assertFalse((folder / "LICENSE").exists())
        self.assertTrue(check_folder(folder, a_manifest("4bit", [needed, optional]))["ok"])
        self.assertTrue(self.manager.catalog()["variants"][0]["installed"])

    def test_a_source_that_does_not_have_a_file_is_said_so(self) -> None:
        missing = {"path": "gone.bin", "bytes": 3, "sha256": "0" * 64}
        self.a_manager(a_manifest("4bit", [self.put("config.json", b"{}"), missing]))

        self.manager.start("4bit", self.url)
        status = self.ended()
        self.assertEqual(status["state"], "failed")
        self.assertIn("HTTP 404", status["error"])

    def test_a_download_is_paused_and_what_it_kept_is_thrown_away_or_gone_on_with(self) -> None:
        self.a_manager(a_manifest("4bit", [self.put("config.json", b"{}"), self.put("weights.bin", BIG)]))
        folder = self.paths.models / "model-4bit"
        # The source holds its answer until the test lets it go.
        held = self.hold_next()
        self.manager.start("4bit", self.url)
        self.assertTrue(wait_until(lambda: len(self.asked_for) == 1))
        self.assertTrue(self.manager.pause())
        held.set()
        self.assertEqual(self.ended()["state"], "paused")
        self.assertEqual([path.name for path in folder.iterdir()], ["config.json.part"])
        # Paused, it is not at work: there is nothing to pause.
        self.assertFalse(self.manager.pause())

        # Gone on with: the model is whole.
        self.manager.start("4bit", self.url)
        self.assertEqual(self.ended()["state"], "done")
        self.assertEqual((folder / "weights.bin").stat().st_size, len(BIG))

        # Paused again, and given up: what it kept is gone, what was whole stays.
        (folder / "weights.bin").unlink()
        held = self.hold_next()
        self.manager.start("4bit", self.url)
        self.assertTrue(wait_until(lambda: len(self.asked_for) == 4))
        self.assertTrue(self.manager.pause())
        held.set()
        self.assertEqual(self.ended()["state"], "paused")
        self.manager.forget()
        self.assertEqual(self.manager.status, dict(models.IDLE))
        self.assertEqual([path.name for path in folder.iterdir()], ["config.json"])

    def test_the_source_has_to_be_https_unless_it_is_this_computer(self) -> None:
        self.a_manager(a_manifest("4bit", [self.put("config.json", b"{}")]))
        with self.assertRaises(Said) as caught:
            self.manager.start("4bit", "http://elsewhere.example")
        self.assertEqual(caught.exception.en, "The source address has to start with https://.")
        # This computer by name is this computer too.
        self.assertEqual(self.manager.start("4bit", "http://localhost:1")["state"], "downloading")

    def test_a_download_at_work_is_not_replaced_by_another(self) -> None:
        self.a_manager(a_manifest("4bit", [self.put("config.json", b"{}")]))
        held = self.hold_next()
        self.manager.start("4bit", self.url)
        # Asked for the same one again: it is the same download, not another.
        again = self.manager.start("4bit", self.url)
        self.assertEqual((again["state"], again["variant"]), ("downloading", "4bit"))
        held.set()
        self.assertEqual(self.ended()["state"], "done")
        self.assertEqual(len(self.asked_for), 1)

    def test_a_model_no_list_tells_of_is_not_fetched(self) -> None:
        self.a_manager(a_manifest("4bit", [self.put("config.json", b"{}")]))
        with self.assertRaises(Said) as caught:
            self.manager.start("bf16", self.url)
        self.assertEqual(caught.exception.en, "There is no model called “bf16”.")
        self.assertFalse(self.manager.at_work())

    def test_a_model_the_disk_cannot_hold_is_not_started(self) -> None:
        manifest = a_manifest("4bit", [self.put("config.json", b"{}")])
        self.a_manager(manifest)
        needed = manifest["bytes"] + models.SPACE_MARGIN
        short = Room(total=100 << 30, used=0, free=needed - 1)
        with mock.patch.object(models.shutil, "disk_usage", return_value=short):
            with self.assertRaises(Said) as caught:
                self.manager.start("4bit", self.url)
        self.assertTrue(caught.exception.zh.startswith("磁盘放不下这个模型：还差 "), caught.exception.zh)
        self.assertFalse(self.manager.at_work())
        self.assertFalse((self.paths.models / "model-4bit").exists())

        # A byte more, and there is room.
        enough = Room(total=100 << 30, used=0, free=needed)
        with mock.patch.object(models.shutil, "disk_usage", return_value=enough):
            self.manager.start("4bit", self.url)
        self.assertEqual(self.ended()["state"], "done")


if __name__ == "__main__":
    unittest.main()
