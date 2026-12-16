"""Reconcile the two lab cutoffs from the published, aggregated turn data."""
import csv
from datetime import datetime
from decimal import Decimal
import json
from pathlib import Path

docs = Path(__file__).resolve().parent
with (docs / "usage.csv").open(encoding="utf-8") as source:
    rows = list(csv.DictReader(source))
totals = json.loads((docs / "totals.json").read_text(), parse_float=Decimal)
fields = ("input", "cached_input", "uncached_input", "output", "reasoning_in_output",
          "total", "coordinator", "workers")

for run, end, cutoff in [("1", 16, 13), ("2", 7, 6)]:
    selected = [r for r in rows if r["run"] == run]
    assert [int(r["turn"]) for r in selected] == list(range(1, end + 1))
    for row in selected:
        assert (row["through_verification"] == "True") == (int(row["turn"]) <= cutoff)
        n = {k: int(row[k]) for k in fields}
        assert min(n.values()) >= 0
        assert n["input"] == n["cached_input"] + n["uncached_input"]
        assert n["reasoning_in_output"] <= n["output"]
        assert n["total"] == n["coordinator"] + n["workers"] == n["input"] + n["output"]
        delta = datetime.fromisoformat(row["end"]) - datetime.fromisoformat(row["start"])
        assert Decimal(str(delta.total_seconds())) == Decimal(row["elapsed_seconds"])
    for name, length in [("verification", cutoff), ("closure", end)]:
        subset = selected[:length]
        expected = totals[run + name]
        for field in fields:
            assert sum(int(r[field]) for r in subset) == expected[field], (run, name, field)
        wall = datetime.fromisoformat(subset[-1]["end"]) - datetime.fromisoformat(subset[0]["start"])
        assert Decimal(str(wall.total_seconds())) == expected["wall_seconds"]
        assert sum(Decimal(r["elapsed_seconds"]) for r in subset) == expected["turn_seconds"]
        print("Run", run, name, f'{expected["total"]:,}', "processed tokens")
assert len(rows) == 23 and totals["1verification"]["total"] == 101519078
