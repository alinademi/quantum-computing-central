"""Synthetic closure events; no live issue or network mutations."""
import copy
import unittest
from urllib.parse import parse_qsl

from check_review_gate import GateRejected, check_completed, enforce

SHA = "a" * 40
OTHER = "b" * 40
TREE = "c" * 40
MERGE = "d" * 40
HEAD = "e" * 40
BEFORE = "2026-12-06T23:50:00Z"
REPO = "owner/quantum"
ISSUE = f"repos/{REPO}/issues/10"
EVENT = {
    "repository": {"full_name": REPO, "owner": {"login": "owner"}, "default_branch": "main"},
    "issue": {"number": 10, "state": "closed", "state_reason": "completed",
              "closed_at": "2026-12-07T00:00:00Z", "labels": [{"name": "status:review"}]},
}


def comment(i, marker, login="owner", association="OWNER"):
    return {"id": i, "body": marker, "user": {"login": login},
            "author_association": association, "created_at": BEFORE, "updated_at": BEFORE}


def approved():
    return [comment(1, "Lock: GPT"), comment(2, f"Unlock: GPT, commit {SHA}"),
            comment(3, f"Review: Claude, PASS, {SHA}\nEvidence checked.")]


def branch(name, sha, kind="commit"):
    return {"ref": "refs/heads/" + name, "object": {"type": kind, "sha": sha}}


class FakeAPI:
    def __init__(self):
        self.comments = approved()
        self.refs = [{"ref": "refs/heads/issue-10-proof",
                      "object": {"type": "commit", "sha": SHA}}]
        self.compare = {"status": "ahead", "merge_base_commit": {"sha": SHA},
                        "commits": [{"sha": MERGE, "parents": [{"sha": OTHER}, {"sha": SHA}],
                                     "commit": {"tree": {"sha": TREE}, "message": "Closes #10"}}]}
        self.current = copy.deepcopy(EVENT["issue"])
        self.default_head = MERGE
        self.mutations = []
        self.totals = {}  # page -> total_commits GitHub claims; default the true count
        self.fail = False
        self.fail_current = False
        self.fail_mutation = False

    def get(self, path):
        if path == ISSUE:
            if self.fail_current:
                raise OSError('issue read unavailable')
            return self.current
        if "/git/ref/heads/" in path:
            return {"object": {"type": "commit", "sha": self.default_head}}
        if "/git/matching-refs/" in path:
            prefix = "refs/" + path.split("/git/matching-refs/")[1]
            return [ref for ref in self.refs if ref["ref"].startswith(prefix)]
        if "/git/commits/" in path:
            return {"tree": {"sha": TREE}}
        if "/compare/" in path:
            if path.endswith(f"{OTHER}...{SHA}"):
                return {"status": "ahead", "merge_base_commit": {"sha": OTHER}}
            # Like GitHub: oldest first, at most 250 commits unless paged.
            params = dict(parse_qsl(path.partition("?")[2]))
            size, page = int(params.get("per_page", 250)), int(params.get("page", 1))
            commits = self.compare.get("commits", [])
            return {**self.compare, "total_commits": self.totals.get(page, len(commits)),
                    "commits": commits[(page - 1) * size:page * size]}
        raise AssertionError(path)

    def pages(self, path):
        if path != ISSUE + "/comments":
            raise AssertionError(path)
        if self.fail:
            raise OSError("network unavailable")
        return self.comments

    def mutate(self, method, path, **fields):
        if self.fail_mutation:
            raise OSError('mutation unavailable')
        self.mutations.append((method, path, fields))


