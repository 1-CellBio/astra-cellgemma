"""What the page is answered over HTTP: the page itself, what it may ask and
from where, the decoders, rounds and the files they leave, the model, and an
expression table sent for a round. The last of it is asked of the server as it
runs, over a socket."""
from __future__ import annotations

import json
import sys
import threading
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))

from support import BIG, MARKS, Case, LiveCase, ServerCase, a_manifest, make_model, manifests_in, wait_until  # noqa: E402

from cellgemma_web import __version__  # noqa: E402
from cellgemma_web import app as served  # noqa: E402
from cellgemma_web.config import DEFAULT_ENDPOINT  # noqa: E402

OWN = {"127.0.0.1:8765", "localhost:8765"}
CSV = {"content-type": "text/csv"}
# What the page sends with every POST, with a body or without.
JSON = {"content-type": "application/json"}


class StatusTests(Case):
    def test_the_status_says_what_this_is_and_whether_a_model_is_there(self) -> None:
        with self.client() as client:
            status = client.get("/api/status").json()
            self.use_model(client)
            after = client.get("/api/status").json()
            engine = client.get("/api/engine").json()
        self.assertEqual(status["app"], "cellgemma-web")
        self.assertEqual(status["version"], __version__)
        self.assertEqual(status["features"], served.FEATURES)
        self.assertEqual(status["data_dir"], str(self.paths.data))
        self.assertEqual((status["model_found"], status["engine"]["model"], status["engine"]["model_ok"]), ("", "", False))
        self.assertEqual(
            (after["model_found"], after["engine"]["model"], after["engine"]["model_ok"]),
            ("上次选的文件夹", str(self.model), True),
        )
        self.assertEqual(engine, after["engine"])
        # The engine is this computer's to run, and it is not running yet.
        self.assertEqual(status["engine"]["engine_ok"], served.ON_APPLE_SILICON and served.ENGINE_SCRIPT.is_file())
        self.assertEqual(
            (status["engine"]["engine_running"], status["engine"]["gpu_busy"], status["engine"]["queue_depth"]),
            (False, False, 0),
        )


class PageTests(Case):
    def test_the_page_is_served_with_the_mark_the_page_looks_for(self) -> None:
        dist = self.tmp / "dist"
        (dist / "assets").mkdir(parents=True)
        (dist / "index.html").write_text(
            '<html><head><title>CellGemma</title></head><body><div id="root"></div></body></html>', encoding="utf-8"
        )
        (dist / "assets" / "app.js").write_text("console.log(1)", encoding="utf-8")
        with mock.patch.object(served, "WEB_DIST", dist):
            with self.client() as client:
                page = client.get("/")
                script = client.get("/assets/app.js")

        self.assertEqual(page.status_code, 200)
        self.assertTrue(page.headers["content-type"].startswith("text/html"))
        # The mark is in the head, once; the page is asked for afresh every time.
        self.assertEqual(page.text.count(served.PAGE_MARK), 1)
        self.assertLess(page.text.index(served.PAGE_MARK), page.text.index("</head>"))
        self.assertEqual(page.headers["cache-control"], "no-cache")
        self.assertEqual((script.status_code, script.text), (200, "console.log(1)"))

    def test_without_the_page_the_server_says_so(self) -> None:
        with mock.patch.object(served, "WEB_DIST", self.tmp / "no-dist"):
            with self.client() as client:
                page = client.get("/")
        self.assertEqual(page.status_code, 200)
        self.assertTrue(page.headers["content-type"].startswith("text/html"))
        for said in ("web/dist", "页面文件不在这里", "The page is missing"):
            self.assertIn(said, page.text)


