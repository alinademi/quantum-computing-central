# quantum-money: lesson build (#178)

[Issue #178](https://github.com/alinademi/quantum-algos/issues/178). Writer evidence for a new lesson. Audited 2026-12-24 at commit 303067978e8097746aeaa5b9baf9404b2a4a0bf0. Line numbers refer to `src/content/stops/quantum-money.mdx` at that commit. Sim `src/lib/sims/quantum-money.ts`, tests `quantum-money.test.ts`.

**Scope:** Wiesner's bank notes, how well they can be forged, and why public-key quantum money is much harder. **Needs:** no-cloning, bb84 (built).

**Model:** each qubit is one of four states with equal chance; one forger. Measure-and-copy, the optimal one-note copier, a bank that returns every note, and a bank that returns only passed notes. Exact amplitudes; nothing sampled. No public-key scheme is simulated.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qm-01 | A note holds qubits in secret states; only the bank has the list and checks it (3, 16-18, 30) | Scheme | SOURCE-VERIFIED | Molina p. 2; Aaronson §7.3.1 p. 57 | 20 qubits is this lesson's example |
| qm-02 | Wiesner proposed it around 1970; published 1983 (30) | History | SOURCE-VERIFIED | Nagaj p. 2 | none |
| qm-03 | A wrongly read qubit is disturbed; no perfect copy of an unknown state (20, 30) | Theorem | SOURCE-VERIFIED | Aaronson §7.2-7.3; no-cloning lesson | none |
| qm-04 | Measure and copy: 5/8 per qubit both pass, at every real angle, one alone 3/4 (20, 32-36, 53) | Theorem | PROVEN | P1; test; Aaronson §8.1 p. 59 for 0/1 | none |
| qm-05 | One note, two out, no bank, four states uniform: no more than (3/4)^n (3, 6, 38, 59) | Theorem, reported | SOURCE-VERIFIED | Molina Theorem 1, p. 2 | Upper bound not re-derived here. Conditions said |
| qm-06 | A copier reaches 3/4; either copy alone 5/6 (38, 55-59) | Exact numbers | PROVEN | P2; test on the matrices of Molina §3.2 p. 7 | none |
| qm-07 | 20 qubits: 0.0083% and 0.32%; about 8 in 100,000 and 3 in 1,000 (20, 38) | Arithmetic | PROVEN | (5/8)^20, (3/4)^20; test | none |
| qm-08 | A bank that returns failed notes: one check per qubit reads the list (22, 42) | Theorem | PROVEN | P3; test on every note up to three qubits; Lutomirski pp. 1-2 | none |
| qm-09 | A bank that returns only passed notes: still broken, with risk as small as wanted (22, 43) | Theorem | SOURCE-VERIFIED | Nagaj pp. 2, 6-8; P4 | none |
| qm-10 | A fresh note after each check stops both attacks; the bank must still be asked (45) | Source statement | SOURCE-VERIFIED | Aaronson §8.1 p. 61; Nagaj abstract | none |
| qm-11 | A public check needs a computational assumption (47) | Argument | SOURCE-VERIFIED | Aaronson §8.1.2 p. 62 | none |
| qm-12 | Probe attack: c = cos^2N(π/2N), 2Nn checks, ((1 + c²)/2)^n over random notes, 1.3%, 61.4%, 95.2% at 20 qubits (61-65) | Exact | PROVEN | P4; tests run the probe on every state | Both runs on every qubit, as said; N even |
| qm-13 | As of 2022 no publicly checkable scheme was proven secure from standard assumptions (67) | Source statement | SOURCE-VERIFIED | Liu p. 1 | Dated |
| qm-14 | Hidden subspaces with black-box checks: unconditionally secure (69) | Theorem, reported | SOURCE-VERIFIED | Aaronson and Christiano, abstract and Theorem 27 p. 32 | Oracle model, said |
| qm-15 | Polynomial version over F2, degree at least 3: subspace recovered by a polynomial-time quantum algorithm (70) | Attack, reported | SOURCE-VERIFIED | Bilyk pp. 3, 6 (Problem 3.2) | Preprint; proof not re-derived |
| qm-16 | Obfuscated version secure given injective one-way functions and iO, quantum-secure (71) | Theorem, reported | SOURCE-VERIFIED | Zhandry pp. 1, 38, 43 | Proof not re-derived |
| qm-17 | Aaronson's stabilizer scheme insecure for most parameter choices (72) | Attack, reported | SOURCE-VERIFIED | Lutomirski and others p. 6 | none |
| qm-18 | Zhandry's degree-2 hash scheme: notes can be copied (73) | Attack, reported | SOURCE-VERIFIED | Bilyk pp. 3, 11-12 | Preprint; proof not re-derived |
| qm-19 | The lattice family, Khesin-Lu-Shor included, cannot be secure and publicly checkable (74) | Theorem, reported | SOURCE-VERIFIED | Liu p. 3 | Proof not re-derived |
| qm-20 | Group action scheme secure in the generic group action model if D2X/min holds (75) | Theorem, reported | SOURCE-VERIFIED | Zhandry p. 2, Theorem 4.13 p. 35 | Proof not re-derived |
| qm-21 | Quantum lightning: not even the mint can make two identical notes (77) | Definition | SOURCE-VERIFIED | Zhandry p. 1 | none |
| qm-22 | Qubits are hard to keep for long (24) | Limit | SOURCE-VERIFIED | Lutomirski and others p. 1 (2009) | none |
| qm-23 | Lab, guess and labels, "Math calculation" (81-84) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1.** Let the forger measure in a real basis and get a result that has probability p for the true state. Both copies show that result, and each passes with probability p. So both pass with p·p·p summed over the two results: p³ + (1 − p)³ = 1 − 3p(1 − p). For the basis at angle θ, p(1 − p) is (sin² 2θ)/4 for 0 and 1 and (cos² 2θ)/4 for + and −, averaging 1/8. So the average is 5/8. One copy alone passes with p² + (1 − p)², average 3/4.

**P2.** A0†A0 + A1†A1 = I, so the map is a channel. For each of the four states ψ, the sum over k of |<ψψ|A_k ψ>|² is 3/4, and the chance that one output passes is 5/6. The test computes all of these from the matrices.

**P3.** Apply X to one qubit and hand in the note. If the qubit is + or −, X changes only the sign, the check passes and the note comes back as listed: measure it in +/−. If it is 0 or 1, the check fails and the bank returns the orthogonal state; X restores it: measure in 0/1.

**P4.** The probe starts at 0 and turns by π/2N before each step. The check keeps only the part of ±Xψ along ψ, which is ±<ψ|X|ψ>: 0 for 0 and 1, +1 or −1 for + and −. For 0 and 1 the probe is reset each time and survives a step with cos²(π/2N), so c = cos^2N(π/2N) over N steps. For the matching sign the probe turns to 1; for the other sign it goes back and forth and ends at 0 for even N; neither is ever caught. Two runs: + and − survive surely, 0 and 1 with c². Average over four states and n independent qubits: ((1 + c²)/2)^n.

## Reported results

The optimal bound (qm-05) and the public-key results (qm-14 to qm-20) are quoted as the authors'.

## Source errors and errata

None found. Wiesner's own 3/4 counts one forged note passing, not two; the lesson does not use his number.

## The 1983 paper

The writer read a course-site copy of Wiesner, "Conjugate coding" (https://mitqcrypto.github.io/wiesner.pdf, 200, 434128 bytes, SHA-256 `7706ed0dd001e3f8db7c406ce3c2716d07ae4b12e5b4c9e596e4e1da4a25c102`, PDF pp. 6-8). It is not an author, publisher or repository copy, so, as decided on #504 for another paper, no claim rests on it, the lesson does not link it, and references.md records the original as not read from a lawful copy.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| molina-2013-counterfeiting | https://arxiv.org/pdf/1202.4010v1 | arXiv v1 | 200, 201898 | `a95b64d9fc03c8286171694006ed6219374a75360152d27a6ab63a0f338eb2a6` | arXiv stamp and title | PDF pp. 1-3 (Theorem 1), 7 (§3.2) |
| lutomirski-2010-online | https://arxiv.org/pdf/1010.0256v1 | arXiv v1 | 200, 72341 | `d97e88071c8d7b27d44a8f935a7e32d5d854f205a28c966e2a32220e6f9bd66c` | arXiv stamp and title | PDF pp. 1-2 |
| nagaj-2014-adaptive | https://arxiv.org/pdf/1404.1507v4 | arXiv v4 | 200, 642246 | `5963625dadd5eaba8070ccdb1d0efe4cd5a386dbd50d04426d6fc8d1ef0373dd` | arXiv stamp and title | PDF pp. 2, 6-8 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | live file | 200, 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Title page | PDF pp. 57-62 (§7.3, §8.1) |
| broadbent-2015-beyond | https://arxiv.org/pdf/1510.06120v2 | arXiv v2 | 200, 525495 | `b1f38c435e3414eb0dfef963fea7adbd0d614b400af0d9ec77448d942ea1a1f8` | arXiv stamp and title | §3.1 |
| aaronson-2012-money | https://arxiv.org/pdf/1203.4740v3 | arXiv v3 | 200, 533475 | `fb1e8ce94f7d41bafbc11a9b5facc7a1601d291e6a8976ab91c5e0827f7e17e8` | arXiv stamp and title | PDF pp. 1, 32 (Theorem 27) |
| lutomirski-2009-breaking | https://arxiv.org/pdf/0912.3825v1 | arXiv v1 | 200, 251402 | `a65d048afe0c7e303b943771210adc8b7f3ae4c4f0869e01615c27765fd7bd53` | arXiv stamp and title | PDF pp. 1, 6 |
| bilyk-2022-cryptanalysis | https://arxiv.org/pdf/2205.10488v2 | arXiv v2 | 200, 281602 | `8034e1cffbff295fd23e77da5d16410684916f6ed163362f67c0d40036134643` | arXiv stamp and title | PDF pp. 1, 3, 6, 11-12 |
| liu-2022-money-lattices | https://arxiv.org/pdf/2211.11994v2 | arXiv v2 | 200, 710070 | `c73f31e96ef46c095f60a11f697f11b6e3773b5d76b53daf1ba70e41f96a33e1` | arXiv stamp and title | PDF pp. 1, 3 |
| zhandry-2019-lightning | https://arxiv.org/pdf/1711.02276v3 | arXiv v3 | 200, 792927 | `94fa8cb29f8ba107f572588931916dbebdd5e429df67e777c862fd900f2270f6` | arXiv stamp and title | PDF pp. 1, 38, 43 (Corollary 6.6) |
| zhandry-2025-group-actions | https://arxiv.org/pdf/2307.12120v5 | arXiv v5 (TheoretiCS text) | 200, 627327 | `58fa00537d505dcfeae7b854e122fbf875a7f0dc5b7360306597996de6f5a936` | Title and journal header | PDF pp. 2, 35 (Theorem 4.13) |

## Independent review, 2026-12-24, revision b72aaa56c8871ee5db0aa61daab27b643a3d36ed

PASS. The review is the `Review:` line for this revision on [#178](https://github.com/alinademi/quantum-algos/issues/178).
