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


class LessonsAddedAfterTheRounds(unittest.TestCase):
    """100 lessons of rounds 13 to 22, and one that names no round."""
    REVIEW = "\n## Independent review, 2027-01-06, revision %s\n" % ("b" * 40)

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.ids = ["r%d-%d" % (n, i) for n in range(13, 23) for i in range(10)]
        for lesson in self.ids:
            self.report(lesson, "Batch %s. 2026-12-04. %s" % (lesson[1:3], SHA))
        self.git("init", "-q")
        (self.root / "src/content/stops").mkdir(parents=True)
        (self.root / "src/content/stops/new.mdx").write_text("one\n")
        self.git("add", ".")
        self.git("-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false",
                 "commit", "-qm", "one")
        self.pin = self.git("rev-parse", "HEAD")

    def git(self, *args):
        return subprocess.run(["git", "-C", str(self.root), *args], check=True,
                              capture_output=True, text=True).stdout.strip()

    def report(self, lesson, head, rest=""):
        path = self.root / ("docs/audits/stops/%s.md" % lesson)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("# %s\n\n%s\n%s" % (lesson, head, rest))

    def new(self, record, rest="", commit=None):
        self.report("new", "2027-01-05. Audited revision: %s" % (commit or self.pin), rest)
        records = {lesson: {"kind": "queued"} for lesson in self.ids}
        records["new"] = {"kind": record}
        return log.later_rounds(self.root, self.ids + ["new"], records)["new"]

    def test_given_it_is_queued_then_it_has_no_review(self):
        got = self.new("queued", self.REVIEW + "## Follow-up, 2027-01-07\n")
        self.assertEqual((got["round"], got["first_audit"], got["passed"], got["checks"], got["pins"]),
                         (None, "2027-01-05", None, [], []))

    def test_given_it_is_reviewed_then_the_review_heading_gives_date_and_commit(self):
        got = self.new("reviewed", self.REVIEW + "## Follow-up, 2027-01-07\n")
        self.assertEqual((got["passed"], got["checks"], got["pins"]),
                         ("2027-01-06", [("2027-01-07", None)], ["b" * 40]))

    def test_given_reviewed_without_a_review_heading_then_problem(self):
        with self.assertRaisesRegex(log.Problem, "Independent review"):
            self.new("reviewed")

    def test_given_a_commit_that_does_not_hold_the_lesson_then_problem(self):
        with self.assertRaisesRegex(log.Problem, "does not hold"):
            self.new("queued", commit=SHA)

    def test_given_no_audit_file_then_problem(self):
        with self.assertRaisesRegex(log.Problem, "no audit file docs/audits/stops/gone.md"):
            log.later_rounds(self.root, ["gone"], {"gone": {"kind": "queued"}})


class RoundLessonReadAgain(unittest.TestCase):
    """A lesson from the rounds, read again in full (ticket 632)."""
    setUp = LessonsAddedAfterTheRounds.setUp
    git = LessonsAddedAfterTheRounds.git
    report = LessonsAddedAfterTheRounds.report
    ROUNDS = {"13": {"passed": "2026-12-05", "tickets": [409]}}
    FACTS = {"409": {"version": None}}

    def row(self, kind, rest):
        self.report("r13-0", "Batch 13. 2026-12-04. " + self.pin, rest)
        records = {lesson: {"kind": "queued"} for lesson in self.ids}
        records["r13-0"] = {"kind": kind, "revision": self.pin}
        row = log.later_rounds(self.root, self.ids, records)["r13-0"]
        return log.log_row(self.root, "r13-0", row, records["r13-0"], self.ROUNDS, self.FACTS)

    def review(self, date="2027-01-06"):
        return "\n## Independent review, %s, revision %s\n" % (date, self.pin)

    def test_given_reviewed_and_the_heading_then_that_date_commit_and_a_full_read(self):
        got = self.row("reviewed", self.review())
        self.assertEqual((got["latest_check"], got["checked_commit"], got["latest_kind"],
                          got["full_read"], got["follow_up"]),
                         ("2027-01-06", self.pin, "second_read", "2027-01-06", None))

    def test_given_the_heading_and_a_queued_record_then_the_earlier_check_and_no_full_read(self):
        got = self.row("queued", "## Changed claims, 2026-12-08\n" + self.review())
        self.assertEqual((got["latest_check"], got["latest_kind"], got["checked_commit"]),
                         ("2026-12-08", "changed_parts", None))
        self.assertNotIn("full_read", got)

    def test_given_a_heading_without_a_full_revision_then_it_stops(self):
        with self.assertRaisesRegex(log.Problem, "unknown dated heading"):
            self.row("reviewed", "\n## Independent review, 2027-01-06, revision %s\n" % self.pin[:7])

    def test_given_a_later_changed_claims_section_then_changed_parts(self):
        got = self.row("reviewed", self.review() + "## Changed claims, 2027-01-07, revision %s\n" % self.pin)
        self.assertEqual((got["latest_check"], got["latest_kind"], got["full_read"], got["follow_up"]),
                         ("2027-01-07", "changed_parts", "2027-01-06", "2027-01-07"))

    def test_given_an_earlier_changed_claims_section_then_a_full_read_and_its_date_is_kept(self):
        got = self.row("reviewed", "## Changed claims, 2026-12-08\n" + self.review())
        self.assertEqual((got["latest_kind"], got["follow_up"]), ("second_read", "2026-12-08"))

    def test_given_a_section_dated_the_day_the_round_passed_then_it_is_no_follow_up(self):
        got = self.row("reviewed", "## Changed claims, 2026-12-05\n" + self.review())
        self.assertIsNone(got["follow_up"])

    def test_given_no_such_heading_then_the_row_is_as_before(self):
        got = self.row("queued", "")
        self.assertEqual((got["latest_kind"], got["latest_check"]), ("round_review", "2026-12-05"))
        self.assertNotIn("full_read", got)
        self.assertNotIn("follow_up", got)