class GateTests(Case):
    """The server listens on this computer only: a page from elsewhere is not
    answered, whoever asks in its name."""

    def guarded(self, **options):
        return self.client(addresses=OWN, origins={f"http://{host}" for host in OWN}, **options)

    def test_what_is_sent_has_to_be_json(self) -> None:
        with self.client() as client:
            self.use_model(client)
            plain = client.post("/api/rounds", content=b"drug=A", headers={"content-type": "text/plain"})
            self.assertEqual((plain.status_code, plain.json()), (415, {"error": "请求要以 JSON 发送。"}))
            # A form is what any page can make a browser send: not taken either.
            form = client.post("/api/rounds", data={"drug": "A"})
            self.assertEqual(form.status_code, 415)
            broken = client.post("/api/rounds", content=b"{not json", headers=JSON)
            self.assertEqual((broken.status_code, broken.json()["error"]), (400, "请求不是合法的 JSON。"))
            listed = client.post("/api/rounds", json=[1])
            self.assertEqual((listed.status_code, listed.json()["error"]), (400, "请求要是一个 JSON 对象。"))
            stranger = client.post("/api/rounds", json={"drug": "A", "saved_path": "x"})
            self.assertEqual(
                (stranger.status_code, stranger.json()["error"]),
                (400, "这一轮的请求里有不认识的参数：saved_path"),
            )
            for path, body in (
                ("/api/models/download", {"variant": "4bit", "where": "?"}),
                ("/api/models/verify", {"folder": "/x"}),
                ("/api/log", "not an object"),
            ):
                refused = client.post(path, json=body)
                self.assertEqual(refused.status_code, 400, (path, body))
            # An expression table is not JSON: it is sent as it is.
            sent = client.post("/api/uploads", content=b"a,b\n", headers=CSV)
            self.assertEqual(sent.status_code, 200, sent.text)

    def test_the_server_answers_in_the_language_the_page_reads(self) -> None:
        with self.client() as client:
            asked = client.post("/api/engine/warmup", headers=JSON)
            english = client.post("/api/engine/warmup", headers={**JSON, "x-cellgemma-lang": "en"})
            browser = client.post("/api/engine/warmup", headers={**JSON, "accept-language": "en-US,en;q=0.9"})
            neither = client.post("/api/engine/warmup", headers={**JSON, "x-cellgemma-lang": "fr", "accept-language": "fr-FR"})
        zh = "还没有模型。先下载模型，或者填一个已有的模型文件夹的路径。"
        en = "There is no model yet. Fetch one, or give the path of a model folder."
        said = [{"error": zh}, {"error": en}, {"error": en}, {"error": zh}]
        self.assertEqual([response.json() for response in (asked, english, browser, neither)], said)
        # Not kept by the browser: the next one is asked for afresh.
        self.assertEqual(asked.headers["cache-control"], "no-store")

    def test_what_the_page_notes_is_written_to_the_log(self) -> None:
        with self.client() as client, self.assertLogs("cellgemma_web", level="INFO") as noted:
            self.assertEqual(client.post("/api/log", json={"message": "the volcano plot could not be drawn"}).json(), {})
            client.post("/api/log", json={})
        self.assertEqual([record.getMessage() for record in noted.records], ["page: the volcano plot could not be drawn"])


class DecoderTests(Case):
    def test_without_a_model_no_decoder_can_be_listed(self) -> None:
        with self.client() as client:
            response = client.get("/api/decoders")
        self.assertEqual((response.status_code, response.json()["error"]), (400, "还没有模型，列不出 decoder。先下载模型。"))

    def test_the_decoders_are_what_the_engine_names_once_it_is_ready(self) -> None:
        with self.client() as client:
            self.use_model(client)
            listed = client.get("/api/decoders")
            self.assertEqual(listed.status_code, 200, listed.text)
            self.assertEqual([assay["id"] for assay in listed.json()], ["tahoe", "k562"])
            # The engine was started for it, on the model that was chosen.
            self.assertTrue(client.get("/api/engine").json()["engine_running"])
            self.assertEqual(self.server.engine.info["model"], str(self.model))
            process = self.server.engine.proc
        # And it is stopped with the server.
        self.assertIsNotNone(process.returncode, "the engine was left running by the server")

    def test_the_engine_warms_up_on_the_model_chosen(self) -> None:
        with self.client() as client:
            self.use_model(client)
            before = client.get("/api/engine").json()
            warmed = client.post("/api/engine/warmup", headers=JSON)
            self.assertEqual(warmed.status_code, 200, warmed.text)
            self.assertEqual((before["engine_running"], warmed.json()["engine_running"]), (False, True))
            self.assertEqual((warmed.json()["model"], warmed.json()["gpu_busy"]), (str(self.model), False))

    def test_where_the_engine_cannot_run_it_is_said_so(self) -> None:
        with mock.patch.object(served, "ON_APPLE_SILICON", False):
            with self.client() as client:
                self.use_model(client)
                response = client.get("/api/decoders")
        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json(), {"error": "引擎只能在 Apple Silicon 的 Mac 上运行（它用的是 MLX）。"})


