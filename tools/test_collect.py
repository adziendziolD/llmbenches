import contextlib
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import collect


class CollectTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)

    def put(self, name, data):
        (self.root / name).write_text(json.dumps(data), encoding="utf-8")

    def test_bad_rows_do_not_hide_other_suites(self):
        self.put("empty.json", [])
        self.put("empty.code.json", {"summary": {"mbpp": {"passed": 3}}})
        self.put("partial.json", [{"prompt": "a", "pred_n": 12}])
        self.put("invalid.json", [{"prompt": "a", "pred_n": 12, "tps": float("nan")}])
        (self.root / "broken.json").write_text("[")
        self.put("ok.json", [{"prompt": "a", "tps": 50, "pred_n": 12}])
        self.put("ok.progress.json", [])
        with contextlib.redirect_stderr(io.StringIO()):
            actual = collect.load_backend(self.root)
        self.assertEqual(actual["empty"]["status"], "ctxonly")
        self.assertEqual(actual["empty"]["code"]["summary"]["mbpp"]["passed"], 3)
        self.assertIn("Durchsatz", actual["empty"]["error"])
        for name in ("broken", "partial", "invalid"):
            self.assertEqual(actual[name]["status"], "failed")
        self.assertEqual(actual["ok"]["overall"]["median"], 50)
        self.assertEqual(len(actual), 5)

    def test_zero_and_fully_cached_prompt(self):
        rows = [{"prompt": "a", "tps": 0, "pred_n": 3, "prompt_tps": rate}
                for rate in [0, 100]]
        actual = collect.measurement(rows)
        self.assertEqual(actual["prompts"]["a"]["prompt_tps"], 100)
        self.assertEqual(actual["overall"]["median"], 0)
        self.assertIsNone(actual["overall"]["spread_pct"])

    def test_missing_score(self):
        self.put("sample.longctx.json", {"lengths": [512], "rows": [
            {"kind": "niah", "target": 512, "task": "lookup", "score": None, "skipped": "timeout"},
            {"kind": "niah", "target": 512, "task": "lookup", "score": 0}]})
        actual = collect.load_backend(self.root)["sample"]["longctx"]
        self.assertEqual(actual["n_scored"], 1)
        self.assertEqual(actual["overall"], 0)

    def test_timezone_order(self):
        self.assertLess(collect.run_time({"timestamp": "2026-03-08T10:00+02:00"}),
                        collect.run_time({"timestamp": "2026-03-08T09:30+01:00"}))

    def test_two_exports_share_data_and_survive_serialization_error(self):
        with patch.object(collect, "ROOT", self.root):
            collect.write_data({"runs": ["ä"]})
            with self.assertRaises(ValueError):
                collect.write_data({"runs": [float("inf")]})
        payload = (self.root / "data.json").read_text(encoding="utf-8")
        js = (self.root / "data.js").read_text(encoding="utf-8")
        self.assertEqual(json.loads(payload), {"runs": ["ä"]})
        self.assertIn("window.BENCH_DATA = " + payload + ";", js)
