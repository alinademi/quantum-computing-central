# qkd: lesson build (#285)

[Issue #285](https://github.com/alinademi/quantum-computing-central/issues/285). Writer evidence for a new lesson. Audited 2026-12-24 at commit c58690d79172497cae5c77fb03e59d78b691fe49. Line numbers refer to `src/content/stops/qkd.mdx` at that commit.

**Scope:** Real systems: weak laser pulses, detectors, key rate versus distance, and the full key pipeline. **Needs:** bb84, privacy-amplification. The comparison with post-quantum cryptography stays for qkd-vs-pqc.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qkd-01 | Weak laser pulses, single-photon detectors, decoys bound what a spy learns from multi-photon pulses; loss and false clicks limit distance; sifting, check, correction, shortening over an authenticated line (description, answer, kid) | Definition | SOURCE-VERIFIED; P3, P5 | Scarani pp. 7, 9, 10; Lo-Ma-Chen p. 1 | none |
| qkd-02 | Myth: past some length no key is promised; 40 km without and 142 km with decoys for the older experiment | Model output | PROVEN from the rates of qkd-07; tests | tests; Ma p. 2 says over 140 km with decoys | said as what the formulas promise, for those parameters |
| qkd-03 | Needs: authenticated line, devices the spy cannot enter, trusted random choices, devices as the proof assumes, trusted middle stations for long chains | Report | SOURCE-VERIFIED | Scarani p. 10; joint paper p. 4 | none |
| qkd-04 | Phase-randomized laser pulse: Poisson photon number; at mu = 0.5 about 9 in 100 pulses hold two or more | Formula and arithmetic | PROVEN (P1) and SOURCE-VERIFIED | Scarani p. 15, eq. 11; test | none |
| qkd-05 | Detector control by bright light, 2010, two commercial systems of that time, no errors show; authors told both makers, one had added countermeasures; defenses belong in the proof | Report | SOURCE-VERIFIED | Lydersen pp. 1, 4 | no maker named on the page |
| qkd-06 | Channel model and click and error chances | Formula | PROVEN from the model (P1) | Ma pp. 5-7, eqs. 7-11; tests sum over photon numbers | the paper prints a small-background form of Q; the page uses the exact sum of its own model |
| qkd-07 | Key rates with and without decoys, unlimited runs | Published theorem | SOURCE-VERIFIED, reported not proved | Lo-Ma-Chen p. 3, eq. 11; GLLP p. 17, eq. 50 | model said in the same paragraph |
| qkd-08 | Decoys: same yield and error for every strength when pulses differ in nothing else | Argument | PROVEN (P5) under that assumption | P5 | finite counts said to be left out |
| qkd-09 | Without decoys the usable strength is about 6 eta at most and the key about 3 eta^2; with decoys the key falls like eta | Theorem | PROVEN (P2, P4) | tests: limit and slopes | the condition Y0 much smaller than eta^2 said |
| qkd-10 | Worked example at 100 km: 1 photon in 126 passes, click 1.8 in 10,000, 1 in 100 background, multi-photon pulses 500 times the clicks, a splitting spy can cover every click, so no key without decoys | Arithmetic and argument | PROVEN (P1, P3) | P3 | spy with good tools and a lossless line said |
| qkd-11 | Direct links are under the repeaterless bound; twin-field has an untrusted middle station and a key falling like the square root of the transmittance | Report | SOURCE-VERIFIED | built lesson repeaterless-bound; Lucamarini and others p. 1 | none |
| qkd-12 | Boaron 2018: 421 km, 71.9 dB, 0.25 bit/s, finite, collective attacks. Liu 2023: 1002 km, 156.5 dB, 0.0034 bit/s unlimited; 952 km, 148.7 dB, 0.0031 bit/s finite, any attack. Li 2023: 10 km, 2.2 dB, 115.8 Mbit/s, finite, general attacks | Experiment report | SOURCE-VERIFIED | Boaron pp. 1-3; Liu pp. 9, 10, 29; Li pp. 3, 9 | preprint versions read; 148.7 dB is the sum 74.4 + 74.3 of Table II; the word record is not used |
| qkd-13 | NCSC, 5 August 2025: will not support QKD for government or military use; post-quantum cryptography as main answer; not to be relied on alone elsewhere; can work in some controlled settings with pre-shared keys | Report | SOURCE-VERIFIED | NCSC paper page | one quote |
| qkd-14 | Joint paper of four agencies, 26 January 2024: niche uses for now, not mature in security; post-quantum cryptography or pre-shared keys first; research should continue | Report | SOURCE-VERIFIED | joint paper p. 1 and conclusion p. 5; date on the BSI page | the PDF itself shows no date |
| qkd-15 | Lab, guess, badge Math calculation; picks | Model output | PROVEN; tests | tests | notShown said; decoy estimates taken as exact |

## Proofs

**P1.** With p_n = e^-mu mu^n / n!: sum_n p_n (1 - eta)^n = e^-mu e^(mu (1 - eta)) = e^(-eta mu). So Q = sum p_n [1 - (1 - Y0)(1 - eta)^n] = 1 - (1 - Y0) e^(-eta mu), and with e_n Y_n = Y0/2 + e_d [1 - (1 - eta)^n], E Q = Y0/2 + e_d (1 - e^(-eta mu)). Two or more photons: 1 - p_0 - p_1.

**P2.** Let g(mu) = 1 - (1 + mu) e^-mu. g(0) = 0 and g'(mu) = mu e^-mu >= mu (1 - mu), so g >= mu^2/2 - mu^3/3 >= mu^2/6 on [0, 1]. Also Q <= Y0 + eta mu. A key needs g/Q < 1, so mu^2/6 < Y0 + eta mu, so mu < 3 eta + sqrt(9 eta^2 + 6 Y0). The key is at most Q/2. When Y0 is much smaller than eta^2 this is mu up to about 6 eta and a key at most about (Y0 + 6 eta^2)/2.

**P3.** Splitting spy at 100 km, mu = 0.5: the photon number can be read without touching the bit, since the bit sits in another degree of freedom of each photon. From a pulse with two or more she keeps one until the bases are announced and sends the rest without loss to Bob, who sees each with chance 0.045. Pulses with two or more come with chance 0.090, so she can produce clicks up to at least 0.090 x 0.045 = 0.0041 per pulse, above the honest 0.00018. She blocks the rest.

**P4.** With decoys keep mu fixed. For Y0 much smaller than eta: Q = eta mu, Q1 = eta mu e^-mu, E = e1 = e_d, so R = (eta mu / 2) [e^-mu (1 - H(e_d)) - f H(e_d)], linear in eta. With e_d = 0.033, f = 1.22, mu = 0.48 the bracket is 0.23 > 0.

**P5.** A phase-randomized pulse is a mixture of photon-number states, and the n-photon state is the same for every strength mu when nothing else differs. So the spy's action, and with it the yield Y_n and error e_n, cannot depend on mu.

## Source errors and errata

None found in the parts read. No erratum was searched for.

## Registry changes

Added gottesman-2004-gllp, ma-2005-practical, boaron-2018-distance, li-2023-rate and anssi-2024-qkd-position; DOIs checked at Crossref. The three qkd reading picks are now exact pages: Scarani p. 10, Lydersen p. 1 and the joint paper p. 1; the Pirandola and Xu picks are replaced.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| scarani-2009-qkd | https://arxiv.org/pdf/0802.4155v3 | 1179575 | `dd1e1948a272ee049e1777ee426c84fb001035c9482105c456227d89e2823c5a` | 7, 9, 10, 15 |
| lo-2005-decoy | https://arxiv.org/pdf/quant-ph/0411004v4 | 137910 | `3c616c5ddb918369ba278721e0d4b429ab110ed46248570e95280b269ef73620` | 1-3 |
| ma-2005-practical | https://arxiv.org/pdf/quant-ph/0503005v5 | 376867 | `751559e724770c6e28d424279c7b8761e436a57f26ec1dc030bb58c592d0a740` | 2, 3, 5-7 |
| gottesman-2004-gllp | https://arxiv.org/pdf/quant-ph/0212066v3 | 366367 | `bb6e4102e94f65fe2ad2c2619392ef3f5035f3dd5a65a056111685bac8882953` | 16, 17 |
| lydersen-2010-blinding | https://arxiv.org/pdf/1008.4593v2 | 166962 | `f96600953cbfe130ae5dd9524da19fdfe906a9653e4ab5974829b637dfad2fe3` | 1, 4 |
| lucamarini-2018-twinfield | https://arxiv.org/pdf/1811.06826v1 | 599845 | `ef926364f10b270a32fa5d246154c538e9ddded9280405b325216fae706a21fd` | 1 |
| boaron-2018-distance | https://arxiv.org/pdf/1807.03222v1 | 323913 | `b76926c0d7bbd72563834cd8bfab9f707f01669331cefc89515d8e4cde51c2da` | 1-3 |
| liu-2023-twinfield | https://arxiv.org/pdf/2303.15795v1 | 3168952 | `6399945e5132982925d18e5f604dc764e04ccdd0f3cbb6147a2b066e33e710f7` | 9, 10, 29 |
| li-2023-rate | https://arxiv.org/pdf/2307.02364v1 | 4335348 | `1e70e378526c1cff990a2bc408bc7ce473766776b0b268eea9e5278d58c4a4ec` | 3, 9 |
| anssi-2024-qkd-position | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.pdf?__blob=publicationFile&v=4 | 475650 | `628a2b0552cdb7175ef8e40e2239044643e4a247677f17f48842c50b94d927c3` | 1, 4, 5 |
| bsi page for the date | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.html | 62593 | `0ce74bb4e0ca9292d8452c47d2c6657a6880fb7ba85bb63584128f13b3f4497c` | whole page |
| ncsc-2025-quantum-networking | https://www.ncsc.gov.uk/paper/quantum-networking-technologies | 236793 | `f5d17356a65cd24183510c0a35268dcdf547863f67425201d6b07df77694014c` | QKD section |

**Not checked:** journal versions; the security proofs behind the two rate formulas; the original GYS experiment paper (its numbers are as Ma and others print them); the proof paper of the Boaron scheme; any device; screen readers (#587).

**Join:** bb84, privacy-amplification and repeaterless-bound could link `/learn/qkd/` in a later link batch.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#285](https://github.com/alinademi/quantum-computing-central/issues/285).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 52): "steered" now links `/learn/qkd-hacking/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