class RoundTests(Case):
    def test_a_round_is_answered_with_its_result_and_kept(self) -> None:
        with self.client() as client:
            self.use_model(client)
            response = client.post("/api/rounds", json={"dataset": "k562", "drug": "Trametinib", "samples": 2})
            self.assertEqual(response.status_code, 200, response.text)
            result = response.json()
            # The value of every gene is kept next to the round, not sent with it.
            self.assertNotIn("full_profile", result)
            self.assertEqual((result["dataset"], result["perturbation"], result["samples"]), ("k562", "Trametinib", 2))

            kept = sorted(path.name for path in self.paths.results.iterdir())
            # The round, and next to it the value of every gene.
            self.assertEqual(len(kept), 2, kept)
            name = next(name for name in kept if not name.endswith(".full.json"))
            self.assertRegex(name, r"^pred_\d+_\d+_k562\.json$")
            self.assertEqual(kept, [name[:-5] + ".full.json", name])
            latest = client.get("/api/rounds/latest").json()
            self.assertEqual(
                latest,
                {"saved_path": str(self.paths.results / name), "full_profile_path": str(self.paths.results / (name[:-5] + ".full.json"))},
            )
            saved = client.get("/api/rounds/result", params={"path": latest["saved_path"]})
            self.assertEqual(saved.json(), result)
            profile = client.get("/api/rounds/profile", params={"path": latest["full_profile_path"]})
            self.assertEqual(profile.json(), {"genes": ["A", "B", "C"], "residual": [0.1, 0.0, -0.1]})

    def test_only_the_files_the_server_kept_are_given(self) -> None:
        with self.client() as client:
            self.use_model(client)
            self.assertEqual(client.post("/api/rounds", json={"drug": "A"}).status_code, 200)
            latest = client.get("/api/rounds/latest").json()
            # In the folder where the rounds are kept, but not one of them.
            notes = self.paths.results / "notes.txt"
            notes.write_text("not a round", encoding="utf-8")
            asked = [
                ("result", latest["saved_path"], 200),
                ("profile", latest["full_profile_path"], 200),
                # The other kind of file, asked for as this one.
                ("result", latest["full_profile_path"], 404),
                ("profile", latest["saved_path"], 404),
                # Elsewhere on this computer, or a file the server did not keep.
                ("result", str(self.model / "config.json"), 404),
                ("result", str(notes), 404),
                ("result", str(self.paths.results), 404),
                ("result", str(self.paths.results / "pred_1_1_x.json"), 404),
                ("profile", "", 404),
            ]
            for kind, path, code in asked:
                response = client.get(f"/api/rounds/{kind}", params={"path": path})
                self.assertEqual(response.status_code, code, (kind, path))
                if code == 404:
                    self.assertEqual(response.json(), {"error": "没有这份结果文件。"})

    def test_an_expression_table_is_sent_first_and_the_round_takes_its_path(self) -> None:
        with self.client() as client:
            self.use_model(client)
            table = "gene,cell1,cell2\nA,1,2\n".encode("utf-8")
            sent = client.post("/api/uploads", content=table, headers={**CSV, "x-file-name": "my%20table%20%E8%A1%A8.tsv"})
            self.assertEqual(sent.status_code, 200, sent.text)
            kept = sent.json()
            # The name is the file's own; on the disk it is in letters every system takes.
            self.assertEqual((kept["name"], kept["size"]), ("my table 表.tsv", len(table)))
            kept_path = Path(kept["path"])
            self.assertEqual(kept_path.parent, self.paths.uploads)
            self.assertEqual(kept_path.read_bytes(), table)
            self.assertRegex(kept_path.name, r"^[0-9a-f]+_my_table_.tsv$")

            # The round takes the path the server gave, and nothing else.
            taken = client.post("/api/rounds", json={"input_file": kept["path"], "drug": "A"})
            self.assertEqual(taken.status_code, 200, taken.text)
            elsewhere = self.tmp / "elsewhere.csv"
            elsewhere.write_text("a,b\n", encoding="utf-8")
            for told in (str(elsewhere), str(self.paths.uploads), 5):
                response = client.post("/api/rounds", json={"input_file": told})
                self.assertEqual(response.status_code, 400, told)

    def test_an_expression_table_that_is_empty_or_too_large_is_not_kept(self) -> None:
        with self.client() as client:
            empty = client.post("/api/uploads", content=b"", headers=CSV)
            self.assertEqual((empty.status_code, empty.json()), (400, {"error": "这个文件是空的。"}))
            with mock.patch.object(served, "MAX_UPLOAD_BYTES", 2 * 1024 * 1024):
                large = client.post("/api/uploads", content=b"a,b\n" + b"1,2\n" * (1024 * 1024), headers=CSV)
            self.assertEqual((large.status_code, large.json()), (400, {"error": "表达表太大了（上限 2 MB）。"}))
            self.assertEqual(list(self.paths.uploads.iterdir()), [])

            # Without a name in the header the file has one; a name that carries
            # a path in it keeps only the name.
            unnamed = client.post("/api/uploads", content=b"a\n", headers=CSV).json()
            sly = client.post("/api/uploads", content=b"a\n", headers={**CSV, "x-file-name": "..%2F..%2Fetc%2Fpasswd"}).json()
            self.assertEqual((unnamed["name"], sly["name"]), ("expression.csv", "passwd"))
            self.assertEqual(
                sorted(Path(kept["path"]).name.split("_", 1)[1] for kept in (unnamed, sly)),
                ["expression.csv", "passwd"],
            )

    def test_what_the_engine_refuses_is_said_as_it_said_it(self) -> None:
        with self.client() as client:
            self.use_model(client)
            refused = client.post("/api/rounds", json={"samples": 99})
            self.assertEqual(
                (refused.status_code, refused.json()), (400, {"error": "samples 必须在 1 到 20 之间（当前为 99）"})
            )
            # The engine is still there for the next round.
            self.assertEqual(client.post("/api/rounds", json={"drug": "A"}).status_code, 200)

    def test_an_engine_that_goes_is_said_so_and_the_next_round_starts_it_anew(self) -> None:
        with self.client() as client:
            self.use_model(client)
            self.assertEqual(client.post("/api/engine/warmup", headers=JSON).status_code, 200)
            # It goes while a round is being answered, as one goes that has
            # crashed: it is made to, from outside.
            answered: list = []
            worker = threading.Thread(target=lambda: answered.append(client.post("/api/rounds", json={"drug": "A", "samples": 20})))
            worker.start()
            self.assertTrue(wait_until(lambda: self.server.engine.busy, seconds=5), "the round did not reach the engine")
            self.server.engine.proc.kill()
            worker.join(timeout=10)
            self.assertEqual(len(answered), 1, "the round was not answered")
            gone = answered[0]
            self.assertEqual(gone.status_code, 503)
            self.assertTrue(gone.json()["error"].startswith("引擎意外退出（代码 -9）。"), gone.text)
            self.assertFalse(client.get("/api/engine").json()["engine_running"])
            # No round was kept for the one that was not answered.
            self.assertEqual(list(self.paths.results.iterdir()), [])
            after = client.post("/api/rounds", json={"drug": "A"})
            self.assertEqual((after.status_code, after.json()["perturbation"]), (200, "A"))
            self.assertTrue(client.get("/api/engine").json()["engine_running"])


