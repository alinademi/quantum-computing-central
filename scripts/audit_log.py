"""Build docs/audits/log.json, the data behind the audit log (ticket 617).

Every field comes from the audit reports, coverage.json, the lessons in git and
the review lines on a fixed set of tickets. A lesson whose report names no round
has no review here until its record is reviewed. --check rebuilds it and fails on any
difference. --tickets reads GitHub again; without it the stored ticket part is
kept. Standard library only.
"""
import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

MONTHS = ("January February March April May June July August September "
          "October November December").split()
ISO = re.compile(r"\b\d{4}-\d\d-\d\d\b")
DAY_MONTH = re.compile(r"\b(\d{1,2}) (%s) (\d{4})\b" % "|".join(MONTHS))
MONTH_DAY = re.compile(r"\b(%s) (\d{1,2}), (\d{4})\b" % "|".join(MONTHS))


ROOT = Path(__file__).resolve().parents[1]
LOG = "docs/audits/log.json"
ROUNDS = 22
FIRST_BATCH_TICKET = 396  # round N from 13 to 22 is ticket 396 + N
CHANGED_PARTS_TICKET = 330
SCREEN_READER_TICKET = 587


class Problem(Exception):
    """A source does not say what this script expects. Never skipped."""


def first_date(text):
    found = []
    for match in ISO.finditer(text):
        found.append((match.start(), match.group(0)))
    for pattern, order in ((DAY_MONTH, (3, 2, 1)), (MONTH_DAY, (3, 1, 2))):
        for match in pattern.finditer(text):
            year, month, day = (match.group(i) for i in order)
            found.append((match.start(), "%s-%02d-%02d" % (year, MONTHS.index(month) + 1, int(day))))
    return min(found)[1] if found else None


# A dated "## " heading in a report is one of these two, or the script stops.
CHECK = re.compile(
    r"(Follow-up|Scoped refresh|Re-verification|Repair results|Current revision|"
    r"Dated source follow-up|Dated follow-up|Source-body follow-up|Proof follow-up|"
    r"Observer correction|Link change|Citation change|Changed claims|Added claim|"
    r"\d{4}-\d\d-\d\d (proof and source|remaining mathematical proof) follow-up)\b")
RECORD_ONLY = re.compile(r"(Coverage pin|Link replay record|Primary source body locations)\b")
REVISION = re.compile(r"\brevision ([0-9a-f]{40})\b")
ROUND = re.compile(r"#(4(?:09|1[0-8]))\b|[Bb]atch (1[3-9]|2[0-2])\b")  # in a report's first lines
PASSED = re.compile(r"^## Independent review, (\d{4}-\d\d-\d\d), revision ([0-9a-f]{40})$", re.M)


def later_checks(text, path):
    """[(date, commit or None)] for the dated check sections of a report."""
    checks = []
    for heading in re.findall(r"^## (.*)$", text, re.M):
        date = ISO.search(heading)
        if not date or RECORD_ONLY.match(heading):
            continue
        if not CHECK.match(heading):
            raise Problem("%s: unknown dated heading: %s" % (path, heading))
        revision = REVISION.search(heading)
        checks.append((date.group(0), revision and revision.group(1)))
    return checks


def round_report(lesson, report, text, record):
    """(later checks, full reads) from the own report of a lesson from the rounds.

    A full read is an "Independent review" heading; it needs a reviewed record.
    """
    full = PASSED.findall(text)
    require(not full or record == "reviewed",
            "%s: %s has an 'Independent review' heading, but its record in coverage.json is %s, not reviewed"
            % (report, lesson, record))
    return later_checks(PASSED.sub("", text), report), full


