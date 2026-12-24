# decoy-states: lesson build (#308)

[Issue #308](https://github.com/alinademi/quantum-computing-central/issues/308). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2d6b933cd2b17d492eff518ccdca3da82e438450. Line numbers refer to `src/content/stops/decoy-states.mdx` at that commit.

**Scope:** Send pulses of a few set strengths, picked at random, to limit what a photon-number-splitting attack on a weak laser can gain.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ds-01 | Alice picks the strength of each pulse at random; comparing click rates bounds what single photons did; only those make key (lines 2-3, 16-22, 30) | Method | SOURCE-VERIFIED; PROVEN | Lo, Ma, Chen v4 p. 2; Hwang v5 p. 1; P1-P3 | none |
| ds-02 | A weak laser pulse with a random phase holds n photons with the Poisson chance (lines 28, 47) | Theorem | PROVEN (P1) | P1 | none |
| ds-03 | The splitting spy keeps one photon and passes the rest over a better line; she need not add errors (lines 5-6, 18, 28) | Attack in a model | SOURCE-VERIFIED; PROVEN in the model (P4) | Hwang v5 p. 1; Wang v5 p. 2; P4 | the errors of the model come from Bob side and alignment, which she does not touch |
| ds-04 | Signal and decoy pulses differ only in photon-number mix, so Y_n and e_n are the same for every strength (lines 30, 47-51) | Assumption | SOURCE-VERIFIED (stated as an assumption) | Lo, Ma, Chen v4 p. 2, eqs. 4-5 | said on the page as an assumption |
| ds-05 | Hwang put the idea forward in a preprint of 2002, with stronger multi-photon decoys; Lo, Ma and Chen, and Wang, gave general methods in preprints of 2004 (line 32) | History | SOURCE-VERIFIED | arXiv stamps: Hwang v1 24 Nov 2002, LMC v1 31 Oct 2004, Wang v1 11 Oct 2004 | no claim of who was first |
| ds-06 | Worked example at 50 km: signal 0.00192, weak 0.000202 and 0.000026, floor 0.00395 and 0, key 0.00021 and none (lines 34-39) | Model output | PROVEN under the model; test | test; inputs from Ma v5 p. 7, Table 1 | numbers of one older experiment; said |
| ds-07 | At very short distances her changes are small and the weak clicks can go up; safety rests on counting single photons only (lines 41) | Model output | PROVEN in the model; test | test at 10 km (+6%); P2 | none |
| ds-08 | Bounds Y1 and e1 from signal, weak and empty pulses (lines 53-60) | Theorem | PROVEN (P2, P3); SOURCE-VERIFIED | P2, P3; test with 300 random channels; Ma v5 pp. 12-13, eqs. 34, 37 | none |
| ds-09 | Key rate of Lo, Ma and Chen, eq. 11, runs of unlimited length (line 62) | Reported theorem | SOURCE-VERIFIED | LMC v4 p. 3, eq. 11; same statement in the practice lesson | used, not proved; said |
| ds-10 | 140.55 km with the two decoys, 142.05 km with exact single-photon numbers; 6 billion pulses, about 125 km (line 64) | Reported computation | SOURCE-VERIFIED; test | Ma v5 pp. 16, 23; test gets 140.62 and 142.01; reason of the difference from the printed 140.55 km not known | the 125 km is their simulation, not ours |
| ds-11 | Zhao and others, preprint of 2005: one weak strength added to a commercial system, 15 km of fiber (line 66) | Experiment | SOURCE-VERIFIED | Zhao v4 pp. 1, 3-4 | no rate given |
| ds-12 | Decoys deal with photon number; source leaks and detector steering are separate (line 68) | Limit | SOURCE-VERIFIED | qkd-hacking lesson, audited with its own build | none |
| ds-13 | Lab rows, lab text and guess (lines 72-75) | Model output | PROVEN under the model; tests | tests run every control at both ends | other spies not played; said |

## Proofs

**P1.** A coherent state is |a> = e^(-|a|^2/2) sum a^n/sqrt(n!) |n>. With a = sqrt(mu) e^(it), the average over t of |a><a| keeps only the terms n = m, since the average of e^(i(n-m)t) is 0 for n not m. What is left is sum e^(-mu) mu^n/n! |n><n|.

**P2.** Write A = Q_nu e^nu - Q_mu e^mu nu^2/mu^2. From Q_x e^x = sum Y_n x^n/n!,
A = Y_0 (1 - nu^2/mu^2) + Y_1 (nu - nu^2/mu) + sum over n >= 2 of Y_n (nu^n - nu^2 mu^(n-2))/n!.
For n >= 2 and 0 < nu < mu, nu^n - nu^2 mu^(n-2) = nu^2 (nu^(n-2) - mu^(n-2)) <= 0 and Y_n >= 0. So A <= Y_0 (mu^2 - nu^2)/mu^2 + Y_1 nu (mu - nu)/mu. Solve for Y_1: Y_1 >= mu/(mu nu - nu^2) [A - Y_0 (mu^2 - nu^2)/mu^2].

**P3.** E_nu Q_nu e^nu = e_0 Y_0 + e_1 Y_1 nu + terms that are zero or more, with e_0 = 1/2. So e_1 Y_1 <= (E_nu Q_nu e^nu - Y_0/2)/nu. Dividing by the lower bound of Y_1, which is at most Y_1, keeps the inequality.

**P4.** The spy of the lab measures the photon number, which does not disturb a pulse of the mix of P1. From n >= 2 photons she keeps one and sends n-1 over a line with no loss; Bob's side still sees each with chance eta_B, so a forwarded pulse clicks with chance 1-(1-eta_B)^(n-1) apart from background. She forwards a share t of them, and if t = 1 is too little, a share s of single photons, chosen so that the sum over the Poisson mix at 0.48 equals that of the honest fiber. The signal click rate is then unchanged by construction. If even s = 1 is too little she cannot do it.

## Source errors and errata

None found.

## Registry changes

Proposed: add hwang-2003-decoy, wang-2005-decoy, zhao-2006-decoy (journal records checked at Crossref). Picks: Lo, Ma, Chen p. 2; Ma and others p. 12 (replaces the Pirandola pick); Xu and others p. 31. Curriculum line changed as approved.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| hwang-2003-decoy | https://arxiv.org/pdf/quant-ph/0211153v5 | 89628 | `c10fe13615801f8521e69ef486f7281ee9dc57660d9e31ebf5c0a27ae58a9814` | 1 |
| lo-2005-decoy | https://arxiv.org/pdf/quant-ph/0411004v4 | 137910 | `3c616c5ddb918369ba278721e0d4b429ab110ed46248570e95280b269ef73620` | 2-3 |
| wang-2005-decoy | https://arxiv.org/pdf/quant-ph/0410075v5 | 142139 | `0c284f125addaa70ade291df885513d89a2143f45cf3055cca01b26e2e09cb11` | 1-2 |
| ma-2005-practical | https://arxiv.org/pdf/quant-ph/0503005v5 | 376867 | `751559e724770c6e28d424279c7b8761e436a57f26ec1dc030bb58c592d0a740` | 5-7, 12-14, 16, 23 |
| zhao-2006-decoy | https://arxiv.org/pdf/quant-ph/0503192v4 | 132923 | `0e32b75f83c4b1ac44a1a375be4e666c03dc0149d292f291e88fbd9c1a377f05` | 1, 3-4 |
| xu-2020-realistic | https://arxiv.org/pdf/1903.09051v3 | 9558609 | `acff52e806a3203c52c109ab06d06c4a863daa35fd7ce55175c2b0dde11f1175` | 31 |

**Not checked:** the journal versions; the security proof behind the rate; no real device; screen readers (#587).

**Join:** Needs qkd-hacking (on main). qkd and qkd-hacking could link `/learn/decoy-states/` (not edited here). Coverage ID and lesson counts are left to the join.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#308](https://github.com/alinademi/quantum-computing-central/issues/308).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
