# openqasm: lesson build (#156)

[Issue #156](https://github.com/alinademi/quantum-algos/issues/156). Writer evidence for a new lesson. Audited 2026-12-24 at commit a0284f39f30d9f944b522be51eeac7f9e22c76f4. Line numbers refer to `src/content/stops/openqasm.mdx` at that commit. Sim `src/lib/sims/openqasm.ts`, tests `openqasm.test.ts`.

**Scope:** the text format for circuits; version 3 adds richer classical control, timing and pulse hooks. **Needs:** circuits, circuit-languages (both built).

**Model:** our own reader for a ten-line program: version, include, `qubit[n] q`, `bit[n] c`, reset before the first gate, h, x, z, cx, `c[i] = measure q[j]`, and one gate after `if (c[i] == 0|1)`. It works out every measurement branch exactly. It is not an OpenQASM parser.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| oq-01 | OpenQASM is a text language for circuits (3, 16) | Definition | SOURCE-VERIFIED | Cross and others 2017, Section 2; 3.1 index | none |
| oq-02 | Version 3 adds blocks and loops on measured values, timing instructions, pulse definitions (3, 18, 39, 55, 57) | Description | SOURCE-VERIFIED | 3.1 classical, timing, pulses; 2022, Section 3 | none |
| oq-03 | OpenQASM 2 had an if on a whole register: `if(creg==int) qop;` runs one quantum instruction (5, 6, 55) | History | SOURCE-VERIFIED | 2017, Section 2, PDF pp. 7 and 9 | Gates, measure and reset may follow it |
| oq-04 | What lines of the program do; `stdgates.inc` supplies h, x, cx (28-35) | Definition | SOURCE-VERIFIED | 3.1 comments, gates, instructions; stdgates.inc | none |
| oq-05 | c[1] reads 0 every time; c[0] is a fair coin (37) | Calculation | PROVEN | P1; tests | none |
| oq-06 | 3.1 released 15 May 2024; the live text is ahead of it (47) | Date | SOURCE-VERIFIED | Release tag; the live contents list a section 3.1 lacks | none |
| oq-07 | The version line may be left out; our reader asks for it (49) | Definition | SOURCE-VERIFIED | 3.1 comments ("may optionally be"); test | none |
| oq-08 | Only U and gphase are built in; gates are declared before use and cannot call themselves; U's phase convention has changed (51) | Definition | SOURCE-VERIFIED | 3.1 gates, whole page and footnote 1 | none |
| oq-09 | Version 3 qubits start undefined, unset classical values are undefined; version 2 started both at 0 (31, 53) | Definition | SOURCE-VERIFIED | 3.1 types; 2017, Section 2, PDF p. 4 | The lab refuses a gate before reset |
| oq-10 | measure reads in the 0/1 basis and the qubit can be used again; if/else, for, while, switch (55) | Definition | SOURCE-VERIFIED | 3.1 instructions and classical | none |
| oq-11 | delay, duration, stretch, box; defcal for named or any qubits with a chosen grammar; support is optional (57) | Definition | SOURCE-VERIFIED | 3.1 timing and pulses; 2022, Section 5.2, PDF p. 32 | Quoted: "optional for OpenQASM compilers and target devices" |
| oq-12 | Much version 2 code means the same, qreg and creg included; some names are now keywords (59) | Compatibility | SOURCE-VERIFIED | 2022, Section 3, PDF pp. 8-9 | The same page says qreg and creg may go later |
| oq-13 | A correct program may ask for what a tool or device does not support (41) | Limit | SOURCE-VERIFIED | oq-11: defcal support is optional | none |
| oq-14 | Teleportation reads, sends the bit and acts (37) | Link | PROVEN | The built teleportation lesson | none |
| oq-15 | Kid picture and its break (16-20) | Picture | PROVEN | A measurement changes the state it reads | none |
| oq-16 | Lab rows, Guess, badges, not-read list (63-69) | Model output | PROVEN | P1, P2; tests `openqasm.test.ts` | none |

## Proofs

**P1.** reset gives |00>. h on q0 gives (|00> + |10>)/sqrt 2, cx from q0 to q1 gives (|00> + |11>)/sqrt 2. Reading q0 gives 0 or 1 with chance 1/2 and leaves |00> or |11>, so q1 equals c[0]. With `x q[1]` when c[0] is 1, |11> becomes |10>, so q1 reads 0 in both branches. With `z q[1]` instead, |11> becomes -|11>, a sign that no 0/1 reading sees, so c[1] = c[0], 1 half the time. With no if line the same. With `x q[1]` when c[0] is 0, |00> becomes |01> and |11> is left, so c[1] = 1 always.

**P2.** Each measure splits a branch into its two projections; a branch's squared length is its chance, so the chances add to 1. A gate after if is applied only to branches whose stored bit has the asked value, and is unitary, so lengths do not change.

## What goes out of date

The newest numbered specification and what the live text adds.

## Source errors and errata

- The 3.1 standard library page prints the rotations as exp(-i theta X), exp(-i theta Y), exp(-i theta Z), with cos theta and sin theta, and the rz table is not a z rotation at all. The live page and `stdgates.inc` use theta/2. The lesson uses no rotation and does not link that page.
- Errata search, 2026-12-24: Crossref `filter=updates:10.1145/3505636` returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722 | arXiv v2 | 984616 | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | Title, authors | Section 3, PDF pp. 8-11; Section 5.2, PDF p. 32 |
| cross-2017-openqasm | https://arxiv.org/pdf/1707.03429 | arXiv v2 | 398982 | `47eca259335e69e5e42bbf7d4fb96e923f1d9c6295b3911fd38a8d0b61776aed` | Title, authors | Section 2, PDF pp. 3-4, 7, 9; Section 3, PDF p. 10 |
| 3.1 index | https://openqasm.com/versions/3.1/index.html | 3.1 | 18209 | `badfb1e99919065493a78d5d4375ee6354f44ce5c90a9d0c01350b635647f0cc` | Project's own site | Contents |
| live index | https://openqasm.com/ | live | 18705 | `94c6e9f829aa8ecaaf6a45b2382e333e64af0f96480e172916b4ec6814087ed5` | Project's own site | Contents list a no-operation section that 3.1 lacks |
| 3.1 comments | https://openqasm.com/versions/3.1/language/comments.html | 3.1 | 8648 | `4789221669dcc87b34c40e27b82b9cde8212264d6636d5bb639206959793ba36` | Project's own site | Version string, included files |
| openqasm-31-spec | https://openqasm.com/versions/3.1/language/gates.html | 3.1 | 49164 | `31f369cdfd2bb00ce1de20e9eb24e7c34d887b591a882912f0db06d92d0d04f9` | Project's own site | Whole page |
| 3.1 types | https://openqasm.com/versions/3.1/language/types.html | 3.1 | 144687 | `9393265c677ad1bfdd937b7cb5f3d70c969dee94029f00403225764aff84206b` | Project's own site | Classical types, undefined values; quantum types, starting state |
| 3.1 instructions | https://openqasm.com/versions/3.1/language/insts.html | 3.1 | 13349 | `30e440a545ed308400e8cf9acdd82c07c1d84b3213b26fd111866a880290dd9a` | Project's own site | Reset, measurement |
| 3.1 classical | https://openqasm.com/versions/3.1/language/classical.html | 3.1 | 89389 | `ffab668f9009b04aa3bbc8d6ff13a83bba2f2db98fd9ed27e1bbf15f682ce882` | Project's own site | Looping and branching, switch |
| 3.1 timing | https://openqasm.com/versions/3.1/language/delays.html | 3.1 | 45188 | `9683f005126de4368ee4dbb08797e4be27856648d9778a6595b5c05bd63c7ef8` | Project's own site | Duration and stretch, delays, box |
| 3.1 pulses | https://openqasm.com/versions/3.1/language/pulses.html | 3.1 | 38744 | `331ce5754d339472d662aab096244b4af8633e5cff7452364a2010744209b3d7` | Project's own site | defcal, defcalgrammar |
| 3.1 release | https://github.com/openqasm/openqasm/releases/tag/spec/v3.1.0 | tag spec/v3.1.0 | 196239 | `14c43bd0d9f5a876a19b329d58bafa0b75d48b6a0d87394b3736931cfc98d95d` | Project's repository | Release date, 15 May 2024 (also gh api releases) |
| 3.1 stdgates.inc | https://raw.githubusercontent.com/openqasm/openqasm/spec/v3.1.0/examples/stdgates.inc | tag spec/v3.1.0 | 2413 | `b2b60afcbc0c2195bd3cb3ec0347c4c9f7447fd22efb28b36b5ab7ee721c11c0` | Project's repository | h, x, z, cx, rx, ry, rz definitions |
| 3.1 standard library | https://openqasm.com/versions/3.1/language/standard_library.html | 3.1 | 59682 | `234cbf4ad561d4847219554d03452aed4a8b3862effcd83ab1b6fb380cd9dfbf` | Project's own site | Rotation gates (see source errors) |
| live standard library | https://openqasm.com/language/standard_library.html | live | 59710 | `a3cddf67d4aa84224779f2fd04c4a06c585b414d0b41fa64dc94b99c13a7bc15` | Project's own site | Rotation gates |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#156](https://github.com/alinademi/quantum-algos/issues/156).
