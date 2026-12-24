# who-builds: lesson build (#240)

[Issue #240](https://github.com/alinademi/quantum-algos/issues/240). Writer evidence for a new lesson. Audited 2026-12-24 at commit 412b097f54ae917fb7ecfaaf7754f9093f76738c. Line numbers refer to `src/content/stops/who-builds.mdx` at that commit. Data and lab `src/lib/sims/who-builds.ts`, tests `who-builds.test.ts`.

**Scope:** main builders by qubit type, from big tech to startups and national labs. **Needs:** modality-compare (built).

**Rule for an entry:** a research paper with the maker's researchers as authors that reports work on hardware of that type, or, for one entry marked on the page, the maker's own announcement. No ranking, no counts, no money. A to Z. The curriculum's Sources cell now names what was used; the consulting firm's market report planned there was not used.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| wb-01 | Summary, myth (2-6) | Summary | covered by wb-02 to wb-09 | those rows | none |
| wb-02 | Big tech firms, startups and other specialist companies, government labs (kid, from 14) | Sourced fact | SOURCE-VERIFIED | entries table | none |
| wb-03 | One short description for each type (student, from 30) | Textbook | SOURCE-VERIFIED in the linked lessons | superconducting, trapped-ions, neutral-atoms, photonic, spin-qubits, annealing, topological | not re-audited here |
| wb-04 | Neutral atom example names (student) | Sourced fact | SOURCE-VERIFIED | entries table | none |
| wb-05 | A paper shows work done then, not a product or a rank (engineer, from 50) | Scope of evidence | PROVEN | the entry rule above | none |
| wb-06 | National laboratories lead five US Energy Department quantum centers, renewed November 2025 (engineer) | Government statement | SOURCE-VERIFIED | energy.gov article, 4 November 2025; science.osti.gov center list | the centers are not entries |
| wb-07 | Microsoft's topological results are disputed (engineer, list) | Status | SOURCE-VERIFIED in the linked lesson | topological | not re-audited here |
| wb-08 | Lab rows, Guess, badge "Math calculation" (a filtered list), not-shown list (from 62) | Lab output | PROVEN (numerical) | tests: each type returns a hand-written list | the data are the entries below |
| wb-09 | The list and each link (from 67) | Sourced fact | SOURCE-VERIFIED | entries table | university co-authors on several papers, as the page says |

## Entries

| Entry | Line | Version | URL | Bytes | SHA-256 | What was checked |
|---|---|---|---|---|---|---|
| Alice & Bob (superconducting) | 71 | arXiv v2 | https://arxiv.org/abs/2307.06617v2 | 8621870 | `982ef78028b364df136dce12419f609ed8e2b77ec4560ccff75182ef759f79cd` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Amazon (AWS) (superconducting) | 72 | arXiv v2 | https://arxiv.org/abs/2409.13025v2 | 40729675 | `f7a68a6b4c91c52328b8a839a63b5fda64d6e0cbb6258adc82d34c37755f8fa3` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| AQT (ion) | 73 | arXiv v3 | https://arxiv.org/abs/2101.11390v3 | 5759155 | `8b4522b9ee26dc62970689c9a194c5a692c59265243020def453241cc7121315` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Atom Computing (atom) | 74 | arXiv v3 | https://arxiv.org/abs/2401.16177v3 | 6700945 | `c7109943c92c30021450177c2ff913cad5fcd968fc99c7895d0c17c419a454c7` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| D-Wave (annealing) | 75 | arXiv v2 | https://arxiv.org/abs/2403.00910v2 | 8346904 | `f606bf3df4f703af2243b83a4deb9106c5cbd18ef3c5eb4357424715bbc5f0b2` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Diraq (spin) | 76 | arXiv v2 | https://arxiv.org/abs/2410.15590v2 | 8702239 | `0da12eeb2c1d3308ed61873f8a7ee6a2235dad36b11a9bdd9caf58ea525564ea` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Google (superconducting) | 77 | arXiv v1 | https://arxiv.org/abs/2408.13687v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Google (atom) | 78 | company announcement, 24 March 2026 | https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/ | 447502 | `335aa8cae1734ccafa4213419684adcbeb863bc0e2afa96dd97c450a86a9e1d9` | the post says the work is being expanded to neutral atoms |
| IBM (superconducting) | 79 | arXiv v2 | https://arxiv.org/abs/2305.13581v2 | 1048757 | `f33a00c6c35a007946d7a1ea960744ba3f6534a96382c2887fcf67b17bc7d083` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Infleqtion (atom) | 80 | arXiv v3 | https://arxiv.org/abs/2112.14589v3 | 10300461 | `5f0c2d3793c3a1d16c8906a4f9b701c5791d804045cf8e4267b57f020f37d548` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Intel (spin) | 81 | arXiv v2 | https://arxiv.org/abs/2410.16583v2 | 21479003 | `7446556a638baceddaf68501cab90dcd47678bfae81ad62c45e4c71b9eaaf1d2` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| IonQ (ion) | 82 | arXiv v1 | https://arxiv.org/abs/1903.08181v1 | 1833692 | `7baeadf18110d60c78fc77f4c406dbee99cc24eca359b19c8054497bd0f47d9b` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| IQM (superconducting) | 83 | arXiv v1 | https://arxiv.org/abs/2408.12433v1 | 3481130 | `ab76031aaad7614decf330039dcbbe3182375b97ebedc549a440800c25cbf512` | PDF p. 1: maker named among the authors; platform named on p. 3 |
| Lawrence Berkeley National Laboratory (superconducting) | 84 | arXiv v2 | https://arxiv.org/abs/2111.04572v2 | 1597349 | `601c902702e17a260af7cfd6c224ebcd35b08dee2810ec0abfae929896306a9e` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Microsoft (topological) | 85 | arXiv v4 | https://arxiv.org/abs/2401.09549v4 | 34682745 | `35e246c7e84f0c96f63faaa3395b563b05186e5501e3c110d1bdd29963c9ebb1` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| NIST (ion) | 86 | arXiv v1 | https://arxiv.org/abs/1604.00032v1 | 1353825 | `b5e2b5d8ab7607736fcb3e315a46fd15494ba40f931bc4df343b20ab3609f73e` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| ORCA Computing (light) | 87 | arXiv v3 | https://arxiv.org/abs/2503.14212v3 | 4842630 | `8dc89fa41ebb5136bd1fee95e32882e81e6a06cb488e2007aa96ac6d92db95f1` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Origin Quantum (superconducting) | 88 | arXiv v3 | https://arxiv.org/abs/2407.06687v3 | 22459604 | `bfae39959baa24102f7ab8a8552ae56ce999d80e451a02af3a56d215abc6ca0a` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Pasqal (atom) | 89 | arXiv v1 | https://arxiv.org/abs/2405.19503v1 | 3998652 | `51061b550398f8e0f62951d2605a1eb84416f553e5874876130c5c18791318bb` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| PsiQuantum (light) | 90 | arXiv v1 | https://arxiv.org/abs/2404.17570v1 | 13773004 | `8b603c62faee874e35eb070b0a6c3e67a71e6c7dd4b8f7ed00c12788578254e0` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Quandela (light) | 91 | arXiv v1 | https://arxiv.org/abs/2306.00874v1 | 12622939 | `dde79245732a403ba1e866c86aaa918a218fb1b104c3a1bf1df5752ffffd1202` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Quantinuum (ion) | 92 | arXiv v2 | https://arxiv.org/abs/2305.03828v2 | 5027304 | `f92fefd0e9bbf959c03972ffc6bdfe08c4d6228ec4037363c1a5a6ce6d1e3b8b` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Quantum Motion (spin) | 93 | arXiv v1 | https://arxiv.org/abs/2310.20434v1 | 7199561 | `49ea24a3ba3c8ef10453df867ecc462aaeaa51c8c519f99631bf5e48404a969a` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| QuEra (atom) | 94 | arXiv v1 | https://arxiv.org/abs/2306.11727v1 | 2648627 | `d930a5b4763a4e5e8e3a8e5c90d04cd00aa14183f64c3a5f9432ba42b9e19378` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Rigetti (superconducting) | 95 | arXiv v2 | https://arxiv.org/abs/2308.09240v2 | 7779723 | `162cc557070603ff420245413e6f275a3badd438a6e504e2d26bc4046c0b342a` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| RIKEN (superconducting) | 96 | arXiv v1 | https://arxiv.org/abs/2606.13010v1 | 5766475 | `3fc91ad6704936cf56da396f681e7518bd19676a2cfa137d01f8d7c4363e705d` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Silicon Quantum Computing (spin) | 97 | arXiv v2 | https://arxiv.org/abs/2404.08741v2 | 20246124 | `aa467eb96d518049676915b66c639e83a63b8f2225b9cdf4b6751465f1e3b6ca` | PDF p. 1: maker named among the authors; platform named on p. 1 |
| Xanadu (light) | 98 | arXiv v1 | https://arxiv.org/abs/2103.02109v1 | 10161574 | `344ce7f498e14213b26eb68634f60749d0e1539bb8c946d5eeb2900e2c9352cd` | PDF p. 1: maker named among the authors; platform named on p. 1 |

Notes. Infleqtion's paper names ColdQuanta; the company's announcement of 30 November 2022 gives the new name. D-Wave's gate-model page (dual-rail qubits) is linked, not listed as a second type: no D-Wave paper on it was read. The ORCA paper is on a memory for photons, the RIKEN paper on a control system for a 64-qubit chip developed there, the Lawrence Berkeley paper on circuits run on its testbed with university and company co-authors.

## Left out

- **Fujitsu:** its page answered with a security checkpoint; the only paper found with Fujitsu authors is on a software stack (arXiv:2507.23165), not on hardware.
- **Sandia QSCOUT:** its page says the testbed ends with fiscal year 2026.
- **Fermilab (SQMS):** the paper read is on superconducting cavities, not a processor.
- **Others, including QuantWare and university groups:** no paper was looked for or read. The page says the list is not complete.

## Sites that refused

intel.com, quantummotion.tech, alice-bob.com, global.fujitsu.com, aqt.lbl.gov and sqmscenter.fnal.gov refused automated requests and were not retried. Those makers rest on papers.

## Pages read as background

Bytes and hashes of the pages saved while choosing entries. Only the announcement, the D-Wave gate-model page, the Infleqtion announcement, the energy.gov article, the center list and the DARPA page are linked.

| Page | Bytes | SHA-256 |
|---|---|---|
| aqt | 747205 | `b6c601f27df6056596cefa59137acb558671fef06dd46741b954716789affce9` |
| atom | 83010 | `ef982341c34f04f199cd4537bd9ffde875dcc301d622ff9677a41297e39e6d00` |
| diraq | 499565 | `b097881ebe77ed97111e57f56a31a1460ad31f71cacfe167df83bf36adbe1e08` |
| dwave | 352884 | `6efa3cbb3faa472cd647c373aedd29902192370cd6b7ccdf779f9ca2b5a0f7df` |
| dwave-gate | 303546 | `4e1e169404763998c14796b651b18f9f256b81a7739ba9392b83366144b0744c` |
| google | 149053 | `135517725c1217c8ecfae00147dade7f57a61b32525f26d201d236cfaa9f9b4a` |
| google-na | 447502 | `335aa8cae1734ccafa4213419684adcbeb863bc0e2afa96dd97c450a86a9e1d9` |
| ibm | 118302 | `5a6d35cfb8e9bf8a8a739448e1e1d17cc60b1b8a3c2a8a3e2990a2e901a9c100` |
| infleqtion | 185083 | `e49cb09160b982054de90f33486fd8ab1adb0c557247c7776154292c0404d067` |
| infleqtion-name | 106153 | `74b12ae9f1cbbe9ee032eea649e3395cbc18bc07182c9c4f4907de6ee76a9c2b` |
| ionq | 242414 | `fbb0591dd8cc2f3fe77193ac6c2017fbecdb1ab4acb699dba5bfcc30edab900b` |
| iqm | 378465 | `6018b52147623e283c4162b766a317cb89d288349700823612588439abc91697` |
| microsoft | 149872 | `c87b256eed4ddc45ba461484d95d1f64212e3a0622aa68de9bc226ea4f829ef4` |
| nist | 114672 | `61225dbc2020efd6c68f6ee177c92717544daeb384a35e05c270ad4f815f031f` |
| orca | 131240 | `0b6023a77dc0728189b6cd463a4cfe6c70df7e119ccd409d1d7e5ac63649d21a` |
| origin | 336478 | `959da93cd5544b5385c910b607d7889d2e1f4aadc870d07e13c9ef390d7ccc0a` |
| pasqal | 295400 | `8ed7f457c33b2669889b8808e5419a3690f1ccadd9f75d018486a005932ba626` |
| psiquantum | 421427 | `cf9e2249d7a4e83649fdd088bcd8cc2e698842b1c48bd2f402711f2336ee13f0` |
| quandela | 164032 | `aa698fdfe4bfb1f29c916775a713dc66acd93f922b1b01b7016b3bcd45ca49e2` |
| quantinuum | 194821 | `ff17d644aefe6dd161408ad0d9365a719b106b49102075be7134b392ff37a479` |
| quera | 150208 | `9858a297e1cbcdee2318dc5d4da6de10c11d899ce19c514a1bf5a9ab4d89c146` |
| rigetti | 46854 | `84612a34e6cf4632b83db550c632bcbd05a1b42b55003e4088aae6862eebfcef` |
| sqc | 79905 | `c7c6d000f44bb2c91b7632946d81e6c06861f457ae523e6a6cc5bc974b2e89cb` |
| xanadu | 238390 | `0304a45334d3a55183cfe118961053d3ecfe1cb960cb71d46ca8b36ac4d9cef6` |
| doe | 130506 | `b40e7544ea506c62f7967a523de96a76dfab13edca4c0b11bf4228877a6e5bcf` |
| qis | 221593 | `d20c77ace376e15000307538f72f819c2a513d6a11b28455c52b5976e5fabe70` |
| qscout | 186026 | `7136169f693f0eb6ecf8d107e5f199a206714d241fb08462d27229ddb09e38e4` |
| darpa-qbi | 51189 | `a2dfcdbd67c9e7d694714017de7e37fbf546b702f99bea99f57123b648e8455e` |

## What goes out of date

Company names, what each maker builds, the centers' funding and the announcement entries. Every entry carries its read date.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 74c2cf41cbab289cf3eed77573adc11e8b1e127d

PASS. The review is the `Review:` line for this revision on [#240](https://github.com/alinademi/quantum-algos/issues/240).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
