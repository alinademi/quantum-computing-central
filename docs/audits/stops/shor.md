# shor: claim records for changed claims

The lesson's audit of record is [batch 08](../batch-08.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Finish the example": `src/components/tools/FinishExample.astro`, `src/lib/learn/shor.ts`, and one tag in `src/content/stops/shor.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| shor-r01 | For even r and x = a^(r/2) with x not −1 mod N, gcd(x − 1, N) and gcd(x + 1, N) are factors | PROVEN | r is the order, so x ≢ 1 and x² ≡ 1. N divides (x − 1)(x + 1). If it divides neither bracket, neither gcd is N. A gcd of 1 would make N divide the other bracket. So both are proper factors. Here N = pq, so the two differ |
| shor-r02 | The rounds (15, 7), (35, 8), (39, 5) and (55, 12) have r = 4 and factors 3 and 5, 7 and 5, 3 and 13, 11 and 5 | PROVEN | Direct arithmetic, repeated in the test |
| shor-r03 | From round 2 on, neither x − 1 nor x + 1 divides N | PROVEN | x = 29, 25, 34 for N = 35, 39, 55. None of 28, 30, 24, 26, 33, 35 divides its N |
| shor-r04 | For (65, 8): x = 64 = −1 mod 65, the gcds are 1 and 65, 65 = 5 × 13, and another a can work | PROVEN | 8² = 64. gcd(63, 65) = 1. The test finds another a with x not ±1 |
| shor-r05 | Each hint about a typed number: not 1 mod N, a smaller power works, not a remainder, does not divide N | PROVEN | With order r, a^v ≡ 1 exactly when r divides v. The remainder mod N lies from 0 to N − 1. The divisors of pq are 1, p, q and pq |

`src/lib/learn/shor.test.ts` computes each order, x and gcd on its own and checks each message. `src/lib/learn/blanks.ts` picks the message and accepts a right answer before any hint.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Renkl, Atkinson, Maier 2000, [CogSci 22, tables 1 and 2](https://escholarship.org/content/qt81b9j9hs/qt81b9j9hs.pdf): fading worked steps helped near transfer (n = 35 and n = 54). It did not help far transfer. Body read on 2026-12-24, SHA-256 `eab9b40b5509aa4132f3b1a7ca27f030c2b6796202bfcfe3c560a402641aec3c`, not committed.
