# Is the Jordan-Lee-Preskill scattering cost proved in the continuum?

Research note for [#5](https://github.com/alinademi/quantum-computing-central/issues/5), 2026-12-22. Repo links are pinned at `119a75b0`. This note does not change any lesson.

**Answer: no, not by anything read here.** The finite, regulated simulation is proved. The interacting continuum claim is UNRESOLVED. Nothing here shows that a suitably restricted form of the algorithm fails.

Marks: PROVEN (argument checked here or in the linked audit), SOURCE-VERIFIED (read at the source, not proved), FALSE, UNRESOLVED.

Earlier work, not repeated here: [status table](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L16-L21), [finite theorem and what follows](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L916-L950), [continuum error and renormalization](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1176-L1223), [adiabatic, truncation and probability errors](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1225-L1282).

## 1. Exact statement

S is [arXiv:1111.3633v2](https://arxiv.org/abs/1111.3633v2). E is the longer [arXiv:1112.4833v2](https://arxiv.org/abs/1112.4833v2). "p" is the PDF page. Neither states one theorem for the whole algorithm. The claim is made in prose (SOURCE-VERIFIED).

| Item | What the source says |
|---|---|
| Model | massive φ⁴ scalar field, symmetric phase; lattice Hamiltonian S Eq. 3 ([S p5](https://arxiv.org/pdf/1111.3633v2#page=5)), E Eq. 4 ([E p7](https://arxiv.org/pdf/1112.4833v2#page=7)) |
| Dimension | d = 1, 2, 3 space dimensions (D = d + 1). D = 4 continuum is "believed" free ([S p4](https://arxiv.org/pdf/1111.3633v2#page=4)) |
| Regulators | spatial lattice a, continuous time, periodic volume V with 𝒱 = V/a^d sites; field cut-off and field step per site, log(1/ε) many qubits ([S p6](https://arxiv.org/pdf/1111.3633v2#page=6), [E p21](https://arxiv.org/pdf/1112.4833v2#page=21)) |
| Assumptions | nonzero mass; momentum p much below 1/a; no incoming bound states ([E p15](https://arxiv.org/pdf/1112.4833v2#page=15), note 6); no three-particle bound state with binding energy 2m or more ([E p33](https://arxiv.org/pdf/1112.4833v2#page=33), note 12) |
| Target error | S: each probability within ±ε of the true one ([S p3](https://arxiv.org/pdf/1111.3633v2#page=3)). E: relative, (1−ε)σ ≤ σ_sim ≤ (1+ε)σ (Eq. 40, [E p18](https://arxiv.org/pdf/1112.4833v2#page=18)) |
| Weak coupling gates, d = 1, 2, 3 | S Eqs. 1, 20: ε to the power −1.5, −2.376, −3.564, each with +o(1) ([S p20](https://arxiv.org/pdf/1111.3633v2#page=20)). E Eq. 48: −1.5, −2.376, −5.5 ([E p19](https://arxiv.org/pdf/1112.4833v2#page=19)) |
| Strong coupling, d = 1, 2 | powers of 1/(λc−λ0): S 8, 5.04 ([S p5](https://arxiv.org/pdf/1111.3633v2#page=5)); E 9, 6.3 ([E p20](https://arxiv.org/pdf/1112.4833v2#page=20)). Powers of p: 4, 6. In n_out: 5, 7.128 |

The two versions do not state the same error or the same costs. Do not mix them.

## 2. Steps from the circuit to the continuum claim

| Step | Mark | Reason | Link |
|---|---|---|---|
| Regulated circuit: evolution, preparation and readout errors add up | PROVEN | product formula, trace distance and sampling bounds, checked again here | [batch-10 L920-L926](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L920-L926) |
| Field cut-off for one state with mean energy E | PROVEN | Propositions 3 and 4 plus Chebyshev | [E p23](https://arxiv.org/pdf/1112.4833v2#page=23), [batch-10 L1261](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1261) |
| Cut-off along the whole evolution | UNRESOLVED | needs high moments at all times (Lemma 3) | [batch-10 L1263](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1263) |
| Free vacuum preparation, about 𝒱^2.376 gates | SOURCE-VERIFIED | Kitaev-Webb method as cited | [E p14](https://arxiv.org/pdf/1112.4833v2#page=14) |
| Wavepacket creation by exp(−iπH_ψ/2) | PROVEN | H_ψ swaps the two states of a two-level subspace, when [a_ψ, a_ψ†] = 1 and before truncation | [E p15](https://arxiv.org/pdf/1112.4833v2#page=15) |
| Packet overlap error "ε ~ exp(−δ/m)" | FALSE | δ is a length and m a mass, so δ/m is not a pure number. exp(−mδ) is surely meant. A mass gap alone does not give that tail for every packet | [E p15](https://arxiv.org/pdf/1112.4833v2#page=15), [batch-10 L1271](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1271) |
| Adiabatic turn-on, weak coupling | UNRESOLVED | perturbation theory for mass and matrix elements, taken at the free end point (Lemma 2) | [E p29](https://arxiv.org/pdf/1112.4833v2#page=29) |
| Backward steps remove the phases | UNRESOLVED | proved only under gap and derivative bounds; a packet is treated as one eigenstate | [batch-10 L932](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L932), [E p29](https://arxiv.org/pdf/1112.4833v2#page=29) |
| Gate count linear in 𝒱, from an error-operator norm of size O(𝒱) | FALSE as argued | the norm is infinite without a cut-off and grows with it (Lemma 3) | [E p35](https://arxiv.org/pdf/1112.4833v2#page=35) |
| High momentum, strong coupling | UNRESOLVED | the source itself says "heuristic" | [S p40](https://arxiv.org/pdf/1111.3633v2#page=40), [E p35](https://arxiv.org/pdf/1112.4833v2#page=35) |
| Occupation readout | SOURCE-VERIFIED | the global readout gives modes p and −p together; local detectors are proposed to split them | [E p36](https://arxiv.org/pdf/1112.4833v2#page=36) |
| Lattice error O(a²) in probabilities | UNRESOLVED | effective field theory estimate (Lemma 1) | [S p19](https://arxiv.org/pdf/1111.3633v2#page=19), [E p18](https://arxiv.org/pdf/1112.4833v2#page=18) |
| Overlap 1−ε gives O(ε) error in every probability | FALSE | it gives O(√ε) | [E p19](https://arxiv.org/pdf/1112.4833v2#page=19), [batch-10 L1243](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1243) |
| Cost exponents | UNRESOLVED | the arithmetic follows from the estimates above; the estimates are not proved | [batch-10 L1229-L1239](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1229-L1239) |

## 3. Missing lemmas

Here d is 1 or 2, m > 0 is the physical mass, and λ ≤ g0·m^(3−d) is the physical coupling. For d = 3 no interacting continuum target is expected, so there the claim can only be about a finite cut-off.

### Lemma 1: a uniform lattice-to-continuum rate (UNRESOLVED)

**Statement.** There are g0 > 0, bare parameters m0(a), λ0(a), and c > 0, a0 > 0 such that for every momentum bound P there is C, polynomial in P, with: for all a ≤ a0, all large enough V and times, every two-particle incoming packet with momenta at most P and every outgoing detector event B, |Prob_(a,V)(B) − Prob_continuum(B)| ≤ C·a^c + (volume and time error that goes to 0 at a stated rate). The source uses c = 2.

**Known.** For free particles with |p| ≤ P: 0 ≤ ω − ω_a ≤ a²Σp_j⁴/(24m) (PROVEN, [batch-10 L1190](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1190)). The interacting continuum theory is constructed in low dimensions, and some S-matrix expansions in the coupling are proved (SOURCE-VERIFIED, [batch-10 L1185](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1185)). The source reads O(a²) from effective field theory. [Preskill, section 4.4](https://arxiv.org/pdf/1811.10085v1#page=9) says perturbation theory may be used there "in ways that we can't fully justify".

**Why that is not enough.** None of these bounds the distance between the spatial lattice and the continuum for real-time scattering.

**Obstacles, all checked again here.**

1. A limit need not have a power rate. Take an event of probability 1/ln(e/a). It goes to 0, but it is 0.067 at a = 10⁻⁶, and error 0.01 needs a ≤ e^(−99), about 10⁻⁴³ (PROVEN).
2. Mean energy is not enough, even for free particles (PROVEN). Take d = 1, m = 1, time T = 1. Let ψ = √(1−p)|0⟩ + √p|k⟩, where |k⟩ is a one-particle momentum state, p = 1/(ω(k)−1), and |0⟩ here is the particle at rest. The mean energy is 2. Pick k just above π/(2a) with T·(ω(k)−ω_a(k)) = π modulo 2π. This exists because the difference moves through more than 2π over a momentum range of about 21/T. Project on (|0⟩+|k⟩)/√2 and choose the start phase so that the continuum phase is 0. The two probabilities differ by 2√(p(1−p)), about 1.6·√a: 0.159, 0.0160, 0.00160 for a = 10⁻², 10⁻⁴, 10⁻⁶ (with L large, so that a grid momentum is close to k). So no c > 1/2 holds for all states of bounded mean energy. Lemma 1 needs a momentum cut or high-moment bounds. This detector sees the phase between two momenta. An occupation count does not, and free occupation probabilities do not change.
3. Without renormalization, loop integrals do not converge at rate a² (PROVEN, [batch-10 L1206](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1206)). Subtractions can remove this; a proof must show the bound that is left.

### Lemma 2: a uniform adiabatic error along the path (UNRESOLVED)

**Statement.** Let H(s), s in [0,1], be the path from the free to the interacting lattice Hamiltonian, with J segments and total ramp time τ. There are a polynomial Q and a0 > 0 such that for all ε > 0, a ≤ a0 and large V, some J, τ ≤ Q(1/ε, 1/a, V) make every detector probability of the prepared state differ by at most ε from that of the true interacting incoming state. This needs, for all s, a and V: (i) the one-particle band at each momentum stays a fixed distance γ0 from all other states it can reach; (ii) bounds on matrix elements of dH/ds at every s, not only s = 0; (iii) a bound for packets, which are not eigenstates.

**Known.** With a simple eigenvalue, a gap and bounded derivatives in finite dimension, the error is at most C/τ (PROVEN, [batch-10 L930](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L930)). The free gap √(p²+9m²) − √(p²+m²) is positive, about 4m²/p at large p (PROVEN, [batch-10 L1253](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1253)). The source sums first-order estimates with 1/gap², and takes the matrix element from s = 0 "to lowest order" ([E p29](https://arxiv.org/pdf/1112.4833v2#page=29)).

**Why that is not enough.** C depends on the gap and the derivative norms. These are not controlled as a shrinks or V grows. Lowest-order perturbation theory gives no bound on the rest.

**Obstacles.**

1. A vacuum mass gap does not isolate the band. Energies 0, 1, 1+δ have vacuum gap 1 for every δ (PROVEN, [batch-10 L1255](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1255)).
2. A small state error per site does not give a small state error for a large volume. Take V separate sites, each with the same error q > 0 at a chosen τ. The error 1 − |overlap|² of the whole state is 1−(1−q)^V, which goes to 1 as V grows (PROVEN). Example: one two-level site, H(s) = (Z + sX)/2, τ = 10, gives q = 0.00226 (computed numerically); then V = 100 gives 0.20 and V = 1000 gives 0.90. So a state-norm proof needs τ to grow with V, unless q is exactly 0; the other way is a bound for local detector events only.
3. An overlap budget is not a probability budget. |⟨ψ|φ⟩| = 1−η allows a probability change of √(η(2−η)): 0.141 at η = 0.01 (PROVEN). If the other estimates held, using ε² in place of ε would give weak-coupling powers 2.5, 3, 6.5 ([batch-10 L1243](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1243)). A relative error also needs a lower bound on the probability.

### Lemma 3: the high-momentum and high-field bound (UNRESOLVED)

This is the last paragraph of S Appendix A.6 ([S p40](https://arxiv.org/pdf/1111.3633v2#page=40)) and of E section 4.3 ([E p35](https://arxiv.org/pdf/1112.4833v2#page=35)). From ⟨H⟩ ≤ E it takes E as "a simple estimate of the maximum magnitude of a local term", and so bounds the product formula error Δψ by about 𝒱E^(2k+1).

**Statement.** For every order k there is a polynomial Q_k such that for all a, V, ε and incoming momentum p, every state ψ on the actual path (preparation, scattering, turn-off) obeys ‖Δ_(2k+1)ψ‖ ≤ 𝒱·Q_k(p, 1/a), with the higher-order remainder bounded in the same way, and a field value above a cut-off F, polynomial in V, 1/a, p and 1/ε, has probability at most ε.

**Known.** Mean field and momentum bounds (PROVEN, [E p23](https://arxiv.org/pdf/1112.4833v2#page=23)). A cut-off theorem that assumes high occupation moments (PROVEN under that assumption, [batch-10 L1263](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1263)).

**The inference from mean energy is FALSE.** Take one site, H = π²/2 + φ²/2 + φ⁴/24. Let f be a smooth bump on (−1,1), f_R(φ) = f(φ−R), and ψ = √(1−p)·f_0 + √p·f_R with p = 1/⟨f_R|H|f_R⟩. The two bumps do not overlap for R > 2, so ⟨H⟩ ≤ ⟨f_0|H|f_0⟩ + 1, the same bound for every R. The second-order product formula with H_φ on the outside has leading error h³Δ (up to a factor ±i), Δ = [H_φ,[H_φ,H_π]]/24 − [H_π,[H_π,H_φ]]/12. Here the first commutator is multiplication by −(φ+φ³/6)², of size R⁶, and the second is a second-order differential operator of size R² on f_R. Since p is of size R^(−4), ‖Δψ‖ grows like R⁴ (PROVEN). Numbers: 61, 928, 14601, 232590 for R = 10, 20, 40, 80, with ⟨H⟩ ≤ 2.60.

**The O(𝒱) norm argument is FALSE too.** E says ‖Δ_(2k+1)‖ = O(𝒱) "by" the canonical commutation relations ([E p35](https://arxiv.org/pdf/1112.4833v2#page=35)). Those relations hold without cut-offs, and there the example above gives ‖Δψ‖ → ∞ for normalized ψ, so the norm is infinite (k = 1, PROVEN). In the source's own registers take N field values (N even) from −F to F−2F/N, momentum from the Fourier transform, and H_φ = φ⁴/24. The matrix element of [H_φ,[H_φ,H_π]] between φ = 0 and φ = −F has size exactly π²F⁶/2304 (PROVEN): the π² element between points half a period apart is π²/(2F²) up to sign, the H_φ difference is F⁴/24, and the element is the difference squared times half the π² element. The same element of the whole Δ also grows by about 64 each time F doubles (computed for N = 32 to 256, step 0.5). The source takes F of size √(𝒱/ε) ([E p23](https://arxiv.org/pdf/1112.4833v2#page=23)). A cruder norm bound can still give a polynomial cost, but not this power of 𝒱.

**What this does not show.** The states made by the algorithm may have much better moments.

**Later progress at fixed spacing.** Two 2026 preprints bound moments of the onsite energy for lattice φ⁴ (section 5). They would supply much of this at a = 1 for a fixed Hamiltonian. Neither gives bounds uniform in a, or covers the turn-on ramp.

### Also needed: finite volume, finite time, detectors

A mass gap does not give exponential tails for every free packet ([batch-10 L1271](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1271)). E uses a perturbative Born estimate of the force range ([E p49](https://arxiv.org/pdf/1112.4833v2#page=49)). A rate for the actual prepared packets and detectors is UNRESOLVED.

If Lemmas 1 to 3 and this hold, a polynomial algorithm follows by adding errors (conditional, PROVEN, [batch-10 L1277](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1277)).

## 4. What stays proved

The lesson [lattice-gauge.mdx line 33](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/src/content/stops/lattice-gauge.mdx#L33) says:

> For a regulated Hamiltonian with polynomially many terms of polynomial norm, each efficiently exponentiable, real-time gate simulation can scale polynomially in those parameters, time and inverse operator-norm error

> For a finite regulated scattering protocol, efficiently prepared incoming wavepackets and efficiently measured outgoing events also give polynomial-cost probability estimates by repeating the evolution and measurement. This does not establish a continuum limit or efficient interacting-state preparation.

The finite theorem ([batch-10 L920-L926](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L920-L926)) assumes the same things and concludes the same. The lesson also calls JLP's costs a report, says the continuum estimates are not a proved bound, and limits D = 4 to a finite cut-off. **No overclaim found** (PROVEN for the two quoted statements).

## 5. Later work, 2019 to 2026

Searched on 2026-12-22 with a general web search (queries on rigorous continuum limits of quantum field simulation, φ⁴ scattering error bounds, lattice φ⁴ convergence, bosonic truncation, operator-algebraic renormalization, Hamiltonian truncation) and the arXiv metadata service. "Read" means the statement was read, not that its proof was checked. All are SOURCE-VERIFIED only.

| Paper | What it states | What it does not give |
|---|---|---|
| Lemm, Siebert, [arXiv:2611.41799v1](https://arxiv.org/pdf/2611.41799v1#page=5) (30 Nov 2026, preprint), Theorems 1.1, 1.4 | lattice φ⁴, a = 1, m0 ≥ 0, λ0 > 0: locality for states with bounded onsite energy moments; circuit for starting states with bounded occupation per site, trace error ε, gates at most C·N·T(n0⁴+T⁸+L⁴)L^c, L = log(2NTn0/ε), constants depending on d, m0, λ0 ([p8](https://arxiv.org/pdf/2611.41799v1#page=8)) | no a → 0, no negative bare mass, no ramp, no interacting packets |
| Shang, Kim, Kuwahara, [arXiv:2612.09592v1](https://arxiv.org/pdf/2612.09592v1#page=4) (6 Dec 2026, preprint), Theorems 1, 2; Eqs. 31, 37 | lattice φ⁴ at fixed spacing, mass term of either sign: onsite moments grow polynomially in time; light cones; circuit gate count quasilinear in sites, polylog in 1/ε | same limits on a and ramp |
| Tong, Albert, McClean, Preskill, Su, [arXiv:2110.06942v2](https://arxiv.org/pdf/2110.06942v2#page=11) (2022), section 6 | truncation bounds for many boson models; says discretized φ⁴ (r = 2) is outside its theorem | φ⁴ |
| Osborne, Stottmeister, [arXiv:2107.13834v3](https://arxiv.org/pdf/2107.13834v3#page=4) (2022), Theorems A to C | convergence of lattice free-fermion and WZW models to conformal field theory in 1+1 dimensions | φ⁴, mass gap scattering |
| Osborne, Stottmeister, [arXiv:2109.14214v1](https://arxiv.org/pdf/2109.14214v1#page=7) (2021, preprint) | quantum algorithm for those theories; says discretization error falls like 1/n² in the number of sites n | φ⁴ |
| Morinelli, Morsella, Stottmeister, Tanimoto, [arXiv:2010.11121v2](https://arxiv.org/pdf/2010.11121v2#page=33) (2021), section 4 | free scalar lattice states and dynamics converge to the free continuum field | interaction, a rate |
| van Luijk, Stottmeister, Werner, [arXiv:2306.16063v2](https://arxiv.org/pdf/2306.16063v2#page=2) (2023), Theorem A | general test for when approximating dynamics converge | a φ⁴ check, a rate |
| Burbano et al., [arXiv:2506.06511v2](https://arxiv.org/pdf/2506.06511#page=1) (26 Mar 2026) | finite-volume errors of real-time scattering estimators are exponentially small, argued on Feynman diagrams for gapped theories | lattice spacing |

Also opened, with no theorem of this kind found: [arXiv:2412.15325v2](https://arxiv.org/abs/2412.15325v2) (numerical extrapolation), [arXiv:2505.03878v1](https://arxiv.org/abs/2505.03878v1) (Hamiltonian truncation, numerics and hardware), [arXiv:2604.26226v1](https://arxiv.org/abs/2604.26226v1) (digitization and gate counts).

**Not found:** a uniform lattice-to-continuum error bound for real-time scattering in interacting φ⁴, in any dimension. This is a limited search. Citation lists, subscription indexes and paywalled journals were not searched.

## 6. Summary

- **PROVEN:** the finite regulated simulation and probability estimate; free low-momentum dispersion error; static field bounds; a conditional continuum theorem; the counterexamples above.
- **SOURCE-VERIFIED:** the JLP claims and both sets of costs; the later theorems in section 5.
- **FALSE as guarantees:** overlap error as probability error; the O(𝒱) error-operator norm argument; product sizes from mean energy; the norm equality in E Eq. 155 (only ≤ holds, [batch-10 L1245](https://github.com/alinademi/quantum-computing-central/blob/119a75b040b784ae7dd02be45960e7f21eb65535/docs/audits/batch-10.md#L1245)); "exp(−δ/m)" as written.
- **UNRESOLVED:** Lemmas 1, 2, 3, the finite volume and detector rate, and so the interacting continuum cost.

## Source copies

Retrieved 2026-12-22 from `https://arxiv.org/pdf/<id>`, HTTP 200. Identity: title and authors on page 1 (and arXiv metadata). Copies are kept outside Git; licences were not checked. Re-fetch by the versioned link; SHA-256 below. Script behind the numbers: not committed, the settings are given above.

| Version | Registry key | SHA-256 |
|---|---|---|
| 1111.3633v2 | jordan-2012-qft | 84aa37a7a4eef435dd97d0712fbb9a01a33d7792eda05a33de865c04706b80c1 |
| 1112.4833v2 | jordan-2014-qft-scattering | 8f4523aadf37868df4a7c1736b3ed845d659e417565f71c83176959c3bbd0db8 |
| 1811.10085v1 | preskill-2018-qft | d72345175a30c5ea1c5c3a768b49b1a6a2ded3e643df9aa82a5be6092f4e1d6a |
| 2611.41799v1 | not in registry | 9b26d73ccb03817de075b8df5f31098c4301a080dae2d04561a7c78b98c41837 |
| 2612.09592v1 | not in registry | 6cea766881089ca1157202b6ae8efa26512d2bf033e406f6ee9305016d952b44 |
| 2110.06942v2 | not in registry | 9d5adf738860c9aed9f390e6937d54eaf7a19addced3ced4428336d61533094b |
| 2107.13834v3 | not in registry | dfe398ed1c8aef089f485c4c5483bc4ba162bf956ca627554e294ac62d75c1e1 |
| 2109.14214v1 | not in registry | 5281f44857b842c0eb35b50a725d60a3a2b61549647e7cb5fcdbb7aaba70f8b3 |
| 2010.11121v2 | not in registry | 3882444339413145bae290b8213582cb9a388c79b16ac2e2ee4e15dcac79c01e |
| 2306.16063v2 | not in registry | e5f547a0322c63f14b88e706d4d22436f01cfb043ddf39ce12b69abf4653eaf3 |
| 2506.06511 (v2) | not in registry | ad19faf2f8952353783582eb803ace62b9d1e5dfef0b091e88c7faf89f033aa0 |
| 2412.15325v2 | not in registry | 030eb596977ace979c37376fb16148f14b4f49cccd66aae0cb0d5804a17e72c1 |
| 2505.03878v1 | not in registry | 7e45cdc025e7f1d926ee0f5e56a4913f843d81dc1a27ecdecb36562c33d192c1 |
| 2604.26226v1 | not in registry | 3258666ef19a95ee4075bdaf5bc9786d996b438076c060b18d11c46f5911b4ae |