def review_sections(text):
    """{lesson: (date, ticket)} from the "Independent review, part k of 2" sections."""
    found = {}
    pattern = re.compile(r"^## Independent review, part \d of 2 \(#(\d+)\), (\S+)\n(.*?)(?=^## |\Z)",
                         re.M | re.S)
    for ticket, date, body in pattern.findall(text):
        stops = re.search(r"^Stops: (.*)\.$", body, re.M)
        if not stops:
            raise Problem("review #%s names no lessons" % ticket)
        if "Read every level, myth and answer" not in body:  # the log says "read again" only on this
            raise Problem("review #%s does not say it read the lessons" % ticket)
        for stop in stops.group(1).split(", "):
            found[stop] = (date, int(ticket))
    return found


def ticket_facts(number, comments):
    """When a ticket's review passed, on which commit, and whether it ever failed."""
    lines = []
    for item in comments:
        first = item["body"].replace("\r", "").split("\n")[0]
        if first.startswith("Review:") and item["author_association"] == "OWNER":
            lines.append((item["created_at"], first))
    lines.sort(key=lambda line: line[0])  # by time only, ties keep GitHub order
    last = lines[-1][1] if lines else ""
    if "PASS" not in last or re.search(r"\b(FAIL|BLOCKED)\b", last):
        raise Problem("ticket #%d does not end in a passing review: %r" % (number, last))
    version = re.match(r"Review: .+, PASS, ([0-9a-f]{40})$", last)
    return {"passed": lines[-1][0][:10], "version": version and version.group(1),
            "sent_back": any(re.search(r"\bFAIL\b", line) for _, line in lines)}


# Sections of a batch report (rounds 13 to 22) dated after the round passed:
# (report, heading): (lessons it checked, which must be logged that late; why it is accepted)
KNOWN_SECTIONS = {
    ("docs/audits/batch-13.md", "Dated primary-source follow-up, 2026-12-06 (#543)"):
        (("forrelation", "oracle-separations"), "its table names two lessons, logged from their reports"),
    ("docs/audits/batch-20.md", "Dated link record, 2026-12-22 (#513)"):
        ((), "a link record: no lesson, claim or link changed"),
}


def batch_sections(report, text, passed, latest):
    """Stop on a dated section that could be a check the log does not have."""
    for heading in re.findall(r"^#{2,4} (.*)$", text, re.M):
        date = ISO.search(heading)
        if not date or date.group(0) <= passed:
            continue
        if (report, heading) not in KNOWN_SECTIONS:
            raise Problem("%s: unknown section after the round passed: %s" % (report, heading))
        for lesson in KNOWN_SECTIONS[(report, heading)][0]:
            if latest.get(lesson, "") < date.group(0):
                raise Problem("%s: %s is logged before this section: %s" % (report, lesson, heading))


def git(root, *args):
    return subprocess.run(["git", "-C", str(root), *args], capture_output=True, text=True)


def changed(root, commit, lesson, until=None):
    """Is the lesson's text or its own sim different from what `commit` holds?

    Compared with the files on disk, or with the commit `until`. Line breaks and
    spacing in the lesson text do not count: a tiny edit (AGENTS.md) may move them.
    """
    text = "src/content/stops/%s.mdx" % lesson

    def differs(path):
        result = git(root, "diff", "--quiet", commit, *([until] if until else []), "--", path)
        if result.returncode not in (0, 1):
            raise Problem("cannot compare %s with %s: %s" % (lesson, commit, result.stderr.strip()))
        return result.returncode == 1

    sim = "src/lib/sims/%s.ts" % lesson
    before = git(root, "cat-file", "blob", "%s:%s" % (commit, text))
    if before.returncode != 0:  # no text there, or no such commit: differs() says which
        return differs(text) or differs(sim)
    if until:
        after = git(root, "cat-file", "blob", "%s:%s" % (until, text)).stdout
    else:
        after = read(root, text) if (root / text).is_file() else ""
    return before.stdout.split() != after.split() or differs(sim)