class ReviewGateTests(unittest.TestCase):
    def setUp(self):
        self.event = copy.deepcopy(EVENT)
        self.api = FakeAPI()

    def reject(self):
        with self.assertRaises(GateRejected):
            check_completed(self.event, self.api)

    def test_exact_owner_review_and_merge(self):
        self.assertEqual(check_completed(self.event, self.api), SHA)
        self.assertEqual(enforce(self.event, self.api), "accepted")
        self.assertEqual(self.api.mutations[0][0], "DELETE")
        self.assertEqual(self.api.mutations[0][1], ISSUE + "/labels/status%3Areview")

    def test_untrusted_cannot_approve(self):
        self.api.comments[-1] = comment(3, f"Review: Claude, PASS, {SHA}", "stranger", "NONE")
        self.reject()

    def test_association_alone_is_not_owner(self):
        self.api.comments[-1] = comment(3, f"Review: Claude, PASS, {SHA}", "collaborator", "COLLABORATOR")
        self.reject()

    def test_untrusted_comment_does_not_cancel_valid_owner_review(self):
        self.api.comments.append(comment(4, "Lock: impostor", "stranger", "NONE"))
        self.assertEqual(check_completed(self.event, self.api), SHA)

    def test_scoped_malformed_and_stale_review(self):
        for line in (f"Review: Claude, PASS (scoped), {SHA}",
                     f"Review: Claude, PASS, {SHA} (not release approval)",
                     "Review: Claude, PASS", f"Review: Claude, FAIL, {SHA}",
                     f"Review: Claude, PASS, {OTHER}", f"Review: Claude, PASS, {SHA[:7]}"):
            with self.subTest(line=line):
                self.api.comments[-1] = comment(3, line)
                self.reject()

    def test_same_writer_case_and_spacing(self):
        self.api.comments[-1] = comment(3, f"Review: gpt, PASS, {SHA}")
        self.reject()
        self.api.comments[1] = comment(2, f"Unlock: GPT Agent, commit {SHA}")
        self.api.comments[-1] = comment(3, f"Review: GPT  Agent, PASS, {SHA}")
        self.reject()

    def test_later_lock_unlock_or_review_invalidates_approval(self):
        for line in ("Lock: GPT", f"Unlock: GPT, commit {SHA}", "Review: Claude, FAIL"):
            with self.subTest(line=line):
                self.api.comments = approved() + [comment(4, line)]
                self.reject()

    def test_fail_then_pass_without_new_unlock_rejected(self):
        self.api.comments.insert(2, comment(3, "Review: Claude, FAIL"))
        self.api.comments[-1]["id"] = 4
        self.reject()

    def test_legacy_branch_next_to_reviewed_branch_is_accepted(self):
        for reviewed, stale in (("issue-10-proof", "fix/10-old"), ("fix/10-proof", "issue-10-old"),
                                ("audit/10-proof", "issue-10-old")):
            with self.subTest(reviewed=reviewed):
                self.api.refs = [branch(stale, OTHER), branch(reviewed, SHA)]
                self.assertEqual(check_completed(self.event, self.api), SHA)

    def test_two_branches_at_the_reviewed_sha_are_accepted(self):
        self.api.refs = [branch("issue-10-proof", SHA), branch("issue-10-batch", SHA)]
        self.assertEqual(check_completed(self.event, self.api), SHA)

    def test_no_branch_at_the_reviewed_sha_is_rejected(self):
        for refs in ([], [branch("issue-10-proof", OTHER)],
                     [branch("issue-10-proof", OTHER), branch("fix/10-old", OTHER)],
                     [branch("issue-100-proof", SHA)],
                     [branch("issue-10-proof", SHA, "tag")]):
            with self.subTest(refs=refs):
                self.api.refs = refs
                with self.assertRaisesRegex(GateRejected, "No issue branch points to the reviewed SHA"):
                    check_completed(self.event, self.api)

    def bury_closing_merge(self, later):
        """Put later main commits on top of the closing merge."""
        parent = MERGE
        for number in range(later):
            sha = f"{number + 1:040x}"
            self.api.compare["commits"].append({
                "sha": sha, "parents": [{"sha": parent}],
                "commit": {"tree": {"sha": OTHER}, "message": "later work"}})
            parent = sha
        self.api.default_head = parent

    def reject_as_incomplete(self):
        with self.assertRaisesRegex(GateRejected, "could not be read completely"):
            check_completed(self.event, self.api)

    def test_closing_merge_beyond_the_first_page_is_found(self):
        self.bury_closing_merge(700)
        self.assertEqual(check_completed(self.event, self.api), SHA)

    def test_page_empty_before_the_total_is_rejected(self):
        self.api.totals = {1: 5, 2: 5}
        self.reject_as_incomplete()

    def test_page_repeating_known_commits_is_rejected(self):
        self.bury_closing_merge(150)
        self.api.compare["commits"][100:] = self.api.compare["commits"][:51]
        self.reject_as_incomplete()

    def test_totals_disagreeing_between_pages_are_rejected(self):
        self.bury_closing_merge(150)
        self.api.totals = {2: 152}
        self.reject_as_incomplete()

    def test_more_commits_than_the_total_is_rejected(self):
        self.api.totals = {1: 0}
        self.reject_as_incomplete()

    def test_candidate_not_integrated(self):
        for status in ("behind", "diverged", "identical"):
            with self.subTest(status=status):
                self.api.compare["status"] = status
                self.reject()
        self.api.compare = {"status": "ahead", "merge_base_commit": {"sha": OTHER}}
        self.reject()

    def test_merge_tree_must_equal_reviewed_tree(self):
        self.api.compare["commits"][0]["commit"]["tree"]["sha"] = OTHER
        self.reject()

    def test_reviewed_candidate_must_be_actual_merge_parent(self):
        self.api.compare["commits"][0]["parents"] = [{"sha": OTHER}]
        self.reject()

    def test_side_branch_merge_is_not_a_main_merge(self):
        self.api.default_head = HEAD
        # Exact candidate merge is only the SECOND parent of a later bad merge.
        self.api.compare["commits"].append({
            "sha": HEAD, "parents": [{"sha": OTHER}, {"sha": MERGE}],
            "commit": {"tree": {"sha": OTHER}, "message": "Merge side branch"}})
        self.reject()

    def test_review_after_closure_or_edited_after_closure_rejected(self):
        for field in ("created_at", "updated_at"):
            with self.subTest(field=field):
                self.api.comments = approved()
                self.api.comments[-1][field] = "2026-12-07T01:00:00Z"
                self.reject()

    def test_review_label_required(self):
        self.event["issue"]["labels"] = [{"name": "status:blocked"}]
        self.reject()

    def test_noncompleted_closure_skips(self):
        for reason in ("not_planned", "duplicate"):
            self.event["issue"]["state_reason"] = reason
            self.assertEqual(enforce(self.event, self.api), "skipped")
        self.assertEqual(self.api.mutations, [])

    def test_reject_and_transport_failure_reopen(self):
        self.api.comments[-1] = comment(3, "Review: Claude, PASS")
        self.assertEqual(enforce(self.event, self.api), "reopened")
        self.assertEqual(self.api.mutations[0], ("PATCH", ISSUE, {"state": "open"}))
        self.assertEqual(self.api.mutations[1][0], "POST")
        self.api.mutations.clear()
        self.api.fail = True
        self.assertEqual(enforce(self.event, self.api), "reopened")
        self.assertEqual(self.api.mutations[0][0], "PATCH")

    def test_current_read_failure_attempts_reopen(self):
        self.api.fail_current = True
        self.assertEqual(enforce(self.event, self.api), "reopened")
        self.assertEqual(self.api.mutations[0][0], "PATCH")

    def test_reopen_failure_is_not_silently_accepted(self):
        self.api.fail = True
        self.api.fail_mutation = True
        with self.assertRaises(OSError):
            enforce(self.event, self.api)

    def test_stale_closure_event_does_not_mutate(self):
        self.api.current["state"] = "open"
        self.assertEqual(enforce(self.event, self.api), "skipped")
        self.assertEqual(self.api.mutations, [])


if __name__ == "__main__":
    unittest.main()
