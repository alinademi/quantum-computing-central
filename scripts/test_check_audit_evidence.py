"""Mutation tests for the real guard; synthetic claims are not audit evidence."""
import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from check_audit_evidence import Inventory, MANIFEST, SHARED, json_digest, sha, verify

class AuditGuardTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.write("docs/curriculum.md", """## Math toolkit (`math`)
| binary | Bits | - | - | Beginner | - | Read bits. | Textbook |
## Gates (`circuits`)
| cnot | CNOT | binary | - | Beginner | - | Flip target. | Textbook |
| teleportation | Teleport | cnot | - | Intermediate | - | Move a state. | Paper |
| planned | Planned | binary | - | Beginner | - | Not built. | Textbook |
""")
        self.write("docs/references.md", """## Sources
| bits-book | Author | 2020 | Bits | Book | Book | Beginner | - | - | https://example.org/bits | - |
| gates-book | Author | 2020 | Gates | Book | Book | Beginner | - | - | https://example.org/gates | - |
## Learn more
| binary | bits-book | Ch. 1 | https://example.org/bits |
| cnot | gates-book | Ch. 2 | https://example.org/gates |
| teleportation | gates-book | Ch. 3 | https://example.org/gates |
| planned | bits-book | Ch. 4 | https://example.org/bits |
""")
        for path in SHARED:
            self.write(path, "<p>Scientific page furniture.</p>")
        # Page layout: components/stop and what only they import. guess.ts is
        # imported by the layout and by the sims, so it is science.
        self.write("src/components/stop/LearnMore.astro", "import { map } from '../../lib/curriculum.ts';")
        self.write("src/components/stop/Lab.astro",
                   "import { badge } from '../../lib/lab-model.ts';\nimport { guess } from '../../lib/guess.ts';")
        self.write("src/lib/curriculum.ts", "export const map = 'regions';")
        self.write("src/lib/lab-model.ts", "export const badge = 'Ideal probabilities';")
        self.write("src/lib/lab-model.test.ts", "import { badge } from './lab-model.ts';\nassert(badge);")
        self.write("src/lib/guess.ts", "export const guess = 1;")
        self.write("src/lib/math-syntax.test.ts", "assert(renders);")
        self.write("src/components/tools/GateLab.astro",
                   "import { gate } from '../../lib/sims/gate-lab.ts';")
        self.write("src/lib/quantum.ts", "export const X = [[0, 1], [1, 0]];")
        self.write("src/lib/sims/gate-lab.ts", "import { X } from '../quantum.ts';")
        self.write("src/lib/sims/binary.ts", "export const binary = 2;")
        for id in ("cnot", "teleportation"):
            self.write(f"src/lib/sims/{id}.ts", "import { X } from '../quantum.ts';\nimport { guess } from '../guess.ts';")
            self.write(f"src/content/stops/{id}.mdx", f"""import Lab from '../../components/stop/Lab.astro';
import GateLab from '../../components/tools/GateLab.astro';
import {{ lab }} from '../../lib/sims/{id}.ts';
The ideal {id} preserves normalization.
""")
        self.write("src/content/stops/binary.mdx", "Binary is base two.")
        self.write("src/lib/sims/cnot.test.ts", "import { lab } from './cnot.ts';\nassert(lab);")
        self.write("src/lib/quantum.test.ts", "import { X } from './quantum.ts';\nassert(X);")
        self.write("src/lib/sims/group.test.ts", "const ids = ['cnot', 'teleportation'];")
        self.write("docs/audits/batch-01.md", "# Historical binary ledger")
        subprocess.run(["git", "init", "-q", str(self.root)], check=True)
        subprocess.run(["git", "-C", str(self.root), "add", "."], check=True)
        subprocess.run(["git", "-C", str(self.root), "-c", "user.name=Fixture",
                        "-c", "user.email=fixture@example.org", "commit", "-qm", "Fixture"], check=True)
        self.revision = subprocess.check_output(["git", "-C", str(self.root), "rev-parse", "HEAD"], text=True).strip()
        self.write("docs/audits/stops/cnot.md", f"# cnot review\nPinned at {self.revision}")
        self.records = [
            {"id": "binary", "kind": "historical", "report": "docs/audits/batch-01.md"},
            {"id": "cnot", "kind": "reviewed", "report": "docs/audits/stops/cnot.md", "revision": self.revision},
            {"id": "teleportation", "kind": "queued", "issue": "https://github.com/alinademi/quantum-algos/issues/75"},
        ]
        for record in self.records:
            self.pin(record)
        self.manifest = {"schema": 2, "baseline_revision": self.revision,
                         "historical_assignments": {"binary": "docs/audits/batch-01.md"},
                         "records": self.records}

    def pin(self, record):
        inv = Inventory(self.root)
        science, layout = inv.split(record["id"], record.get("extra_files", []))
        if "report" in record:
            science[record["report"]] = sha(inv.file_bytes(record["report"]))
        record["fingerprint"] = json_digest(science)
        record["layout_fingerprint"] = json_digest(layout)

    def cli(self, *args):
        self.write(MANIFEST, json.dumps(self.manifest))
        script = Path(__file__).with_name("check_audit_evidence.py")
        return subprocess.run([sys.executable, "-B", str(script), "--root", str(self.root), *args],
                              capture_output=True, text=True, check=False)

    def write(self, path, content):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding="utf-8")

    def replace(self, path, old, new):
        text = (self.root / path).read_text(encoding="utf-8")
        self.assertIn(old, text)  # The negative test must actually mutate.
        self.write(path, text.replace(old, new))

    def check(self, manifest=None):
        return verify(Inventory(self.root), self.manifest if manifest is None else manifest)

    def test_clean_inventory_and_path_set(self):
        errors, stale, layout, counts = self.check()
        self.assertEqual((errors, stale, layout), ([], [], []))
        self.assertEqual(dict(counts), {"historical": 1, "reviewed": 1, "queued": 1})
        inv = Inventory(self.root)
        paths = inv.snapshot("cnot")
        for path in ("src/content/stops/cnot.mdx", "src/lib/sims/cnot.ts",
                     "src/components/tools/GateLab.astro", "src/lib/sims/gate-lab.ts",
                     "src/lib/quantum.ts", "src/lib/quantum.test.ts",
                     "src/lib/sims/group.test.ts", "src/lib/sims/cnot.test.ts",
                     "docs/curriculum.md#stop:cnot", "docs/references.md#source:gates-book"):
            self.assertIn(path, paths)
        self.assertNotIn("src/lib/quantum.ts", inv.snapshot("binary"))
        self.assertEqual(paths["src/lib/quantum.ts"], sha((self.root / "src/lib/quantum.ts").read_bytes()))

    def test_changed_historical_claim_warns_but_not_certifies(self):
        self.replace("src/content/stops/binary.mdx", "base two", "base ten")
        errors, stale, _, _ = self.check()
        self.assertEqual(errors, [])
        self.assertEqual(stale, [("binary", "historical")])

    def test_changed_reviewed_claim_is_error(self):
        self.replace("src/content/stops/cnot.mdx", "preserves", "destroys")
        errors, stale, _, _ = self.check()
        self.assertIn("cnot: reviewed evidence needs review (tracked input changed)", errors)
        self.assertEqual(stale, [("cnot", "reviewed")])

    def test_shared_kernel_change_propagates_to_consumers_not_unrelated_stop(self):
        self.replace("src/lib/quantum.ts", "[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]")
        errors, stale, _, _ = self.check()
        self.assertTrue(errors)
        self.assertEqual(stale, [("cnot", "reviewed"), ("teleportation", "queued")])

    def test_own_test_change_and_new_test_path(self):
        self.replace("src/lib/sims/cnot.test.ts", "assert(lab)", "assert(true)")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        self.write("src/lib/sims/teleportation.test.ts", "import { lab } from './teleportation.ts';")
        self.assertEqual(self.check()[1], [("cnot", "reviewed"), ("teleportation", "queued")])

    def test_grouped_test_and_reference_changes(self):
        self.replace("src/lib/sims/group.test.ts", "const ids", "let ids")
        self.assertEqual(self.check()[1], [("cnot", "reviewed"), ("teleportation", "queued")])
        self.replace("docs/references.md", "| Bits | Book |", "| Revised Bits | Book |")
        self.assertEqual(self.check()[1], [("binary", "historical"), ("cnot", "reviewed"), ("teleportation", "queued")])

    def test_source_pick_and_scope_change(self):
        self.replace("docs/references.md", "| Ch. 2 |", "| Ch. 8 |")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        self.replace("docs/curriculum.md", "Read bits.", "Compute XOR.")
        self.assertEqual(self.check()[1], [("binary", "historical"), ("cnot", "reviewed")])

    def test_unrelated_edits_do_not_stale_any_record(self):
        self.write("PRODUCT.md", "# Unrelated project news")
        self.write("src/components/home/Unrelated.astro", "<p>new navigation</p>")
        self.replace("docs/curriculum.md", "Not built.", "Still not built.")
        self.replace("docs/references.md", "| planned | bits-book | Ch. 4 |", "| planned | bits-book | Ch. 5 |")
        self.assertEqual(self.check()[:3], ([], [], []))

    def test_missing_duplicate_unknown_ids(self):
        manifest = copy.deepcopy(self.manifest)
        manifest["records"].pop(0)
        manifest["records"].append(copy.deepcopy(manifest["records"][0]))
        manifest["records"].append({"id": "planned", "kind": "queued"})
        errors, _, _, _ = self.check(manifest)
        for expected in ("missing coverage ID: binary", "duplicate coverage ID: cnot", "unknown coverage ID: planned"):
            self.assertIn(expected, errors)

    def test_invalid_evidence_links(self):
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][0]["report"] = "docs/audits/does-not-exist.md"
        manifest["records"][1]["report"] = "docs/audits/batch-01.md"
        manifest["records"][2]["issue"] = "https://example.org/issues/75"
        errors, _, _, _ = self.check(manifest)
        self.assertIn("binary: invalid evidence report link", errors)
        self.assertIn("cnot: invalid evidence report link", errors)
        self.assertIn("teleportation: invalid or duplicate queued issue link", errors)

    def test_wrong_existing_batch_cannot_use_prerequisite_mention(self):
        self.write("docs/audits/batch-02.md", "# Unrelated ledger mentioning binary as prerequisite")
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][0]["report"] = "docs/audits/batch-02.md"
        self.assertIn("binary: historical report does not match original batch assignment", self.check(manifest)[0])

    def test_symlink_outside_repository_is_rejected(self):
        with tempfile.TemporaryDirectory() as outside:
            target = Path(outside) / "kernel.ts"
            target.write_text("export const X = 'external';")
            kernel = self.root / "src/lib/quantum.ts"
            kernel.unlink()
            kernel.symlink_to(target)
            with self.assertRaisesRegex(ValueError, "escapes repository"):
                self.check()

    def test_evidence_report_change_and_invalid_revision(self):
        self.replace("docs/audits/stops/cnot.md", "review", "amended review")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][1]["revision"] = "2" * 40
        self.assertIn("cnot: reviewed evidence needs its pinned revision in the report", self.check(manifest)[0])

    def test_nonexistent_revision_cannot_be_accepted_even_with_matching_report(self):
        record = self.manifest["records"][1]
        fake = "2" * 40
        record["revision"] = fake
        self.write(record["report"], f"# cnot review\nPinned at {fake}")
        self.pin(record)
        self.assertTrue(any("not a Git commit" in error for error in self.check()[0]))

    def test_explicit_dependency_and_cli_exit(self):
        self.write("proof/extra.txt", "independent calculation")
        record = self.records[1]
        record["extra_files"] = ["proof/extra.txt"]
        self.pin(record)
        clean = self.cli()
        self.assertEqual(clean.returncode, 0, clean.stderr)
        self.assertIn("not scientific correctness", clean.stdout)
        self.assertNotIn("LAYOUT", clean.stdout)
        self.replace("proof/extra.txt", "calculation", "assumption")
        stale = self.cli()
        self.assertEqual(stale.returncode, 1)
        self.assertIn("REVIEW NEEDED (reviewed, 1): cnot", stale.stdout)

    def test_layout_only_change_warns_and_passes(self):
        self.write("src/components/stop/DepthDial.astro", "<p>New menu link.</p>")
        errors, stale, layout, _ = self.check()
        self.assertEqual((errors, stale), ([], []))
        self.assertEqual(layout, [("binary", "historical"), ("cnot", "reviewed"), ("teleportation", "queued")])
        result = self.cli()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("WARNING: page layout changed (reviewed, 1): cnot", result.stdout)
        self.assertNotIn("REVIEW NEEDED", result.stdout)

    def test_code_reached_only_through_layout_warns(self):
        self.replace("src/lib/curriculum.ts", "regions", "lines")
        errors, stale, layout, _ = self.check()
        self.assertEqual((errors, stale), ([], []))
        self.assertIn(("cnot", "reviewed"), layout)

    def test_test_selected_only_for_layout_files_warns(self):
        self.replace("src/lib/lab-model.test.ts", "assert(badge)", "assert(true)")
        errors, stale, layout, _ = self.check()
        self.assertEqual((errors, stale), ([], []))
        self.assertEqual(layout, [("cnot", "reviewed"), ("teleportation", "queued")])

    def test_file_reached_by_layout_and_science_is_science(self):
        self.replace("src/lib/guess.ts", "guess = 1", "guess = 2")
        errors, stale, layout, _ = self.check()
        self.assertIn("cnot: reviewed evidence needs review (tracked input changed)", errors)
        self.assertEqual((stale, layout), ([("cnot", "reviewed"), ("teleportation", "queued")], []))

    def test_each_science_input_change_is_error(self):
        for path, old, new in [
                ("src/lib/quantum.ts", "[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]"),
                ("src/components/tools/GateLab.astro", "gate }", "gate as other }"),
                ("src/content/stops/cnot.mdx", "preserves", "destroys"),
                ("src/lib/sims/cnot.ts", "import { guess }", "import { guess as g }"),
                ("src/lib/sims/cnot.test.ts", "assert(lab)", "assert(true)"),
                ("src/lib/math-syntax.test.ts", "renders", "true"),
                ("docs/references.md", "| Gates | Book |", "| Revised | Book |"),
                ("docs/curriculum.md", "Flip target.", "Flip both."),
                ("docs/audits/stops/cnot.md", "review", "amended review")]:
            with self.subTest(path=path):
                before = (self.root / path).read_text(encoding="utf-8")
                self.replace(path, old, new)
                errors, stale, layout, _ = self.check()
                self.assertIn("cnot: reviewed evidence needs review (tracked input changed)", errors)
                self.assertIn(("cnot", "reviewed"), stale)
                self.assertEqual(layout, [])
                self.write(path, before)

    def test_explicit_dependency_is_science_even_in_layout(self):
        record = self.records[1]
        record["extra_files"] = ["src/components/stop/Myth.astro"]
        self.pin(record)
        self.write("src/components/stop/Myth.astro", "<p>Changed myth box.</p>")
        self.assertIn("cnot: reviewed evidence needs review (tracked input changed)", self.check()[0])

    def test_split_covers_exactly_the_tracked_set(self):
        inv = Inventory(self.root)
        science, layout = inv.split("cnot")
        self.assertFalse(science.keys() & layout.keys())
        self.assertEqual({**science, **layout}, inv.snapshot("cnot"))
        self.assertEqual(sorted(layout), sorted([*SHARED, "src/components/stop/Lab.astro", "src/lib/curriculum.ts",
                                                 "src/lib/lab-model.test.ts", "src/lib/lab-model.ts"]))

    def test_missing_layout_fingerprint_and_old_schema(self):
        manifest = copy.deepcopy(self.manifest)
        del manifest["records"][1]["layout_fingerprint"]
        self.assertIn("cnot: invalid input fingerprint", self.check(manifest)[0])
        manifest = copy.deepcopy(self.manifest)
        manifest["schema"] = 1
        self.assertIn("invalid coverage manifest schema or baseline revision", self.check(manifest)[0])

    def test_snapshot_prints_both_fingerprints(self):
        out = json.loads(self.cli("--snapshot", "cnot", "--report", "docs/audits/stops/cnot.md").stdout)
        record = self.records[1]
        self.assertEqual((out["fingerprint"], out["layout_fingerprint"]),
                         (record["fingerprint"], record["layout_fingerprint"]))
        self.assertIn("src/content/stops/cnot.mdx", out["inputs"])
        self.assertIn("src/components/stop/Lab.astro", out["layout_inputs"])

if __name__ == "__main__":
    unittest.main()
