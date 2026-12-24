import subprocess
import tempfile
import unittest
from pathlib import Path

import audit_log as log

SHA = "a" * 40


class Dates(unittest.TestCase):
    def test_given_the_three_date_forms_when_read_then_iso(self):
        self.assertEqual(log.first_date("Audit date: 2026-11-30 (2026-12-01 UTC)"), "2026-11-30")
        self.assertEqual(log.first_date("Date: 30 November 2026."), "2026-11-30")
        self.assertEqual(log.first_date("December 4, 2026. Pinned main"), "2026-12-04")

    def test_given_only_a_month_when_read_then_no_date(self):
        self.assertIsNone(log.first_date("a paper from November 2026"))


class Headings(unittest.TestCase):
    def test_given_check_headings_when_read_then_date_and_commit(self):
        text = ("## Scoped refresh for #389 (Claude, 2026-12-11)\n"
                f"## Repair results, 2026-12-22, revision {SHA}\n")
        self.assertEqual(log.later_checks(text, "x.md"),
                         [("2026-12-11", None), ("2026-12-22", SHA)])

    def test_given_record_only_headings_when_read_then_not_a_check(self):
        text = ("## Coverage pin (Claude, 2026-12-06)\n## Link replay record, 2026-12-11 (w)\n"
                "## Primary source body locations (checked 2026-12-04)\n## Claim ledger\n")
        self.assertEqual(log.later_checks(text, "x.md"), [])

    def test_given_an_unknown_dated_heading_when_read_then_it_is_named(self):
        with self.assertRaisesRegex(log.Problem, "Fresh look"):
            log.later_checks("## Fresh look, 2026-12-30\n", "x.md")


class SecondReviews(unittest.TestCase):
    def test_given_two_review_sections_when_read_then_each_named_lesson_has_one(self):
        text = "".join(
            f"## Independent review, part {k} of 2 (#{444 + k}), 2026-12-05\n\nReviewer: x.\n\n"
            f"Stops: {', '.join(f's{k}-{i}' for i in range(10))}.\n\n"
            "- Read every level, myth and answer of the 10 current lessons.\n\n" for k in (1, 2))
        got = log.review_sections(text)
        self.assertEqual(len(got), 20)
        self.assertEqual(got["s2-9"], ("2026-12-05", 446))

    def test_given_a_review_that_does_not_say_it_read_the_lessons_then_problem(self):
        text = "## Independent review, part 1 of 2 (#445), 2026-12-05\n\nStops: qft.\n\n- Spot checks.\n"
        with self.assertRaisesRegex(log.Problem, "445"):
            log.review_sections(text)


def comment(body, at="2026-12-12T10:00:00Z", who="OWNER"):
    return {"body": body, "created_at": at, "author_association": who}


class TicketReviews(unittest.TestCase):
    def test_given_fail_then_pass_when_read_then_passed_and_sent_back(self):
        got = log.ticket_facts(412, [comment(f"Review: A, FAIL, {SHA}\nfinding", "2026-12-08T09:00:00Z"),
                                     comment(f"Review: A, PASS, {SHA}")])
        self.assertEqual(got, {"passed": "2026-12-12", "version": SHA, "sent_back": True})

    def test_given_a_review_line_without_a_commit_when_read_then_no_version(self):
        got = log.ticket_facts(410, [comment("Review: Fable sub-agent, PASS (on 286fa8d)")])
        self.assertEqual(got, {"passed": "2026-12-12", "version": None, "sent_back": False})

    def test_given_the_last_review_failed_when_read_then_problem(self):
        with self.assertRaisesRegex(log.Problem, "#1 "):
            log.ticket_facts(1, [comment("Review: A, PASS"), comment("Review: A, FAIL")])

    def test_given_only_a_stranger_passed_it_when_read_then_problem(self):
        with self.assertRaises(log.Problem):
            log.ticket_facts(1, [comment("Review: A, PASS", who="NONE")])


