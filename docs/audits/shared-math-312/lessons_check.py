"""Check lessons.md: link set against docs/curriculum.md, every quote at its line, F1/F4/F5 numbers.
Run from the repo root. Optional argument: another copy of lessons.md."""
import cmath, math, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parents[3]
ledger = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).with_name("lessons.md")
stops = root / "src/content/stops"
cur = (root / "docs/curriculum.md").read_text()
needs, math_ids, region = {}, set(), None
for line in cur.splitlines():
    if line.startswith("## "):
        region = line
    cells = [c.strip() for c in line.split("|")]
    if len(cells) > 4 and (stops / f"{cells[1]}.mdx").exists() and region != "## Lines":
        needs[cells[1]] = [n for n in re.split(r",\s*", cells[3]) if n != "-"]
        if region and "Math toolkit" in region:
            math_ids.add(cells[1])
want = {(n, t) for t, ns in needs.items() for n in ns
        if (stops / f"{n}.mdx").exists() and (t in math_ids or n in math_ids)}
got, bad, quotes = set(), [], 0
for line in ledger.read_text().splitlines():
    cells = [c.strip() for c in re.split(r"(?<!\\)\|", line)]
    if len(cells) < 10 or not cells[1].isdigit():
        continue
    src, dst = cells[2], cells[3]
    got.add((src, dst))
    for stop, cell in ((src, cells[5]), (dst, cells[6])):
        number, quote = re.fullmatch(r"(\d+): `(.*)`", cell).groups()
        quote = quote.replace("\\|", "|")
        quotes += 1
        if quote not in (stops / f"{stop}.mdx").read_text().split("\n")[int(number) - 1]:
            bad.append(f"{stop}:{number} {quote}")
# F1: conjugate-first inner product of (i,1) and (i,-1), against the unconjugated sum
u, v = (1j, 1), (1j, -1)
f1 = (sum(a.conjugate() * b for a, b in zip(u, v)), sum(a * b for a, b in zip(u, v)))
# F4: which characters of Z_12 are 1 on {0,3,6,9}
f4 = [y for y in range(12) if all(abs(cmath.exp(2j * math.pi * y * h / 12) - 1) < 1e-9 for h in (0, 3, 6, 9))]
# F5: distance from I to RZ(30 deg), minimised over global phase on a grid
d = (cmath.exp(-1j * math.pi / 12), cmath.exp(1j * math.pi / 12))
phases = [cmath.exp(2j * math.pi * k / 72000) for k in range(72000)]
frob = min(math.sqrt(sum(abs(1 - p * x) ** 2 for x in d)) for p in phases)
oper = min(max(abs(1 - p * x) for x in d) for p in phases)
print(f"math lessons {len(math_ids)}; links into math {sum(t in math_ids for _, t in want)}; "
      f"links out {sum(t not in math_ids for _, t in want)}; rows {len(got)}; quotes {quotes}")
print(f"links missing from ledger {sorted(want - got)}; extra {sorted(got - want)}; quotes not at line {bad}")
print(f"F1 conjugated {abs(f1[0]):.0f}, unconjugated {f1[1].real:.0f}; F4 y = {f4}; F5 Frobenius {frob:.5f}, operator {oper:.5f}")
ok = want == got and not bad and quotes == 2 * len(want) and abs(f1[0]) == 0 and f4 == [0, 4, 8]
print("OK" if ok else "FAIL")
sys.exit(0 if ok else 1)
