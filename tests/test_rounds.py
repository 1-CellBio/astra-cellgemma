"""The rounds the server keeps."""
from __future__ import annotations

import shutil
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from cellgemma_web.rounds import NotAFileOfThisStore, RoundStore, is_result_file


class RoundStoreTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="cellgemma_rounds_"))
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        self.store = RoundStore(self.tmp, keep=2)

    def result(self, dataset: str = "tahoe") -> dict:
        return {
            "dataset": dataset,
            "n_up": 3,
            "decoder_input": "full_ranking",
            "top_up": [{"gene": "A", "lfc": 0.5}],
            "full_profile": {"genes": ["A", "B"], "residual": [0.5, 0.0]},
        }

    def test_a_round_is_written_as_what_it_says_and_next_to_it_its_profile(self) -> None:
        main, profile = self.store.save(self.result())
        self.assertRegex(main.name, r"^pred_\d+_\d+_tahoe\.json$")
        self.assertEqual(profile, main.with_name(main.stem + ".full.json"))
        said = main.read_text(encoding="utf-8")
        self.assertIn('"decoder_input": "full_ranking"', said)
        self.assertNotIn("full_profile", said)
        said_result = {key: value for key, value in self.result().items() if key != "full_profile"}
        self.assertEqual(self.store.read_result(str(main)), said_result)
        self.assertEqual(self.store.read_profile(str(profile)), {"genes": ["A", "B"], "residual": [0.5, 0.0]})

    def test_the_latest_round_names_both_files_and_nothing_before_the_first(self) -> None:
        self.assertEqual(self.store.latest(), {"saved_path": None, "full_profile_path": None})
        main, profile = self.store.save(self.result())
        self.assertEqual(self.store.latest(), {"saved_path": str(main), "full_profile_path": str(profile)})

    def test_a_result_without_a_profile_gets_none(self) -> None:
        result = self.result()
        del result["full_profile"]
        main, profile = self.store.save(result)
        self.assertIsNone(profile)
        self.assertEqual(self.store.latest()["full_profile_path"], None)

    def test_a_name_that_is_not_of_a_saved_dataset_cannot_leave_the_folder(self) -> None:
        main, _ = self.store.save(self.result("../../etc/passwd"))
        self.assertEqual(main.parent, self.tmp)
        self.assertNotIn("/", main.name)
        self.assertTrue(main.name.endswith("_etc_passwd.json"))

    def test_only_the_stores_own_files_are_read(self) -> None:
        main, profile = self.store.save(self.result())
        outside = self.tmp.parent / "cellgemma_outside.json"
        outside.write_text("{}", encoding="utf-8")
        self.addCleanup(outside.unlink, missing_ok=True)
        # A link from inside the store to a file outside it.
        (self.tmp / "link.json").symlink_to(outside)
        for told, reading in (
            (str(outside), "result"),
            (str(outside), "profile"),
            (str(self.tmp / "pred_1_1_none.json"), "result"),
            (str(main), "profile"),
            (str(profile), "result"),
            (str(self.tmp / ".." / outside.name), "result"),
            (str(self.tmp / "link.json"), "result"),
            ("", "result"),
            ("/", "result"),
        ):
            with self.subTest(told=told, reading=reading):
                reader = self.store.read_result if reading == "result" else self.store.read_profile
                with self.assertRaises(NotAFileOfThisStore):
                    reader(told)

    def test_the_oldest_rounds_beyond_the_limit_are_gone_with_their_profiles(self) -> None:
        kept = [self.store.save(self.result()) for _ in range(3)]
        names = self.store.names()
        self.assertEqual(len(names), 2)
        self.assertFalse(kept[0][0].exists())
        self.assertFalse(kept[0][1].exists())
        self.assertTrue(kept[1][0].exists() and kept[2][0].exists())
        self.assertEqual(names, sorted(p.name for p in (kept[1][0], kept[2][0])))
        self.assertEqual(self.store.names()[0][:4], "pred")

    def test_what_counts_as_a_result_file(self) -> None:
        self.assertTrue(is_result_file("pred_1796864611_11558_tahoe.json"))
        self.assertFalse(is_result_file("pred_1796864611_11558_tahoe.full.json"))
        self.assertFalse(is_result_file("notes.json"))
        self.assertFalse(is_result_file("pred_1.json"))
        self.assertFalse(is_result_file("pred_1_2_tahoe.json.tmp"))


if __name__ == "__main__":
    unittest.main()
