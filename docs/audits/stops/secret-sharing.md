# secret-sharing: lesson build (#122)

[Issue #122](https://github.com/alinademi/quantum-algos/issues/122). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3733f81eed56899673b553849b5c2382c2b5e17f. Line numbers refer to `src/content/stops/secret-sharing.mdx` at that commit. Sim `src/lib/sims/secret-sharing.ts`, tests `secret-sharing.test.ts`.

**Scope:** split a secret, classical or quantum, so only enough parties together can rebuild it. **Needs:** ghz-paradox, crypto-basics (built).

**Model:** ideal states, gates and measurements. GHZ: qubit 0 the secret, 1 Alice's, 2 Bob's, 3 Charlie's, 0 leftmost. Bell names are the site's: Φ± = (|00⟩±|11⟩)/√2, Ψ± = (|01⟩±|10⟩)/√2. Hillery et al. eq. (15), PDF p. 4, use them the other way round, so their eqs (16)-(19) read here with Φ and Ψ swapped. Qutrits: shares for Bob, Charlie and Dana, sums mod 3. Alice makes and delivers the shares safely.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| share-01 | Two-of-two splitting of a number or bit: each share alone says nothing, together they give the secret (18, 30) | Classical | PROVEN | P1 | none |
| share-02 | With a polynomial, any k of n holders can be made enough and fewer learn nothing (22, 30) | Classical | PROVEN | P1; Cleve et al. PDF p. 1 cites Blakley and Shamir, 1979 | none |
| share-03 | A qubit cannot be copied but can be spread so that enough pieces rebuild it (3, 20) | Quantum | PROVEN | P6, P8 | none |
| share-04 | Two separate groups cannot both rebuild it, so n < 2k; more than half of the pieces are needed (2, 6, 22, 54) | No-go | PROVEN and SOURCE-VERIFIED | P7; Cleve et al. Theorem 2, PDF p. 2 | none |
| share-05 | A scheme exists for every k ≤ n < 2k (3, 54) | Construction | PROVEN and SOURCE-VERIFIED | P8; test k = 3, n = 5; Cleve et al. Theorem 5, PDF p. 3 | none |
| share-06 | GHZ key bit: even numbers of Y fix Bob XOR Charlie, with the XOR 1 for two Y; one of them alone learns nothing (32, 50) | Ideal states | PROVEN and SOURCE-VERIFIED | P2; test "8 basis choices"; Hillery et al. PDF p. 2 | none |
| share-07 | If all are honest, measurements trusted and the four rules certain, the three qubits are GHZ and nothing outside is linked (50) | Stabilizer | PROVEN | P3; test "state that keeps all four rules" | Does not cover a cheating member |
| share-08 | GHZ split: Alice's Bell measurement, one helper reads ±, the other fixes and has the secret (34, 48) | Ideal circuit | PROVEN and SOURCE-VERIFIED | P4; tests; Hillery et al. eq. (19), PDF p. 5 (names swapped); test "the site gives that name" | none |
| share-09 | One helper with Alice's result holds the chances of 0 and 1, maybe swapped, not the phase; before it, I/2; so not a strict threshold scheme (34, 46, 48) | Reduced state | PROVEN and SOURCE-VERIFIED | P4; test "one helper alone"; Hillery et al. eqs (17), (18), PDF p. 5 | none |
| share-10 | Qutrit code: each share alone is the same for every secret; any two rebuild; worked example (36, 38, 54) | Code | PROVEN and SOURCE-VERIFIED | P6; tests "one share" and "three pairs"; Cleve et al. eqs (1), (2), PDF p. 1 | none |
| share-11 | A dishonest member with access to the other's qubit learns both results in all four valid settings, and no check fails (3, 40, 52) | Attack | PROVEN and SOURCE-VERIFIED | P5; test "a dishonest helper"; Qin et al. PDF pp. 1-4 | See Source errors |
| share-12 | Schemes assume honest making and delivery of shares (24, 40) | Limit | PROVEN | Each proof starts from the delivered state | none |
| share-13 | Lab rows, 24 settings; Guess answer "the chances of 0 and 1, but not the phase"; "Exact simulation"; not shown list (58-60) | Model output | PROVEN | Tests run all 24 settings; the Guess answer is computed from the reduced state | none |

## Proofs

**P1.** For a uniform bit or hour r independent of s, r is uniform and so is s − r (or s XOR r), whatever s is, and the two give s back. For k of n: work mod a prime p > n, take s < p, and set f(x) = s + a_1 x + … + a_{k−1} x^{k−1} with a_i uniform; share i is f(i). Any k points fix f, so s = f(0). Given any k−1 shares, for each value of s there is exactly one such f through (0, s) and those points, so those shares are uniform whatever s is.

**P2.** The X result (−1)^a has state (|0⟩ + (−1)^a |1⟩)/√2, the Y result has (|0⟩ + i(−1)^a |1⟩)/√2. With m the number of Y, the GHZ amplitude of results a, b, c is (1 + (−1)^{a+b+c} (−i)^m)/4. For m = 0 or 2 the chance is 1/4 or 0, fixed by the parity a⊕b⊕c (0 for m = 0, 1 for m = 2). For odd m it is 1/8. Summing over one helper leaves Alice and the other helper uniform and independent.

**P3.** XXX, −XYY, −YXY and −YYX commute, and XXX, −XYY, −YXY are independent. Three independent commuting signed Pauli operators on three qubits have a common +1 space of dimension 1, spanned by (|000⟩ + |111⟩)/√2. A reduced state inside it is pure, so it is uncorrelated with everything else.

**P4.** Projecting qubits 0 and 1 of (α|0⟩+β|1⟩)(|000⟩+|111⟩)/√2 on Φ± leaves (α|00⟩ ± β|11⟩)/2 on Bob and Charlie; on Ψ± it leaves (β|00⟩ ± α|11⟩)/2 up to a global sign. Each has squared norm 1/4. The X result ± of one helper leaves the other with those two amplitudes, the second multiplied by ±1, so Z and X undo the change. Tracing out one helper gives diag(|α|², |β|²) or diag(|β|², |α|²); averaging over Alice's four results gives I/2.

**P5.** Apply H to B and then CNOT from B to E (started in |0⟩) on (|000⟩+|111⟩)/√2 of A, B, C: the result is ½ Σ_ij (−1)^{ij} |i⟩_A |j⟩_B |i⟩_C |j⟩_E. For any orthonormal bases {a} of A and {e} of E, the unnormalized states of B, C are φ_ae = ½ Σ_ij (−1)^{ij} ⟨a|i⟩⟨e|j⟩ |j⟩_B |i⟩_C, and ⟨φ_a'e'|φ_ae⟩ = ¼ δ_aa' δ_ee'. So A and E see independent even results, as with honest GHZ, and once the bases are said Bob measures B, C in the basis {2φ_ae} and learns a and e exactly. A round is kept when the three said bases have an even number of Y; Bob then announces a⊕e, flipped for two Y, and every check holds.

**P6.** Code: |s⟩ → Σ_y |y, y+s, y+2s⟩/√3 mod 3. Any two digits give y and s, since the multipliers 0, 1, 2 differ mod 3. So for one share the cross terms between s and s' vanish, and each digit is uniform: the share is I/3. For shares 1, 2: adding the first to the second gives 2y+s, adding that to the first gives 3y+s = s. With t = 2y+s the third digit y+2s equals 2t mod 3, so the last two registers are Σ_t |t, 2t⟩/√3 = (|00⟩+|12⟩+|21⟩)/√3, the same for every s, and linearity gives the secret back. The code is unchanged by a cyclic shift of the three shares, so the other pairs work the same way.

**P7.** If n ≥ 2k, two disjoint groups of k shares each rebuild the state, giving a map that makes two copies of any pure state. Written as a unitary with an environment, it keeps inner products: x = x² ⟨e_ψ|e_φ⟩ with x = ⟨ψ|φ⟩. For 0 < |x| < 1 the right side is at most |x|² < |x|. So no such map exists.

**P8.** Let p be a prime with p ≥ n = 2k−1 and p at least the secret's dimension, x_i distinct mod p, and |s̃⟩ the equal superposition of |f(x_1), …, f(x_n)⟩ over the p^{k−1} polynomials of degree < k with coefficient s of x^{k−1}. Take any k−1 shares T; the rest R has k shares. The values on R fix f, hence s, so cross terms between s ≠ s' vanish on T. For one s, f − s x^{k−1} has degree < k−1, so its k−1 values on T are any tuple, each once: the state on T is I/p^{k−1}, the same for every s and every superposition. Recovery on R: map its k values to (s, the other coefficients), a reversible linear map; then, controlled on s, map the other coefficients to the values of f on T, a bijection. The state becomes (Σ_s α_s |s⟩) times Σ_y |y⟩_T |y⟩, so the secret is in one register. For smaller n ≥ k, discard shares from the k-of-(2k−1) code; any k still recover and any k−1 still learn nothing.

## Source errors and errata

- Hillery et al. say the honest member keeps the dishonest one from doing any damage (PDF p. 1) and that a cheater who has entangled an ancilla with the three particles causes errors (p. 5; argument on p. 3). For a member who holds both sent qubits this is false (P5; Qin et al.). Their argument treats the added system as outside the three parties' measurements.
- Errata search, 2026-12-24: Crossref `filter=updates:` for DOIs 10.1103/PhysRevA.59.1829, 10.1103/PhysRevLett.83.648 and 10.1103/PhysRevA.76.062324 returned none; the APS abstract pages opened show no erratum link; narrow arXiv comment searches found none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`; p. 5 of Hillery et al. also read as a page image.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| hillery-1999-sharing | https://arxiv.org/pdf/quant-ph/9806063v2 | arXiv v2 | 200, 117063 | `dfc324e55f5b82f37f7bbec62fa1780ac609dee771ce2b7bbd425802e85fe560` | Title and authors, PDF p. 1 | PDF pp. 1-5, eqs (17)-(19) |
| cleve-1999-sharing | https://arxiv.org/pdf/quant-ph/9901025v1 | arXiv v1 | 200, 140626 | `de483e5e47c30021167667b0f5b3ad1af6d60699edd82b5d3e540d4435cd8cbf` | Title and authors, PDF p. 1 | PDF pp. 1-3 |
| qin-2007-qss | https://arxiv.org/pdf/0801.2418v2 | arXiv v2 | 200, 160368 | `e5f1d0cc49828647382ba2f2872c8d771f3912cad5da97a14b81221be9930cab` | Title and authors, PDF p. 1 | PDF pp. 1-4 |

## Independent review, 2026-12-24, revision 841060763b5740dffc2a935d344359bbbd7feb42

PASS. The review is the `Review:` line for this revision on [#122](https://github.com/alinademi/quantum-algos/issues/122).