class ChangedSince(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.git("init", "-q")
        self.lesson = self.root / "src/content/stops/qft.mdx"
        self.lesson.parent.mkdir(parents=True)
        self.lesson.write_text("one\n")
        self.git("add", ".")
        self.git("-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false",
                 "commit", "-qm", "one")
        self.pin = self.git("rev-parse", "HEAD")

    def git(self, *args):
        return subprocess.run(["git", "-C", str(self.root), *args], check=True,
                              capture_output=True, text=True).stdout.strip()

    def test_given_the_lesson_text_edited_after_the_commit_then_changed(self):
        self.assertFalse(log.changed(self.root, self.pin, "qft"))
        self.lesson.write_text("two\n")
        self.assertTrue(log.changed(self.root, self.pin, "qft"))

    def test_given_only_line_breaks_and_spaces_moved_then_not_changed(self):
        self.lesson.write_text("\n\n one  \n")
        self.assertFalse(log.changed(self.root, self.pin, "qft"))

    def test_given_the_lesson_file_removed_then_changed(self):
        self.lesson.unlink()
        self.assertTrue(log.changed(self.root, self.pin, "qft"))

    def test_given_its_sim_added_after_the_commit_then_changed(self):
        sim = self.root / "src/lib/sims/qft.ts"
        sim.parent.mkdir(parents=True)
        sim.write_text("export {}\n")
        self.git("add", ".")
        self.assertTrue(log.changed(self.root, self.pin, "qft"))

    def test_given_an_unknown_commit_then_problem(self):
        with self.assertRaises(log.Problem):
            log.changed(self.root, "0" * 40, "qft")


class ChangedPartsCheck(unittest.TestCase):
    TEXT = ("## Certification, 2026-12-22 (#330)\n\n"
            f"Certified revision: `{SHA}`. Later commits change only audits.\n\n"
            f"Audited: lessons 1 to 10 at `{'b' * 40}`, lessons 11 to 20 at `{'c' * 40}`.\n\n"
            "| Lesson | What changed | Check |\n|---|---|---|\n| qft | A link | x |\n\n"
            "Unchanged (2): deutsch, grover.\n\n### Checks\n\n| Run | Result |\n|---|---|\n| a | ok |\n")

    def test_given_the_section_when_read_then_changed_and_unchanged_lessons_are_apart(self):
        got = log.changed_parts(self.TEXT)
        self.assertEqual((got["date"], got["commit"]), ("2026-12-22", SHA))
        self.assertEqual(got["changed"], ["qft"])
        self.assertEqual(got["unchanged"], ["deutsch", "grover"])
        self.assertEqual(got["audited"], ["b" * 40, "c" * 40])

    def test_given_a_second_such_section_when_read_then_problem_not_silently_dropped(self):
        with self.assertRaisesRegex(log.Problem, "one changed-parts section"):
            log.changed_parts(self.TEXT + "\n## Certification, 2026-12-29 (#1)\n")


class BatchReportsOfLaterRounds(unittest.TestCase):
    """Their checks are logged from the lesson reports, so a batch report may not add one unseen."""
    LATEST = {"forrelation": "2026-12-06", "oracle-separations": "2026-12-08"}
    KNOWN = "## Dated primary-source follow-up, 2026-12-06 (#543)\n"

    def look(self, text, latest=None):
        log.batch_sections("docs/audits/batch-13.md", text, "2026-12-05", latest or self.LATEST)

    def test_given_an_unknown_section_after_the_round_passed_then_it_is_named(self):
        with self.assertRaisesRegex(log.Problem, "New look"):
            self.look("## New look, 2026-12-07\n")

    def test_given_a_section_dated_on_or_before_the_pass_then_accepted(self):
        self.look("## Independent review, 2026-12-05\n## Scope and verdict\n")

    def test_given_a_known_section_whose_lessons_are_logged_then_accepted(self):
        self.look(self.KNOWN)

    def test_given_a_known_section_whose_lesson_is_logged_earlier_then_problem(self):
        with self.assertRaisesRegex(log.Problem, "forrelation"):
            self.look(self.KNOWN, {"forrelation": "2026-12-05", "oracle-separations": "2026-12-08"})


class Drift(unittest.TestCase):
    OLD = {"tickets_as_of": "2026-12-23", "lessons": [{"id": "qft", "changed_since_check": False},
                                                       {"id": "grover", "changed_since_check": False}]}

    def test_given_one_lesson_differs_when_compared_then_only_it_is_named(self):
        new = {"tickets_as_of": "2026-12-23", "lessons": [{"id": "qft", "changed_since_check": True},
                                                          {"id": "grover", "changed_since_check": False}]}
        self.assertEqual(log.differences(self.OLD, new), ["lesson qft: changed_since_check False -> True"])

    def test_given_one_round_differs_when_compared_then_the_round_is_named(self):
        old = {"rounds": {"1": {"passed": "a"}, "2": {"passed": "b"}}, "access_limits": 7}
        new = {"rounds": {"1": {"passed": "a"}, "2": {"passed": "c"}}, "access_limits": 8}
        self.assertEqual(log.differences(old, new),
                         ["access_limits: 7 -> 8", "rounds 2: {'passed': 'b'} -> {'passed': 'c'}"])

    def test_given_only_the_ticket_copy_date_differs_then_no_difference(self):
        self.assertEqual(log.differences(self.OLD, dict(self.OLD, tickets_as_of="2026-12-30")), [])


if __name__ == "__main__":
    unittest.main()
