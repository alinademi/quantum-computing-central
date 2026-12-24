[37m# flying-qubits: lesson build (#131)[0m

[37m[Issue #131](https://github.com/alinademi/quantum-algos/issues/131). Writer evidence for a new lesson; independent review pending. Audited 2026-12-24 at commit ca31c2ff66a24e3f0798be313b64b5231b906980. Line numbers refer to `src/content/stops/flying-qubits.mdx` at that commit. Sim `src/lib/sims/flying-qubits.ts`, tests `flying-qubits.test.ts`.[0m

[37m**Scope:** why photons carry qubits between places, and the codes used: polarization, time-bin, frequency. **Needs:** qubit, photonic (built).[0m

[37m**Model:** one photon in two modes, the qubit a|0> + b|1>. A polarization turn by angle t rotates the two polarization amplitudes by t and is applied to the polarization code only. A phase P(phi) shifts mode 1 against mode 0 in every code. Ideal equal splitters in the time-bin reading. No loss.[0m

[37m## Claim ledger[0m

[37m| ID | Claim (lines) | Type | Status | Evidence | Finding |[0m
[37m|---|---|---|---|---|---|[0m
[37m| fq-01 | Photons are the usual, natural carriers; they travel through fiber and air (3, 16, 38) | Statement | SOURCE-VERIFIED | Gisin and Thew p. 1; Azuma et al. p. 13; Gisin et al. p. 24 (free space) | none |[0m
[37m| fq-02 | One photon holds a qubit in two polarizations, arrival times or frequencies (3, 18, 26) | Encoding | SOURCE-VERIFIED | Azuma et al. p. 11; Lukens and Lougovski p. 2 | none |[0m
[37m| fq-03 | Loss loses the qubit in every code; longer fiber, fewer photons (3, 6, 38) | Physics | PROVEN and SOURCE-VERIFIED | P1; Azuma et al. p. 13 | No numbers given |[0m
[37m| fq-04 | Polarization turns with simple optics; fiber turns it too; air very little (28, 40) | Property | SOURCE-VERIFIED | Azuma et al. p. 11 (waveplates); Gisin et al. pp. 15, 24 | none |[0m
[37m| fq-05 | Birefringence changes the state; a stable or slow change can be compensated (40) | Property | SOURCE-VERIFIED | Gisin et al. pp. 15-16 | none |[0m
[37m| fq-06 | Worked example: horizontal light turned by 45 degrees reads 50/50, and is recoverable if the turn is known (32) | Exact | PROVEN | P2; tests | none |[0m
[37m| fq-07 | A change of polarization does not change a time-bin basis state (29, 42) | Property | SOURCE-VERIFIED | Azuma et al. p. 11: unaffected by birefringence | Limited to the basis states |[0m
[37m| fq-08 | Time-bin interference still depends on polarization (42) | Limit | SOURCE-VERIFIED | Gisin et al. p. 15: a concern for phase systems, "since the interference visibility depends on the polarization states" | Said on the page |[0m
[37m| fq-09 | Passive reading: three slots with 1/4, 1/2, 1/4; only the middle interferes (42) | Exact | PROVEN and SOURCE-VERIFIED | P3; tests; Gisin et al. p. 25 | For equal splitting |[0m
[37m| fq-10 | A switch in place of the first splitter lets a receiver use all photons (42) | Method | SOURCE-VERIFIED | Gisin et al. footnote 35, PDF p. 26 | The source says it of an eavesdropper; the page says so |[0m
[37m| fq-11 | The interferometers must stay steady to a fraction of a wavelength (6, 42) | Limit | SOURCE-VERIFIED | Gisin et al. p. 25 | none |[0m
[37m| fq-12 | Frequency-bin: two frequencies are 0 and 1; mixing needs electro-optic modulators and pulse shapers (6, 30, 44) | Encoding | SOURCE-VERIFIED | Lukens and Lougovski p. 2, eq. (1) | Active devices |[0m
[37m| fq-13 | Real birefringence does both a turn and a phase; a turn in a real setup can weaken time and frequency interference (46) | Limit of the lab | SOURCE-VERIFIED | Gisin et al. pp. 15-16 | For frequency-bin this is said as "can", not measured here |[0m
[37m| fq-14 | Picture limits: nanosecond times, very close colors, a mix is not ignorance (20) | Model | SOURCE-VERIFIED and PROVEN | Gisin et al. p. 25 (a few ns); P2 | none |[0m
[37m| fq-15 | Lab: 60 settings, "Ideal probabilities" (50-52) | Model output | PROVEN | Tests run all 60 | none |[0m

[37m## Proofs[0m

[37m**P1. Loss.** If the one photon is lost, neither mode holds it, so no measurement on the modes returns a or b.[0m

[37m**P2. Turn and phase.** A real rotation by t takes (1, 0) to (cos t, sin t). At 45 degrees that is (1, 1)/sqrt 2, so horizontal or vertical each have probability 1/2, and rotating back by 45 degrees returns (1, 0). P(phi) multiplies the second amplitude by e^(i phi): the 0 and 1 probabilities do not change, and for (1, 1)/sqrt 2 the chance to read plus is |1 + e^(i phi)|^2 / 4 = cos^2(phi/2).[0m

[37m**P3. Three slots.** With equal splitters each of the four routes (short or long, twice) has probability 1/4. Short then short is the first slot, long then long the last, and the two mixed routes arrive together in the middle, with probability 1/2.[0m

[37m## Reported theorems[0m

[37mNone.[0m

[37m## Source errors and errata[0m

[37mCrossref showed no correction on 2026-12-24 for Gisin et al., Gisin and Thew, or Lukens and Lougovski. Azuma et al. p. 11 says time-bin coding is unaffected by birefringence, while Gisin et al. p. 15 says polarization is also a concern for phase coding: the page limits the first to basis states and states the second. Lukens and Lougovski was read in arXiv v1; the accepted manuscript of the Optica paper (OSTI 1337503) states the same encoding.[0m

[37m## Source manifest[0m

[37mFetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.[0m

[37m| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |[0m
[37m|---|---|---|---|---|---|---|[0m
[37m| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | arXiv v2 | 200, 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | Title and authors | PDF pp. 15-16, 23-26 |[0m
[37m| gisin-2007-communication | https://arxiv.org/pdf/quant-ph/0703255v1 | arXiv v1 | 200, 1222904 | `63e595f6e43dd0fcb7a1d0dd812241148551ea76ee0afa23047812c650908e69` | Title and authors | PDF pp. 1-2 |[0m
[37m| azuma-2023-repeaters | https://arxiv.org/pdf/2212.10820v2 | arXiv v2 | 200, 14420039 | `c2cb2bd70519786b3eba25502e54e0874a3fba2ed969285fa5370d302ca09fcf` | Title and authors | PDF pp. 11, 13 |[0m
[37m| lukens-2017-frequency | https://arxiv.org/pdf/1612.03131v1 | arXiv v1 | 200, 846177 | `53b9c7354ae495fc3cf0220ae5a1805a36f0b58a17ba602b2f8a86fc43de6679` | Title and authors | PDF pp. 2-3 |[0m
