# anyons: lesson build (#145)

[Issue #145](https://github.com/alinademi/quantum-algos/issues/145). Writer evidence for a new lesson. Audited 2026-12-24 at commit 184fd090ab91e6ef4f57bafb9e7cfcc6c0625334. Line numbers refer to `src/content/stops/anyons.mdx` at that commit. Sim `src/lib/sims/anyons.ts`, tests `anyons.test.ts`.

**Scope:** particle-like patterns in flat systems that are neither bosons nor fermions; swapping the non-abelian kind can act as a gate on information that no single one holds. **Needs:** entanglement, phase (built).

**Model:** ideal abelian anyons of one kind, exchange angle θ. One goes counterclockwise around n of the same kind, inside an ideal two-path interferometer with every other phase set to zero.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| an-01 | Bosons keep the sign, fermions change it; two swaps amount to one full loop (26) | Theorem | SOURCE-VERIFIED | Nayak and others, Section II.A.1, PDF p. 3 | none |
| an-02 | In two dimensions a swap may multiply by any phase e^(iθ); such particles are anyons (3, 28) | Theorem | SOURCE-VERIFIED | Nayak and others, Section II.A.1, PDF pp. 3-4 | none |
| an-03 | One wave function and one factor c per swap: in three dimensions c = ±1 (38) | Theorem | PROVEN | P1 | The assumption is in the same sentence |
| an-04 | Braid group is infinite; one-number representations are abelian, matrix ones can be non-abelian (38) | Theorem | SOURCE-VERIFIED | Nayak and others, Section II.A.1, PDF p. 4 | "Can": commuting matrices stay abelian |
| an-05 | Non-abelian: states of equal energy, a swap mixes them, order can matter, no single anyon holds the state (3, 30) | Theorem and method | SOURCE-VERIFIED | Nayak and others, Section II.A.1, PDF pp. 4-5 | Ideal case, said so on the page |
| an-06 | Toric code: a loop of one kind around the other gives −1, around its own kind nothing; Kitaev proposed computing by braiding non-abelian anyons in a more general model (40) | Theorem and history | SOURCE-VERIFIED | Kitaev, introduction (PDF p. 2) and Section 2 (PDF p. 7) | none |
| an-07 | Nakamura and others: ν = 1/3 interferometer, phase jumps consistent with a loop phase of 2π/3 (44) | Experiment | SOURCE-VERIFIED | Abstract and PDF pp. 1-2 | What it does not show is on the page |
| an-08 | Bartolomei and others: collisions at a splitter, current noise read through a theory model, swap phase π/3 (45) | Experiment | SOURCE-VERIFIED | Abstract and PDF pp. 1-2 | Model use said on the page |
| an-09 | Google 2023: gates make and move defects that braid like non-abelian anyons up to an overall phase; no topological protection without added error correction (46) | Experiment | SOURCE-VERIFIED | Abstract, PDF p. 1 and p. 4 | A state made by gates |
| an-10 | Iqbal and others 2024: 27 ions, non-abelian order by gates, measurement and result-dependent fixes; anyons moved along three paths linked only as a trio (Borromean rings) and read by interference; 15% of runs thrown out on average; not stabilized during the run (47) | Experiment | SOURCE-VERIFIED | Abstract (PDF p. 1), PDF p. 4 (discard), outlook (PDF p. 6) | A state made by gates and measurement |
| an-11 | Kid picture and its break; myth (5, 6, 16-20) | Picture | PROVEN and SOURCE-VERIFIED | P1, P2; an-07 to an-10 for what has been seen | "So far" kept |
| an-12 | Worked example, lab rows, Guess, badges and not-shown list (32, 51-53) | Model output | PROVEN | P2; tests `anyons.test.ts` | Shape claim only for the statistics phase |

## Proofs

**P1.** Let one swap multiply the wave function by one number c. Two swaps in the same direction move one particle around the other, and multiply by c². In three dimensions that loop can be shrunk to nothing without meeting the other particle, so it is the same motion as not moving, and c² = 1. So c = ±1. With several states of equal energy, c is replaced by a matrix and this argument needs more; the page does not make that case.

**P2.** A loop around n particles of the same kind is, for the phase, n full loops of one around another, or 2n swaps: e^(2inθ). For θ = 0 or π this is 1. For θ = π/3 it is e^(2πin/3): 0°, 120°, 240°, 0° for n = 0 to 3. A balanced two-path interferometer with relative phase φ has output chance |1 + e^(iφ)|²/4 = (1 + cos φ)/2: 100%, 25%, 25%, 100%.

## Left out

Majorana claims. The topological-model lesson does not cover them; the curriculum gives them to the unbuilt lesson "Topological qubits and Majoranas" (`topological`). Nothing here depends on them.

## Source errors and errata

- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/RevModPhys.80.1083, 10.1016/S0003-4916(02)00018-0, 10.1038/s41567-020-1019-1, 10.1126/science.aaz5601, 10.1038/s41586-023-05954-4 and 10.1038/s41586-023-06934-4 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. The published texts were not read, only the arXiv versions.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| nayak-2008-anyons | https://arxiv.org/pdf/0707.1889 | arXiv v2 | 200, 1608725 | `9e912c51f931a98715965333b1cb3b064cbde521dc2d921da2814cbba55e00ff` | Title and authors | Section II.A.1, PDF pp. 3-5 |
| kitaev-2003-anyons | https://arxiv.org/pdf/quant-ph/9707021 | arXiv v1 | 200, 330438 | `095171071c8735471da47b929da4d2623d847dff9873d40930cdc169b96cb514` | Title and author | Introduction, start of Section 1, Section 2 |
| nakamura-2020-braiding | https://arxiv.org/pdf/2006.14115 | arXiv v1 | 200, 2779156 | `d75ca19df8741e896d18a6ed82dd21f4b6484ce97420336ac8902c2fcd43e660` | Title and authors | PDF pp. 1-4 |
| bartolomei-2020-collisions | https://arxiv.org/pdf/2006.13157 | arXiv v1 | 200, 3338915 | `1518cd85d8ae69f812b45a148f571b4a0d6c9a58caf33d3542322f1da7e54fba` | Title and authors | PDF pp. 1-2 |
| andersen-2023-braiding | https://arxiv.org/pdf/2210.10255 | arXiv v2 | 200, 15188529 | `f64869c5bf9f7e77eaa5022a056943381fc332b5af527d409502433fbce2a017` | Title and authors | PDF pp. 1, 4 |
| iqbal-2024-nonabelian | https://arxiv.org/pdf/2305.03766 | arXiv v2 | 200, 5703272 | `87348ee1e7659c140a2f1005a7037a19ddbf65bba146717f8a4778e7830f946b` | Title and authors | PDF pp. 1-6 |

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#145](https://github.com/alinademi/quantum-algos/issues/145).
