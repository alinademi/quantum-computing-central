# nmr: lesson build (#146)

[Issue #146](https://github.com/alinademi/quantum-algos/issues/146). Writer evidence for a new lesson. Audited 2026-12-24 at commit 7d43aecab0f46c2ae84be498a55937caee1f89f4. Line numbers refer to `src/content/stops/nmr.mdx` at that commit. Sim `src/lib/sims/nmr.ts`, tests `nmr.test.ts`.

**Scope:** spins in liquid molecules ran the first small algorithms, including factoring 15 in 2001, but the method used does not scale. The curriculum row said "cannot scale", which claimed too much, and is changed here. **Needs:** qubit-control (built).

**Model:** n identical spin-1/2 nuclei at thermal equilibrium at 300 K, frequency 60, 500 or 900 MHz, and the pseudo-pure state (1 − s) I/2ⁿ + s |ψ⟩⟨ψ| made by unitary steps and averaging. No couplings, pulses, decoherence, unlike nuclei, cooling or prepared hydrogen.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| nm-01 | A nucleus with spin in a field, along or against it, serves as a qubit; radio pulses turn it; couplings make two-qubit gates; a liquid holds many copies read together (3, 16-22, 28) | Source statement | SOURCE-VERIFIED | Vandersypen et al. pp. 3-4; Jones pp. 1-3 | Kid text is the writer's plain words |
| nm-02 | Spins point almost at random: about 4 more along than against in 100,000 at 500 MHz and 300 K (5-6, 43) | Exact number | PROVEN | P3; tests | none |
| nm-03 | A pseudo-pure state is a random mix plus a small share of the wanted state; only the share gives signal (30, 51) | Source statement | SOURCE-VERIFIED | Jones p. 36, eq. 44 | none |
| nm-04 | 1998: small algorithms on two spins (32) | Experiment | SOURCE-VERIFIED | Jones and Mosca p. 1; Chuang et al. p. 1 | Their "first" is left out |
| nm-05 | 2001: 15 factored on seven spins, 36 runs, circuit shortened, up to about 720 ms, decoherence the main error, no scaling implied (32-37) | Experiment | SOURCE-VERIFIED | Vandersypen et al. pp. 2, 6-8 | The source does not say the shortening used the known factors, and the lesson does not say so |
| nm-06 | The size of the number is not a fair measure; the length of the cycle is (39) | Source statement | SOURCE-VERIFIED | Smolin et al. p. 1 | Their "not serious" remark is about their own demonstration and is not used |
| nm-07 | 12 qubits reached; decoherence the main loss in 2006; control of a 12-qubit molecule in 2017 (41) | Experiment | SOURCE-VERIFIED | Negrevergne et al. p. 6; Lu et al. p. 1 | Not called the largest |
| nm-08 | Seven spins give at most about 0.055 of one spin's signal, twelve about 0.003 (43) | Exact numbers | PROVEN | P1; tests | none |
| nm-09 | Cooling by moving disorder works on paper; 100 useful qubits at a warm liquid's bias need about 10¹¹ spins (45) | Theorem and estimate | SOURCE-VERIFIED | Schulman and Vazirani p. 3 | "About", for their bias of 3 × 10⁻⁵ |
| nm-10 | s ≤ ((1+t)ⁿ − 1)/(2ⁿ − 1), reached by averaging (53-57) | Theorem | PROVEN | P1; tests | Ours, said so; the condition is stated |
| nm-11 | Warren's limit is the largest minus the smallest population, about n t 2¹⁻ⁿ, at most about twice ours; practical limit around 10 to 20 qubits (59) | Published limit | SOURCE-VERIFIED and PROVEN | Jones p. 37, eq. 45; P2 | none |
| nm-12 | Every state with s ≤ 1/(1+2²ⁿ⁻¹) is separable; here up to 12 spins at 500 MHz (61) | Theorem and consequence | SOURCE-VERIFIED and PROVEN | Braunstein et al. p. 3; P4; tests | At n = 12 the share is 0.983 of the limit |
| nm-13 | A noisy cat state is entangled exactly above 1/(1+2ⁿ⁻¹) (61) | Theorem | SOURCE-VERIFIED | Dür, Cirac and Tarrach p. 4 | none |
| nm-14 | What the three classical models cover (63-67) | Source statements | SOURCE-VERIFIED | Schack and Caves p. 1; Menicucci and Caves pp. 2, 6; Jones p. 37 | Jones does not cite the 2002 paper; the lesson says it does not discuss it |
| nm-15 | The other view, and Linden and Popescu's condition (69) | Source statements | SOURCE-VERIFIED | Vandersypen p. 4; Laflamme et al. p. 1; Linden and Popescu p. 1 | "Apparently hard to simulate" is the authors' wording, not a proof |
| nm-16 | Two-spin entanglement from prepared hydrogen: 0.916 ± 0.019, 0.822 ± 0.039 (71) | Experiment | SOURCE-VERIFIED | Anwar et al. pp. 2-4 | Not a thermal state; said so |
| nm-17 | Lab: 2 to 20 spins, 60, 500 or 900 MHz; "Math calculation" (75-77) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. The largest share.** Let ρ0 be the thermal state of n spins and ρ a mix Σ qₖ Uₖ ρ0 Uₖ† with qₖ ≥ 0 summing to 1. The largest eigenvalue is convex, so λmax(ρ) ≤ Σ qₖ λmax(ρ0) = p_max. For ρ = (1 − s) I/2ⁿ + s |ψ⟩⟨ψ| with s ≥ 0, λmax(ρ) = (1 − s)/2ⁿ + s. So s ≤ (2ⁿ p_max − 1)/(2ⁿ − 1). The condition is exactly this: unitary steps and averaging over them on all n spins. Cooling, reset, adding cold spins or dropping spins are not covered. Tight: rotate so the top eigenvector stays fixed and average over the cyclic permutations of the other 2ⁿ − 1 basis states. They become equal, (1 − p_max)/(2ⁿ − 1) each, so the state is a multiple of I plus p_max minus that on the top vector, which is the bound. A last unitary turns the top vector into any ψ.

**P2. Populations.** One spin has populations (1 ± t)/2 with t = tanh(hf/2kT), from the Boltzmann weights e^{±hf/2kT}. For n spins without couplings they multiply, so p_max = ((1+t)/2)ⁿ and p_min = ((1−t)/2)ⁿ. So 2ⁿ p_max = (1+t)ⁿ, and p_max − p_min = 2 sinh(n hf/2kT)/(2ⁿ coshⁿ(hf/2kT)), Jones eq. 45. For small t, P1 is n t/(2ⁿ − 1) and Warren's is n t 2¹⁻ⁿ; their ratio is below 2.

**P3. The count of spins.** t = 3.99937 × 10⁻⁵ at 500 MHz and 300 K: 4.00 more in 100,000.

**P4. Where the proof stops.** s from P1 against 1/(1 + 2²ⁿ⁻¹) for n from 2 to 20 (tests): 60 MHz holds up to 14, 500 MHz up to 12, 900 MHz up to 11, and fails for every larger n in the range. s is below 1/(1+2ⁿ⁻¹) at every setting. This agrees with Braunstein p. 4 and Menicucci and Caves p. 4, who use s ≈ α n/2ⁿ.

## Reported theorems

Schulman and Vazirani's scaling theorem (p. 3 and p. 6) is reported, not reproved. The separability bound and the noisy cat test are used as stated by their sources.

## Source errors and errata

Crossref listed no correction on 2026-12-24 for Braunstein, Anwar, Negrevergne, Menicucci and Caves, Vandersypen 2001, Smolin (Nature 499, 163), Dür, Schack and Caves, Linden and Popescu, Laflamme, Schulman and Vazirani, Jones and Mosca, Chuang, Lu or Jones 2011. Journal texts were not compared with the arXiv versions read.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| vandersypen-2001-shor | https://arxiv.org/pdf/quant-ph/0112176v1 | arXiv v1 | 200, 517856 | `4816cfcc0a41cb70980698ed796cf06669484633fdb94f85915ee62086fc46e2` | Title and authors | PDF pp. 2-4, 6-8 |
| jones-2011-nmr | https://arxiv.org/pdf/1011.1382v1 | arXiv v1 | 200, 846079 | `8ca18b73846066f742317233c5dfc26bde1ccf37bf677be429341198daf37dfd` | Title and author | PDF pp. 1-3, 36-37 |
| braunstein-1999-separability | https://arxiv.org/pdf/quant-ph/9811018v3 | arXiv v3 | 200, 116174 | `a1189bfe44b4c74e1167bfc1201531a726bc278aec753ac946d67520a749d57e` | Title and authors | PDF pp. 1, 3-4 |
| dur-1999-separability | https://arxiv.org/pdf/quant-ph/9903018v2 | arXiv v2 | 200, 133817 | `cb6f1232f86fd90c00162831dd91a5f81ef5072b1ddf0834f3498f134e28995f` | Title and authors | PDF p. 4 |
| menicucci-2002-lrhv | https://arxiv.org/pdf/quant-ph/0111152v1 | arXiv v1 | 200, 118544 | `f7be4aa8119147e09b64cfc04a57ede2ad76de39027196254a1d911b7918aebf` | Title and authors | PDF pp. 1-6 |
| schack-1999-nmr | https://arxiv.org/pdf/quant-ph/9903101v2 | arXiv v2 | 200, 183488 | `d81d1cff39b531c8a938413b19526fb2640e40a95a084048f54f6267ca878bb5` | Title and authors | PDF p. 1 |
| laflamme-2002-nmr | https://arxiv.org/pdf/quant-ph/0110029v1 | arXiv v1 | 200, 160648 | `01f49ec9e2b8776662323d7e5d8b0b3e5333de72c902564f4f460de1f51d8395` | Title and authors | PDF p. 1 |
| linden-2001-entanglement | https://arxiv.org/pdf/quant-ph/9906008v2 | arXiv v2 | 200, 93513 | `12bf2c0982ff9ec4be3243daf632c75bbc33122fa56a189d838caadc1b217e94` | Title and authors | PDF p. 1 |
| anwar-2004-parahydrogen | https://arxiv.org/pdf/quant-ph/0312014v4 | arXiv v4 | 200, 156867 | `830ce6ae196f71329112cb5b88f9ffa50e7ed879105bfc0fec3839de075c42e4` | Title and authors | PDF pp. 1-4 |
| schulman-1998-nmr | https://arxiv.org/pdf/quant-ph/9804060v1 | arXiv v1 | 200, 172016 | `dd783ca065479157d22a01924deeeeaac571c3264eacef394edb23ecc36dcffb` | Title and authors | PDF pp. 2-3, 6 |
| negrevergne-2006-12qubit | https://arxiv.org/pdf/quant-ph/0603248v1 | arXiv v1 | 200, 225760 | `02885ed68dade490e8303499ec33d3ec5114605c56b4446bf25fda278b420128` | Title and authors | PDF pp. 1, 6 |
| lu-2017-12qubit | https://arxiv.org/pdf/1701.01198v2 | arXiv v2 | 200, 4959240 | `6d1385516e84e1166fcd978117b130ce794562deca6bd85c966fe561a8427284` | Title and authors | PDF p. 1 |
| smolin-2013-factoring | https://arxiv.org/pdf/1301.7007v1 | arXiv v1 | 200, 301532 | `8f3e200123a615c80a3bf7fb63e4b820ffc80c8f96c4e852cdc77bacb972601f` | Title and authors | PDF pp. 1, 5 |
| jones-1998-deutsch | https://arxiv.org/pdf/quant-ph/9801027v2 | arXiv v2 | 200, 194471 | `f08a1323bee51ba54245b8ad0aae7548226c92a5a6b0e6580adaf25e4d9d215c` | Title and authors | PDF p. 1 |
| chuang-1998-algorithm | https://arxiv.org/pdf/quant-ph/9801037v2 | arXiv v2 | 200, 340085 | `ae6ce3a7ab15f44185613cbbaf63c8afe5dc55405f703b5ddc66a6495430c367` | Title and authors | PDF p. 1 |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#146](https://github.com/alinademi/quantum-algos/issues/146).
