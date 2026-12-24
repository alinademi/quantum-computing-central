# responsible-quantum: lesson build (#297)

[Issue #297](https://github.com/alinademi/quantum-computing-central/issues/297). Writer evidence for a new lesson. Written 2026-12-24 for commit 49aa2ed9f10e97aa5de52a3f48f864017ddf2f81. Line numbers refer to `src/content/stops/responsible-quantum.mdx` at that commit.

**Scope:** principles for fair access, privacy, security and accountability in the field. **Needs:** hype, geopolitics. The lesson reads two texts and keeps them apart. It takes no view on who follows them.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | some groups wrote principles while the technology is young, on access, privacy, security and who answers (2, 3, 19) | summary | SOURCE-VERIFIED | WEF pp. 3 and 5; OECD official page | - |
| C2 | neither text is a law; OECD says Recommendations are not legally binding (3, 6, 21, 93) | source | SOURCE-VERIFIED | OECD booklet p. 10; WEF p. 3 (a forum initiative, "to be adopted") | says nothing about other texts anywhere |
| C3 | WEF: January 2022, quantum computing only, a Forum network initiative, for adoption by many stakeholders, seven core values, nine themes (27, 75) | source | SOURCE-VERIFIED | WEF pp. 1 to 3, 5, 9 | - |
| C4 | OECD: adopted 28 May 2026, computing, communication and sensing, adherents, four principles, five more recommendations (27, 76) | source | SOURCE-VERIFIED | OECD official page ("Adopted on: 28/05/2026", "In force", OECD/LEGAL/0508) | - |
| C5 | access: WEF fair sharing and public cloud access as one idea; OECD wide sharing and economic and security concerns (31, 32) | source | SOURCE-VERIFIED | WEF p. 16; OECD principle 1.2 | - |
| C6 | privacy: WEF on exposed data and later decryption; OECD on unlawful surveillance (36, 37) | source | SOURCE-VERIFIED | WEF p. 26; OECD principle 1.1(b)(i) | - |
| C7 | security: WEF priority for quantum-resistant protection and standards bodies; OECD resilient infrastructure and post-quantum standards (41, 42) | source | SOURCE-VERIFIED | WEF p. 25; OECD principle 1.1(b)(ii) | - |
| C8 | accountability: WEF core value; OECD principle 1.4 (46, 47) | source | SOURCE-VERIFIED | WEF p. 9; OECD principle 1.4(a) and (c) | - |
| C9 | three rules and their results for 100 hours and requests 10, 40, 150 (49 to 63) | math on invented numbers | PROVEN | P1, P2, tests 1 and 3 | the numbers are invented and the page says so |
| C10 | the access passages linked give no formula; two rules agree when every group asks for at least a third (65) | source and math | SOURCE-VERIFIED and PROVEN | WEF pp. 15 and 16, OECD 1.2; P3, test 2 | limited to the linked passages |
| C11 | governments control the export of some quantum computers (67) | cross-reference | SOURCE-VERIFIED | the geopolitics lesson (export control texts) | - |
| C12 | where the four topics sit in each text (82 to 87) | source | SOURCE-VERIFIED | WEF pp. 9, 15, 24, 25; OECD 1.1, 1.2, 1.4(b) | - |
| C13 | definitions of actors and stakeholders (91) | definition | SOURCE-VERIFIED | OECD official page, II | - |
| C14 | political commitment, adherents do their best; report within five years (93) | source | SOURCE-VERIFIED | OECD booklet p. 10; part VIII(c) | - |
| C15 | myth, guess and lab labels (4 to 6, 99) | summary | SOURCE-VERIFIED and PROVEN | C2; guess from `smallestFirst` | - |

## Proofs

Hours $H \ge 0$, requests $r_1, \dots, r_n \ge 0$, $R = \sum r_i$.

- **P1** (in proportion). If $R > H$ each group gets $H r_i / R$. Since $H/R < 1$, this is at most $r_i$, and the sum is $H$. If $R \le H$ each gets $r_i$, and the sum is $R$. So nobody gets more than asked and the total is $\min(H, R)$.
- **P2** (smallest first). Order the requests from small to large. At each step a group gets $\min(r_i, \text{left}/\text{groups left})$, so it never gets more than asked and never more than what is left. If every group gets its request, the total is $R$, and it cannot exceed $H$. Otherwise take the first group that gets $L = \text{left}/\text{groups left} < r_i$. Every later group asks for at least $r_i > L$, and its equal split of what is left is again $L$. So the later groups get $L$ each and use up what is left: the total is $H$. In both cases the total is $\min(H, R)$. Earlier groups asked for no more than $L$, so each group gets $\min(r_i, L)$.
- **P3.** If every $r_i \ge H/n$, the first group gets $H/n$, and by the same step every later group gets $H/n$. That is the equal share.

## Which OECD copy was read

The official page `legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0508` shows its text only with scripts. It was read in a browser on 2026-12-24: title, number, "Adopted on: 28/05/2026", "In force", parts I to III and part IV up to 2.4. The reader links go there. Page numbers above, part VIII and the "not legally binding" line come from the OECD booklet, read as a copy attached to an Austrian government paper (`bundeskanzleramt.gv.at`, file `62_5_beilage_6_nb.pdf`): it carries the OECD imprint and number, states adoption on 28 May 2026, and is not marked as a draft. Where both were read, the wording matched.

## Source errors and errata

- None found in the passages read. Corrections to either text were not searched for.

## Registry changes

- Added `wef-2022-governance` and `oecd-2026-quantum`, each with a Learn more pick.
- Learn more: removed the `schmidt-2025-resqt` pick (limit of three; not read). Kept `kop-2023-responsible` (title checked in the PDF).
- Removed the "Could not verify" row for the WEF text. `www3.weforum.org` served the PDF to a plain request on 2026-12-24.
- `docs/curriculum.md`: added the OECD Recommendation to the sources.

## Source manifest

Downloaded 2026-12-24 with curl, client name `reference-check/1.0`, logged out.

| Source | Bytes | SHA-256 | Pages used |
|---|---|---|---|
| WEF, Quantum Computing Governance Principles, January 2022 | 5632261 | dc03fa92a765ff5601cd8ba511533ae5d1f58167df06f8c72d21ad200b1046b5 | 1 to 3, 5, 7, 9, 15, 16, 24 to 26 |
| OECD/LEGAL/0508, booklet copy | 661614 | bc3b5668207f65e1621c1c92b64680c1cc13b96f20931e4341ab30c62c5887ef | 1 to 3, 6, 7, 10, part VIII |
| arXiv:2303.16671 (listed reading only) | 700974 | 11aae298a5b4a592fe1b3bb50f01fea0076a21d97ce7115edc9bbd728efb40fd | 1 |

Not checked: the rest of the WEF text, live links, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#297](https://github.com/alinademi/quantum-computing-central/issues/297).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