class ModelRoutesTests(ServerCase):
    def model(self) -> dict:
        return a_manifest("4bit", [self.put(name, b"{}") for name in MARKS] + [self.put("decoders/tahoe.npz", BIG)])

    def test_a_model_is_fetched_through_the_server(self) -> None:
        with self.client(manifests_dir=manifests_in(self.tmp / "manifests", self.model())) as client:
            catalog = client.get("/api/models/catalog").json()
            self.assertEqual([variant["id"] for variant in catalog["variants"]], ["4bit"])
            self.assertEqual(catalog["variants"][0]["installed"], False)
            self.assertEqual(catalog["default_endpoint"], DEFAULT_ENDPOINT)
            self.assertGreater(catalog["free_bytes"], 0)

            # Said which, or nothing at all.
            for body, said in (
                ({}, "要说哪一个模型。"),
                ({"variant": "bf16"}, "没有叫「bf16」的模型。"),
                ({"variant": 4}, "要说哪一个模型。"),
                ({"variant": "4bit", "endpoint": "http://elsewhere.example"}, "来源地址必须以 https:// 开头。"),
                ({"variant": "4bit", "endpoint": 5}, "来源地址要是一段文字。"),
            ):
                response = client.post("/api/models/download", json=body)
                self.assertEqual((response.status_code, response.json()), (400, {"error": said}), body)

            started = client.post("/api/models/download", json={"variant": "4bit", "endpoint": self.url}).json()
            self.assertEqual((started["state"], started["variant"]), ("downloading", "4bit"))
            self.assertTrue(wait_until(lambda: client.get("/api/models/status").json()["state"] == "done"))
            status = client.get("/api/models/status").json()
            folder = self.paths.models / "model-4bit"
            self.assertEqual(status["model_dir"], str(folder))

            # Now a model is there to load.
            engine = client.get("/api/engine").json()
            self.assertEqual((engine["model"], engine["model_ok"]), (str(folder), True))
            self.assertEqual(client.get("/api/models/catalog").json()["variants"][0]["installed"], True)
            self.assertEqual(client.post("/api/models/pause", headers=JSON).json(), False)

    def test_a_folder_given_by_hand_is_verified_and_chosen(self) -> None:
        manifest = self.model()
        listed = manifests_in(self.tmp / "manifests", manifest)
        # A folder with every file of the list, as a model copied in by hand.
        whole = self.tmp / "whole"
        for entry in manifest["files"]:
            (whole / entry["path"]).parent.mkdir(parents=True, exist_ok=True)
            (whole / entry["path"]).write_bytes((self.folder / entry["path"]).read_bytes())
        with self.client(manifests_dir=listed) as client:
            self.assertEqual(client.get("/api/engine").json()["model"], "")
            for path in ("/api/models/verify", "/api/models/use"):
                for body in ({}, {"path": "  "}, {"path": 5}):
                    response = client.post(path, json=body)
                    self.assertEqual(response.status_code, 400, (path, body))
            gone = client.post("/api/models/verify", json={"path": str(self.tmp / "no-such-folder")})
            self.assertEqual(gone.json()["error"], f"没有这个文件夹：{self.tmp / 'no-such-folder'}")
            nothing = client.post("/api/models/verify", json={"path": str(self.tmp)})
            self.assertEqual(
                (nothing.status_code, nothing.json()["error"]),
                (400, "这个文件夹里没有模型要有的文件（config.json、tokenizer.json、controls_sample.json、decoders）。"),
            )

            # Whole: said so. A file not as long as the list says: said so too, and which.
            checked = client.post("/api/models/verify", json={"path": str(whole)})
            self.assertEqual((checked.status_code, checked.json()["ok"], checked.json()["variant"]), (200, True, "4bit"))
            (whole / "decoders/tahoe.npz").write_bytes(b"")
            checked = client.post("/api/models/verify", json={"path": str(whole)})
            self.assertEqual(
                (checked.json()["ok"], checked.json()["problems"]),
                (False, [{"path": "decoders/tahoe.npz", "problem": "different"}]),
            )

            # Chosen, whatever a list says of it: it is the user's to say.
            folder = make_model(self.tmp / "a-model")
            refused = client.post("/api/models/use", json={"path": str(self.tmp)})
            self.assertEqual(refused.json()["error"], "这个文件夹不是一个模型文件夹。")
            chosen = client.post("/api/models/use", json={"path": str(folder)})
            self.assertEqual(chosen.status_code, 200, chosen.text)
            self.assertEqual((chosen.json()["model"], chosen.json()["info"]["model"]), (str(folder), str(folder)))
            self.assertEqual(client.get("/api/engine").json()["model_ok"], True)

    def test_a_paused_download_is_forgotten(self) -> None:
        listed = manifests_in(self.tmp / "manifests", a_manifest("4bit", [self.put("weights.bin", BIG)]))
        with self.client(manifests_dir=listed) as client:
            held = self.hold_next()
            client.post("/api/models/download", json={"variant": "4bit", "endpoint": self.url})
            self.assertTrue(wait_until(lambda: len(self.asked_for) == 1))
            self.assertEqual(client.post("/api/models/pause", headers=JSON).json(), True)
            held.set()
            self.assertTrue(wait_until(lambda: client.get("/api/models/status").json()["state"] == "paused"))
            folder = self.paths.models / "model-4bit"
            self.assertEqual([path.name for path in folder.iterdir()], ["weights.bin.part"])
            # Given up: what it kept is gone, and nothing is at work.
            self.assertEqual(client.post("/api/models/forget", headers=JSON).json()["state"], "idle")
            self.assertEqual(list(folder.iterdir()), [])
            self.assertEqual(client.post("/api/models/pause", headers=JSON).json(), False)