def changed_parts(text):
    """The "Certification" section: a later check of only what had changed."""
    section = ("\n" + text).split("\n## Certification, ")
    if len(section) != 2:
        raise Problem("expected one changed-parts section, found %d" % (len(section) - 1))
    section = section[1]
    commit = re.search(r"^Certified revision: `([0-9a-f]{40})`", section, re.M)
    audited = re.search(r"^Audited: lessons 1 to 10 at `([0-9a-f]{40})`, "
                        r"lessons 11 to 20 at `([0-9a-f]{40})`", section, re.M)
    unchanged = re.search(r"^Unchanged \((\d+)\): (.*)\.$", section, re.M)
    if not (commit and audited and unchanged):
        raise Problem("the changed-parts section is missing a commit or its unchanged list")
    names = unchanged.group(2).split(", ")
    if len(names) != int(unchanged.group(1)):
        raise Problem("unchanged list says %s, names %d" % (unchanged.group(1), len(names)))
    table = section[:unchanged.start()]
    return {"date": first_date(section.split("\n", 1)[0]), "commit": commit.group(1),
            "audited": list(audited.groups()), "unchanged": names,
            "changed": [row for row in re.findall(r"^\| ([a-z0-9-]+) \|", table, re.M)]}


def differences(old, new):
    """What --check reports. The date of the ticket copy alone is not a difference."""
    found = []
    for key in sorted((set(old) | set(new)) - {"lessons", "tickets_as_of"}):
        a, b = old.get(key), new.get(key)
        if a == b:
            continue
        if isinstance(a, dict) and isinstance(b, dict):  # name the round, not only "rounds"
            found += ["%s %s: %s -> %s" % (key, name, a.get(name), b.get(name))
                      for name in sorted(set(a) | set(b)) if a.get(name) != b.get(name)]
        else:
            found.append("%s: %s -> %s" % (key, a, b))
    before = {row["id"]: row for row in old.get("lessons", [])}
    after = {row["id"]: row for row in new.get("lessons", [])}
    for lesson in sorted(set(before) | set(after)):
        a, b = before.get(lesson), after.get(lesson)
        if a is None or b is None:
            found.append("lesson %s: %s" % (lesson, "missing from the file" if a is None else "no longer built"))
            continue
        for field in sorted(set(a) | set(b)):
            if a.get(field) != b.get(field):
                found.append("lesson %s: %s %s -> %s" % (lesson, field, a.get(field), b.get(field)))
    return found


def require(condition, message):
    if not condition:
        raise Problem(message)


def read(root, path):
    return (root / path).read_text(encoding="utf-8")


def report_head(root, path):
    """(date, commit) from the first eight lines of a report."""
    head = "\n".join(read(root, path).split("\n")[:8])
    date = first_date(head)
    if not date:  # a few reports state no date: use the day the file was first written
        date = git(root, "log", "--diff-filter=A", "--format=%as", "--reverse", "--", path).stdout.split("\n")[0]
    commit = re.search(r"\b[0-9a-f]{40}\b", head)
    require(date and commit, "%s: no date or no commit in its first lines" % path)
    return date, commit.group(0), head


def names(text, lesson):
    return re.search(r"(?<![a-z0-9-])%s(?![a-z0-9-])" % re.escape(lesson), text) is not None


def commit_time(root, commit):
    result = git(root, "show", "-s", "--format=%ct", commit + "^{commit}")
    require(result.returncode == 0, "commit %s is not in this clone (fetch full history)" % commit)
    return int(result.stdout)


