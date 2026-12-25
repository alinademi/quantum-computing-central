# utility-2023: lesson build (#167)

[Issue #167](https://github.com/alinademi/quantum-algos/issues/167). Writer evidence for a new lesson. Audited 2026-12-24 at commit d8dfe307a0ec46fd00a242ea05ca1f5f6b6d4019. Line numbers refer to `src/content/stops/utility-2023.mdx` at that commit. Sim `src/lib/sims/utility-2023.ts`, tests `utility-2023.test.ts`.

**Scope:** 127-qubit Eagle with error mitigation (2023), then fast classical replies (tensor networks and Pauli-term methods). **Needs:** advantage, error-mitigation (built).

**Model:** the qubits that can affect a readout, counted on the device's link map. Not a simulation of the experiment or of any reply.

## Open gate

**The reader link to Kim and others (https://www.nature.com/articles/s41586-023-06096-3.pdf, lines 28, 38 and the reading pick) did not open on 2026-12-24:** the journal answered HTTP 503, "Backend is unhealthy". The archive page on pmc.ncbi.nlm.nih.gov showed a browser check to this client (not bypassed). The claims were read from the Europe PMC full text. An earlier audit recorded HTTP 200 for the journal link on 2026-12-06 (docs/audits/batch-22-source-reread-2026-12-06.json). The observer must open it before a PASS.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ut-01 | 127-qubit Eagle, June 2023, mitigation, "evidence for utility before fault tolerance" (2, 3, 16, 28) | Experiment, their claim | SOURCE-VERIFIED | Kim, title and abstract; publication date 14 June 2023 | "utility" is said to be their word |
| ut-02 | "beyond the reach of current brute-force classical computation" (3, 38) | Quote | SOURCE-VERIFIED | Kim, abstract | not a proved speedup, said so |
| ut-03 | Kicked Ising steps, links of the chip, 20 steps, 2,880 gates (28, 55) | Method | SOURCE-VERIFIED | Kim, main text; configuration file | none |
| ut-04 | RX on every qubit, then RZZ(-pi/2) on every link; Clifford at multiples of pi/2 (55) | Definition | SOURCE-VERIFIED; PROVEN | Begusic and Chan eq. 1; Tindall p. 1; test rebuilds the printed readouts | none |
| ut-05 | Noise learned, amplified, extrapolated; gains; twirling; readout correction; biased (30, 57) | Method | SOURCE-VERIFIED | Kim, main text and figure captions | no tool explained; linked |
| ut-06 | Circuits A, B, C and their readouts (34-36, 59) | Experiment | SOURCE-VERIFIED | Kim, Figs. 3 and 4 captions; readout letters from Begusic and Chan Fig. 1; test | none |
| ut-07 | What had an exact answer: A yes (MPS 2,048 "exact" for 17 qubits); B and C only at special angles; B exact later (34-36, 59) | Exactness | SOURCE-VERIFIED | Kim, main text; Begusic, Gray and Chan p. 4 (exact result for their Fig. 3D) | "exact" only where a paper says it |
| ut-08 | 30 qubits and 17 GB; 68 qubits; brute force is not every method (40) | Calculation; source | PROVEN; SOURCE-VERIFIED | 16 x 2^30 = 17,179,869,184; Kim: brute force up to 30 qubits; "light cone expands to 68 qubits" | the 30 is with commuting gates left out |
| ut-09 | Reach counts and the rule (40, 61, lab) | Derivation | PROVEN | Proof below; utility-2023.test.ts | 59 and 68 both shown for Fig. 3c |
| ut-10 | Run times 8 h and 30 h a point; quantum wall-clock about 4 h and 9.5 h (59) | Experiment | SOURCE-VERIFIED | Kim, paragraph on execution times | the paper does not say clearly whether the quantum time is per point; the page does not |
| ut-11 | Tindall: run, comparison (44, 65) | Reply | SOURCE-VERIFIED | pp. 1, 3, 4 | none |
| ut-12 | Kechedzhi: smaller circuits, one GPU, against the experiment (66) | Reply | SOURCE-VERIFIED | pp. 1, 5 | none |
| ut-13 | Begusic and Chan: run, comparison (45, 67) | Reply | SOURCE-VERIFIED | pp. 1-2 | none |
| ut-14 | Anand and others: two at IBM; comparison; up to 20% (46, 68) | Reply | SOURCE-VERIFIED | pp. 1, 3, 4 | none |
| ut-15 | Dalla Torre and Roses (69) | Reply | SOURCE-VERIFIED (opening page) | p. 1 | nothing beyond the opening page |
| ut-16 | Liao and others: exact for B in 3 s on one CPU; C extrapolated (70) | Reply | SOURCE-VERIFIED (opening page) | p. 1: "exact results in 3 seconds" | nothing beyond the opening page |
| ut-17 | Begusic, Gray and Chan: under 0.01 estimated, about a day on one GPU (47, 71) | Reply | SOURCE-VERIFIED | pp. 1, 8 | none |
| ut-18 | Rudolph and others (72) | Reply | SOURCE-VERIFIED (pp. 1 and 7) | p. 1 and p. 7 | nothing beyond those pages |
| ut-19 | Patra and others: 5 steps; comparisons (73) | Reply | SOURCE-VERIFIED (pp. 1-2) | p. 2 | the page says nothing about their other sizes |
| ut-20 | Myth: of 11 measured points for circuit C, one outside its error bar, one at the limit; most agree (4-6, 22) | Reply's statement | SOURCE-VERIFIED | Begusic, Gray and Chan p. 8 (6pi/32 and 7pi/32), Fig. 9A p. 9 | the total 11 was counted from the figure by the writer; the paper gives no number |
| ut-21 | Kid picture and its break (16-22) | Picture | PROVEN | Plain form of ut-01, ut-05, ut-11, ut-20 | none |
| ut-22 | Lab rows, Guess, badge, not-shown list (79-81) | Model output | PROVEN | utility-2023.test.ts | none |

## Proofs

**Reach (upper bound).** Write the circuit as U and the readout as a Pauli product O; the value is <0|U' O U|0>, with U' the inverse of U. Peel gates from the end of U. A gate that commutes with the current operator cancels with its inverse and changes nothing: so a gate on qubits outside the operator's support adds no qubit, and R_ZZ on a link commutes with a product that has only I or Z on both ends. A gate that does not commute can add at most the other qubit of its link. So after k steps the support lies in the set the lab counts, and a change to the starting state outside that set cannot change the value. An X rotation turns Z into a mix of Z and Y, so after the first rotation layer met every reached qubit can pass the reach. "Every gate counted" drops the commuting argument for the first layer and is a weaker (larger) bound. Both bounds hold for every angle; at special angles fewer qubits may matter.

**Check.** A six-qubit chain, state vector from `src/lib/quantum.ts`: a kick on a qubit outside the counted reach leaves the readout unchanged to 10^-9, and a kick on the last qubit inside changes it.

**Map and gate order.** Z on qubit 13, and on qubit 58, carried through five steps at angle pi/2 with the 144 pinned links, gives exactly the three readouts printed in the paper's figures (qubit by qubit and letter by letter).

**Memory.** n qubits have 2^n complex amplitudes; at 16 bytes each, 16 x 2^n bytes.

## Map compared with the source

The model builds the links from seven rows and 24 bridge qubits. `utility-2023.test.ts` holds the 144 links of the configuration file named below (directions dropped) and compares the two sets: equal, none missing, none extra.

## What goes out of date

Faster or exact classical results for circuit C; the registry links.

## Source errors and errata

Errata search: not run.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, default client, no cookies, logged out, HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key or file | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| kim-2023-utility | https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10266970/fullTextXML | version of record, open archive text | 142830 | `9a17feedf339227a14e636dac8398cc7075cca7676ccc5b44e4314100e59bd91` | Title, authors, journal and dates in the archive record | Abstract, main text, figure captions, Methods. No page numbers; supplement and figure images not read |
| tindall-2024-kicked | https://arxiv.org/pdf/2306.14887v3 | arXiv v3 | 1763209 | `eb93b5d42ffb80173fe618b431e35521be8feab2615800eb34113f8cc8d150a5` | Title and authors in the body; arXiv record names PRX Quantum 5, 010308 | PDF pp. 1-5 |
| kechedzhi-2024-volume | https://arxiv.org/pdf/2306.15970v2 | arXiv v2 | 934003 | `6109c53990b5aa821d42775163a043b7812a8d43c22771001aab0adc15b1ec89` | Title and authors in the body; Crossref | PDF pp. 1, 2, 4, 5, 8 only |
| begusic-2023-sparse | https://arxiv.org/pdf/2306.16372v1 | arXiv v1 | 398439 | `89cb75378fe98fc66f09b2586482b915983c351107ccee9ba5a7a0b348235433` | Title and authors in the body | PDF pp. 1-3 |
| anand-2023-benchmarking | https://arxiv.org/pdf/2306.17839v1 | arXiv v1 | 1536745 | `f7c55e5a5239f1005528c809c1d6e9ede7730e92d44fb2171e6b00266ccea451` | Title, authors and affiliations in the body | PDF pp. 1, 3, 4, 8 only |
| dallatorre-2023-meanfield | https://arxiv.org/pdf/2308.01339v2 | arXiv v2 | 382257 | `a67737f042a9062f38bb8554259f24a890d5cf09fe33bb3b0e437f85d26269dc` | Title and authors in the body | Opening page only |
| liao-2023-pepo | https://arxiv.org/pdf/2308.03082v1 | arXiv v1 | 1060310 | `c201a5645b5b67bac817bcbea5f401f083481d8c541bc3527064f2b2671c32ad` | Title and authors in the body | Opening page only |
| begusic-2024-converged | https://arxiv.org/pdf/2308.05077v3 | arXiv v3 | 6921854 | `d9b184ac4517043527cf7f6a7f7508bca0b1a9750842441dddf72473405bfed7` | Title and authors in the body; arXiv record names Sci. Adv. 10, eadk4321 | PDF pp. 1, 2, 4, 5, 8, 9, 18 |
| rudolph-2023-lowesa | https://arxiv.org/pdf/2308.09109v1 | arXiv v1 | 1894549 | `efb664e1bd0701e31061dab0474fb60b164ea8b850caa7f11eae6bd92a1c89f6` | Title and authors in the body | PDF pp. 1 and 7 only |
| patra-2024-gpeps | https://arxiv.org/pdf/2309.15642v3 | arXiv v3 | 3067417 | `aafacaf117d5a3a536760900800f473ef2c806f0c4485838e24db44712bc7fc6` | Title and authors in the body; arXiv record names Phys. Rev. Research 6, 013326 | PDF pp. 1-2 only |
| larose-2024-history | https://arxiv.org/pdf/2412.14703v3 | arXiv v3 | 841209 | `a5076f216ba4ac31fbd9ec2740ecc85ef7711c65b2c7e1df42f9f9dc8014cc06` | Title and author in the body | Section 2.8, PDF pp. 14-15 |
| ibm_kyiv configuration | https://raw.githubusercontent.com/Qiskit/qiskit-ibm-runtime/0.53.0/qiskit_ibm_runtime/fake_provider/backends/kyiv/conf_kyiv.json | qiskit-ibm-runtime 0.53.0 (commit 1442910618d9fcf3aea544892256a1033452bf2d), Apache-2.0 | 147861 | `6f258b750726b9cfaf90448f09c3ba711ac18f9175aa39ffb10de873a3dc0157` | Official repository of the maker; backend_name ibm_kyiv, 127 qubits, Eagle r3 | coupling_map: all 144 undirected links |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#167](https://github.com/alinademi/quantum-algos/issues/167).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 63): "classical replies" now links `/learn/classical-pushback/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
