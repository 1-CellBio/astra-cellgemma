"""The engine as a process: started, asked, heard, refused, gone, stopped."""
from __future__ import annotations

import asyncio
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from support import fake_engine_command  # noqa: E402

from cellgemma_web.sidecar import Engine, EngineFailed, EngineRefused  # noqa: E402


class EngineTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="cellgemma_engine_"))
        self.progress: list[str] = []
        self.gone: list[str] = []
        self.engine = Engine(
            fake_engine_command(str(self.tmp)),
            on_progress=self.progress.append,
            on_gone=lambda said: self.gone.append(said.zh),
            start_timeout=30,
        )

    async def asyncTearDown(self) -> None:
        await self.engine.stop()
        shutil.rmtree(self.tmp, ignore_errors=True)

    async def test_the_engine_says_it_is_ready_and_names_its_decoders(self) -> None:
        self.assertFalse(self.engine.running)
        ready = await self.engine.start()
        self.assertEqual(ready["type"], "ready")
        self.assertEqual([assay["id"] for assay in ready["assays"]], ["tahoe", "k562"])
        self.assertEqual(ready["model"], str(self.tmp))
        self.assertTrue(self.engine.running)
        self.assertEqual(self.engine.info["type"], "ready")
        # Started once: asked again, it is the same process.
        again = await self.engine.start()
        self.assertIs(again, ready)

    async def test_a_request_is_answered_with_its_result_and_its_progress_is_heard(self) -> None:
        result = await self.engine.ask({"dataset": "k562", "drug": "Trametinib", "samples": 2})
        self.assertEqual((result["dataset"], result["perturbation"], result["samples"]), ("k562", "Trametinib", 2))
        self.assertEqual(self.progress, ["sampling|1/2", "sampling|2/2", "done|result ready"])

    async def test_what_the_engine_refuses_is_said_as_it_said_it(self) -> None:
        with self.assertRaises(EngineRefused) as caught:
            await self.engine.ask({"samples": 99})
        self.assertEqual(caught.exception.zh, "samples 必须在 1 到 20 之间（当前为 99）")
        # The engine is still there: the next request is answered.
        self.assertEqual((await self.engine.ask({"drug": "A"}))["perturbation"], "A")

    async def test_requests_are_taken_one_at_a_time_and_each_gets_its_own_answer(self) -> None:
        drugs = [f"Drug{number}" for number in range(5)]
        answers = await asyncio.gather(*(self.engine.ask({"drug": drug}) for drug in drugs))
        self.assertEqual([answer["perturbation"] for answer in answers], drugs)
        # No two ran at once: every stage of a request came before the next one's.
        stages = [line for line in self.progress if line.startswith("sampling|1/")]
        self.assertEqual(len(stages), len(drugs))

    async def test_an_engine_that_goes_is_said_to_have_gone_and_is_started_again(self) -> None:
        await self.engine.start()
        with self.assertRaises(EngineFailed) as caught:
            await self.engine.ask({"die": True})
        self.assertTrue(caught.exception.zh.startswith("引擎意外退出（代码 3）。"), caught.exception.zh)
        self.assertEqual(self.gone, [caught.exception.zh])
        self.assertFalse(self.engine.running)
        self.assertTrue(self.engine.busy is False)
        # The next request starts the engine afresh.
        self.assertEqual((await self.engine.ask({"drug": "A"}))["perturbation"], "A")
        self.assertEqual(self.gone, [caught.exception.zh])

    async def test_what_an_engine_wrote_before_it_went_is_said_with_it(self) -> None:
        await self.engine.start()
        with self.assertRaises(EngineFailed) as caught:
            await self.engine.ask({"crash": "MetalError: out of memory"})
        self.assertTrue(
            caught.exception.zh.startswith("引擎意外退出（代码 5）。\n"), caught.exception.zh
        )
        # The reason is the last of what it wrote.
        self.assertTrue(caught.exception.zh.endswith("MetalError: out of memory"), caught.exception.zh)

    async def test_a_line_that_is_not_of_the_protocol_stays_out_of_the_way(self) -> None:
        result = await self.engine.ask({"bad": True, "drug": "A"})
        self.assertEqual(result["perturbation"], "A")

    async def test_an_engine_that_cannot_be_started_is_said_so(self) -> None:
        # Nothing to run: there is no such program.
        broken = Engine([str(self.tmp / "no-such-python"), "--model", str(self.tmp), "--serve"])
        with self.assertRaises(EngineFailed) as caught:
            await broken.start()
        self.assertIn("没有启动", caught.exception.zh)
        self.assertIn("no-such-python", caught.exception.zh)
        self.assertFalse(broken.running)

    async def test_one_that_goes_before_it_is_ready_is_said_so_with_what_it_wrote(self) -> None:
        # There is a program, and it ends at once: a package the engine needs
        # that is not installed says so on its way out.
        broken = Engine([sys.executable, "-c", "import sys; sys.stderr.write('No module named mlx\\n'); raise SystemExit(7)"])
        with self.assertRaises(EngineFailed) as caught:
            await broken.start()
        self.assertEqual(caught.exception.zh, "引擎没有启动起来（代码 7）。\nNo module named mlx")
        self.assertEqual(caught.exception.en, "The engine did not start (code 7).\nNo module named mlx")
        self.assertFalse(broken.running)
        # A round asked for starts it anew, and hears the same.
        with self.assertRaises(EngineFailed) as heard:
            await broken.ask({"drug": "A"})
        self.assertEqual(heard.exception.zh, caught.exception.zh)

    async def test_one_that_exits_at_once_without_a_word_is_said_so(self) -> None:
        broken = Engine([sys.executable, "-c", "raise SystemExit(7)"])
        with self.assertRaises(EngineFailed) as caught:
            await broken.start()
        self.assertEqual(caught.exception.zh, "引擎没有启动起来（代码 7）。")
        self.assertFalse(broken.running)

    async def test_stopping_ends_the_process_and_stopping_again_is_quiet(self) -> None:
        await self.engine.start()
        process = self.engine.proc
        await self.engine.stop()
        self.assertFalse(self.engine.running)
        self.assertIsNotNone(process.returncode)
        await self.engine.stop()


if __name__ == "__main__":
    unittest.main()