def historical_rounds(root, assignments, records):
    """Rounds 1 to 12: one report for 20 lessons, then a second review and a changed-parts check."""
    lessons, tickets = {}, {}
    for report in sorted(set(assignments.values())):
        number = int(re.search(r"batch-(\d\d)\.md$", report).group(1))
        ids = sorted(k for k, v in assignments.items() if v == report)
        require(len(ids) == 20, "%s: %d lessons, expected 20" % (report, len(ids)))
        text = read(root, report)
        date, commit, _ = report_head(root, report)
        reviewed = review_sections(text)
        require(sorted(reviewed) == ids, "%s: the second reviews do not name exactly its 20 lessons" % report)
        cert = changed_parts(text)
        require(sorted(cert["changed"] + cert["unchanged"]) == ids,
                "%s: the changed-parts lists do not split its 20 lessons" % report)
        passed = max(d for d, _ in reviewed.values())
        for heading in re.findall(r"^## (.*)$", text, re.M):
            dated = ISO.search(heading)
            require(not dated or dated.group(0) <= passed or heading.startswith(("Certification", "Independent review")),
                    "%s: unknown section after the second review: %s" % (report, heading))
        tickets[number] = sorted({n for _, n in reviewed.values()})
        order = list(reviewed)  # teaching order, as "lessons 1 to 10" and "11 to 20" count
        for lesson in ids:
            require(names(text.split("\n## Independent review")[0], lesson), "%s does not name %s" % (report, lesson))
            if lesson in cert["unchanged"]:
                audited = cert["audited"][order.index(lesson) // 10]
                require(not changed(root, audited, lesson, cert["commit"]),
                        "%s: %s is listed unchanged but differs" % (report, lesson))
            lessons[lesson] = {"round": number, "report": report, "first_audit": date, "audit_commit": commit,
                               "checks": [], "full": [], "pins": [cert["commit"]],
                               "dec22": "changed" if lesson in cert["changed"] else "unchanged"}
            if lesson in cert["changed"]:
                lessons[lesson]["checks"].append((cert["date"], None))
            extra = "docs/audits/stops/%s.md" % lesson
            if (root / extra).is_file():
                checks, lessons[lesson]["full"] = round_report(
                    lesson, extra, read(root, extra), records[lesson]["kind"])
                lessons[lesson]["checks"] += checks
    return lessons, tickets


def added_review(root, lesson, report, text, record):
    """(review date, later checks, review commits) of a lesson outside the rounds.

    All empty until the record is reviewed, so nothing here claims a review early.
    """
    checks = later_checks(PASSED.sub("", text), report)
    if record != "reviewed":
        return None, [], []
    reviews = PASSED.findall(text)
    require(reviews, "%s: %s is reviewed in coverage.json but has no heading "
            "'## Independent review, <date>, revision <commit>'" % (report, lesson))
    return max(day for day, _ in reviews), checks, [commit for _, commit in reviews]


def later_rounds(root, ids, records):
    """One report per lesson: rounds 13 to 22, and the lessons added after them."""
    lessons = {}
    for lesson in ids:
        report = "docs/audits/stops/%s.md" % lesson
        require((root / report).is_file(), "%s: no audit file %s" % (lesson, report))
        text = read(root, report)
        date, commit, head = report_head(root, report)
        require(names(text, lesson), "%s does not name %s" % (report, lesson))
        found = ROUND.search(head)
        row = {"round": None, "report": report, "first_audit": date, "audit_commit": commit, "dec22": None}
        if found:
            row["round"] = int(found.group(1)) - FIRST_BATCH_TICKET if found.group(1) else int(found.group(2))
            row["checks"], row["full"] = round_report(lesson, report, text, records[lesson]["kind"])
            row["pins"] = []
        else:
            held = git(root, "cat-file", "-e", "%s:src/content/stops/%s.mdx" % (commit, lesson))
            require(held.returncode == 0,
                    "%s: commit %s in its first lines does not hold the lesson" % (report, commit))
            row["passed"], row["checks"], row["pins"] = added_review(
                root, lesson, report, text, records[lesson]["kind"])
        lessons[lesson] = row
    for number in range(13, ROUNDS + 1):
        count = sum(row["round"] == number for row in lessons.values())
        require(count == 10, "round %d has %d lessons, expected 10" % (number, count))
    return lessons


def round_reviews(facts, tickets):
    """A round passed when its last ticket passed; sent back if any of them failed first."""
    for number in tickets:
        require(str(number) in facts, "no stored review facts for ticket #%d: run with --tickets" % number)
    return (max(facts[str(n)]["passed"] for n in tickets),
            any(facts[str(n)]["sent_back"] for n in tickets))


def log_row(root, lesson, row, record, rounds, facts):
    """One line of log.json."""
    number, full = row["round"], row.get("full", [])
    passed = rounds[str(number)]["passed"] if number else row["passed"]
    read_again = max((date for date, _ in full), default=None)
    dates = [date for date, _ in row["checks"]]
    latest = max([passed] + dates + [date for date, _ in full]) if passed else None
    pins = row["pins"] + [commit for _, commit in row["checks"] + full if commit]
    if record["kind"] == "reviewed":
        pins.append(record["revision"])
    if number and number > 12 and facts[str(rounds[str(number)]["tickets"][0])]["version"]:
        pins.append(facts[str(rounds[str(number)]["tickets"][0])]["version"])
    pin = max(pins, key=lambda commit: commit_time(root, commit)) if pins else None
    line = {
        "id": lesson, "round": number, "record": record["kind"], "report": row["report"],
        "first_audit": row["first_audit"], "audit_commit": row["audit_commit"],
        "latest_check": latest,
        "latest_kind": None if not passed else
                       "second_read" if latest == read_again else
                       "changed_parts" if latest > passed else
                       "lesson_review" if not number else
                       "second_read" if number <= 12 else "round_review",
        "dec22": row["dec22"], "checked_commit": pin,
        "changed_after_audit": changed(root, row["audit_commit"], lesson),
        "changed_since_check": changed(root, pin, lesson) if pin else None,
    }
    if full:  # only on such lessons, so every other line stays as it was
        # follow_up: a fix check after the round passed, which the full read must not hide
        line["full_read"] = read_again
        line["follow_up"] = max((date for date in dates if date > passed), default=None)
    return line


def reading_links(root):
    rows = [json.loads(line) for line in read(root, "docs/audits/reader-links-9.jsonl").splitlines()]
    require(all(row["http"] == 200 for row in rows), "a reading link did not answer HTTP 200")
    return {"uses": len(rows), "pages": len({row["url"].split("#")[0] for row in rows}),
            "first": min(row["date"] for row in rows), "last": max(row["date"] for row in rows)}


def access_limits(root):
    section = read(root, "docs/references.md").split("\n## Known access limits\n", 1)
    require(len(section) == 2, "docs/references.md has no Known access limits section")
    return len(re.findall(r"^\| https?://", section[1].split("\n## ")[0], re.M))


def build(root, source):
    """The whole log. `source` is the ticket part: ticket facts and open ticket numbers."""
    coverage = json.loads(read(root, "docs/audits/coverage.json"))
    records = {row["id"]: row for row in coverage["records"]}
    built = {path.stem for path in (root / "src/content/stops").glob("*.mdx")}
    require(set(records) == built, "coverage.json and the lesson files differ: %s" % sorted(set(records) ^ built))
    historical, review_tickets = historical_rounds(root, coverage["historical_assignments"], records)
    lessons = dict(historical)
    lessons.update(later_rounds(root, sorted(built - set(historical)), records))

    facts = source["tickets"]
    rounds = {}
    for number in range(1, ROUNDS + 1):
        tickets = review_tickets.get(number) or [FIRST_BATCH_TICKET + number]
        passed, sent_back = round_reviews(facts, tickets)
        if number in review_tickets:  # the report carries the date of the second review
            passed = max(d for d, n in review_sections(read(
                root, "docs/audits/batch-%02d.md" % number)).values())
        # false only means no failed review on the round's own ticket, so count true ones
        rounds[str(number)] = {"tickets": tickets, "passed": passed, "ticket_sent_back": sent_back}
    round_reviews(facts, [CHANGED_PARTS_TICKET])

    rows = [log_row(root, lesson, lessons[lesson], records[lesson], rounds, facts)
            for lesson in sorted(lessons)]
    latest = {row["id"]: row["latest_check"] for row in rows}
    for number in range(13, ROUNDS + 1):
        report = "docs/audits/batch-%02d.md" % number
        if (root / report).is_file():  # rounds 16 and 17 have none
            batch_sections(report, read(root, report), rounds[str(number)]["passed"], latest)
    return {"rounds": rounds, "tickets": facts, "open_tickets": source["open_tickets"],
            "reading_links": reading_links(root), "access_limits": access_limits(root), "lessons": rows}


def gh(root, *args):
    result = subprocess.run(["gh", *args], cwd=root, capture_output=True, text=True)
    require(result.returncode == 0, "gh %s: %s" % (" ".join(args), result.stderr.strip()))
    return result.stdout


def fetch(root):
    """Read GitHub: the review lines of the round tickets, and which tickets are still open."""
    reports = json.loads(read(root, "docs/audits/coverage.json"))["historical_assignments"]
    numbers = [CHANGED_PARTS_TICKET] + list(range(FIRST_BATCH_TICKET + 13, FIRST_BATCH_TICKET + ROUNDS + 1))
    for report in sorted(set(reports.values())):
        numbers += [n for _, n in review_sections(read(root, report)).values()]
    tickets = {}
    for number in sorted(set(numbers)):
        out = gh(root, "api", "--paginate", "repos/{owner}/{repo}/issues/%d/comments" % number,
                 "--jq", ".[] | @json")
        tickets[str(number)] = ticket_facts(number, [json.loads(line) for line in out.split("\n") if line])
    # AGENTS.md: what cannot be solved yet stays open in one blocked, low-priority ticket
    unsolved = json.loads(gh(root, "issue", "list", "--state", "open", "--label", "type:research",
                             "--label", "status:blocked", "--label", "priority:p3", "--json", "number"))
    screen_reader = json.loads(gh(root, "issue", "view", str(SCREEN_READER_TICKET), "--json", "state"))
    require(screen_reader["state"] == "OPEN", "ticket #%d closed: update the open items" % SCREEN_READER_TICKET)
    return {"tickets": tickets,
            "open_tickets": sorted([row["number"] for row in unsolved] + [SCREEN_READER_TICKET])}


def render(log):
    """One lesson per line, so branches that touch different lessons merge cleanly."""
    def compact(value):
        return json.dumps(value, ensure_ascii=False, separators=(", ", ": "))

    lines = ["{"]
    for key, value in log.items():
        if key == "lessons":
            continue
        if key in ("rounds", "tickets"):
            body = ",\n".join('    "%s": %s' % (name, compact(item)) for name, item in value.items())
            lines.append('  "%s": {\n%s\n  },' % (key, body))
        else:
            lines.append('  "%s": %s,' % (key, compact(value)))
    lines.append('  "lessons": [\n%s\n  ]' % ",\n".join("    " + compact(row) for row in log["lessons"]))
    lines.append("}")
    return "\n".join(lines) + "\n"


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--write", action="store_true", help="rewrite %s" % LOG)
    parser.add_argument("--check", action="store_true", help="fail if the file differs (default)")
    parser.add_argument("--tickets", action="store_true", help="read GitHub again")
    args = parser.parse_args(argv)
    path = ROOT / LOG
    try:
        old = json.loads(path.read_text(encoding="utf-8")) if path.is_file() else None
        require(old or (args.write and args.tickets), "no %s yet: run with --write --tickets" % LOG)
        if args.tickets:
            source = fetch(ROOT)
            as_of = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        else:
            source, as_of = old, old["tickets_as_of"]
        new = {"tickets_as_of": as_of, **build(ROOT, source)}
        if args.write:
            path.write_text(render(new), encoding="utf-8")
            print("wrote %s: %d lessons" % (LOG, len(new["lessons"])))
            return 0
        found = differences(old, new)
        for line in found:
            print(line)
        print("%s: %d differences" % (LOG, len(found)))
        if found:
            print("Each line reads: in %s -> in its sources. To refresh, run "
                  "`python3 -B scripts/audit_log.py --write`, read the diff and commit it." % LOG)
        return 1 if found else 0
    except Problem as error:
        print("audit log: %s" % error, file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
