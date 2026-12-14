"""Regressionstests ohne Modell und ohne Ausführung des generierten Codes."""
import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

import collect
import stdbench
from stdbench import extract_code, mbpp_entry


def block(source, lang="python"):
    return f"```{lang}\n{source}\n```\n"


class MbppExtraction(unittest.TestCase):
    def setUp(self):
        self.entry = mbpp_entry("assert plus_one(7) == 8")
        self.body = "def plus_one(x):\n    return x + 1"
        self.solution = block(self.body)

    def test_prompt_calls(self):
        self.assertEqual(self.entry, "plus_one")
        self.assertEqual(mbpp_entry("assert sorted(f(2)) == [1, 2]"), "f")
        self.assertEqual(mbpp_entry("assert sum(10, 15) == 6"), "sum")
        self.assertIsNone(mbpp_entry("assert f(2) == g(2)"))
        self.assertIsNone(mbpp_entry("assert x == 2"))
        self.assertIsNone(mbpp_entry("assert ("))

    def test_different_helper_after_solution(self):
        text = self.solution + block("def another(x): return x")
        self.assertEqual(extract_code(text, "", self.entry), self.body + "\n")

    def test_console_output(self):
        text = self.solution + "**Output:**\n" + block("All tests passed!", "")
        self.assertEqual(extract_code(text, "", self.entry), self.body + "\n")

    def test_separate_asserts(self):
        text = self.solution + "Tests\n" + block("assert plus_one(7) == 8")
        self.assertEqual(extract_code(text, "", self.entry), self.body + "\n")

    def test_last_function_wins_even_when_incorrect(self):
        wrong = "def plus_one(x):\n    return x - 1"
        text = self.solution + block(wrong, "py") + block("OK", "")
        self.assertEqual(extract_code(text, "", self.entry), wrong + "\n")

    def test_no_function_keeps_last_block(self):
        text = block("x = 0") + block("x = 1")
        self.assertEqual(extract_code(text, "", self.entry), "x = 1\n")

    def test_plain_code(self):
        self.assertEqual(extract_code(self.body, "", self.entry), self.body)

    def test_untagged(self):
        text = block(self.body, "") + block("assert plus_one(1) == 2", "")
        self.assertEqual(extract_code(text, "", self.entry), self.body + "\n")

    def test_other_benchmarks_keep_previous_selection(self):
        text = self.solution + block("print('done')")
        self.assertEqual(extract_code(text, "", None), "print('done')\n")
        self.assertEqual(extract_code(text, "", "plus_one"), self.body + "\n")

    def test_humaneval_stub(self):
        self.assertEqual(extract_code(block("    return 17"), "def f():\n", "f"),
                         "def f():\n    return 17\n")

    def test_scoring_and_collection(self):
        examples = ["assert plus_one(7) == 8"]
        problems = [{"task_id": k, "prompt": "Add one.", "test_list": examples} for k in (1, 2)]
        args = SimpleNamespace(unsafe_exec=False, code_bench=" mbpp ", seed=42, code_limit=1,
                               cfg="test", model="fixture", code_tokens=1024, no_think=False)
        client = Mock()
        client.chat.return_value = dict(content=self.solution + block("All tests passed!", ""),
                                        pred_n=20, tps=10, wall_s=2)
        with tempfile.TemporaryDirectory() as folder, patch.object(stdbench, "CACHE", folder), \
                patch("shutil.which", return_value="/usr/bin/bwrap"), \
                patch.object(stdbench, "run_tests", return_value=(True, "")) as grader:
            path = Path(folder, "test.code.json")
            Path(folder, "sanitized-mbpp.json").write_text(json.dumps(problems))
            stdbench.run_code(args, client, lambda *_: None, lambda: float("inf"), 0, folder)
            self.assertEqual(client.chat.call_count, 1)
            self.assertIn(examples[0], client.chat.call_args.args[0])
            self.assertEqual(grader.call_count, 2)  # Sandbox-Pruefung und ein Loesungsversuch
            program, unsafe = grader.call_args.args
            self.assertFalse(unsafe)
            self.assertTrue(program.startswith(self.body))
            self.assertNotIn("All tests passed!", program)
            row = json.loads(path.read_text())["rows"][0]
            self.assertEqual(row["answer_sha256"],
                             hashlib.sha256(client.chat.return_value["content"].encode()).hexdigest())
            self.assertEqual(row["code_sha256"], hashlib.sha256((self.body + "\n").encode()).hexdigest())
            result = collect.code_summary(path)
            self.assertEqual(result["summary"]["mbpp"]["of"], 2)
            self.assertEqual(result["mbpp_extractor"], "prompt-entry-v1")
            path.write_text('{"summary": {}}')
            self.assertNotIn("mbpp_extractor", collect.code_summary(path))


if __name__ == "__main__":
    unittest.main()
