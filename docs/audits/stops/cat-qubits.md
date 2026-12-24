# cat-qubits: lesson build (#289)

[Issue #289](https://github.com/alinademi/quantum-computing-central/issues/289). Writer evidence for a new lesson. Written 2026-12-24 for commit 0ec89e217d28e5c20d68cdb1527b494a2165fe66. Line numbers refer to `src/content/stops/cat-qubits.mdx` at that commit.

**Scope:** a qubit stored in an oscillator as two coherent states, why one kind of flip gets rarer and the other more common, and three reports. **Needs:** circuit-qed. General bosonic codes, error-correction break-even and biased-noise codes stay with their own lessons, which are not built; the page neither links them nor uses "break-even".

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | two coherent states overlap by $e^{-2\lvert\alpha\rvert^2}$, 0.018 at 2 (29, 46) | math | PROVEN | P1, test 1 | - |
| C2 | even cat holds only even counts, odd only odd; the two are orthogonal (31) | math | PROVEN | P2, tests 1 and 3 | - |
| C3 | table of photon chances at 2 (39 to 42) | math | PROVEN | P2; computed by `counts(2, ...)` | - |
| C4 | one lost photon turns even into odd and odd into even, a phase flip (21, 46, guess) | math | PROVEN | P3, test 4 | - |
| C5 | naming of bit and phase flip used here; Mirrahimi et al. use the cats as 0 and 1 (33) | definition, source | SOURCE-VERIFIED | arXiv:1312.2017v1, p. 5 (figure 1) and p. 8 | - |
| C6 | two-photon loss with drive holds both coherent states and their superpositions (56) | math, source | PROVEN | P4; operator as in arXiv:1907.11729v1, p. 2, eq. (1) | - |
| C7 | exact orthogonal 0 and 1 and their squared overlap with the coherent states, 0.99992 at 2 (58) | math | PROVEN | P5, test 2 | - |
| C8 | average photons $\lvert\alpha\rvert^2\tanh$ and $\coth$, 1.93 and 2.07 (60) | math | PROVEN | P6, test 3 | - |
| C9 | parity rate equation, long-run value, time constant, and rate $\kappa\lvert\alpha\rvert^2$ for large cats (62) | math under the stated model | PROVEN | P7, test 6 | - |
| C10 | a few photon operators between $\lvert\pm\alpha\rangle$ carry $e^{-2\lvert\alpha\rvert^2}$; not a rate (64 to 68) | math | PROVEN | P8, test 5 | the rate over time is not proved anywhere on the page |
| C11 | exponential suppression is expected for local, weak errors (68) | source | SOURCE-VERIFIED | arXiv:1907.11729v1, p. 2 | stated as expected, not as proved |
| C12 | two meanings of flip time: time constant, or twice it (70) | definition | SOURCE-VERIFIED | arXiv:2409.13025v2, p. 17; arXiv:2409.17556v2, p. 14, eq. (F7); arXiv:1907.11729v1, p. 4; arXiv:2307.06617v2, p. 4 (figure 3) | see E1 |
| C13 | Lescanne et al.: date, 10 mK, 3.0 µs, no code, 4.2 per photon to 3.5 (0.8 ms), 1 ms from 5, cause, linear phase-flip rate (50, 74) | dated report | SOURCE-VERIFIED | arXiv:1907.11729v1, pp. 3 to 5 | - |
| C14 | Réglade et al.: date, 10 mK, 17 µs, no code, the three pairs of times, 4.2 per photon to about 7, shares held (75 to 87) | dated report | SOURCE-VERIFIED | arXiv:2307.06617v2, pp. 3, 5, 6 | both times of a row are at the same photon number |
| C15 | ideal phase-flip time at 11.3 photons and 17 µs is about 0.75 µs; 490 ns measured (87) | math plus report | PROVEN and SOURCE-VERIFIED | P7: $17/(2 \times 11.3)$, test 6; p. 5 | the authors report a slope 25% above the lifetime figure, p. 6 |
| C16 | AWS paper hardware and idle times at 2 photons (88, 89) | dated report | SOURCE-VERIFIED | arXiv:2409.13025v2, p. 3 (figure 1) and p. 4 | - |
| C17 | 2.8 µs cycle, repetition code corrects phase flips with flags, not bit flips (90) | dated report | SOURCE-VERIFIED | arXiv:2409.13025v2, pp. 6 to 9; flags in the headline curve, figure 5 on p. 9 | - |
| C18 | 1.65% at 1.5 for five cats; 1.75% as the average of the two three-cat parts at 1; the authors' comparison; five better from 1.5 up (91) | dated report | SOURCE-VERIFIED | arXiv:2409.13025v2, p. 1, p. 8 (1.83% and 1.67% at 1), p. 9 | - |
| C19 | answer, myth, description, kid level (2 to 6, 17 to 23) | summary | SOURCE-VERIFIED | restates C1 to C13 | - |

## Proofs

Coherent state: $\lvert\alpha\rangle = e^{-\lvert\alpha\rvert^2/2}\sum_n \alpha^n/\sqrt{n!}\,\lvert n\rangle$, and $a\lvert\alpha\rangle = \alpha\lvert\alpha\rangle$. Below $x = \lvert\alpha\rvert^2$.

**P1.** $\langle\beta|\alpha\rangle = e^{-(\lvert\alpha\rvert^2+\lvert\beta\rvert^2)/2}\sum_n (\beta^*\alpha)^n/n! = e^{-(\lvert\alpha\rvert^2+\lvert\beta\rvert^2)/2+\beta^*\alpha}$. With $\beta = -\alpha$ this is $e^{-2x}$.

**P2.** The amplitude of $\lvert\alpha\rangle \pm \lvert-\alpha\rangle$ on $\lvert n\rangle$ is proportional to $\alpha^n(1 \pm (-1)^n)/\sqrt{n!}$. So the plus sign keeps only even $n$ and the minus sign only odd $n$; vectors on different $n$ are orthogonal. After normalizing, the chance of $n$ is $x^n/n!$ divided by $\sum_{\text{even}} x^n/n! = \cosh x$ or by $\sum_{\text{odd}} x^n/n! = \sinh x$.

**P3.** $a(\lvert\alpha\rangle \pm \lvert-\alpha\rangle) = \alpha(\lvert\alpha\rangle \mp \lvert-\alpha\rangle)$. So a lost photon swaps the two cats. In the other basis, $a\lvert\pm\alpha\rangle = \pm\alpha\lvert\pm\alpha\rangle$: it puts a sign between 0 and 1, which is a phase flip.

**P4.** $a^2\lvert\pm\alpha\rangle = \alpha^2\lvert\pm\alpha\rangle$, so $L = \sqrt{\kappa_2}(a^2-\alpha^2)$ gives zero on both, and on every combination $\lvert\psi\rangle$ of them. For $\rho = \lvert\psi\rangle\langle\psi\rvert$ every term of $L\rho L^\dagger - \tfrac12\{L^\dagger L, \rho\}$ then vanishes.

**P5.** Let $s = e^{-2x}$ and $\lvert\pm\rangle = N_\pm(\lvert\alpha\rangle \pm \lvert-\alpha\rangle)$, $N_\pm = 1/\sqrt{2(1 \pm s)}$. Then $\lvert\alpha\rangle = \big(\sqrt{2(1+s)}\,\lvert+\rangle + \sqrt{2(1-s)}\,\lvert-\rangle\big)/2$. The state $\lvert 0\rangle = (\lvert+\rangle+\lvert-\rangle)/\sqrt2$ has $\langle 0|\alpha\rangle = (\sqrt{1+s}+\sqrt{1-s})/2$, whose square is $(1+\sqrt{1-s^2})/2$. $\lvert 0\rangle$ and $(\lvert+\rangle-\lvert-\rangle)/\sqrt2$ are orthogonal because $\lvert\pm\rangle$ are orthonormal. At $x = 2$: $s^2 = e^{-8}$ and the square is 0.999916.

**P6.** By P3, $a\lvert\pm\rangle = \alpha(N_\pm/N_\mp)\lvert\mp\rangle$. So $\langle\pm\rvert a^\dagger a\lvert\pm\rangle = x\,N_\pm^2/N_\mp^2 = x(1 \mp s)/(1 \pm s)$: $x\tanh x$ for even, $x\coth x$ for odd.

**P7.** Model: loss jumps $\sqrt\kappa\, a$, the state returned to the cat space at once, nothing else. From even the jump rate is $\kappa\bar n_e$, from odd $\kappa\bar n_o$, and each jump swaps them (P3). With $p$ the chance of even, $\dot p = -\kappa\bar n_e p + \kappa\bar n_o(1-p)$. So $X = 2p-1$ obeys $\dot X = -\kappa(\bar n_e+\bar n_o)\big(X - X_\infty\big)$ with $X_\infty = (\bar n_o-\bar n_e)/(\bar n_o+\bar n_e) = (\coth x-\tanh x)/(\coth x+\tanh x) = 1/\cosh 2x$. Also $\bar n_e+\bar n_o = 2x\coth 2x$, which tends to $2x$. Then $X_\infty \to 0$ and $X \approx e^{-2\kappa x t}$: each flip changes the sign, and flips come at rate $\kappa x$.

**P8.** $a^n\lvert\alpha\rangle = \alpha^n\lvert\alpha\rangle$ and $\langle-\alpha\rvert a^{\dagger m} = (-\alpha^*)^m\langle-\alpha\rvert$. So the element is $(-\alpha^*)^m\alpha^n\langle-\alpha|\alpha\rangle$, and P1 gives $e^{-2x}$. This bounds one application of the operator, not a rate in time.

## Source errors and errata

**E1.** The AWS paper's single-cat flip times follow a convention of twice the decay time (p. 17, and eq. (F7) of arXiv:2409.17556v2). The two earlier reports give the decay time. With the storage lifetimes of figure 9 (53 to 68 µs under two-photon loss) and 2 photons, the decay time of P7 is 13 to 17 µs and twice that is 27 to 34 µs, which matches the 27 to 33 µs on p. 4. So numbers from different papers cannot be compared without this factor. The page says so.

Not an error, a choice: the curriculum's old line said cat states "almost never bit-flip" in "many photons". The sources show milliseconds to 15 seconds at 1.5 to 11.3 photons. The curriculum line now says bit flips get rarer up to a limit. The AWS paper does not use the name "Ocelot" in the text read, so the page does not either.

## Registry changes

Added `lescanne-2019-cat` and `putterman-2024-phase`. `mirrahimi-2014-cat`, `reglade-2024-cat` and `putterman-2025-cat` were already there. Curriculum: new summary and sources for `cat-qubits`.

## Source manifest

Fetched with curl, client name reference-check/1.0, logged out.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| mirrahimi-2014-cat | arXiv:1312.2017v1 | 3595797 | 7b51eec7cf417146679487723693e7183e139e19e0d8ca43382932436c68ddb0 | 1, 5, 7, 8 |
| lescanne-2019-cat | arXiv:1907.11729v1 | 2437398 | eac81a3e2212c870e249a10b78468eda1be02c4ffaa07d224b41771f9a1c7d2e | 1 to 5 |
| reglade-2024-cat | arXiv:2307.06617v2 | 8621870 | 982ef78028b364df136dce12419f609ed8e2b77ec4560ccff75182ef759f79cd | 1, 3 to 6 |
| putterman-2025-cat | arXiv:2409.13025v2 | 40729675 | f7a68a6b4c91c52328b8a839a63b5fda64d6e0cbb6258adc82d34c37755f8fa3 | 1 to 4, 7 to 9, 17, 21, 22, parts of 5 and 6 |
| putterman-2024-phase | arXiv:2409.17556v2 | 10171544 | 21e413f4fc03daebd39a01d8eadbdf30b25ab4ff2a1f39bef97c1c21030ef582 | 1, 14 |

Not checked: journal versions of any of these; the appendices not listed; the live links; screen readers (#587); the lab tests were written after the model, not before it.

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#289](https://github.com/alinademi/quantum-computing-central/issues/289).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