class FirstRoundsLessonReadAgain(unittest.TestCase):
    """Rounds 1 to 12: one report for 20 lessons; a lesson's own file holds its later checks."""
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.ids = ["s%02d" % i for i in range(20)]
        self.write("empty", "")
        LessonsAddedAfterTheRounds.git(self, "init", "-q")
        LessonsAddedAfterTheRounds.git(self, "add", ".")
        LessonsAddedAfterTheRounds.git(self, "-c", "user.name=t", "-c", "user.email=t@t",
                                       "-c", "commit.gpgsign=false", "commit", "-qm", "one")
        self.pin = pin = LessonsAddedAfterTheRounds.git(self, "rev-parse", "HEAD")
        reviews = "".join(
            "## Independent review, part %d of 2 (#44%d), 2026-12-05\n\nStops: %s.\n\n"
            "- Read every level, myth and answer.\n\n" % (k + 1, k, ", ".join(self.ids[10 * k:10 * k + 10]))
            for k in (0, 1))
        cert = ("## Certification, 2026-12-05 (#330)\n\nCertified revision: `%s`.\n\n"
                "Audited: lessons 1 to 10 at `%s`, lessons 11 to 20 at `%s`.\n\n| Lesson |\n|---|\n%s\n"
                "Unchanged (1): s19.\n" % (pin, pin, pin, "".join("| %s |\n" % i for i in self.ids[:19])))
        self.write("docs/audits/batch-01.md", "# Batch 1\n\n2026-11-30 %s\n\n%s\n\n\n\n\n%s%s"
                   % (pin, ", ".join(self.ids), reviews, cert))

    def write(self, path, text):
        (self.root / path).parent.mkdir(parents=True, exist_ok=True)
        (self.root / path).write_text(text)

    def read(self, kind):
        self.write("docs/audits/stops/s00.md",
                   "# s00\n\n## Independent review, 2027-01-06, revision %s\n" % self.pin)
        assignments = {i: "docs/audits/batch-01.md" for i in self.ids}
        records = {i: {"kind": "historical"} for i in self.ids}
        records["s00"] = {"kind": kind}
        row = log.historical_rounds(self.root, assignments, records)[0]["s00"]
        return log.log_row(self.root, "s00", row, records["s00"], {"1": {"passed": "2026-12-05"}}, {})

    def test_given_a_historical_record_and_the_heading_then_a_full_read_and_it_stays_historical(self):
        got = self.read("historical")
        self.assertEqual((got["record"], got["latest_check"], got["latest_kind"],
                          got["checked_commit"], got["full_read"]),
                         ("historical", "2027-01-06", "second_read", self.pin, "2027-01-06"))

    def test_given_a_queued_record_and_the_heading_then_no_full_read(self):
        got = self.read("queued")
        self.assertEqual((got["latest_check"], got["checked_commit"] == self.pin), ("2026-12-05", True))
        self.assertNotIn("full_read", got)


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