class LiveTests(LiveCase):
    """Of the server as it runs: what only a socket shows."""

    def test_a_page_from_elsewhere_is_not_answered(self) -> None:
        with self.live() as client:
            port = client.base_url.port
            self.assertEqual(client.get("/api/status").status_code, 200)
            # Another name for this computer's address: not answered.
            stranger = client.get("/api/status", headers={"host": f"elsewhere.example:{port}"})
            self.assertEqual((stranger.status_code, stranger.json()), (403, {"error": "只回答本机页面。"}))
            self.assertEqual(client.get("/api/status", headers={"host": f"localhost:{port}"}).status_code, 200)
            # A page opened elsewhere, asking all the same.
            stranger = client.post("/api/engine/warmup", headers={**JSON, "origin": "http://elsewhere.example"})
            self.assertEqual(stranger.status_code, 403)
            own = client.post("/api/engine/warmup", headers={**JSON, "origin": f"http://127.0.0.1:{port}"})
            self.assertEqual(own.status_code, 400)

    def test_rounds_asked_for_together_are_taken_one_at_a_time_and_each_is_answered(self) -> None:
        drugs = ("A", "B", "C", "D")
        with self.live() as client:
            self.use_model(client)
            answered: dict[str, str] = {}
            went_wrong: list[str] = []

            def run(drug: str) -> None:
                try:
                    response = client.post("/api/rounds", json={"drug": drug, "samples": 3})
                    answered[drug] = f"{response.status_code} {response.json().get('perturbation')}"
                except Exception as error:  # noqa: BLE001: said below
                    went_wrong.append(f"{drug}: {error!r}")

            threads = [threading.Thread(target=run, args=(drug,)) for drug in drugs]
            for thread in threads:
                thread.start()
            for thread in threads:
                thread.join(timeout=30)
            engine = client.get("/api/engine").json()
        self.assertEqual(went_wrong, [])
        self.assertEqual(answered, {drug: f"200 {drug}" for drug in drugs})
        kept = [path for path in self.paths.results.iterdir() if not path.name.endswith(".full.json")]
        self.assertEqual(len(kept), len(drugs))
        self.assertEqual((engine["engine_running"], engine["gpu_busy"], engine["queue_depth"]), (True, False, 0))

    def test_what_happens_is_told_on_one_stream(self) -> None:
        with self.live() as client:
            self.use_model(client)
            told = threading.Event()

            def say() -> None:
                # From a thread of its own, as a download would.
                self.server.hub.publish("model-download-progress", json.dumps({"state": "downloading"}))
                told.set()

            timer = threading.Timer(0.5, say)
            timer.start()
            try:
                with client.stream("GET", "/api/events") as stream:
                    self.assertTrue(stream.headers["content-type"].startswith("text/event-stream"))
                    self.assertEqual(stream.headers["cache-control"], "no-cache")
                    # A message is two lines and an empty one after them.
                    lines = (line for line in stream.iter_lines() if line)

                    def message() -> tuple[str, str]:
                        return next(lines), next(lines)

                    # What the server is told from anywhere is said on the stream.
                    self.assertEqual(message(), ("event: model-download-progress", 'data: {"state": "downloading"}'))
                    self.assertTrue(told.is_set())

                    # And the stages of a round as they happen.
                    ended: list[int] = []
                    worker = threading.Thread(
                        target=lambda: ended.append(client.post("/api/rounds", json={"dataset": "k562", "drug": "A", "samples": 2}).status_code)
                    )
                    worker.start()
                    heard: list[str] = []
                    while "done|result ready" not in heard:
                        event, data = message()
                        self.assertEqual(event, "event: engine-progress")
                        heard.append(data[len("data: ") :])
                    worker.join(timeout=30)
            finally:
                timer.cancel()
        self.assertEqual(ended, [200])
        self.assertEqual(heard, ["sampling|1/2", "sampling|2/2", "done|result ready"])

    def test_the_server_stops_though_a_page_is_still_listening(self) -> None:
        # A page keeps a stream open the whole time it is open; the server must
        # not wait for the page to be closed before it stops (Ctrl-C).
        import httpx

        with httpx.Client(timeout=30) as client:
            with self.live(client=client):
                opened = client.stream("GET", "/api/events")
                stream = opened.__enter__()
                told = threading.Event()

                def say() -> None:
                    self.server.hub.publish("engine-progress", "sampling|1/2")
                    told.set()

                timer = threading.Timer(0.5, say)
                timer.start()
                lines = (line for line in stream.iter_lines() if line)
                try:
                    self.assertEqual((next(lines), next(lines)), ("event: engine-progress", "data: sampling|1/2"))
                finally:
                    timer.cancel()
                # Leaving: the server is told to stop while the stream is open.
            # The stream was ended by the server, not left to hang (a hang would
            # be the client's timeout, 30 seconds, and an exception).
            self.assertEqual(list(lines), [])
            opened.__exit__(None, None, None)

    def test_the_engine_is_stopped_after_a_while_without_a_request(self) -> None:
        with self.live(idle_seconds=0.3) as client:
            self.use_model(client)
            self.assertTrue(client.post("/api/engine/warmup", headers=JSON).json()["engine_running"])
            # Left alone, it is stopped: it holds the memory the model needs.
            self.assertTrue(
                wait_until(lambda: client.get("/api/engine").json()["engine_running"] is False, seconds=5),
                "the engine was not stopped after the idle while",
            )
            # And started again for the next round.
            self.assertEqual(client.post("/api/rounds", json={"drug": "A"}).status_code, 200)
            self.assertTrue(client.get("/api/engine").json()["engine_running"])
            process = self.server.engine.proc

        # The server has stopped, and the engine with it.
        self.assertIsNotNone(process.returncode, "the engine was left running by the server")


if __name__ == "__main__":
    unittest.main()
