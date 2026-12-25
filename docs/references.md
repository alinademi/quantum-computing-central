# References

Learn more links for every stop in `docs/curriculum.md`: Sources, then the picks for each stop, best first.

Rules (under AGENTS.md, the [science rules](science-rules.md) and the [audit reference gate](audits/README.md#reference-gate-and-local-source-copies-519)):

- Free to read: no paywall, no login, no paid books.
- Each link opens at the topic: a chapter, section or lecture page, a PDF at `#page=N`, or a paper about exactly that stop. `Part` says where to look.
- arXiv papers normally link to the abstract page (it offers HTML and PDF); the actual free body must also be verified. A version-pinned paper, textbook or lecture PDF may link directly to a verified positive page number. Never a doi.org landing page or a site home page for a reader pick or inline citation. A Sources row may identify an official catalogue homepage; use its exact part in the reader link.
- University level or better: lecture notes, free textbooks, encyclopedias, peer-reviewed papers, standards. Official docs only for software stops.
- Right level: beginner stops get beginner reading.
- When the free arXiv copy has another title than the journal version, the Note says `arXiv title: "..."`.
- Never from memory. Query registered identifiers and inspect the actual body, authoritative identity, version, and exact location. Older registry entries are not all verified; a dash in the Sources URL column means no catalogue URL, not verified access. A separate reader pick may exist.
- `python3 scripts/check-ref.py docs/references.md` checks online identifier/title/DOI year metadata and reader link structure. Use `--offline` for local rules only (no network; not metadata or body verification). Add `--links` to check nonblank Sources URLs, reader picks and the links in lessons, word pages and blog posts, plus arXiv full-text availability. A robot check page is an access limit, not a pass. A link or DOI lookup that got no answer (timeout, connection failure, HTTP 429 or 5xx) is tried once more at the end; over 30 open links, or DOIs, is a wide outage and none are tried again. Links that a script cannot fetch are listed under [Known access limits](#known-access-limits). These are mechanical checks, not proof of authenticity, free access or scientific support.
- Approval, local copies, provenance, unresolved scoped failures and the distinct global replay are governed by the [audit reference gate](audits/README.md#reference-gate-and-local-source-copies-519). Use a lawful free equivalent if needed. Do not bypass access controls or claim that HTTP 200, an abstract or checksum verifies a source.

## Sources

| key | Authors | Year | Title | Venue | Type | Level | DOI | arXiv | URL | Note |
|---|---|---|---|---|---|---|---|---|---|---|
| aaronson-2020-counting | Aaronson and Rall | 2020 | Quantum Approximate Counting, Simplified | arXiv | Paper | Research | - | arXiv:1908.10846 | https://arxiv.org/abs/1908.10846v3 | v3; Theorem 1 on p. 4; Theorem 3 on p. 11 |
| abdurakhimov-2024-iqm | Abdurakhimov et al. | 2024 | Technology and Performance Benchmarks of IQM's 20-Qubit Quantum Computer | arXiv | Preprint | Research | - | arXiv:2408.12433 | https://arxiv.org/abs/2408.12433v1 | read 24 December 2026 |
| acin-2007-device-independent | Acín et al. | 2007 | Device-independent security of quantum cryptography against collective attacks | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.230501 | arXiv:quant-ph/0702152 | - | - |
| apple-2024-pq3 | Apple Security Engineering and Architecture | 2024 | iMessage with PQ3: The new state of the art in quantum-secure messaging at scale | Apple Security Research | Docs | University | - | - | https://security.apple.com/blog/imessage-pq3/ | 21 February 2024 |
| arrazola-2021-photons | Arrazola et al. | 2021 | Quantum circuits with many photons on a programmable nanophotonic chip | Nature | Paper | Research | 10.1038/s41586-021-03202-1 | arXiv:2103.02109 | https://arxiv.org/abs/2103.02109v1 | journal text not read; read 24 December 2026 |
| asenbaum-2020-equivalence | Asenbaum et al. | 2020 | Atom-Interferometric Test of the Equivalence Principle at the 10 − 12 Level | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.191101 | arXiv:2005.11624 | - | v2 dated June 2020 |
| aws-braket-enable | Amazon Web Services | - | Enable Amazon Braket | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-enable-overview.html | Read 24 December 2026 |
| aws-braket-pricing | Amazon Web Services | - | Amazon Braket Pricing | AWS | Documentation | University | - | - | https://aws.amazon.com/braket/pricing/ | Read 24 December 2026 |
| azar-2026-fluxonium | Azar et al. | 2026 | Characterization and Comparison of Energy Relaxation in Fluxonium Qubits | arXiv | Paper | Research | - | arXiv:2603.23636 | - | - |
| backes-2024-antenna | Backes et al. | 2024 | Performance of antenna-based and Rydberg quantum RF sensors in the electrically small regime | Applied Physics Letters | Paper | Research | 10.1063/5.0222827 | arXiv:2408.14704 | - | - |
| bahrami-2026-transmon | Bahrami et al. | 2026 | High-fidelity single qubit gates enabled by high-coherence transmons in the charge sensitive regime | arXiv | Preprint | Research | - | arXiv:2612.10217 | https://arxiv.org/abs/2612.10217v1 | v1, 7 December 2026 |
| bai-2021-dilithium | Bai et al. | 2021 | CRYSTALS-Dilithium: Algorithm Specifications and Supporting Documentation (Version 3.1) | CRYSTALS project website | Docs | Research | - | - | https://pq-crystals.org/dilithium/data/dilithium-specification-round3-20210208.pdf | Round 3 text, 8 February 2021; read 24 December 2026 |
| bai-2025-haystac | Bai et al. | 2025 | Dark Matter Axion Search with HAYSTAC Phase II | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.151006 | arXiv:2409.08998 | - | v4 pp. 1, 4, 5: Phase IIc/d limits, mode crossings, density |
| bao-2015-scattering | Bao et al. | 2015 | Universal Quantum Computation by Scattering in the Fermi-Hubbard Model | New Journal of Physics | Paper | Research | 10.1088/1367-2630/17/9/093028 | arXiv:1409.3585 | https://arxiv.org/abs/1409.3585 | - |
| bardin-2019-cryomodulator | Bardin et al. | 2019 | A 28nm Bulk-CMOS 4-to-8GHz <2mW Cryogenic Pulse Modulator for Scalable Quantum Computing | IEEE International Solid-State Circuits Conference | Paper | Research | 10.1109/isscc.2019.8662480 | arXiv:1902.10864 | https://arxiv.org/abs/1902.10864v1 | v1 read |
| barrett-2013-memory | Barrett, Colbeck and Kent | 2013 | Memory Attacks on Device-Independent Quantum Cryptography | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.110.010503 | arXiv:1201.4407 | - | v6 p. 1 |
| battistel-2023-realtime | Battistel et al. | 2023 | Real-Time Decoding for Fault-Tolerant Quantum Computing: Progress, Challenges and Outlook | arXiv | Preprint | Research | - | arXiv:2303.00054 | https://arxiv.org/pdf/2303.00054v2 | Preprint version of May 2023; read 24 December 2026 |
| bernstein-2009-collision | Bernstein | 2009 | Cost analysis of hash collisions: Will quantum computers make SHARCS obsolete? | Author's website | Preprint | Research | - | - | https://cr.yp.to/hash/collisioncost-20090823.pdf | Version of 23 August 2009; read 24 December 2026 |
| berry-2013-sparse | Berry et al. | 2013 | Exponential improvement in precision for simulating sparse Hamiltonians | arXiv | Paper | Research | - | arXiv:1312.1414 | https://arxiv.org/abs/1312.1414v2 | v2; Lemma 3.6 on p. 9 |
| beullens-2022-ibm-note | Beullens | 2022 | Breaking Rainbow takes a weekend on a laptop | IBM Research blog | Docs | University | - | - | https://research.ibm.com/blog/breaking-rainbow-quantum-safe | Published 13 October 2022; an account of the paper, not the paper; read 24 December 2026 |
| bichsel-2020-silq | Bichsel et al. | 2020 | Silq: a high-level quantum language with safe uncomputation and intuitive semantics | Proceedings of the 41st ACM SIGPLAN Conference on Programming Language Design and Implementation | Paper | Research | 10.1145/3385412.3386007 | - | https://files.sri.inf.ethz.ch/website/papers/pldi20-silq.pdf | pp. 1-3 |
| bidel-2019-airborne | Bidel et al. | 2019 | Absolute airborne gravimetry with a cold atom sensor | arXiv | Paper | Research | - | arXiv:1910.06666 | - | - |
| biamonte-2008-adiabatic | Biamonte and Love | 2008 | Realizable Hamiltonians for universal adiabatic quantum computers | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.012352 | arXiv:0704.1287 | https://arxiv.org/abs/0704.1287v2 | v2 p. 1; journal text not read |
| biamonte-2017-qml | Biamonte et al. | 2017 | Quantum machine learning | Nature | Review | Graduate | 10.1038/nature23474 | arXiv:1611.09347 | https://arxiv.org/abs/1611.09347v2 | journal text not read |
| bilyk-2022-cryptanalysis | Bilyk, Doliskani and Gong | 2022 | Cryptanalysis of Three Quantum Money Schemes | arXiv | Paper | Research | - | arXiv:2205.10488 | - | - |
| bip-360-p2mr | Beast et al. | 2024 | BIP 360: Pay-to-Merkle-Root (P2MR) | Bitcoin Improvement Proposals | Docs | Research | - | - | https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki | Draft, version 0.13.0 |
| bis-2024-quantum-rule | Bureau of Industry and Security | 2024 | Commerce Control List Additions and Revisions; Implementation of Controls on Advanced Technologies (89 FR 72926) | Federal Register | Standard | University | - | - | https://www.govinfo.gov/content/pkg/FR-2024-09-06/pdf/2024-19633.pdf | Effective 6 September 2024; read 24 December 2026 |
| bis-2026-quantum-rule | Bureau of Industry and Security | 2026 | Implementation of Certain Controls on Critical Quantum and Semiconductor Technologies (91 FR 82664) | Federal Register | Standard | University | - | - | https://www.govinfo.gov/content/pkg/FR-2026-12-15/pdf/2026-25447.pdf | Effective 15 December 2026; read 24 December 2026 |
| bland-2025-transmon | Bland et al. | 2025 | Millisecond lifetimes and coherence times in 2D transmon qubits | Nature | Paper | Research | 10.1038/s41586-025-09687-4 | arXiv:2503.14798 | https://arxiv.org/abs/2503.14798v1 | arXiv title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond" |
| boto-2018-wearable | Boto et al. | 2018 | Moving magnetoencephalography towards real-world applications with a wearable system | Nature | Paper | Research | 10.1038/nature26147 | - | https://pure-oai.bham.ac.uk/ws/portalfiles/portal/48029002/Complete_submission.pdf | University of Birmingham repository, peer reviewed version; read 24 December 2026 |
| boeing-2025-flight | Boeing | 2025 | Beyond GPS | Boeing Innovation Quarterly | Vendor release | Intro | - | - | https://www.boeing.com/innovation/innovation-quarterly/2025/03/beyond-gps-quantum-navigation-flight-test | Company claim, 11 March 2025; read 24 December 2026 |
| boyer-1996-bounds | Boyer, Brassard, Hoyer and Tapp | 1996 | Tight bounds on quantum searching | arXiv | Paper | Research | - | arXiv:quant-ph/9605034 | https://arxiv.org/abs/quant-ph/9605034v1 | v1; Theorem 3 on p. 4 |
| braunstein-2012-side-channel | Braunstein and Pirandola | 2012 | Side-Channel-Free Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.108.130502 | arXiv:1109.2330 | - | v3 p. 1; v1 September 2011 |
| brida-2010-subshot | Brida et al. | 2010 | Experimental realization of sub-shot-noise quantum imaging | Nature Photonics | Paper | Research | 10.1038/nphoton.2010.29 | arXiv:1004.1274 | https://arxiv.org/abs/1004.1274v1 | - |
| brock-2024-qudits | Brock et al. | 2024 | Quantum Error Correction of Qudits Beyond Break-even | arXiv | Preprint | Research | - | arXiv:2409.15065 | https://arxiv.org/abs/2409.15065v2 | v2; read 24 December 2026 |
| bros-2026-falcon-keygen | Bros et al. | 2026 | Black-box validation of Falcon key generation under numerical instability | NIST publication record | Report | Research | - | - | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=961306 | Read 24 December 2026 |
| bsi-2024-pp0120 | German Federal Office for Information Security (BSI) | 2024 | Certification Report BSI-CC-PP-0120-2024 | Common Criteria portal | Report | Graduate | - | - | https://www.commoncriteriaportal.org/files/ppfiles/pp0120a_pdf.pdf | certified 18 January 2024; read 24 December 2026 |
| caldwell-2022-ott | Caldwell et al. | 2022 | Quantum-limited optical time transfer for future geosynchronous links | arXiv | Preprint | Research | - | arXiv:2212.12541 | https://arxiv.org/abs/2212.12541v1 | v1 read |
| cardoso-2018-classical | Cardoso et al. | 2018 | Classical imaging with undetected light | Physical Review A | Paper | Research | 10.1103/PhysRevA.97.033827 | arXiv:1801.09101 | https://arxiv.org/abs/1801.09101v1 | journal text not read |
| bowles-2024-benchmark | Bowles, Ahmed and Schuld | 2024 | Better than classical? The subtle art of benchmarking quantum machine learning models | arXiv | Preprint | Research | - | arXiv:2403.07059 | https://arxiv.org/abs/2403.07059v2 | - |
| caldwell-2025-nvqlink | Caldwell et al. | 2025 | Platform Architecture for Tight Coupling of High-Performance Computing with Quantum Processors | arXiv | Preprint | Research | - | arXiv:2510.25213 | https://arxiv.org/abs/2510.25213v1 | v1; authors at NVIDIA and other sites |
| dohotaru-2008-exact | Dohotaru and Hoyer | 2008 | Exact quantum lower bound for Grover's problem | arXiv | Paper | Research | - | arXiv:0810.3647 | https://arxiv.org/abs/0810.3647v1 | v1; Theorem 9 on p. 6 |
| grover-2005-fixed | Grover | 2005 | A different kind of quantum search | arXiv | Paper | Research | - | arXiv:quant-ph/0503205 | https://arxiv.org/abs/quant-ph/0503205v1 | v1; pp. 3 to 5 |
| ma-2018-phase-matching | Ma, Zeng and Zhou | 2018 | Phase-Matching Quantum Key Distribution | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.031043 | arXiv:1805.05538 | - | v3 p. 1 |
| nayak-1998-counting | Nayak and Wu | 1998 | The quantum query complexity of approximating the median and related statistics | arXiv | Paper | Research | - | arXiv:quant-ph/9804066 | https://arxiv.org/abs/quant-ph/9804066v2 | v2; Theorem 1.11 and Corollary 1.12 on p. 5 |
| nvidia-2025-nvqlink-release | NVIDIA | 2025 | NVIDIA Introduces NVQLink | Press release | Docs | Intro | - | - | https://nvidianews.nvidia.com/news/nvidia-nvqlink-quantum-gpu-computing | Read 24 December 2026 |
| cuda-q-docs-0-17 | NVIDIA | - | CUDA-Q 0.17.0 documentation | Official docs | Docs | Intro | - | - | https://nvidia.github.io/cuda-quantum/0.17.0/ | Read 24 December 2026 |
| scipy-polar | SciPy community | - | scipy.linalg.polar | SciPy documentation | Docs | University | - | - | https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.polar.html | Read 25 December 2026 |
| canada-2021-budget-innovation | Department of Finance Canada | 2021 | Budget 2021: Building an Innovation Economy of the Future | Canada.ca | Report | University | - | - | https://www.canada.ca/en/department-finance/news/2021/04/budget-2021-building-an-innovation-economy-of-the-future.html | - |
| canada-2023-quantum-strategy | Innovation, Science and Economic Development Canada | 2023 | Government of Canada launches National Quantum Strategy | Canada.ca | Report | University | - | - | https://www.canada.ca/en/innovation-science-economic-development/news/2023/01/government-of-canada-launches-national-quantum-strategy-to-create-jobs-and-advance-quantum-technologies.html | - |
| caune-2024-realtime | Caune et al. | 2024 | Demonstrating real-time and low-latency quantum error correction with superconducting qubits | arXiv | Preprint | Research | - | arXiv:2410.05202 | https://arxiv.org/pdf/2410.05202v1 | Preprint of 8 October 2024; read 24 December 2026 |
| chandra-2026-lowfreq | Chandra, Paensin and Dumke | 2026 | Electrometry of extremely-low frequencies from kHz to sub-Hz with a Rydberg-atom sensor | EPJ Quantum Technology | Paper | Research | 10.1140/epjqt/s40507-026-00550-7 | arXiv:2603.13827 | - | - |
| braginsky-1996-qnd | Braginsky and Khalili | 1996 | Quantum nondemolition measurements: the route from toys to tools | Reviews of Modern Physics | Review | Research | 10.1103/RevModPhys.68.1 | - | - | Not free; not read; not linked |
| connolly-2026-tls-mlkem | Connolly | 2026 | ML-KEM Post-Quantum Key Agreement for TLS 1.3 | IETF Internet-Draft | Docs | Graduate | - | - | https://datatracker.ietf.org/doc/draft-ietf-tls-mlkem/ | Draft 11, state RFC Ed Queue on 24 December 2026 |
| chaves-2013-transverse | Chaves et al. | 2013 | Noisy metrology beyond the standard quantum limit | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.111.120401 | arXiv:1212.3286 | https://arxiv.org/abs/1212.3286v2 | Preprint read, not the journal text |
| chin-2012-nonmarkovian | Chin, Huelga and Plenio | 2012 | Quantum metrology in non-Markovian environments | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.233601 | arXiv:1103.1219 | https://arxiv.org/abs/1103.1219v1 | Preprint read, not the journal text |
| dai-2020-satellite | Dai et al. | 2020 | Towards satellite-based quantum-secure time transfer | arXiv | Preprint | Research | - | arXiv:2006.00666 | https://arxiv.org/abs/2006.00666v1 | v1 read |
| dalzell-2023-portfolio | Dalzell et al. | 2023 | End-To-End Resource Analysis for Quantum Interior-Point Methods and Portfolio Optimization | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.4.040325 | arXiv:2211.12489 | https://arxiv.org/abs/2211.12489 | - |
| dandrea-2019-cryoac | D'Andrea | 2019 | Opening the low-background and high-spectral-resolution domain with the ATHENA large X-ray observatory: Development of the Cryogenic AntiCoincidence Detector for the X-ray Integral Field Unit | arXiv | Thesis | Graduate | - | arXiv:1904.03307 | https://arxiv.org/abs/1904.03307v1 | v1; PhD thesis |
| chen-2024-forte | Chen et al. | 2024 | Benchmarking a trapped-ion quantum computer with 30 qubits | Quantum | Paper | Research | 10.22331/q-2024-11-07-1516 | arXiv:2308.05071 | - | - |
| boneh-2023-course | Boneh and Shoup | 2023 | A Graduate Course in Applied Cryptography | Authors' website | Book | Graduate | - | - | https://toc.cryptobook.us/book.pdf | Version 0.6, January 2023; read 24 December 2026 |
| cccs-2025-itsm40001 | Canadian Centre for Cyber Security | 2025 | Roadmap for the migration to post-quantum cryptography for the Government of Canada (ITSM.40.001) | Canadian Centre for Cyber Security | Standard | University | - | - | https://www.cyber.gc.ca/en/guidance/roadmap-migration-post-quantum-cryptography-government-canada-itsm40001 | First release 23 June 2025; read 24 December 2026 |
| darmawan-2021-kerrcat | Darmawan et al. | 2021 | Practical quantum error correction with the XZZX code and Kerr-cat qubits | arXiv | Preprint | Research | - | arXiv:2104.09539 | https://arxiv.org/abs/2104.09539v2 | v2; read 24 December 2026 |
| delgado-2022-batteries | Delgado et al. | 2022 | Simulating key properties of lithium-ion batteries with a fault-tolerant quantum computer | Physical Review A | Paper | Research | 10.1103/PhysRevA.106.032428 | arXiv:2204.11890 | https://arxiv.org/abs/2204.11890 | - |
| ding-2023-ftf | Ding et al. | 2023 | High-Fidelity, Frequency-Flexible Two-Qubit Fluxonium Gates with a Transmon Coupler | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.031035 | arXiv:2304.06087 | - | - |
| doe-he3-supply-demand | US DOE Isotope Program | - | Supply and Demand of Helium-3 (He-3) | isotopes.gov | Docs | University | - | - | https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 | undated page; read 24 December 2026 |
| doe-qis-centers | US Department of Energy | 2026 | National QIS Research Centers | DOE Office of Science | Report | Intro | - | - | https://science.osti.gov/Initiatives/QIS/QIS-Centers | read 24 December 2026 |
| ec-2025-dual-use-update | European Commission | 2025 | 2025 Update of the EU Control List of Dual-Use Items | policy.trade.ec.europa.eu | Standard | University | - | - | https://policy.trade.ec.europa.eu/news/2025-update-eu-control-list-dual-use-items-2025-09-08_en | News article, 8 September 2025; read 24 December 2026 |
| ec-2026-dual-use-update | European Commission | 2026 | 2026 Update of the EU Control List of Dual-Use Items | policy.trade.ec.europa.eu | Standard | University | - | - | https://policy.trade.ec.europa.eu/news/2026-update-eu-control-list-dual-use-items-2026-09-14_en | News article, 14 September 2026; read 24 December 2026 |
| ec-2026-nis2-proposal | European Commission | 2026 | Proposal COM(2026) 13 amending Directive (EU) 2022/2555 (NIS2) | EUR-Lex | Standard | University | - | - | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0013 | Proposal of 20 January 2026, not law; read 24 December 2026 |
| castryck-2023-sidh-slides | Castryck and Decru | 2023 | An efficient key recovery attack on SIDH (Eurocrypt 2023 slides) | IACR | Lecture notes | Research | - | - | https://iacr.org/submit/files/slides/2023/eurocrypt/eurocrypt2023/409/slides.pdf | Authors' talk slides, not the paper; read 24 December 2026 |
| bsi-2026-mceliece | Bundesamt für Sicherheit in der Informationstechnik (BSI) | 2026 | Notes on recent developments concerning Classic McEliece | BSI | Standard | University | - | - | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Notes_Classic_McEliece.pdf?__blob=publicationFile&v=2 | Dated 29 September 2026; read 24 December 2026 |
| dang-2010-serf | Dang, Maloof and Romalis | 2009 | Ultra-high sensitivity magnetic field and magnetization measurements with an atomic magnetometer | arXiv | Paper | Research | - | arXiv:0910.2206 | - | - |
| dlmf-28-8-mathieu | NIST | 2010 | Digital Library of Mathematical Functions, Section 28.8, asymptotic expansions of Mathieu functions for large q | NIST | Web page | Research | - | - | https://dlmf.nist.gov/28.8 | - |
| ec-2026-quantum-act | European Commission | 2026 | Proposal for a Quantum Act | European Commission | Standard | University | - | - | https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act | A proposal, not a law |
| ec-quantum-flagship | European Commission | - | Quantum Technologies Flagship | European Commission | Report | University | - | - | https://digital-strategy.ec.europa.eu/en/policies/quantum-technologies-flagship | Undated page; read 24 December 2026 |
| ecfr-2026-15-774 | Bureau of Industry and Security | 2026 | 15 CFR 774, Supplement No. 1, the Commerce Control List | Electronic Code of Federal Regulations | Standard | University | - | - | https://www.ecfr.gov/current/title-15/part-774/appendix-Supplement%20No.%201%20to%20Part%20774 | Text up to date as of 22 December 2026; read 24 December 2026 |
| ekert-1991 | Ekert | 1991 | Quantum cryptography based on Bell's theorem | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.67.661 | - | - | Paid; body not read from a lawful copy (a course-site copy is not used as evidence, as on #504, 2026-12-24). The protocol is cited from pirandola-2020-advances §III.D.1 and gisin-2002-qkd §II.D.3. |
| darpa-qbi | DARPA | 2026 | Quantum Benchmarking Initiative | DARPA | Report | Intro | - | - | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative | Performer list current to 8 October 2026; read 24 December 2026 |
| darpa-qbi-stage-c-2026 | DARPA | 2026 | Four more teams enter Quantum Benchmarking Initiative's final stage | DARPA | Report | Intro | - | - | https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage | 7 October 2026; read 24 December 2026 |
| eo-2026-14412 | President of the United States | 2026 | Executive Order 14412, Securing the Nation Against Advanced Cryptographic Attacks | Federal Register | Standard | University | - | - | https://www.govinfo.gov/content/pkg/FR-2026-06-25/pdf/2026-12909.pdf | Signed 22 June 2026, published 25 June 2026; read 24 December 2026 |
| epo-oecd-2025-ecosystem | EPO and OECD | 2025 | Mapping the Global Quantum Ecosystem | European Patent Office | Report | University | - | - | https://link.epo.org/web/publications/studies/en-mapping-the-global-quantum-ecosystem.pdf | December 2025; read 24 December 2026 |
| eo-2026-14413 | President of the United States | 2026 | Executive Order 14413, Ushering in the Next Frontier of Quantum Innovation | Federal Register | Standard | University | - | - | https://www.govinfo.gov/content/pkg/FR-2026-06-25/pdf/2026-12910.pdf | Signed 22 June 2026, published 25 June 2026; read 24 December 2026 |
| ethereum-org-2026-quantum | ethereum.org | 2026 | Preparing Ethereum for quantum computers | ethereum.org | Docs | University | - | - | https://ethereum.org/roadmap/security/quantum-resistance/ | - |
| etsi-2024-qkd016 | ETSI | 2024 | GS QKD 016 V2.1.1: Common Criteria protection profile, pair of prepare and measure quantum key distribution modules | ETSI Group Specification | Standard | Graduate | - | - | https://www.etsi.org/deliver/etsi_gs/QKD/001_099/016/02.01.01_60/gs_qkd016v020101p.pdf | read 24 December 2026 |
| filzinger-2023-clocks | Filzinger et al. | 2023 | Improved Limits on the Coupling of Ultralight Bosonic Dark Matter to Photons from Optical Atomic Clock Comparisons | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.253001 | arXiv:2301.03433 | - | v1 pp. 1, 2, 5 |
| freier-2015-gain | Freier et al. | 2015 | Mobile quantum gravity sensor with unprecedented stability | arXiv | Paper | Research | - | arXiv:1512.05660 | - | - |
| gatti-2004-correlated | Gatti et al. | 2004 | Correlated imaging, quantum and classical | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.013802 | arXiv:quant-ph/0307187 | https://arxiv.org/abs/quant-ph/0307187v1 | journal text not read |
| field-2024-modular | Field et al. | 2024 | Modular Superconducting Qubit Architecture with a Multi-chip Tunable Coupler | Phys. Rev. Applied | Paper | Research | 10.1103/PhysRevApplied.21.054063 | arXiv:2308.09240 | https://arxiv.org/abs/2308.09240v2 | journal text not read; read 24 December 2026 |
| gaebler-2016-gates | Gaebler et al. | 2016 | High-Fidelity Universal Gate Set for 9Be+ Ion Qubits | Phys. Rev. Lett. | Paper | Research | 10.1103/PhysRevLett.117.060505 | arXiv:1604.00032 | https://arxiv.org/abs/1604.00032v1 | journal text not read; read 24 December 2026 |
| gauthier-2026-ghz | Gauthier | 2026 | Superconducting GHZ states beyond 100 qubits without post-selection | arXiv | Preprint | Research | - | arXiv:2612.37127 | https://arxiv.org/abs/2612.37127v1 | v1, 22 December 2026 |
| geiger-2011-airborne | Geiger et al. | 2011 | Detecting inertial effects with airborne matter-wave interferometry | arXiv | Paper | Research | - | arXiv:1109.5905 | - | - |
| gerhardt-2011-faked-bell | Gerhardt et al. | 2011 | Experimentally faking the violation of Bell's inequalities | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.107.170404 | arXiv:1106.3224 | - | - |
| google-2026-neutral | Google Quantum AI | 2026 | Building superconducting and neutral atom quantum computers | Google blog | Vendor blog | Intro | - | - | https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/ | Vendor claim; 24 March 2026; read 24 December 2026 |
| google-roadmap | Google Quantum AI | - | Roadmap | Google Quantum AI | Vendor release | Intro | - | - | https://quantumai.google/roadmap | Vendor claim; undated, read 24 December 2026 |
| graham-2022-neutral | Graham et al. | 2022 | Multi-qubit entanglement and algorithms on a neutral-atom quantum computer | Nature | Paper | Research | 10.1038/s41586-022-04603-6 | arXiv:2112.14589 | https://arxiv.org/abs/2112.14589v3 | journal text not read; read 24 December 2026; arXiv title: "Demonstration of multi-qubit entanglement and algorithms on a programmable neutral atom quantum computer" |
| guppy-docs | Quantinuum | - | Guppy documentation | Official docs | Docs | Intro | - | - | https://docs.quantinuum.com/guppy/ | Version 1.3.0 read, ownership page |
| greinert-2025-cfqt | Greinert and Müller | 2025 | European Competence Framework for Quantum Technologies, version 3.0 | Zenodo | Report | University | - | - | https://zenodo.org/records/15209861/files/CFQT_europeanCompetenceFrameworkForQuantumTechnologies.pdf | April 2025; read 24 December 2026 |
| gupta-2024-magic | Gupta et al. | 2024 | Encoding a magic state with beyond break-even fidelity | Nature | Paper | Research | 10.1038/s41586-023-06846-3 | arXiv:2305.13581 | https://arxiv.org/abs/2305.13581v2 | journal text not read; read 24 December 2026 |
| hashim-2021-swap | Hashim et al. | 2021 | Optimized fermionic SWAP networks with equivalent circuit averaging for QAOA | arXiv | Preprint | Research | - | arXiv:2111.04572 | https://arxiv.org/abs/2111.04572v2 | read 24 December 2026 |
| greinert-2024-industry | Greinert et al. | 2024 | Advancing quantum technology workforce: industry insights into qualification and training needs | arXiv | Preprint | Research | - | arXiv:2407.21598 | https://arxiv.org/abs/2407.21598v1 | - |
| hawk-2026-withdrawal | HAWK team | 2026 | Hawk: withdrawal notice | HAWK website | Docs | University | - | - | https://hawk-sign.info/ | Notice dated 29 July 2026; read 24 December 2026 |
| hong-2021-qttime | Hong et al. | 2021 | Demonstration of 50 km Fiber-optic two-way quantum time transfer at femtosecond-scale precision | arXiv | Preprint | Research | - | arXiv:2111.00380 | https://arxiv.org/abs/2111.00380v1 | v1 read |
| hertzberg-2021-lasiq | Hertzberg et al. | 2021 | Laser-annealing Josephson junctions for yielding scaled-up superconducting quantum processors | npj Quantum Information | Paper | Research | 10.1038/s41534-021-00464-5 | arXiv:2009.00781 | - | - |
| hqc-2026-spec | Gaborit et al. | 2026 | Hamming Quasi-Cyclic (HQC) specification | HQC team website | Docs | Graduate | - | - | https://pqc-hqc.org/doc/hqc_specifications_v5.1.pdf | Version 5.1 of 9 November 2026; read 24 December 2026 |
| hsiao-2018-eit-memory | Hsiao et al. | 2018 | Highly Efficient Coherent Optical Memory Based on Electromagnetically Induced Transparency | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.183602 | arXiv:1605.08519 | https://arxiv.org/abs/1605.08519v2 | arXiv v2 read |
| holloway-2014-probe | Holloway et al. | 2014 | Broadband Rydberg atom-based electric-field probe for SI-traceable, self-calibrated measurements | IEEE Transactions on Antennas and Propagation | Paper | Research | 10.1109/TAP.2014.2360208 | arXiv:1405.7066 | - | arXiv title: "Broadband Rydberg Atom-Based Electric-Field Probe: From Self-Calibrated Measurements to Sub-Wavelength Imaging" |
| grangier-1998-qnd | Grangier, Levenson and Poizat | 1998 | Quantum non-demolition measurements in optics | Nature | Review | Research | 10.1038/25059 | - | - | No reachable free copy used; not read; not linked |
| guerlin-2007-collapse | Guerlin et al. | 2007 | Progressive field-state collapse and quantum non-demolition photon counting | Nature | Paper | Research | 10.1038/nature06057 | arXiv:0707.3880 | - | - |
| hazra-2025-readout | Hazra et al. | 2025 | Benchmarking the readout of a superconducting qubit for repeated measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.100601 | arXiv:2407.10934 | - | - |
| hu-2018-binomial | Hu et al. | 2018 | Demonstration of quantum error correction and universal gate set on a binomial bosonic logical qubit | arXiv | Preprint | Research | - | arXiv:1805.09072 | https://arxiv.org/abs/1805.09072v1 | v1; read 24 December 2026 |
| huang-2021-power | Huang et al. | 2021 | Power of data in quantum machine learning | Nature Communications | Paper | Research | 10.1038/s41467-021-22539-9 | arXiv:2011.01938 | https://arxiv.org/abs/2011.01938v2 | journal text not read |
| huang-2023-kelvin | Huang et al. | 2023 | High-fidelity operation and algorithmic initialisation of spin qubits above one kelvin | arXiv | Preprint | Research | - | arXiv:2308.02111 | https://arxiv.org/abs/2308.02111v2 | v2, 18 August 2023 |
| grasselli-2018-finitekey | Grasselli, Kampermann and Bruß | 2018 | Finite-key effects in multipartite quantum key distribution protocols | New Journal of Physics | Paper | Research | 10.1088/1367-2630/aaec34 | arXiv:1807.04472 | - | - |
| huang-2025-generative | Huang et al. | 2025 | Generative quantum advantage for classical and quantum problems | arXiv | Preprint | Research | - | arXiv:2509.09033 | https://arxiv.org/abs/2509.09033v1 | - |
| hughes-2025-smooth | Hughes et al. | 2025 | Trapped-ion two-qubit gates with >99.99% fidelity without ground-state cooling | arXiv | Preprint | Research | - | arXiv:2510.17286 | https://arxiv.org/abs/2510.17286v1 | v1, 20 October 2025; estimated gate error |
| hwang-2003-decoy | Hwang | 2003 | Quantum Key Distribution with High Loss: Toward Global Secure Communication | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.91.057901 | arXiv:quant-ph/0211153 | - | v5 p. 1; v1 November 2002 |
| ibm-2023-layer-fidelity | Wack and McKay | 2023 | Updating how we measure quantum quality and speed | IBM Quantum blog | Vendor blog | Intro | - | - | https://www.ibm.com/quantum/blog/quantum-metric-layer-fidelity | Vendor announcement; 20 November 2023; read 24 December 2026 |
| ibm-2025-300mm | Mandelbaum | 2025 | Building quantum computers with leading-edge semiconductor fab | IBM Quantum blog | Docs | University | - | - | https://www.ibm.com/quantum/blog/300mm-fab | company statement, 12 November 2025 |
| ibm-client-migration | IBM Quantum | 2026 | Migrate from server-side to client-side Sampler and Estimator | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/migrate-to-client-side-primitives | Read 24 December 2026 |
| ibm-cloud-setup | IBM Quantum | - | Set up your IBM Cloud account | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/cloud-setup | Read 24 December 2026 |
| ibm-estimator-noise | IBM Quantum | 2026 | Configure noise management with Estimator | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-noise-management | Read 24 December 2026 |
| ibm-estimator-options | IBM Quantum | 2026 | Specify Estimator options | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-options | Read 24 December 2026 |
| ibm-feedforward | IBM Quantum | 2026 | Classical feedforward and control flow (dynamic circuits) | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/qiskit/classical-feedforward-and-control-flow | Read 25 December 2026 |
| ibm-learning-basics | IBM Quantum | 2026 | Basics of quantum information | IBM Quantum Learning | Course | University | - | - | https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information | Read 24 December 2026 |
| ibm-manage-cost | IBM Quantum | - | Manage cost on the Pay-As-You-Go Plan | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/manage-cost | Read 24 December 2026 |
| ibm-mitigation-overview | IBM Quantum | 2026 | Overview of noise management techniques | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/error-mitigation-and-suppression-techniques | Read 24 December 2026 |
| ibm-pec-options | IBM Quantum | 2026 | qiskit_ibm_runtime.options_models.PecOptions | IBM Quantum documentation | Docs | Graduate | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-models-pec-options | Read 24 December 2026 |
| ibm-quantum-plans | IBM | - | Overview of plans | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/plans-overview | read 24 December 2026 |
| ibm-runtime-releases | IBM Quantum | 2026 | IBM Quantum Compute client release notes | IBM Quantum documentation | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/release-notes | Read 24 December 2026 |
| ibm-transpiler-stages | IBM Quantum | - | Transpiler stages | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages | Read 24 December 2026 |
| ibm-zne-options | IBM Quantum | 2026 | qiskit_ibm_runtime.options_models.ZneOptions | IBM Quantum documentation | Docs | Graduate | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-models-zne-options | Read 24 December 2026 |
| ibm-2020-roadmap | Gambetta | 2020 | IBM's roadmap for scaling quantum technology | IBM Quantum blog | Vendor blog | Intro | - | - | https://www.ibm.com/quantum/blog/ibm-quantum-roadmap | Vendor claim; 15 September 2020; read 24 December 2026 |
| ibm-2022-roadmap | IBM Quantum | 2022 | Expanding the IBM Quantum roadmap to anticipate the future of quantum-centric supercomputing | IBM Quantum blog | Vendor blog | Intro | - | - | https://www.ibm.com/quantum/blog/ibm-quantum-roadmap-2025 | Vendor claim; 10 May 2022, with a later note that the roadmap was updated; read 24 December 2026 |
| ibm-2023-roadmap | IBM Quantum | 2023 | The hardware and software for the era of quantum utility is here | IBM Quantum blog | Vendor blog | Intro | - | - | https://www.ibm.com/quantum/blog/quantum-roadmap-2033 | Vendor claim; 4 December 2023; read 24 December 2026 |
| ibm-2025-ftqc | Mandelbaum et al. | 2025 | How IBM will build the world's first large-scale, fault-tolerant quantum computer | IBM Quantum blog | Vendor blog | Intro | - | - | https://www.ibm.com/quantum/blog/large-scale-ftqc | Vendor claim; 10 June 2025; read 24 December 2026 |
| ibm-roadmap-page | IBM | - | IBM Quantum roadmap | IBM | Vendor release | Intro | - | - | https://www.ibm.com/roadmaps/quantum/ | Vendor claim; undated, read 24 December 2026 |
| imperial-2025-arctic | Imperial College London | 2025 | Imperial-built quantum sensor travels to the Arctic for GPS-free navigation | Imperial News | Report | Intro | - | - | https://www.imperial.ac.uk/news/articles/2025/imperial-built-quantum-sensor-travels-to-the-arctic-forgps-free-navigation/ | 18 December 2025; read 24 December 2026 |
| india-2023-nqm | Press Information Bureau, India | 2023 | Cabinet approves National Quantum Mission | PIB | Report | University | - | - | https://www.pib.gov.in/PressReleasePage.aspx?PRID=1917888&reg=48&lang=2 | - |
| india-2025-nqm-releases | Press Information Bureau, India | 2025 | Annexure: released and utilized amounts by institute | PIB | Report | University | - | - | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025123716301.pdf | - |
| ionq-2025-accelerated | IonQ | 2025 | IonQ's accelerated roadmap | IonQ blog | Vendor blog | Intro | - | - | https://ionq.com/blog/ionqs-accelerated-roadmap-turning-quantum-ambition-into-reality | Vendor claim; 13 June 2025; read 24 December 2026 |
| ionq-roadmap | IonQ | - | Roadmap | IonQ | Vendor release | Intro | - | - | https://ionq.com/roadmap | Vendor claim; undated, read 24 December 2026 |
| isakov-2021-qsim | Isakov et al. | 2021 | Simulations of Quantum Circuits with Approximate Noise using qsim and Cirq | arXiv | Preprint | Research | - | arXiv:2111.02396 | https://arxiv.org/pdf/2111.02396v1 | Preprint of November 2021; read 24 December 2026 |
| iso-2023-23837-1 | ISO/IEC | 2023 | ISO/IEC 23837-1:2023, Security requirements, test and evaluation methods for quantum key distribution, Part 1: Requirements (free preview) | VDE Verlag preview | Standard | Graduate | - | - | https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiec23837-1%7Bed1.0%7Den.pdf | preview only; read 24 December 2026 |
| iso-2023-23837-2 | ISO/IEC | 2023 | ISO/IEC 23837-2:2023, Security requirements, test and evaluation methods for quantum key distribution, Part 2: Evaluation and testing methods (free preview) | VDE Verlag preview | Standard | Graduate | - | - | https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiec23837-2%7Bed1.0%7Den.pdf | preview only; read 24 December 2026 |
| itano-1993-projection-noise | Itano et al. | 1993 | Quantum projection noise: Population fluctuations in two-level systems | Physical Review A | Paper | Research | 10.1103/PhysRevA.47.3554 | - | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104953 | NIST copy; scanned pages |
| huie-2023-readout | Huie et al. | 2023 | Repetitive readout and real-time control of nuclear spin qubits in 171Yb atoms | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.4.030337 | arXiv:2305.02926 | - | - |
| hume-2007-repetitive | Hume, Rosenband and Wineland | 2007 | High-Fidelity Adaptive Qubit Detection through Repetitive Quantum Nondemolition Measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.99.120502 | arXiv:0705.1870 | - | arXiv title: "High-Fidelity, Adaptive Qubit Measurements through Repetitive Information Transfer" |
| itu-2020-y3800 | ITU-T | 2020 | Recommendation Y.3800 (2019) Corrigendum 1: Overview on networks supporting quantum key distribution | ITU-T Recommendation | Standard | Graduate | - | - | https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-Y.3800-202004-I!Cor1!PDF-E&type=items | April 2020; read 24 December 2026 |
| jackson-2024-dilithium | Jackson, Miller and Wang | 2024 | Evaluating the security of CRYSTALS-Dilithium in the quantum random oracle model | arXiv | Preprint | Research | - | arXiv:2312.16619 | https://arxiv.org/abs/2312.16619v2 | v2, 7 March 2024 |
| james-1998-ions | James | 1998 | Quantum dynamics of cold trapped ions with application to quantum computation | Applied Physics B: Lasers and Optics | Paper | Graduate | 10.1007/s003400050373 | arXiv:quant-ph/9702053 | https://arxiv.org/abs/quant-ph/9702053v1 | - |
| jewell-2023-haystac | Jewell et al. | 2023 | New results from HAYSTAC's phase II operation with a squeezed state receiver | Physical Review D | Paper | Research | 10.1103/PhysRevD.107.072007 | arXiv:2301.09721 | - | v2 pp. 1, 3, 12, 13; corrects the 2020 limit |
| jing-2020-superhet | Jing et al. | 2020 | Atomic superheterodyne receiver based on microwave-dressed Rydberg spectroscopy | Nature Physics | Paper | Research | 10.1038/s41567-020-0918-5 | arXiv:1902.11063 | - | arXiv title: "Quantum superhet based on microwave-dressed Rydberg atoms" |
| klimov-2024-snake | Klimov et al. | 2024 | Optimizing quantum gates towards the scale of logical qubits | Nature Communications | Paper | Research | 10.1038/s41467-024-46623-y | arXiv:2308.02321 | - | - |
| kampanakis-2026-ikev2-mlkem | Kampanakis | 2026 | Post-quantum Key Exchange with ML-KEM in the Internet Key Exchange Protocol Version 2 (IKEv2) | IETF Internet-Draft | Docs | Graduate | - | - | https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/ | Draft 09, state RFC Ed Queue on 24 December 2026 |
| kampanakis-2026-rfc10042 | Kampanakis, Stebila and Hansen | 2026 | Post-Quantum/Traditional Hybrid Key Exchange with the Module-Lattice-Based Key-Encapsulation Mechanism for Use in SSH | RFC Editor (RFC 10042) | Standard | Graduate | 10.17487/RFC10042 | - | https://www.rfc-editor.org/rfc/rfc10042.html | Informational |
| kret-2024-pqxdh | Kret and Schmidt | 2024 | The PQXDH Key Agreement Protocol | Signal | Docs | Graduate | - | - | https://signal.org/docs/specifications/pqxdh/ | Revision 3, updated 23 January 2024 |
| kurilovich-2025-readout | Kurilovich et al. | 2025 | High-frequency dispersive readout of a superconducting qubit | arXiv | Preprint | Research | - | arXiv:2501.09161 | https://arxiv.org/abs/2501.09161v2 | v2, 12 November 2026 |
| kawabata-2026-cryoelectronics | Kawabata | 2026 | Integration and Resource Estimation of Cryoelectronics for Superconducting Fault-Tolerant Quantum Computers | arXiv | Preprint | Research | - | arXiv:2601.03922 | https://arxiv.org/abs/2601.03922v2 | v2, 3 May 2026 |
| lambert-2026-qutip5 | Lambert et al. | 2026 | QuTiP 5: The Quantum Toolbox in Python | Physics Reports | Paper | Graduate | 10.1016/j.physrep.2025.10.001 | arXiv:2412.04705 | https://arxiv.org/pdf/2412.04705v2 | Read arXiv v2 of 1 October 2025; journal text not read |
| lee-2019-asymmetric | Lee et al. | 2019 | Asymmetric delay attack on an entanglement-based bidirectional clock synchronization protocol | arXiv | Preprint | Research | - | arXiv:1907.09661 | https://arxiv.org/abs/1907.09661v1 | v1 read |
| levine-2023-dualrail | Levine et al. | 2023 | Demonstrating a long-coherence dual-rail erasure qubit using tunable transmons | arXiv | Preprint | Research | - | arXiv:2307.08737 | https://arxiv.org/pdf/2307.08737v1 | Preprint of July 2023; read 24 December 2026 |
| lescanne-2019-cat | Lescanne et al. | 2019 | Exponential suppression of bit-flips in a qubit encoded in an oscillator | arXiv | Preprint | Research | - | arXiv:1907.11729 | https://arxiv.org/abs/1907.11729v1 | v1, 26 July 2019; journal version not read |
| leverrier-2010-finite | Leverrier, Grosshans and Grangier | 2010 | Finite-size analysis of a continuous-variable quantum key distribution | Physical Review A | Paper | Research | 10.1103/PhysRevA.81.062343 | arXiv:1005.0339 | https://arxiv.org/abs/1005.0339v2 | Collective attacks only (v2 p. 5) |
| ling-2016-up1 | Ling, Sanny and Moebs | 2016 | University Physics Volume 1 | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/university-physics-volume-1 | - |
| kva-2012-background | Royal Swedish Academy of Sciences | 2012 | Measuring and manipulating individual quantum systems | Royal Swedish Academy of Sciences | Docs | Research | - | - | https://www.kva.se/app/uploads/2012/10/globalassets-priser-nobel-2012-fysik-scibackfy12.pdf | - |
| kva-2012-popular | Royal Swedish Academy of Sciences | 2012 | Particle control in a quantum world | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/app/uploads/2012/10/globalassets-priser-nobel-2012-fysik-popfyen12.pdf | - |
| kva-2012-release | Royal Swedish Academy of Sciences | 2012 | The Nobel Prize in Physics 2012: press release | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/en/news/nobelpriset-i-fysik-2012-2/ | - |
| kva-2022-background | Royal Swedish Academy of Sciences | 2022 | Scientific background on the Nobel Prize in Physics 2022 | Royal Swedish Academy of Sciences | Docs | Research | - | - | https://www.kva.se/app/uploads/2022/10/scibackfyen22.pdf | - |
| kva-2022-popular | Royal Swedish Academy of Sciences | 2022 | How entanglement has become a powerful tool | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/app/uploads/2022/11/popfyen22.pdf | - |
| kva-2022-release | Royal Swedish Academy of Sciences | 2022 | The Nobel Prize in Physics 2022: press release | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/en/news/the-nobel-prize-in-physics-2022/ | - |
| kva-2025-background | Royal Swedish Academy of Sciences | 2025 | Scientific background to the Nobel Prize in Physics 2025 | Royal Swedish Academy of Sciences | Docs | Research | - | - | https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-scientific-background_ed8rhfgb03.pdf | - |
| kva-2025-popular | Royal Swedish Academy of Sciences | 2025 | Quantum properties on a human scale | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-popular-science-5.pdf | - |
| kva-2025-release | Royal Swedish Academy of Sciences | 2025 | The Nobel Prize in Physics 2025: press release | Royal Swedish Academy of Sciences | Docs | Intro | - | - | https://www.kva.se/en/news/the-nobel-prize-in-physics-2025/ | - |
| liu-2022-diqkd-photons | Liu et al. | 2022 | Toward a Photonic Demonstration of Device-Independent Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.129.050502 | arXiv:2110.01480 | - | v1 pp. 1, 3; arXiv title: "Photonic verification of device-independent quantum key distribution against collective attacks"; v1 is titled "High-speed device-independent quantum key distribution against collective attacks" |
| liu-2022-money-lattices | Liu, Montgomery and Zhandry | 2022 | Another Round of Breaking and Making Quantum Money: How to Not Build It from Lattices, and More | arXiv | Paper | Research | - | arXiv:2211.11994 | - | - |
| liu-2025-amplification | Liu et al. | 2025 | Certified randomness amplification by dynamically probing remote random quantum states | arXiv | Preprint | Research | - | arXiv:2511.03686 | https://arxiv.org/abs/2511.03686v1 | - |
| low-2025-spectral | Low et al. | 2025 | Fast Quantum Simulation of Electronic Structure by Spectral Amplification | Physical Review X | Paper | Research | 10.1103/pb2g-j9cw | arXiv:2502.15882 | https://arxiv.org/abs/2502.15882 | arXiv title: "Fast quantum simulation of electronic structure by spectrum amplification" |
| lutomirski-2009-breaking | Lutomirski et al. | 2009 | Breaking and making quantum money: toward a new quantum cryptographic protocol | arXiv | Paper | Research | - | arXiv:0912.3825 | - | - |
| lutomirski-2010-online | Lutomirski | 2010 | An online attack against Wiesner's quantum money | arXiv | Paper | Research | - | arXiv:1010.0256 | - | - |
| lv-2025-minute-memory | Lv et al. | 2025 | Minute-Scale Photonic Quantum Memory | arXiv | Preprint | Research | - | arXiv:2511.12537 | https://arxiv.org/abs/2511.12537v2 | v2 read |
| ma-2021-onehour-storage | Ma et al. | 2021 | One-hour coherent optical storage in an atomic frequency comb memory | Nature Communications | Paper | Research | 10.1038/s41467-021-22706-y | arXiv:2012.14605 | https://arxiv.org/abs/2012.14605v3 | arXiv v3 read |
| ma-2023-erasure | Ma et al. | 2023 | High-fidelity gates with mid-circuit erasure conversion in a metastable neutral atom qubit | arXiv | Preprint | Research | - | arXiv:2305.05493 | https://arxiv.org/pdf/2305.05493v1 | Preprint of May 2023; read 24 December 2026 |
| martinez-perez-2016-nanosquids | Martínez-Pérez and Koelle | 2016 | NanoSQUIDs: Basics & recent advances | arXiv | Review | Graduate | - | arXiv:1609.06182 | - | Version 4 read |
| malinowski-2023-wiring | Malinowski, Allcock and Ballance | 2023 | How to wire a 1000-qubit trapped ion quantum computer | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.4.040313 | arXiv:2305.12773 | https://arxiv.org/abs/2305.12773v1 | v1 read |
| machino-2026-control | Machino et al. | 2026 | QuBE/Qubex: an integrated hardware-software system for superconducting qubit experiments with broadband control | arXiv | Preprint | Research | - | arXiv:2606.13010 | https://arxiv.org/abs/2606.13010v1 | read 24 December 2026 |
| maring-2024-photonic | Maring et al. | 2023 | A general-purpose single-photon-based quantum computing platform | arXiv | Preprint | Research | - | arXiv:2306.00874 | https://arxiv.org/abs/2306.00874v1 | read 24 December 2026 |
| marxer-2025-gates | Marxer et al. | 2025 | Above 99.9% Fidelity Single-Qubit Gates, Two-Qubit Gates, and Readout in a Single Superconducting Quantum Device | arXiv | Preprint | Research | - | arXiv:2508.16437 | https://arxiv.org/abs/2508.16437v1 | arXiv record names PRX Quantum 7, 020333 (2026) |
| mceliece-1978-public-key | McEliece | 1978 | A public-key cryptosystem based on algebraic coding theory | DSN Progress Report 42-44, Jet Propulsion Laboratory | Paper | Research | - | - | https://tda.jpl.nasa.gov/progress_report2/42-44/44N.PDF | Scanned report, pages 114 to 116 |
| mcewen-2021-leakage | McEwen et al. | 2021 | Removing leakage-induced correlated errors in superconducting quantum error correction | Nature Communications | Paper | Research | 10.1038/s41467-021-21982-y | arXiv:2102.06131 | - | v1 pp. 1, 4, 5 |
| meng-2026-integrated-memory | Meng et al. | 2026 | Efficient integrated quantum memory for light | Nature Photonics | Paper | Research | 10.1038/s41566-026-01845-y | arXiv:2511.05928 | https://arxiv.org/abs/2511.05928v1 | arXiv v1 read |
| meyer-2020-assessment | Meyer et al. | 2020 | Assessment of Rydberg atoms for wideband electric field sensing | Journal of Physics B | Paper | Research | 10.1088/1361-6455/ab6051 | arXiv:1910.00646 | - | - |
| melhuish-2013-dilution | Melhuish et al. | 2013 | A tiltable single-shot miniature dilution refrigerator for astrophysical applications | Cryogenics | Paper | Research | 10.1016/j.cryogenics.2013.03.002 | arXiv:1212.2085 | - | - |
| merkle-1979-certified | Merkle | 1979 | A Certified Digital Signature | Author's copy; published at CRYPTO 1989 | Paper | Research | - | - | https://www.ralphmerkle.com/papers/Certified1979.pdf | Author copy; typescript dated 14 December 1979 |
| michael-2016-binomial | Michael et al. | 2016 | New class of quantum error-correcting codes for a bosonic mode | arXiv | Preprint | Research | - | arXiv:1602.00008 | https://arxiv.org/abs/1602.00008v3 | v3; read 24 December 2026 |
| mit-ocw-18-06 | Strang | 2010 | 18.06 Linear Algebra | MIT OpenCourseWare | Course | University | - | - | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | Read 24 December 2026 |
| mit-ocw-6-0001 | Bell, Grimson and Guttag | 2016 | 6.0001 Introduction to Computer Science and Programming in Python | MIT OpenCourseWare | Course | University | - | - | https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/ | Read 24 December 2026 |
| mit-ocw-8-04 | Zwiebach | 2016 | 8.04 Quantum Physics I | MIT OpenCourseWare | Course | University | - | - | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/ | Read 24 December 2026 |
| mit-ocw-about | Massachusetts Institute of Technology | 2026 | About OpenCourseWare | MIT OpenCourseWare | Web page | University | - | - | https://ocw.mit.edu/about/ | Read 24 December 2026 |
| molina-2013-counterfeiting | Molina, Vidick and Watrous | 2013 | Optimal Counterfeiting Attacks and Generalizations for Wiesner's Quantum Money | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-642-35656-8_4 | arXiv:1202.4010 | - | - |
| muradoglu-2025-magnav | Muradoglu et al. (Q-CTRL) | 2025 | Quantum-assured magnetic navigation achieves positioning accuracy better than a strategic-grade INS in airborne and ground-based field trials | arXiv | Preprint | Research | - | arXiv:2504.08167 | - | Company preprint |
| moreau-2017-absorption | Moreau et al. | 2017 | Demonstrating an absolute quantum advantage in direct absorption measurement | Scientific Reports | Paper | Research | 10.1038/s41598-017-06545-w | arXiv:1611.07871 | https://arxiv.org/abs/1611.07871v1 | journal text not read |
| moreau-2019-imaging | Moreau et al. | 2019 | Imaging with quantum states of light | Nature Reviews Physics | Review | Research | 10.1038/s42254-019-0056-0 | arXiv:1908.03034 | https://arxiv.org/abs/1908.03034v1 | journal text not read |
| nagaj-2014-adaptive | Nagaj et al. | 2014 | An adaptive attack on Wiesner's quantum money | arXiv | Paper | Research | - | arXiv:1404.1507 | - | - |
| narang-2025-chokepoints | Narang, Levine | 2025 | The Supply Chain Chokepoints in Quantum | War on the Rocks | Docs | University | - | - | https://warontherocks.com/the-supply-chain-chokepoints-in-quantum/ | opinion article, 20 October 2025 |
| nasa-earth-factsheet | National Aeronautics and Space Administration (US) | 2026 | Earth Fact Sheet | NASA Goddard Space Flight Center | Docs | University | - | - | https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html | Volumetric mean radius; read 24 December 2026 |
| nation-2025-benchpress | Nation et al. | 2025 | Benchmarking the performance of quantum computing software for quantum circuit creation, manipulation and compilation | Nature Computational Science | Paper | Research | 10.1038/s43588-025-00792-y | arXiv:2409.08844 | - | - |
| neyens-2024-wafer | Neyens et al. | 2024 | Probing single electrons across 300 mm spin qubit wafers | arXiv | Preprint | Research | - | arXiv:2307.04812 | https://arxiv.org/abs/2307.04812v2 | journal text not read; read 24 December 2026 |
| nguyen-2019-fluxonium | Nguyen et al. | 2019 | High-Coherence Fluxonium Qubit | Physical Review X | Paper | Research | 10.1103/PhysRevX.9.041041 | arXiv:1810.11006 | - | - |
| ncsc-2024-pqc-next-steps | National Cyber Security Centre | 2024 | Next steps in preparing for post-quantum cryptography | National Cyber Security Centre | Docs | University | - | - | https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography | First published November 2023, updated August 2024 |
| ni-2022-breakeven | Ni et al. | 2022 | Beating the break-even point with a discrete-variable-encoded logical qubit | arXiv | Preprint | Research | - | arXiv:2211.09319 | https://arxiv.org/abs/2211.09319v2 | v2; read 24 December 2026 |
| nist-2026-fips204-updates | National Institute of Standards and Technology (US) | 2026 | FIPS 204: Potential Updates (Errata) | NIST Computer Security Resource Center | Docs | University | - | - | https://csrc.nist.gov/files/pubs/fips/204/final/docs/fips-204-potential-updates.xlsx | Spreadsheet, last updated 31 July 2026; potential corrections, not official changes; read 24 December 2026 |
| nichol-2021-clocks | Nichol et al. | 2021 | A quantum network of entangled optical atomic clocks | arXiv | Preprint | Research | - | arXiv:2111.10336 | https://arxiv.org/abs/2111.10336v1 | v1 read |
| noaa-ncei-geomagnetism | National Centers for Environmental Information (NOAA) | 2026 | Geomagnetism Frequently Asked Questions | NOAA | Docs | University | - | - | https://www.ncei.noaa.gov/products/geomagnetism-frequently-asked-questions | Earth field range; read 24 December 2026 |
| ofek-2016-breakeven | Ofek et al. | 2016 | Demonstrating Quantum Error Correction that Extends the Lifetime of Quantum Information | arXiv | Preprint | Research | - | arXiv:1602.04768 | https://arxiv.org/abs/1602.04768v1 | v1; read 24 December 2026 |
| ounsworth-2026-composite-kem | Ounsworth et al. | 2026 | Composite ML-KEM for use in X.509 Public Key Infrastructure | IETF Internet-Draft | Docs | Graduate | - | - | https://datatracker.ietf.org/doc/draft-ietf-lamps-pq-composite-kem/ | Draft 24, state RFC Ed Queue on 24 December 2026 |
| ounsworth-2026-rfc10073 | Ounsworth et al. | 2026 | Composite Module-Lattice-Based Digital Signature Algorithm (ML-DSA) for Use in X.509 Public Key Infrastructure | RFC Editor (RFC 10073) | Standard | Graduate | 10.17487/RFC10073 | - | https://www.rfc-editor.org/rfc/rfc10073.html | Standards Track |
| oecd-2026-quantum | OECD Council | 2026 | Recommendation of the Council on Quantum Technologies (OECD/LEGAL/0508) | OECD Legal Instruments | Standard | Intro | - | - | https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0508 | adopted 28 May 2026; read 24 December 2026 |
| pauka-2019-cryocmos | Pauka et al. | 2019 | A Cryogenic Interface for Controlling Many Qubits | arXiv | Preprint | Research | - | arXiv:1912.01299 | https://arxiv.org/abs/1912.01299v1 | v1 |
| norcia-2024-assembly | Norcia et al. | 2024 | Iterative assembly of 171Yb atom arrays with cavity-enhanced optical lattices | arXiv | Preprint | Research | - | arXiv:2401.16177 | https://arxiv.org/abs/2401.16177v3 | read 24 December 2026 |
| pichard-2024-rearrangement | Pichard et al. | 2024 | Rearrangement of single atoms in a 2000-site optical tweezers array at cryogenic temperatures | Phys. Rev. Applied | Paper | Research | 10.1103/PhysRevApplied.22.024073 | arXiv:2405.19503 | https://arxiv.org/abs/2405.19503v1 | journal text not read; read 24 December 2026 |
| nstc-2024-nqi-supplement | National Science and Technology Council | 2024 | National Quantum Initiative Supplement to the President's FY 2025 Budget | quantum.gov | Report | University | - | - | https://www.quantum.gov/wp-content/uploads/2024/12/NQI-Annual-Report-FY2025.pdf | - |
| perlner-2025-fips206 | Perlner | 2025 | FIPS 206 Status Update | NIST presentation | Docs | University | - | - | https://csrc.nist.gov/csrc/media/presentations/2025/fips-206-fn-dsa-(falcon)/images-media/fips_206-perlner_2.1.pdf | Talk slides, marked provisional in places; read 24 December 2026 |
| perlner-2026-fndsa-plan | Perlner | 2026 | New plan for FN-DSA | NIST pqc-forum | Docs | University | - | - | https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y | Public forum post of 28 September 2026, a plan; read 24 December 2026 |
| pickston-2023-network | Pickston et al. | 2023 | Conference key agreement in a quantum network | npj Quantum Information | Paper | Research | 10.1038/s41534-023-00750-4 | arXiv:2207.01643 | - | - |
| nis-cg-2025-pqc-roadmap | NIS Cooperation Group | 2025 | A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography, part 1 | European Commission | Standard | University | - | - | https://ec.europa.eu/newsroom/dae/redirection/document/117507 | Version 1.1, 11 June 2025; read 24 December 2026 |
| omb-2026-m-26-15 | Office of Management and Budget (US) | 2026 | Execution of the Migration to Post-Quantum Cryptography (M-26-15) | The White House | Standard | University | - | - | https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf | Memo of 24 June 2026; read 24 December 2026 |
| nist-2026-signature-round3 | National Institute of Standards and Technology (US) | 2026 | Round 3 additional signatures | NIST project page | Docs | University | - | - | https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures | Page updated 13 October 2026; read 24 December 2026 |
| nist-2025-hqc-news | National Institute of Standards and Technology (US) | 2025 | NIST selects HQC as fifth algorithm for post-quantum encryption | NIST news | Docs | Intro | - | - | https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption | Published 11 March 2025; read 24 December 2026 |
| pirnay-2024-advantage | Pirnay et al. | 2024 | An in-principle super-polynomial quantum advantage for approximating combinatorial optimization problems via computational learning theory | Science Advances | Paper | Research | 10.1126/sciadv.adj5170 | arXiv:2212.08678 | https://arxiv.org/abs/2212.08678 | - |
| pironio-2009-diqkd | Pironio et al. | 2009 | Device-independent quantum key distribution secure against collective attacks | New Journal of Physics | Paper | Research | 10.1088/1367-2630/11/4/045021 | arXiv:0903.4460 | - | - |
| mitiq-docs | Mitiq developers | 2026 | Mitiq documentation | Mitiq (Read the Docs) | Docs | University | - | - | https://mitiq.readthedocs.io/en/stable/ | Read 24 December 2026 |
| pittaluga-2021-twinfield | Pittaluga et al. | 2021 | 600-km repeater-like quantum communications with dual-band stabilization | Nature Photonics | Paper | Research | 10.1038/s41566-021-00811-0 | arXiv:2012.15099 | - | v2 pp. 1-2; v1 December 2020 |
| pogorelov-2021-compact | Pogorelov et al. | 2021 | A compact ion-trap quantum computing demonstrator | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.020343 | arXiv:2101.11390 | https://arxiv.org/abs/2101.11390v3 | journal text not read; read 24 December 2026 |
| preskill-2000-clock | Preskill | 2000 | Quantum clock synchronization and quantum error correction | arXiv | Preprint | Research | - | arXiv:quant-ph/0010098 | https://arxiv.org/abs/quant-ph/0010098v1 | v1 read |
| proietti-2021-cka | Proietti et al. | 2021 | Experimental quantum conference key agreement | Science Advances | Paper | Research | 10.1126/sciadv.abe0395 | arXiv:2002.01491 | - | - |
| puri-2019-bias-preserving | Puri et al. | 2019 | Bias-preserving gates with stabilized cat qubits | arXiv | Preprint | Research | - | arXiv:1905.00450 | https://arxiv.org/abs/1905.00450v1 | v1; read 24 December 2026 |
| pymatching-readme-v2-3 | PyMatching developers | - | PyMatching README, version 2.3.1 | GitHub | Docs | University | - | - | https://github.com/oscarhiggott/PyMatching/blob/v2.3.1/README.md | Read 24 December 2026 |
| putterman-2024-phase | Putterman et al. | 2024 | Preserving phase coherence and linearity in cat qubits with exponential bit-flip suppression | arXiv | Preprint | Research | - | arXiv:2409.17556 | https://arxiv.org/abs/2409.17556v2 | read 24 December 2026 |
| qir-spec | QIR Alliance | - | Quantum Intermediate Representation specification | Official docs | Docs | Research | - | - | https://github.com/qir-alliance/qir-spec | Read at commit b1dd5bef0c4e0a6b987c86e67291ca9848b2ae7c |
| qiskit-aer-simulator | Qiskit Aer developers | - | AerSimulator (Qiskit Aer 0.18.4 API documentation) | Official docs | Docs | University | - | - | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html | Read 24 December 2026 |
| qiskit-dynamics-repo | Qiskit community | - | Qiskit Dynamics | GitHub | Docs | University | - | - | https://github.com/qiskit-community/qiskit-dynamics | Archived 31 October 2025; read 24 December 2026 |
| qiskit-mitigation-source | Qiskit | 2026 | qiskit-mitigation 0.1.1, pec.py | GitHub | Docs | Graduate | - | - | https://github.com/Qiskit/qiskit-mitigation/blob/0.1.1/qiskit_mitigation/pec.py | Public source code; read 24 December 2026 |
| pasqal-roadmap | Pasqal | - | Our quantum roadmap | Pasqal | Vendor release | Intro | - | - | https://www.pasqal.com/wp-content/uploads/2026/04/Pasqal-Roadmap-2026.pdf | Vendor claim; undated, read 24 December 2026 |
| psiquantum-2024-australia | PsiQuantum | 2024 | PsiQuantum to build world's first utility-scale, fault-tolerant quantum computer in Australia | PsiQuantum | Vendor release | Intro | - | - | https://www.psiquantum.com/news-import/psiquantum-to-build-worlds-first-utility-scale-fault-tolerant-quantum-computer-in-australia | Vendor claim; 29 April 2024; read 24 December 2026 |
| psiquantum-2026-ground | PsiQuantum | 2026 | PsiQuantum breaks ground in Australia on site of world's first utility-scale quantum computer | PsiQuantum | Vendor release | Intro | - | - | https://www.psiquantum.com/news-import/psiquantum-breaks-ground-in-australia-on-site-of-worlds-first-utility-scale-quantum-computer | Vendor claim; 18 June 2026; read 24 December 2026 |
| psiquantum-2026-site | PsiQuantum | 2026 | PsiQuantum unveils new Australian site at Moreton Bay Central | PsiQuantum | Vendor release | Intro | - | - | https://www.psiquantum.com/news-import/psiquantum-unveils-new-australian-site-at-moreton-bay-central | Vendor claim; 21 May 2026; read 24 December 2026 |
| quan-2021-field | Quan et al. | 2021 | Implementation of field two-way quantum synchronization of distant clocks across a 7 km deployed fiber link | arXiv | Preprint | Research | - | arXiv:2109.00784 | https://arxiv.org/abs/2109.00784v2 | v2 read |
| quantinuum-2024-roadmap | Quantinuum | 2024 | Quantinuum accelerates the path to universal fully fault-tolerant quantum computing | Quantinuum blog | Vendor blog | Intro | - | - | https://www.quantinuum.com/blog/quantinuum-accelerates-the-path-to-universal-fault-tolerant-quantum-computing-supports-microsofts-ai-and-quantum-powered-compute-platform-and-the-path-to-a-quantum-supercomputer | Vendor claim; 10 September 2024; read 24 December 2026 |
| quantinuum-2026-q3 | Quantinuum | 2026 | Quantinuum reports third quarter 2026 results | Quantinuum | Vendor release | Intro | - | - | https://www.quantinuum.com/press-releases/quantinuum-reports-third-quarter-2026-results-and-raises-full-year-revenue-outlook | Vendor claim; 5 November 2026; read 24 December 2026 |
| quera-2024-phases | QuEra | 2024 | The road to large-scale fault-tolerant quantum computers | QuEra blog | Vendor blog | Intro | - | - | https://www.quera.com/blog-posts/the-road-to-large-scale-fault-tolerant-quantum-computers | Vendor claim; 24 April 2024, with a later update note; read 24 December 2026 |
| quera-roadmap | QuEra | 2026 | The road to commercially valuable fault-tolerant quantum computing | QuEra | Vendor release | Intro | - | - | https://www.quera.com/our-quantum-roadmap | Vendor claim; Last updated November 2026; read 24 December 2026 |
| ramsey-1950-separated | Ramsey | 1950 | A Molecular Beam Resonance Method with Separated Oscillating Fields | Physical Review | Paper | Research | 10.1103/PhysRev.78.695 | - | - | Paid; body not read. Named as the original only |
| ramsey-1990-lecture | Ramsey | 1990 | Experiments with separated oscillatory fields and hydrogen masers | Reviews of Modern Physics | Review | University | 10.1103/RevModPhys.62.541 | - | https://www.nobelprize.org/uploads/2018/06/ramsey-lecture.pdf | Nobel Lecture of 8 December 1989; the Nobel copy was read |
| ransford-2025-helios | Ransford et al. | 2025 | Helios: A 98-qubit trapped-ion quantum computer | arXiv | Preprint | Research | - | arXiv:2511.05465 | https://arxiv.org/abs/2511.05465v1 | v1, 7 November 2025 |
| anwar-2004-parahydrogen | Anwar et al. | 2004 | Preparing high purity initial states for nuclear magnetic resonance quantum computing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.93.040501 | arXiv:quant-ph/0312014 | - | - |
| braunstein-1999-separability | Braunstein et al. | 1999 | Separability of very noisy mixed states and implications for NMR quantum computing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.1054 | arXiv:quant-ph/9811018 | - | - |
| chuang-1998-algorithm | Chuang et al. | 1998 | Experimental realization of a quantum algorithm | Nature | Paper | Research | 10.1038/30181 | arXiv:quant-ph/9801037 | - | - |
| dur-1999-separability | Dür, Cirac and Tarrach | 1999 | Separability and distillability of multiparticle quantum systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.3562 | arXiv:quant-ph/9903018 | - | - |
| edlbauer-2025-atoms | Edlbauer et al. | 2025 | An 11-qubit atom processor in silicon | Nature | Paper | Research | 10.1038/s41586-025-09827-w | arXiv:2506.03567 | - | - |
| george-2024-tunnel | George et al. | 2024 | 12-spin-qubit arrays fabricated on a 300 mm semiconductor manufacturing line | arXiv | Preprint | Research | - | arXiv:2410.16583 | https://arxiv.org/abs/2410.16583v2 | v2, 21 December 2024 |
| hrl-2026-processor | HRL Quantum Team and Collaborators | 2026 | A digitally controlled silicon quantum processing unit | arXiv | Preprint | Research | - | arXiv:2604.16216 | https://arxiv.org/abs/2604.16216v2 | arXiv record names Nature 655, 1154 (2026) |
| ibm-2026-spin-qec | IBM Silicon Spin Qubit Team | 2026 | Flexible quantum error correction in silicon | arXiv | Preprint | Research | - | arXiv:2612.31343 | https://arxiv.org/abs/2612.31343v2 | v2, 22 December 2026 |
| jones-1998-deutsch | Jones and Mosca | 1998 | Implementation of a quantum algorithm on a nuclear magnetic resonance quantum computer | The Journal of Chemical Physics | Paper | Research | 10.1063/1.476739 | arXiv:quant-ph/9801027 | - | arXiv title: "Implementation of a Quantum Algorithm to Solve Deutsch's Problem on a Nuclear Magnetic Resonance Quantum Computer" |
| jones-2011-nmr | Jones | 2011 | Quantum computing with NMR | Progress in Nuclear Magnetic Resonance Spectroscopy | Review | Graduate | 10.1016/j.pnmrs.2010.11.001 | arXiv:1011.1382 | - | - |
| laflamme-2002-nmr | Laflamme et al. | 2002 | NMR quantum information processing and entanglement | Quantum Information and Computation | Paper | Research | 10.26421/QIC2.2-5 | arXiv:quant-ph/0110029 | - | - |
| linden-2001-entanglement | Linden and Popescu | 2001 | Good dynamics versus bad kinematics: is entanglement needed for quantum computation? | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.047901 | arXiv:quant-ph/9906008 | - | - |
| loss-1998-dots | Loss and DiVincenzo | 1998 | Quantum computation with quantum dots | Physical Review A | Paper | Research | 10.1103/PhysRevA.57.120 | arXiv:cond-mat/9701055 | - | - |
| lu-2017-12qubit | Lu et al. | 2017 | Enhancing quantum control by bootstrapping a quantum processor of 12 qubits | npj Quantum Information | Paper | Research | 10.1038/s41534-017-0045-z | arXiv:1701.01198 | - | - |
| madzik-2022-donor | Mądzik et al. | 2022 | Precision tomography of a three-qubit donor quantum processor in silicon | Nature | Paper | Research | 10.1038/s41586-021-04292-7 | arXiv:2106.03082 | - | - |
| menicucci-2002-lrhv | Menicucci and Caves | 2002 | Local realistic model for the dynamics of bulk-ensemble NMR information processing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.167901 | arXiv:quant-ph/0111152 | - | - |
| mills-2022-silicon | Mills et al. | 2022 | Two-qubit silicon quantum processor with operation fidelity exceeding 99% | Science Advances | Paper | Research | 10.1126/sciadv.abn5130 | arXiv:2111.11937 | - | - |
| muhonen-2014-seconds | Muhonen et al. | 2014 | Storing quantum information for 30 seconds in a nanoelectronic device | Nature Nanotechnology | Paper | Research | 10.1038/nnano.2014.211 | arXiv:1402.7140 | - | - |
| negrevergne-2006-12qubit | Negrevergne et al. | 2006 | Benchmarking quantum control methods on a 12-qubit system | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.170501 | arXiv:quant-ph/0603248 | - | - |
| noiri-2022-silicon | Noiri et al. | 2022 | Fast universal quantum gate above the fault-tolerance threshold in silicon | Nature | Paper | Research | 10.1038/s41586-021-04182-y | arXiv:2108.02626 | - | arXiv title: "Fast universal quantum control above the fault-tolerance threshold in silicon" |
| reilly-2019-interface | Reilly | 2019 | Challenges in Scaling-up the Control Interface of a Quantum Computer | IEEE International Electron Devices Meeting | Paper | Research | 10.1109/IEDM19573.2019.8993497 | arXiv:1912.05114 | https://arxiv.org/abs/1912.05114v1 | v1 read |
| reglade-2024-cat | Réglade et al. | 2024 | Quantum control of a cat-qubit with bit-flip times exceeding ten seconds | Nature | Paper | Research | 10.1038/s41586-024-07294-3 | arXiv:2307.06617 | https://arxiv.org/abs/2307.06617v2 | journal text not read; read 24 December 2026 |
| rodriguez-2026-spinwave | Rodríguez-Moldes et al. | 2026 | Long-lived telecom-heralded single-photon storage in an absorptive spin-rephased quantum memory | arXiv | Preprint | Research | - | arXiv:2609.02579 | https://arxiv.org/abs/2609.02579v1 | v1 read |
| roussy-2023-eedm | Roussy et al. | 2023 | An improved bound on the electron's electric dipole moment | Science | Paper | Research | 10.1126/science.adg4084 | arXiv:2212.11841 | - | arXiv title: "A new bound on the electron's electric dipole moment"; v3 pp. 1, 5 |
| rower-2024-fluxonium | Rower et al. | 2024 | Suppressing Counter-Rotating Errors for Fast Single-Qubit Gates with Fluxonium | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.040342 | arXiv:2406.08295 | - | - |
| rubenok-2013-mdi | Rubenok et al. | 2013 | Real-World Two-Photon Interference and Proof-of-Principle Quantum Key Distribution Immune to Detector Attacks | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.111.130501 | arXiv:1304.2463 | - | v1 pp. 1, 3-4 |
| samantaray-2017-microscope | Samantaray et al. | 2017 | Realisation of the first sub shot noise wide field microscope | Light: Science & Applications | Paper | Research | 10.1038/lsa.2017.5 | arXiv:1612.06169 | https://arxiv.org/abs/1612.06169v1 | journal text not read |
| sanders-2020-heuristics | Sanders et al. | 2020 | Compilation of Fault-Tolerant Quantum Heuristics for Combinatorial Optimization | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.1.020312 | arXiv:2007.07391 | https://arxiv.org/abs/2007.07391 | - |
| schack-1999-nmr | Schack and Caves | 1999 | Classical model for bulk-ensemble NMR quantum computation | Physical Review A | Paper | Research | 10.1103/PhysRevA.60.4354 | arXiv:quant-ph/9903101 | - | - |
| scholl-2023-erasure | Scholl et al. | 2023 | Erasure conversion in a high-fidelity Rydberg quantum simulator | arXiv | Preprint | Research | - | arXiv:2305.03406 | https://arxiv.org/pdf/2305.03406v2 | Preprint version of October 2023; read 24 December 2026 |
| schreier-2008-transmon-experiment | Schreier et al. | 2008 | Suppressing charge noise decoherence in superconducting charge qubits | Physical Review B | Paper | Research | 10.1103/PhysRevB.77.180502 | arXiv:0712.3581 | https://arxiv.org/abs/0712.3581v1 | journal text not read |
| schulman-1998-nmr | Schulman and Vazirani | 1998 | Scalable NMR quantum computation | arXiv | Preprint | Research | - | arXiv:quant-ph/9804060 | https://arxiv.org/abs/quant-ph/9804060v1 | Short version at STOC 1999, under the title Molecular scale heat engines and scalable quantum computation |
| cowtan-2019-gadgets | Cowtan et al. | 2019 | Phase Gadget Synthesis for Shallow Circuits | arXiv | Paper | Research | - | arXiv:1906.01734 | https://arxiv.org/abs/1906.01734v1 | v1 |
| deraedt-2025-juqcs50 | De Raedt et al. | 2025 | Universal quantum computer simulation of 50 qubits on Europe's first exascale supercomputer harnessing its heterogeneous CPU-GPU architecture | arXiv | Preprint | Research | - | arXiv:2511.03359 | https://arxiv.org/abs/2511.03359v3 | v3, 20 May 2026 |
| haner-2017-45qubit | Häner and Steiger | 2017 | 0.5 Petabyte simulation of a 45-qubit quantum circuit | arXiv | Paper | Research | - | arXiv:1704.01127 | https://arxiv.org/abs/1704.01127v2 | v2 |
| sivak-2022-breakeven | Sivak et al. | 2022 | Real-time quantum error correction beyond break-even | arXiv | Preprint | Research | - | arXiv:2211.09116 | https://arxiv.org/abs/2211.09116v1 | v1; read 24 December 2026 |
| tang-2025-inverses | Tang and Wright | 2025 | Amplitude amplification and estimation require inverses | arXiv | Preprint | Research | - | arXiv:2507.23787 | https://arxiv.org/abs/2507.23787v2 | Preprint, v2; Theorems 1.4 and 1.5 on p. 3 |
| tuckett-2017-biased | Tuckett, Bartlett and Flammia | 2017 | Ultrahigh Error Threshold for Surface Codes with Biased Noise | arXiv | Preprint | Research | - | arXiv:1708.08474 | https://arxiv.org/abs/1708.08474v3 | v3; read 24 December 2026 |
| tuckett-2019-biased | Tuckett et al. | 2019 | Fault-tolerant thresholds for the surface code in excess of 5% under biased noise | arXiv | Preprint | Research | - | arXiv:1907.02554 | https://arxiv.org/abs/1907.02554v2 | v2; read 24 December 2026 |
| wang-2005-decoy | Wang | 2005 | Beating the Photon-Number-Splitting Attack in Practical Quantum Cryptography | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.94.230503 | arXiv:quant-ph/0410075 | - | v5 pp. 1-2; arXiv title: "Beating the PNS attack in practical quantum cryptography" |
| willsch-2022-juqcsg | Willsch et al. | 2022 | GPU-accelerated simulations of quantum annealing and the quantum approximate optimization algorithm | Computer Physics Communications | Paper | Research | 10.1016/j.cpc.2022.108411 | arXiv:2104.03293 | - | v2 pp. 2-5 |
| pednault-2017-deferral | Pednault et al. | 2017 | Pareto-efficient quantum circuit simulation using tensor contraction deferral | arXiv | Preprint | Research | - | arXiv:1710.05867 | https://arxiv.org/abs/1710.05867v4 | v4, August 2020 |
| pytket-pypi | Quantinuum | 2026 | pytket 2.18.6 release page | PyPI | Docs | Intro | - | - | https://pypi.org/project/pytket/2.18.6/ | released 16 December 2026 |
| dimod-qubo-to-ising | D-Wave | 2026 | dimod 0.12.24: utilities.py (qubo_to_ising) | GitHub | Docs | University | - | - | https://github.com/dwavesystems/dimod/blob/0.12.24/dimod/utilities.py | release 0.12.24 |
| dwave-chain-breaks | D-Wave | 2026 | dwave-system 1.37.0: chain_breaks.py | GitHub | Docs | University | - | - | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/chain_breaks.py | release 1.37.0 |
| dwave-chain-strength | D-Wave | 2026 | dwave-system 1.37.0: chain_strength.py | GitHub | Docs | University | - | - | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/chain_strength.py | release 1.37.0 |
| dwave-embedding-intro | D-Wave | - | Minor Embedding | Official docs | Docs | University | - | - | https://docs.dwavequantum.com/en/latest/quantum_research/embedding_intro.html | Read 2026-12-24 |
| dwave-models | D-Wave | - | Models | Official docs | Docs | Intro | - | - | https://docs.dwavequantum.com/en/latest/concepts/models.html | Read 2026-12-24 |
| dwave-solver-parameters | D-Wave | - | QPU Solver Parameters | Official docs | Docs | University | - | - | https://docs.dwavequantum.com/en/latest/quantum_research/solver_parameters.html | Read 2026-12-24 |
| dwave-topologies | D-Wave | - | Annealing QPU Topologies | Official docs | Docs | University | - | - | https://docs.dwavequantum.com/en/latest/quantum_research/topologies.html | Read 2026-12-24 |
| dwave-transforms | D-Wave | 2026 | dwave-system 1.37.0: transforms.py | GitHub | Docs | University | - | - | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/transforms.py | release 1.37.0 |
| ibm-estimator-io | IBM Quantum | - | Estimator inputs and outputs | Official docs | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-input-output | Read 2026-12-24 |
| ibm-execution-modes | IBM Quantum | - | Introduction to execution modes | Official docs | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/execution-modes | Read 2026-12-24 |
| ibm-sampler-io | IBM Quantum | - | Sampler inputs and outputs | Official docs | Docs | University | - | - | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/sampler-input-output | Read 2026-12-24 |
| schumacher-1995-coding | Schumacher | 1995 | Quantum coding | Physical Review A | Paper | Research | 10.1103/PhysRevA.51.2738 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11). Theorem and proof read in Watrous TQI §5.3.2 and Wilde §18.2 |
| brandao-2013-thermal | Brandão et al. | 2013 | Resource Theory of Quantum States Out of Thermal Equilibrium | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.111.250404 | arXiv:1111.3882 | https://arxiv.org/abs/1111.3882 | arXiv title: "The Resource Theory of Quantum States Out of Thermal Equilibrium" |
| landauer-1961-heat | Landauer | 1961 | Irreversibility and Heat Generation in the Computing Process | IBM Journal of Research and Development | Paper | Research | 10.1147/rd.53.0183 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11). Landauer's principle is read in Goold et al. 2016 Example 3 (arXiv:1505.07835) |
| nielsen-1999-conversion | Nielsen | 1999 | Conditions for a Class of Entanglement Transformations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.436 | arXiv:quant-ph/9811053 | https://arxiv.org/abs/quant-ph/9811053 | - |
| knill-2008-rb | Knill et al. | 2008 | Randomized Benchmarking of Quantum Gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.77.012307 | arXiv:0707.0963 | https://arxiv.org/abs/0707.0963 | - |
| lloyd-1997-capacity | Lloyd | 1997 | The capacity of the noisy quantum channel | Physical Review A | Paper | Research | 10.1103/PhysRevA.55.1613 | arXiv:quant-ph/9604015 | https://arxiv.org/abs/quant-ph/9604015 | - |
| chuang-1997-qpt | Chuang and Nielsen | 1997 | Prescription for experimental determination of the dynamics of a quantum black box | Journal of Modern Optics | Paper | Research | 10.1080/09500349708231894 | arXiv:quant-ph/9610001 | https://arxiv.org/abs/quant-ph/9610001 | - |
| gorini-1976-semigroups | Gorini, Kossakowski and Sudarshan | 1976 | Completely positive dynamical semigroups of N-level systems | Journal of Mathematical Physics | Paper | Research | 10.1063/1.522979 | - | - | Paid; body not read here. manzano-2020-lindblad p. 1 names the GKSL equation; derivation in Lidar §IX. See docs/audits/batch-15-historical.md |
| lindblad-1976-generator | Lindblad | 1976 | On the generators of quantum dynamical semigroups | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01608499 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). manzano-2020-lindblad p. 1 names the GKSL equation; derivation in Lidar §IX. See docs/audits/batch-15-historical.md |
| ogawa-2000-stein | Ogawa and Nagaoka | 2000 | Strong converse and Stein’s lemma in quantum hypothesis testing | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.887855 | arXiv:quant-ph/9906090 | https://arxiv.org/abs/quant-ph/9906090 | arXiv title: "Strong Converse and Stein’s Lemma in the Quantum Hypothesis Testing" |
| hiai-1991-stein | Hiai and Petz | 1991 | The proper formula for relative entropy and its asymptotics in quantum probability | Communications in Mathematical Physics | Paper | Research | 10.1007/BF02100287 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). ogawa-2000-stein p. 1 credits Hiai and Petz; see Tomamichel §7.1. See docs/audits/batch-15-historical.md |
| schumacher-1997-classical | Schumacher and Westmoreland | 1997 | Sending classical information via noisy quantum channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.56.131 | - | - | Paid; body not read here (no lawful free copy found, 2026-12-11). watrous-tqi §8.5 p. 558 (PDF p. 566) credits Holevo (1998) and this paper with independent proofs of the HSW theorem; proof in Watrous §8.1.2, Theorem 8.27, and holevo-1998-capacity p. 3, Theorem. See docs/audits/batch-16-historical.md |
| bennett-1997-erasure | Bennett, DiVincenzo and Smolin | 1997 | Capacities of Quantum Erasure Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.3217 | arXiv:quant-ph/9701015 | https://arxiv.org/abs/quant-ph/9701015 | - |
| barnum-1996-broadcast | Barnum et al. | 1996 | Noncommuting Mixed States Cannot Be Broadcast | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.76.2818 | arXiv:quant-ph/9511010 | https://arxiv.org/abs/quant-ph/9511010 | - |
| holevo-1998-capacity | Holevo | 1998 | The capacity of the quantum channel with general signal states | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.651037 | arXiv:quant-ph/9611023 | https://arxiv.org/abs/quant-ph/9611023 | arXiv title: "The Capacity of Quantum Channel with General Signal States" |
| faisal-2026-npt | Faisal | 2026 | Bound Entanglement with Negative Partial Transpose Exists in Every Local Dimension at Least Three | arXiv | Preprint | Research | - | arXiv:2611.34921 | https://arxiv.org/abs/2611.34921v2 | v2 posted 1 December 2026, Theorems 1–2; unconfirmed claim; arXiv title: "Bound Entanglement with Negative Partial Transpose Exists" (v1) |
| maassen-1988-uncertainty | Maassen and Uffink | 1988 | Generalized entropic uncertainty relations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.60.1103 | - | https://www.math.ru.nl/~maassen/papers/EntrUncert.pdf#page=1 | - |
| lindblad-1975-entropy | Lindblad | 1975 | Completely positive maps and entropy inequalities | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01609396 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). hayden-2004-ssa-equality p. 3 credits Lindblad for finite dimensions; monotonicity proof in Watrous §5.2.3. See docs/audits/batch-15-historical.md |
| sethia-2026-telecom-memory | Sethia et al. | 2026 | On-Demand Millisecond Storage of Spectrotemporal Modes at Telecom Wavelength | Physical Review Letters | Paper | Research | 10.1103/6rns-8wj3 | arXiv:2512.17181 | https://arxiv.org/abs/2512.17181v3 | arXiv title: "On-Demand Millisecond Storage of Spectrotemporal Multimode Telecom Photons" |
| shapiro-2008-computational | Shapiro | 2008 | Computational ghost imaging | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.061802 | arXiv:0807.2614 | https://arxiv.org/abs/0807.2614v1 | journal text not read |
| shaydulin-2024-labs | Shaydulin et al. | 2024 | Evidence of scaling advantage for the quantum approximate optimization algorithm on a classically intractable problem | Science Advances | Paper | Research | 10.1126/sciadv.adm6761 | arXiv:2308.02342 | https://arxiv.org/abs/2308.02342 | - |
| skoric-2022-parallel | Skoric et al. | 2022 | Parallel window decoding enables scalable fault tolerant quantum computation | arXiv | Preprint | Research | - | arXiv:2209.08552 | https://arxiv.org/pdf/2209.08552v2 | Preprint version of February 2023; read 24 December 2026 |
| sinter-readme-v1-16 | Stim developers | - | Sinter README, version 1.16.0 | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/v1.16.0/glue/sample/README.md | Read 24 December 2026 |
| smith-2025-gates | Smith et al. | 2025 | Single-qubit gates with errors at the 10^-7 level | Physical Review Letters | Paper | Research | 10.1103/42w2-6ccy | arXiv:2412.04421 | https://arxiv.org/abs/2412.04421v3 | - |
| srivathsan-2025-memory | Srivathsan et al. | 2025 | Toward a Scalable Linear-Cavity Enhanced Warm-Vapor Photonic Quantum Memory | Phys. Rev. Lett. | Paper | Research | 10.1103/jvbn-p38d | arXiv:2503.14212 | https://arxiv.org/abs/2503.14212v3 | journal text not read; read 24 December 2026 |
| steane-1997-ion | Steane | 1997 | The ion trap quantum information processor | Applied Physics B: Lasers and Optics | Review | Graduate | 10.1007/s003400050225 | arXiv:quant-ph/9608011 | https://arxiv.org/abs/quant-ph/9608011v2 | - |
| smolin-2013-factoring | Smolin, Smith and Vargo | 2013 | Pretending to factor large numbers on a quantum computer | arXiv | Preprint | Research | - | arXiv:1301.7007 | https://arxiv.org/abs/1301.7007v1 | Published as Oversimplifying quantum factoring, Nature 499, 163 (2013) |
| stefanazzi-2022-qick | Stefanazzi et al. | 2022 | The QICK (Quantum Instrumentation Control Kit): Readout and control for qubits and detectors | Review of Scientific Instruments | Paper | Research | 10.1063/5.0076249 | arXiv:2110.00557 | https://arxiv.org/abs/2110.00557v1 | v1 read (2021) |
| steinacker-2025-foundry | Steinacker et al. | 2025 | Industry-compatible silicon spin-qubit unit cells exceeding 99% fidelity | Nature | Paper | Research | 10.1038/s41586-025-09531-9 | arXiv:2410.15590 | - | arXiv title: "A 300 mm foundry silicon spin qubit unit cell exceeding 99% fidelity in all operations" |
| stim-circuit-format-v1-16 | Stim developers | - | Stim circuit file format, version 1.16.0 | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/v1.16.0/doc/file_format_stim_circuit.md | Read 24 December 2026 |
| stim-dem-format-v1-16 | Stim developers | - | Stim detector error model file format, version 1.16.0 | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/v1.16.0/doc/file_format_dem_detector_error_model.md | Read 24 December 2026 |
| stim-gates | Stim developers | - | Gates supported by Stim | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/ffe0d043598ed5df0851a3e6b4920359a23fafbd/doc/gates.md | Read 24 December 2026 |
| stim-gates-v1-16 | Stim developers | - | Gates supported by Stim, version 1.16.0 | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/v1.16.0/doc/gates.md | Read 24 December 2026 |
| stim-readme | Stim developers | - | Stim README | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/ffe0d043598ed5df0851a3e6b4920359a23fafbd/README.md | Read 24 December 2026 |
| stim-readme-v1-16 | Stim developers | - | Stim README, version 1.16.0 | GitHub | Docs | University | - | - | https://github.com/quantumlib/Stim/blob/v1.16.0/README.md | Read 24 December 2026 |
| stray-2022-gravity | Stray et al. | 2022 | Quantum sensing for gravity cartography | Nature | Paper | Research | 10.1038/s41586-021-04315-3 | - | https://pure-oai.bham.ac.uk/ws/portalfiles/portal/164719780/s41586_021_04315_3.pdf | University of Birmingham repository copy, CC BY; read 24 December 2026 |
| strathclyde-2025-harlequin | University of Strathclyde | 2025 | Quantum navigation system successfully tested at sea | University of Strathclyde News | Report | Intro | - | - | https://www.strath.ac.uk/whystrathclyde/news/2025/quantumnavigationsystemsuccessfullytestedatsea/ | 18 December 2025; read 24 December 2026 |
| takeda-2026-fidelity | Takeda et al. | 2026 | Assessing fidelity-limiting factors and achieving single-qubit gate fidelity beyond 99.999% in driven silicon spin qubits | arXiv | Preprint | Research | - | arXiv:2608.11072 | https://arxiv.org/abs/2608.11072v1 | v1, August 2026 |
| tbs-2025-spin-pqc | Treasury Board of Canada Secretariat | 2025 | Migrating the Government of Canada to Post-Quantum Cryptography: Security Policy Implementation Notice | Government of Canada | Standard | University | - | - | https://www.canada.ca/en/government/system/digital-government/policies-standards/spin/migrating-government-canada-post-quantum-cryptography.html | In effect from 9 October 2025; read 24 December 2026 |
| tierney-2019-opm | Tierney et al. | 2019 | Optically pumped magnetometers: From quantum origins to multi-channel magnetoencephalography | NeuroImage | Review | Graduate | 10.1016/j.neuroimage.2019.05.063 | - | https://discovery.ucl.ac.uk/id/eprint/10075433/7/Barnes_Optically%20pumped%20magnetometers%20-%20From%20quantum%20origins%20to.pdf | UCL Discovery copy, CC BY; read 24 December 2026 |
| templier-2022-triad | Templier et al. | 2022 | Tracking the Vector Acceleration with a Hybrid Quantum Accelerometer Triad | arXiv | Preprint | Research | - | arXiv:2209.13209 | - | - |
| thomas-2025-characterisation | Thomas et al. | 2025 | Rapid cryogenic characterisation of 1024 integrated silicon quantum dots | Nat Electron | Paper | Research | 10.1038/s41928-024-01304-y | arXiv:2310.20434 | https://arxiv.org/abs/2310.20434v1 | journal text not read; read 24 December 2026 |
| thorvaldson-2025-grover | Thorvaldson et al. | 2025 | Grover's algorithm in a four-qubit silicon processor above the fault-tolerant threshold | arXiv | Paper | Research | 10.1038/s41565-024-01853-5 | arXiv:2404.08741 | https://arxiv.org/abs/2404.08741v2 | journal text not read; read 24 December 2026 |
| tket-docs | Quantinuum | - | TKET documentation | Official docs | Docs | Intro | - | - | https://docs.quantinuum.com/tket/ | - |
| toptica-quantum-computing | TOPTICA Photonics | - | Quantum Computing and Simulation | toptica.com | Docs | University | - | - | https://www.toptica.com/applications/quantum-computing-and-simulation | company page, undated; read 24 December 2026 |
| touboul-2022-microscope | Touboul et al. | 2022 | MICROSCOPE Mission: Final Results of the Test of the Equivalence Principle | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.129.121102 | arXiv:2209.15487 | - | v1 p. 1; not a quantum sensor |
| uhlmann-1977-entropy | Uhlmann | 1977 | Relative entropy and the Wigner-Yanase-Dyson-Lieb concavity in an interpolation theory | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01609834 | - | - | Body not read here: the author PDF returned HTTP 503 on 2026-12-04 and reset connections from the audit environment on 2026-12-05. hayden-2004-ssa-equality p. 3 credits Uhlmann; proof in Watrous §5.2.3, Theorem 5.35. See docs/audits/batch-15-historical.md |
| holevo-1973-bound | Holevo | 1973 | Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel | Problems of Information Transmission | Paper | Research | - | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=903&what=fullt#page=7 | Russian original, section 3 theorem; English proof in Watrous §5.3.3 |
| berta-2010-memory | Berta et al. | 2010 | The uncertainty principle in the presence of quantum memory | Nature Physics | Paper | Research | 10.1038/nphys1734 | arXiv:0909.0950 | https://arxiv.org/abs/0909.0950 | - |
| bennett-1999-upb | Bennett et al. | 1999 | Unextendible Product Bases and Bound Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.5385 | arXiv:quant-ph/9808030 | https://arxiv.org/abs/quant-ph/9808030 | - |
| bennett-1996-mixed | Bennett, DiVincenzo, Smolin and Wootters | 1996 | Mixed State Entanglement and Quantum Error Correction | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.3824 | arXiv:quant-ph/9604024 | https://arxiv.org/abs/quant-ph/9604024 | - |
| flammia-2011-dfe | Flammia and Liu | 2011 | Direct Fidelity Estimation from Few Pauli Measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.230501 | arXiv:1104.4695 | https://arxiv.org/abs/1104.4695 | - |
| nagaj-2010-railroad-switch | Nagaj | 2010 | Fast universal quantum computation with railroad-switch local Hamiltonians | Journal of Mathematical Physics | Paper | Research | 10.1063/1.3384661 | arXiv:0908.4219 | https://arxiv.org/abs/0908.4219 | Sections I–II, Feynman’s Hamiltonian computer and local construction |
| feynman-1985-computers | Feynman | 1985 | Quantum Mechanical Computers | Optics News | Paper | Research | 10.1364/ON.11.2.000011 | - | - | Reprinted in Foundations of Physics 16, 507–531 (1986) |
| spalek-2006-adversary | Špalek and Szegedy | 2006 | All Quantum Adversary Methods are Equivalent | Theory of Computing | Paper | Research | - | arXiv:quant-ph/0409116 | https://arxiv.org/abs/quant-ph/0409116 | Certificate barrier for total functions |
| aaronson-2013-linear-optics | Aaronson and Arkhipov | 2013 | The Computational Complexity of Linear Optics | Theory of Computing | Paper | Research | 10.4086/toc.2013.v009a004 | arXiv:1011.3245 | https://arxiv.org/abs/1011.3245 | First arXiv version 2010; STOC 2011 |
| harrow-2009-linear-systems | Harrow, Hassidim and Lloyd | 2009 | Quantum algorithm for solving linear systems of equations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.103.150502 | arXiv:0811.3171 | https://arxiv.org/abs/0811.3171 | First arXiv version 2008 |
| kitaev-2002-computation | Kitaev, Shen and Vyalyi | 2002 | Classical and Quantum Computation | American Mathematical Society | Book | Graduate | 10.1090/gsm/047 | - | - | Paid; body not read here. kempe-2006-local §1 p. 2: the class, also called BQNP, was first studied in Knill 1996 and this book; marriott-2005-amplify §3 cite its Section 14.2 for Kitaev's amplification theorem |
| ambainis-2017-pointer | Ambainis et al. | 2015 | Separations in Query Complexity Based on Pointer Functions | arXiv | Paper | Research | - | arXiv:1506.04719 | https://arxiv.org/abs/1506.04719 | Journal version 2017 |
| chia-2018-linear | Chia, Lin and Wang | 2018 | Quantum-inspired sublinear classical algorithms for solving low-rank linear systems | arXiv | Paper | Research | - | arXiv:1811.04852 | https://arxiv.org/abs/1811.04852 | Rank, condition number, Frobenius norm and precision dependence |
| ambainis-2004-coin | Ambainis | 2004 | A new protocol and lower bounds for quantum coin flipping | Journal of Computer and System Sciences | Paper | Research | 10.1016/j.jcss.2003.07.010 | arXiv:quant-ph/0204022 | https://arxiv.org/abs/quant-ph/0204022v1 | - |
| ambainis-2004-multiparty | Ambainis, Buhrman, Dodis and Röhrig | 2004 | Multiparty quantum coin flipping | IEEE Conference on Computational Complexity | Paper | Research | 10.1109/CCC.2004.1313848 | arXiv:quant-ph/0304112 | https://arxiv.org/abs/quant-ph/0304112v2 | - |
| mochon-2007-coin | Mochon | 2007 | Quantum weak coin flipping with arbitrarily small bias | arXiv | Preprint | Research | - | arXiv:0711.4114 | https://arxiv.org/abs/0711.4114v1 | Not peer reviewed; aharonov-2016-coin is the peer-reviewed proof |
| miller-2020-coin | Miller | 2020 | The impossibility of efficient quantum weak coin flipping | Symposium on Theory of Computing | Paper | Research | 10.1145/3357713.3384276 | arXiv:1909.10103 | https://arxiv.org/abs/1909.10103v2 | - |
| hanggi-2011-coin | Hänggi and Wullschleger | 2011 | Tight bounds for classical and quantum coin flipping | Theory of Cryptography Conference | Paper | Research | 10.1007/978-3-642-19571-6_28 | arXiv:1009.4741 | https://arxiv.org/abs/1009.4741v2 | - |
| ambainis-2000-private | Ambainis, Mosca, Tapp and de Wolf | 2000 | Private Quantum Channels | FOCS | Paper | Research | 10.1109/SFCS.2000.892142 | - | https://homepages.cwi.nl/~rdewolf/publ/qc/AMTW00.pdf#page=1 | 2n bits necessary and sufficient |
| barak-2021-spoof | Barak, Chou and Gao | 2020 | Spoofing Linear Cross-Entropy Benchmarking in Shallow Quantum Circuits | arXiv | Paper | Research | - | arXiv:2005.02421 | https://arxiv.org/abs/2005.02421 | ITCS 2021 |
| marriott-2005-amplify | Marriott and Watrous | 2005 | Quantum Arthur-Merlin Games | arXiv | Paper | Research | - | arXiv:cs/0506068 | https://arxiv.org/abs/cs/0506068 | QMA amplification |
| freedman-2003-topological | Freedman et al. | 2001 | Topological Quantum Computation | arXiv | Paper | Research | - | arXiv:quant-ph/0101025 | https://arxiv.org/abs/quant-ph/0101025 | Published 2003 |
| freedman-2002-universal | Freedman, Larsen and Wang | 2002 | A modular functor which is universal for quantum computation | Communications in Mathematical Physics | Paper | Research | 10.1007/s002200200645 | arXiv:quant-ph/0001108 | https://arxiv.org/abs/quant-ph/0001108 | Published 2002 |
| freedman-2002-tqft | Freedman, Kitaev and Wang | 2002 | Simulation of topological field theories by quantum computers | Communications in Mathematical Physics | Paper | Research | 10.1007/s002200200635 | arXiv:quant-ph/0001071 | https://arxiv.org/abs/quant-ph/0001071 | Published 2002 |
| shamir-1992-ip | Shamir | 1992 | IP = PSPACE | Journal of the ACM | Paper | Research | 10.1145/146585.146609 | - | - | No lawful free copy reached; not read from a lawful copy. IP = PSPACE read from aaronson-2017-pnp, p. 59 |
| shen-1992-ip-simplified | Shen | 1992 | IP = PSPACE: Simplified Proof | Journal of the ACM | Paper | Research | 10.1145/146585.146613 | - | https://www.lirmm.fr/~ashen/mathtext/ip/1992/ip-pspace-simplified.pdf#page=1 | Sections 1–2, degree-reduction proof; Crossref title typo: IP = SPACE (printed title verified on p. 1; DBLP Shen92 confirms DOI) |
| fortnow-1988-conp | Fortnow and Sipser | 1988 | Are there interactive protocols for co-NP languages? | Information Processing Letters | Paper | Research | 10.1016/0020-0190(88)90199-8 | - | https://lance.fortnow.com/papers/files/conpipl.pdf#page=1 | - |
| baker-1975-relativizations | Baker, Gill and Solovay | 1975 | Relativizations of the P =? NP Question | SIAM Journal on Computing | Paper | Research | 10.1137/0204037 | - | - | No lawful free copy reached; not read from a lawful copy. Result read from aaronson-2017-pnp, p. 47 |
| aaronson-2017-pnp | Aaronson | 2017 | P =? NP | Author's survey, version of 2017 | Review | Graduate | - | - | https://www.scottaaronson.com/papers/pnp.pdf | Theorem 43, p. 47; Theorem 53, p. 59 |
| bravyi-2021-mitigation | Bravyi et al. | 2021 | Mitigating measurement errors in multiqubit experiments | Physical Review A | Paper | Research | 10.1103/PhysRevA.103.042605 | arXiv:2006.14044 | - | arXiv title: "Mitigating measurement errors in multi-qubit experiments" |
| bravyi-2021-forrelation | Bravyi et al. | 2021 | Classical algorithms for Forrelation | arXiv | Paper | Research | - | arXiv:2102.06963 | https://arxiv.org/abs/2102.06963 | - |
| aaronson-2014-structure | Aaronson and Ambainis | 2009 | The Need for Structure in Quantum Speedups | arXiv | Paper | Research | - | arXiv:0911.0996 | https://arxiv.org/abs/0911.0996 | Theory of Computing 2014 |
| aaronson-2021-degree | Aaronson et al. | 2020 | Degree vs. Approximate Degree and Quantum Implications of Huang’s Sensitivity Theorem | arXiv | Paper | Research | - | arXiv:2010.12629 | https://arxiv.org/abs/2010.12629 | STOC 2021 |
| turturean-2026-aa | Turturean | 2026 | A proof of the Aaronson-Ambainis conjecture | arXiv | Preprint | Research | - | arXiv:2611.09773 | https://arxiv.org/abs/2611.09773v1 | v1, 6 November 2026, not peer-reviewed |
| huffstutler-2026-aa | Huffstutler, Miloschewsky and Podder | 2026 | A short proof of the Aaronson-Ambainis Conjecture via the completion framework | arXiv | Preprint | Research | - | arXiv:2611.12795 | https://arxiv.org/abs/2611.12795v1 | v1, 9 November 2026, not peer-reviewed |
| uk-2023-quantum-strategy | Department for Science, Innovation and Technology | 2023 | National Quantum Strategy | GOV.UK | Report | University | - | - | https://www.gov.uk/government/publications/national-quantum-strategy/national-quantum-strategy-accessible-webpage | - |
| uk-2024-export-memorandum | United Kingdom | 2024 | Explanatory Memorandum to the Export Control (Amendment) Regulations 2024 | legislation.gov.uk | Standard | University | - | - | https://www.legislation.gov.uk/uksi/2024/346/pdfs/uksiem_20240346_en_001.pdf | Official note; read 24 December 2026 |
| uk-2024-export-regulations | United Kingdom | 2024 | The Export Control (Amendment) Regulations 2024 (SI 2024/346) | legislation.gov.uk | Standard | University | - | - | https://www.legislation.gov.uk/uksi/2024/346/pdfs/uksi_20240346_en.pdf | In force 1 April 2024; read 24 December 2026 |
| uk-2026-quantum-announcement | Department for Science, Innovation and Technology | 2026 | UK's quantum leap: first country in the world to roll out quantum computers at scale | GOV.UK | Report | University | - | - | https://www.gov.uk/government/news/uks-quantum-leap-tohelp-beat-diseasedeliver-high-paid-jobs-and-strengthen-national-security-as-first-country-in-the-world-to-roll-out-quantum | Press release, 17 March 2026 |
| ukri-2024-flight | UK Research and Innovation | 2024 | Un-jammable quantum tech takes flight to boost UK's resilience | UKRI | Report | Intro | - | - | https://www.ukri.org/news/un-jammable-quantum-tech-takes-flight-to-boost-uks-resilience/ | 13 May 2024; read 24 December 2026 |
| underwood-2024-cryocmos | Underwood et al. | 2024 | Using Cryogenic CMOS Control Electronics to Enable a Two-Qubit Cross-Resonance Gate | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010326 | arXiv:2302.11538 | https://arxiv.org/abs/2302.11538v1 | v1 read (2023) |
| un-2024-iyq | United Nations General Assembly | 2024 | International Year of Quantum Science and Technology, 2025, A/RES/78/287 | United Nations | Standard | University | - | - | https://documents.un.org/doc/undoc/gen/n24/175/79/pdf/n2417579.pdf | - |
| us-2018-nqi-act | United States Congress | 2018 | National Quantum Initiative Act, Public Law 115-368 | US Government Publishing Office | Standard | University | - | - | https://www.govinfo.gov/content/pkg/PLAW-115publ368/pdf/PLAW-115publ368.pdf | - |
| us-2026-hr8462-markup | House Committee on Science, Space, and Technology | 2026 | Full Committee Markup of the National Quantum Initiative Reauthorization Act | House Science Committee | Report | University | - | - | https://republicans-science.house.gov/2026/4/full-committee-markup-of-the-national-quantum-intiative-reauthorization-act | A bill, not a law |
| us-2026-s3597 | United States Senate | 2026 | National Quantum Initiative Reauthorization Act of 2026, S. 3597, as reported | US Government Publishing Office | Standard | University | - | - | https://www.govinfo.gov/content/pkg/BILLS-119s3597rs/pdf/BILLS-119s3597rs.pdf | A bill, not a law |
| vandamme-2024-transmon | Van Damme et al. | 2024 | High-coherence superconducting qubits made using industry-standard, advanced semiconductor manufacturing | arXiv | Preprint | Research | - | arXiv:2403.01312 | https://arxiv.org/abs/2403.01312v2 | journal text not read; read 24 December 2026 |
| vazirani-2014-diqkd | Vazirani and Vidick | 2014 | Fully device-independent quantum key distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.140501 | arXiv:1210.1810 | - | - |
| wallraff-2004-cqed | Wallraff et al. | 2004 | Strong coupling of a single photon to a superconducting qubit using circuit quantum electrodynamics | Nature | Paper | Research | 10.1038/nature02851 | arXiv:cond-mat/0407325 | - | arXiv title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box" |
| wang-2019-qubit-memory | Wang et al. | 2019 | Efficient quantum memory for single-photon polarization qubits | Nature Photonics | Paper | Research | 10.1038/s41566-019-0368-8 | arXiv:2004.03123 | https://arxiv.org/abs/2004.03123v1 | arXiv v1 read |
| wang-2024-heston | Wang and Kan | 2024 | Option pricing under stochastic volatility on a quantum computer | arXiv | Preprint | Graduate | - | arXiv:2312.15871 | https://arxiv.org/abs/2312.15871v3 | - |
| wang-2025-fluxonium | Wang et al. | 2025 | High-coherence fluxonium qubits manufactured with a wafer-scale-uniformity process | Physical Review Applied | Paper | Research | 10.1103/PhysRevApplied.23.044064 | arXiv:2405.05481 | - | - |
| wef-2022-governance | World Economic Forum | 2022 | Quantum Computing Governance Principles | World Economic Forum | Report | Intro | - | - | https://www3.weforum.org/docs/WEF_Quantum_Computing_2022.pdf | January 2022; read 24 December 2026 |
| wei-2024-multimode-memory | Wei et al. | 2024 | Quantum storage of 1650 modes of single photons at telecom wavelength | npj Quantum Information | Paper | Research | 10.1038/s41534-024-00812-1 | arXiv:2209.00802 | https://arxiv.org/abs/2209.00802v2 | arXiv v2 read |
| wang-2025-cavity | Wang et al. | 2025 | High-precision measurement of microwave electric field by cavity-enhanced critical behavior in a many-body Rydberg atomic system | Science China Physics, Mechanics & Astronomy | Paper | Research | 10.1007/s11433-024-2622-x | arXiv:2502.19761 | - | - |
| wan-2026-aluminum | Wan et al. | 2026 | Near-single-domain superconducting aluminum films on GaAs(111)A with exceptional crystalline quality for scalable quantum circuits | arXiv | Preprint | Research | - | arXiv:2602.17249 | https://arxiv.org/abs/2602.17249v1 | v1 |
| wack-2026-clops | Wack | 2026 | CLOPS: Benchmarking System Speed at Utility Scale | arXiv | Preprint | Research | - | arXiv:2608.18044 | https://arxiv.org/abs/2608.18044v2 | v2, 21 August 2026 |
| werner-2026-tfim | Werner | 2026 | Polynomial equivalence of the global transverse-field Ising model and the gate model of quantum computation | arXiv | Preprint | Research | - | arXiv:2607.01227 | https://arxiv.org/abs/2607.01227v1 | v1, 1 July 2026, not peer-reviewed |
| imoto-2024-tfim | Imoto et al. | 2024 | Universal quantum computation using quantum annealing with the transverse-field Ising Hamiltonian | arXiv | Preprint | Research | - | arXiv:2402.19114 | https://arxiv.org/abs/2402.19114v2 | v2, 12 March 2025, not peer-reviewed |
| belovs-2012-distinct | Belovs | 2012 | Adversary Lower Bound for Element Distinctness | arXiv | Paper | Research | - | arXiv:1204.5074 | https://arxiv.org/abs/1204.5074 | - |
| ambainis-2002-lower | Ambainis | 2000 | Quantum lower bounds by quantum arguments | arXiv | Paper | Research | - | arXiv:quant-ph/0002066 | https://arxiv.org/abs/quant-ph/0002066 | Journal version 2002 |
| aaronson-2016-cheats | Aaronson, Ben-David and Kothari | 2015 | Separations in query complexity using cheat sheets | arXiv | Paper | Research | - | arXiv:1511.01937 | https://arxiv.org/abs/1511.01937 | STOC 2016 |
| farhi-1998-parity | Farhi et al. | 1998 | A Limit on the Speed of Quantum Computation in Determining Parity | arXiv | Paper | Research | - | arXiv:quant-ph/9802045 | https://arxiv.org/abs/quant-ph/9802045 | - |
| wang-2021-coherence | Wang et al. | 2021 | Single ion qubit with estimated coherence time exceeding one hour | Nature Communications | Paper | Research | 10.1038/s41467-020-20330-w | arXiv:2008.00251 | https://arxiv.org/abs/2008.00251v1 | arXiv title: "Single ion-qubit exceeding one hour coherence time" |
| westerbaan-2025-pq-internet | Westerbaan | 2025 | State of the post-quantum Internet in 2025 | Cloudflare blog | Docs | University | - | - | https://blog.cloudflare.com/pq-2025/ | 28 October 2025 |
| wiesner-1983-conjugate | Wiesner | 1983 | Conjugate coding | ACM SIGACT News | Paper | Research | 10.1145/1008908.1008920 | - | - | Paid; body not read from a lawful copy (a course-site copy is not used as evidence, as on #504, 2026-12-24). The scheme is cited from molina-2013-counterfeiting and aaronson-2018-qclec §7.3.1. |
| wood-2018-leakage | Wood and Gambetta | 2018 | Quantification and characterization of leakage errors | Physical Review A | Paper | Research | 10.1103/PhysRevA.97.032306 | arXiv:1704.03081 | - | v1 p. 3 |
| xue-2021-cryocontrol | Xue et al. | 2021 | CMOS-based cryogenic control of silicon quantum circuits | Nature | Paper | Research | 10.1038/s41586-021-03469-4 | arXiv:2009.14185 | https://arxiv.org/abs/2009.14185v1 | v1 read (2020) |
| wright-2019-benchmarking | Wright et al. | 2019 | Benchmarking an 11-qubit quantum computer | arXiv | Paper | Research | 10.1038/s41467-019-13534-2 | arXiv:1903.08181 | https://arxiv.org/abs/1903.08181v1 | journal text not read; read 24 December 2026 |
| wurtz-2023-aquila | Wurtz et al. | 2023 | Aquila: QuEra's 256-qubit neutral-atom quantum computer | arXiv | Preprint | Research | - | arXiv:2306.11727 | https://arxiv.org/abs/2306.11727v1 | read 24 December 2026 |
| xue-2022-threshold | Xue et al. | 2022 | Quantum logic with spin qubits crossing the surface code threshold | Nature | Paper | Research | 10.1038/s41586-021-04273-w | arXiv:2107.00628 | - | arXiv title: "Computing with spin qubits at the surface code error threshold" |
| yan-2025-dressed | Yan et al. | 2025 | Multi-dressed-state engineered Rydberg electrometry | arXiv | Preprint | Research | - | arXiv:2506.10541 | https://arxiv.org/abs/2506.10541v6 | v6, 3 June 2026 |
| yin-2016-mdi | Yin et al. | 2016 | Measurement-Device-Independent Quantum Key Distribution Over a 404 km Optical Fiber | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.190501 | arXiv:1606.06821 | - | v1 pp. 2, 6 |
| yoder-2014-fixed | Yoder, Low and Chuang | 2014 | Fixed-point quantum search with an optimal number of queries | arXiv | Paper | Research | - | arXiv:1409.3305 | https://arxiv.org/abs/1409.3305v2 | v2; pp. 1 and 2 |
| yoshioka-2024-crossover | Yoshioka et al. | 2024 | Hunting for quantum-classical crossover in condensed matter problems | npj Quantum Information | Paper | Research | 10.1038/s41534-024-00839-4 | arXiv:2210.14109 | https://arxiv.org/abs/2210.14109 | - |
| zalka-1999-optimal | Zalka | 1999 | Grover’s quantum searching algorithm is optimal | Physical Review A | Paper | Research | 10.1103/PhysRevA.60.2746 | arXiv:quant-ph/9711070 | https://arxiv.org/abs/quant-ph/9711070 | - |
| adleman-1997-computability | Adleman, DeMarrais and Huang | 1997 | Quantum Computability | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539795293639 | - | - | Paid; body not read here (no lawful free copy found, 2026-12-11). Historical attribution; fortnow-1999-quantum v1 p. 7, Corollary 3.5, credits BQP ⊆ PP to this paper, proved via Theorem 3.1 (p. 6); also Watrous, Lecture 22. See docs/audits/batch-12.md (#3) |
| bouwmeester-1997-teleportation | Bouwmeester et al. | 1997 | Experimental quantum teleportation | Nature | Paper | Research | 10.1038/37539 | arXiv:1901.11004 | https://arxiv.org/abs/1901.11004 | Authors' own arXiv posting (2019) of the 1997 paper |
| shannon-1949-secrecy | Shannon | 1949 | Communication Theory of Secrecy Systems | Bell System Technical Journal | Paper | Research | 10.1002/j.1538-7305.1949.tb00928.x | - | https://archive.org/download/bstj28-4-656/bstj28-4-656_text.pdf#page=26 | Section 10, perfect secrecy |
| kadowaki-1998-annealing | Kadowaki and Nishimori | 1998 | Quantum annealing in the transverse Ising model | Physical Review E | Paper | Research | 10.1103/PhysRevE.58.5355 | arXiv:cond-mat/9804280 | https://arxiv.org/abs/cond-mat/9804280 | - |
| munoz-bauza-2025-annealing | Munoz-Bauza and Lidar | 2025 | Scaling Advantage in Approximate Optimization with Quantum Annealing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.160601 | arXiv:2401.07184 | https://arxiv.org/abs/2401.07184 | - |
| reichardt-2011-reflections | Reichardt | 2011 | Reflections for quantum query algorithms | SODA | Paper | Research | 10.1137/1.9781611973082.44 | arXiv:1005.1601 | https://arxiv.org/abs/1005.1601 | First arXiv version 2010 |
| reichardt-2004-distillation | Reichardt | 2005 | Quantum Universality from Magic States Distillation Applied to CSS Codes | Quantum Information Processing | Paper | Research | 10.1007/s11128-005-7654-8 | arXiv:quant-ph/0411036 | https://arxiv.org/abs/quant-ph/0411036 | arXiv title: "Improved magic states distillation for quantum universality"; first preprint 4 November 2004 |
| hoyer-2006-weights | Hoyer, Lee and Spalek | 2006 | Negative weights make adversaries stronger | arXiv | Paper | Research | - | arXiv:quant-ph/0611054 | https://arxiv.org/abs/quant-ph/0611054 | - |
| childs-2008-universalwalk | Childs | 2008 | Universal computation by quantum walk | arXiv | Paper | Research | - | arXiv:0806.1972 | https://arxiv.org/abs/0806.1972 | - |
| childs-2013-multiparticle-walk | Childs, Gosset and Webb | 2013 | Universal Computation by Multiparticle Quantum Walk | Science | Paper | Research | 10.1126/science.1229957 | arXiv:1205.3782 | https://arxiv.org/abs/1205.3782v2 | arXiv title: "Universal computation by multi-particle quantum walk"; single-particle Theorem 1 and truncation Lemma 2, pp. 29–32, Appendix F/H |
| yamakawa-2022-verifiable | Yamakawa and Zhandry | 2022 | Verifiable Quantum Advantage without Structure | arXiv | Paper | Research | - | arXiv:2204.02063 | https://arxiv.org/abs/2204.02063 | - |
| fitzsimons-2012-verifiable | Fitzsimons and Kashefi | 2012 | Unconditionally verifiable blind computation | arXiv | Paper | Research | - | arXiv:1203.5217 | https://arxiv.org/abs/1203.5217 | - |
| chen-2022-nisq | Chen et al. | 2022 | The Complexity of NISQ | arXiv | Paper | Research | - | arXiv:2210.07234 | https://arxiv.org/abs/2210.07234 | - |
| aharonov-2022-noisyrcs | Aharonov et al. | 2022 | A polynomial-time classical algorithm for noisy random circuit sampling | arXiv | Paper | Research | - | arXiv:2211.03999 | https://arxiv.org/abs/2211.03999 | - |
| atia-2016-fastforward | Atia and Aharonov | 2016 | Fast-forwarding of Hamiltonians and Exponentially Precise Measurements | arXiv | Paper | Research | - | arXiv:1610.09619 | https://arxiv.org/abs/1610.09619 | - |
| mosca-2000-private | Mosca, Tapp and de Wolf | 2000 | Private Quantum Channels and the Cost of Randomizing Quantum Information | arXiv | Paper | Research | - | arXiv:quant-ph/0003101 | https://arxiv.org/abs/quant-ph/0003101 | - |
| raz-2018-oracle | Raz and Tal | 2019 | Oracle Separation of BQP and PH | STOC 2019 | Paper | Research | 10.1145/3313276.3316315 | - | https://par.nsf.gov/servlets/purl/10121211#page=2 | First version ECCC TR18-107 (2018); NSF-hosted conference version |
| tal-2017-fourier | Tal | 2017 | Tight Bounds on the Fourier Spectrum of AC0 | CCC 2017 | Paper | Research | 10.4230/LIPIcs.CCC.2017.15 | - | https://drops.dagstuhl.de/storage/00lipics/lipics-vol079-ccc2017/LIPIcs.CCC.2017.15/LIPIcs.CCC.2017.15.pdf#page=15 | Theorem 37(3), proof dependency for #430 and #543 |
| wu-2020-stochastic | Wu | 2020 | A stochastic calculus approach to the oracle separation of BQP and PH | arXiv | Paper | Research | - | arXiv:2007.02431 | https://arxiv.org/abs/2007.02431 | Audit source for #430 |
| tal-2019-optimal | Tal | 2019 | Towards Optimal Separations between Quantum and Randomized Query Complexities | arXiv | Paper | Research | - | arXiv:1912.12561 | https://arxiv.org/abs/1912.12561 | Audit source for #430 |
| aharonov-1996-threshold | Aharonov and Ben-Or | 1996 | Fault Tolerant Quantum Computation with Constant Error | arXiv | Paper | Research | - | arXiv:quant-ph/9611025 | https://arxiv.org/abs/quant-ph/9611025 | STOC version 1997 |
| knill-1997-resilient | Knill, Laflamme and Zurek | 1997 | Resilient Quantum Computation: Error Models and Thresholds | arXiv | Paper | Research | - | arXiv:quant-ph/9702058 | https://arxiv.org/abs/quant-ph/9702058 | Published 1998 |
| kitaev-1997-computation | Kitaev | 1997 | Quantum computations: algorithms and error correction | Russian Mathematical Surveys | Paper | Research | 10.1070/RM1997v052n06ABEH002155 | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=rm&option_lang=eng&paperid=892&what=fullteng | Official freely readable English translation (59 pages); Russian original (60 pages), DOI 10.4213/rm892; both downloaded and verified 2026-12-05 |
| aliferis-2005-threshold | Aliferis, Gottesman and Preskill | 2005 | Quantum accuracy threshold for concatenated distance-3 codes | arXiv | Paper | Research | - | arXiv:quant-ph/0504218 | https://arxiv.org/abs/quant-ph/0504218 | Published 2006 |
| horodecki-1997-distillability | Horodecki, Horodecki and Horodecki | 1997 | Inseparable Two Spin-1/2 Density Matrices Can Be Distilled to a Singlet Form | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.574 | arXiv:quant-ph/9607009 | https://arxiv.org/abs/quant-ph/9607009 | arXiv title: "Distillability of Inseparable Quantum Systems" |
| aaronson-2004-stabilizer | Aaronson and Gottesman | 2004 | Improved simulation of stabilizer circuits | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.052328 | arXiv:quant-ph/0406196 | - | - |
| jozsa-2013-clifford | Jozsa and Van den Nest | 2013 | Classical simulation complexity of extended Clifford circuits | arXiv | Preprint | Research | - | arXiv:1305.6190 | https://arxiv.org/abs/1305.6190v1 | v1 read, Theorem 2, PDF p. 10 |
| aaronson-2003-spatial | Aaronson and Ambainis | 2003 | Quantum Search of Spatial Regions | arXiv | Paper | Research | - | arXiv:quant-ph/0303041 | https://arxiv.org/abs/quant-ph/0303041 | - |
| aaronson-2005-npcomplete | Aaronson | 2005 | Guest Column: NP-complete problems and physical reality | ACM SIGACT News | Review | University | 10.1145/1052796.1052804 | arXiv:quant-ph/0502072 | https://arxiv.org/abs/quant-ph/0502072 | - |
| aaronson-2005-postselection | Aaronson | 2005 | Quantum computing, postselection, and probabilistic polynomial-time | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2005.1546 | arXiv:quant-ph/0412187 | https://arxiv.org/abs/quant-ph/0412187 | - |
| aaronson-2009-copyprotection | Aaronson | 2009 | Quantum Copy-Protection and Quantum Money | 2009 24th Annual IEEE Conference on Computational Complexity | Paper | Research | 10.1109/CCC.2009.42 | arXiv:1110.5353 | - | - |
| aaronson-2012-money | Aaronson and Christiano | 2012 | Quantum money from hidden subspaces | Proceedings of the forty-fourth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/2213977.2213983 | arXiv:1203.4740 | - | - |
| aaronson-2015-fineprint | Aaronson | 2015 | Read the fine print | Nature Physics | Paper | University | 10.1038/nphys3272 | - | https://www.scottaaronson.com/papers/qml.pdf | - |
| aaronson-2018-forrelation | Aaronson and Ambainis | 2018 | Forrelation: A Problem That Optimally Separates Quantum from Classical Computing | SIAM Journal on Computing | Paper | Research | 10.1137/15M1050902 | arXiv:1411.5729 | https://arxiv.org/abs/1411.5729 | - |
| aaronson-2018-notes | Aaronson | 2018 | Introduction to Quantum Information Science: Lecture Notes | UT Austin | Lecture notes | University | - | - | https://www.scottaaronson.com/qclec.pdf | - |
| aaronson-2018-qclec | Aaronson | 2018 | Introduction to Quantum Information Science: Lecture Notes | UT Austin | Lecture notes | University | - | - | https://www.scottaaronson.com/qclec.pdf | - |
| aaronson-2023-certified | Aaronson and Hung | 2023 | Certified Randomness from Quantum Supremacy | Proceedings of the 55th Annual ACM Symposium on Theory of Computing | Paper | Research | 10.1145/3564246.3585145 | arXiv:2303.01625 | - | - |
| aasi-2013-squeezed | Aasi et al. | 2013 | Enhanced sensitivity of the LIGO gravitational wave detector by using squeezed states of light | Nature Photonics | Paper | Research | 10.1038/nphoton.2013.177 | arXiv:1310.0383 | - | - |
| abanin-2025-echoes | Google Quantum AI and Collaborators | 2025 | Observation of constructive interference at the edge of quantum ergodicity | Nature | Paper | Research | 10.1038/s41586-025-09526-6 | arXiv:2506.10191 | https://arxiv.org/abs/2506.10191 | arXiv title: "Constructive interference at the edge of quantum ergodic dynamics" |
| google-2025-echoes-blog | Mi and Kechedzhi | 2025 | A verifiable quantum advantage | Google Research blog | Vendor blog | Research | - | - | https://research.google/blog/a-verifiable-quantum-advantage/ | 22 October 2025; read 24 December 2026 |
| abbas-2024-optimization | Abbas et al. | 2024 | Challenges and opportunities in quantum optimization | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-024-00770-9 | arXiv:2312.02279 | - | - |
| abramson-2021-precalc | Abramson | 2021 | Precalculus 2e | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/precalculus-2e | - |
| acin-2016-certified | Acín and Masanes | 2016 | Certified randomness in quantum physics | Nature | Review | Graduate | 10.1038/nature20119 | arXiv:1708.00265 | - | - |
| aggarwal-2018-bitcoin | Aggarwal et al. | 2018 | Quantum Attacks on Bitcoin, and How to Protect Against Them | Ledger | Paper | Research | 10.5195/ledger.2018.127 | arXiv:1710.10377 | - | - |
| aharonov-2007-adiabatic | Aharonov et al. | 2007 | Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539705447323 | arXiv:quant-ph/0405098 | https://arxiv.org/abs/quant-ph/0405098 | - |
| aharonov-2006-correlated | Aharonov, Kitaev and Preskill | 2006 | Fault-Tolerant Quantum Computation with Long-Range Correlated Noise | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.050504 | arXiv:quant-ph/0510231 | - | - |
| aharonov-2009-jones | Aharonov, Jones and Landau | 2008 | A Polynomial Quantum Algorithm for Approximating the Jones Polynomial | Algorithmica | Paper | Research | 10.1007/s00453-008-9168-0 | arXiv:quant-ph/0511096 | https://arxiv.org/abs/quant-ph/0511096 | - |
| aharonov-2006-joneshard | Aharonov and Arad | 2006 | The BQP-hardness of approximating the Jones Polynomial | arXiv | Paper | Research | - | arXiv:quant-ph/0605181 | https://arxiv.org/abs/quant-ph/0605181 | Audit source for #434 |
| aharonov-2016-coin | Aharonov et al. | 2016 | A Simpler Proof of the Existence of Quantum Weak Coin Flipping with Arbitrarily Small Bias | SIAM Journal on Computing | Paper | Research | 10.1137/14096387X | arXiv:1402.7166 | - | - |
| alagic-2022-ir8413 | Alagic et al. | 2022 | Status report on the third round of the NIST Post-Quantum Cryptography Standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8413-upd1 | - | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | - |
| alagic-2025-ir8545 | Alagic et al. | 2025 | Status report on the fourth round of the NIST post-quantum cryptography standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8545 | - | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf | - |
| alagic-2025-sp800227 | Alagic et al. | 2025 | Recommendations for key-encapsulation mechanisms | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.SP.800-227 | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf | - |
| alagic-2026-ir8610 | Alagic et al. | 2026 | Status report on the second round of the additional digital signature schemes for the NIST post-quantum cryptography standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8610 | - | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8610.pdf | - |
| albash-2018-adiabatic | Albash and Lidar | 2018 | Adiabatic quantum computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.015002 | arXiv:1611.04471 | - | - |
| alexander-2020-pulse | Alexander et al. | 2020 | Qiskit pulse: programming quantum computers through the cloud with pulses | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/aba404 | arXiv:2004.06755 | - | - |
| alexeev-2024-hpc | Alexeev et al. | 2024 | Quantum-centric supercomputing for materials science: A perspective on challenges and future directions | Future Generation Computer Systems | Review | Research | 10.1016/j.future.2024.04.060 | arXiv:2312.09733 | - | - |
| algorithm-zoo | Jordan | - | Quantum Algorithm Zoo | quantumalgorithmzoo.org | Encyclopedia | University | - | - | https://quantumalgorithmzoo.org/ | - |
| ambainis-2002-dense | Ambainis et al. | 2002 | Dense quantum coding and quantum finite automata | Journal of the ACM | Paper | Research | 10.1145/581771.581773 | arXiv:quant-ph/9804043 | - | arXiv title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata" |
| ambainis-2007-distinctness | Ambainis | 2007 | Quantum Walk Algorithm for Element Distinctness | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539705447311 | arXiv:quant-ph/0311001 | https://arxiv.org/abs/quant-ph/0311001 | - |
| ambainis-2019-dp | Ambainis et al. | 2018 | Quantum Speedups for Exponential-Time Dynamic Programming Algorithms | arXiv | Paper | Research | - | arXiv:1807.05209 | https://arxiv.org/abs/1807.05209 | - |
| amiri-2016-signatures | Amiri et al. | 2016 | Secure quantum signatures using insecure quantum channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.93.032325 | arXiv:1507.02975 | - | - |
| amiri-2015-signatures-review | Amiri and Andersson | 2015 | Unconditionally Secure Quantum Signatures | Entropy | Review | Graduate | 10.3390/e17085635 | arXiv:1508.01893 | https://arxiv.org/abs/1508.01893v1 | Classical schemes, PDF pp. 2, 5, 6 |
| dunjko-2014-signatures | Dunjko, Wallden and Andersson | 2014 | Quantum Digital Signatures without Quantum Memory | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.112.040502 | arXiv:1309.1375 | https://arxiv.org/abs/1309.1375v1 | PDF pp. 2-5 |
| gottesman-2001-signatures | Gottesman and Chuang | 2001 | Quantum Digital Signatures | arXiv | Paper | Research | - | arXiv:quant-ph/0105032 | https://arxiv.org/abs/quant-ph/0105032v2 | Sections 3 to 7, PDF pp. 2-5 |
| anshu-2021-learning | Anshu et al. | 2021 | Sample-efficient learning of interacting quantum systems | Nature Physics | Paper | Research | 10.1038/s41567-021-01232-0 | arXiv:2004.07266 | https://arxiv.org/abs/2004.07266 | arXiv title: "Sample-efficient learning of quantum many-body systems" |
| arrazola-2018-gbs | Arrazola and Bromley | 2018 | Using Gaussian Boson Sampling to Find Dense Subgraphs | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.030503 | arXiv:1803.10730 | https://arxiv.org/abs/1803.10730 | - |
| arute-2019-supplementary | Arute et al. | 2019 | Supplementary information for "Quantum supremacy using a programmable superconducting processor" | arXiv | Paper | Research | - | arXiv:1910.11333 | https://arxiv.org/abs/1910.11333 | - |
| arute-2019-sycamore | Arute et al. | 2019 | Quantum supremacy using a programmable superconducting processor | Nature | Paper | Research | 10.1038/s41586-019-1666-5 | - | https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/ | - |
| aspuruguzik-2005-energies | Aspuru-Guzik et al. | 2005 | Simulated Quantum Computation of Molecular Energies | Science | Paper | Research | 10.1126/science.1113479 | arXiv:quant-ph/0604193 | https://arxiv.org/abs/quant-ph/0604193 | - |
| audenaert-2007-chernoff | Audenaert et al. | 2007 | Discriminating States: The Quantum Chernoff Bound | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.160501 | arXiv:quant-ph/0610027 | - | arXiv title: "The Quantum Chernoff Bound" |
| azuma-2023-repeaters | Azuma et al. | 2023 | Quantum repeaters: From quantum networks to the quantum internet | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.045006 | arXiv:2212.10820 | - | - |
| azure-estimator-docs | Microsoft | - | Azure Quantum Resource Estimator | Official docs | Docs | Graduate | - | - | https://learn.microsoft.com/azure/quantum/intro-to-resource-estimation | - |
| babbush-2018-spectra | Babbush et al. | 2018 | Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.041015 | arXiv:1805.03662 | https://arxiv.org/abs/1805.03662 | - |
| babbush-2021-focus | Babbush et al. | 2021 | Focus beyond Quadratic Speedups for Error-Corrected Quantum Advantage | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.010103 | arXiv:2011.04149 | https://arxiv.org/abs/2011.04149 | Table I and Eqs. (6–10) |
| babbush-2023-oscillators | Babbush et al. | 2023 | Exponential quantum speedup in simulating coupled classical oscillators | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041041 | arXiv:2303.13012 | https://arxiv.org/abs/2303.13012 | - |
| bacciagaluppi-2025-decoherence | Bacciagaluppi | 2025 | The Role of Decoherence in Quantum Mechanics | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qm-decoherence/ | - |
| backes-2021-axions | Backes et al. | 2021 | A quantum enhanced search for dark matter axions | Nature | Paper | Research | 10.1038/s41586-021-03226-7 | arXiv:2008.01853 | - | - |
| bacon-2006-subsystem | Bacon | 2006 | Operator quantum error-correcting subsystems for self-correcting quantum memories | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.012340 | arXiv:quant-ph/0506023 | - | - |
| fredkin-1982-conservative | Fredkin and Toffoli | 1982 | Conservative Logic | International Journal of Theoretical Physics | Paper | Research | 10.1007/BF01857727 | - | - | No lawful free copy reached; not read from a lawful copy. preskill-1998-ph229-ch6, p. 16, Eq. (6.44), has the swap on control one |
| bennett-1973-reversibility | Bennett | 1973 | Logical Reversibility of Computation | IBM Journal of Research and Development | Paper | Research | 10.1147/rd.176.0525 | - | - | No lawful free copy reached; not read from a lawful copy. Construction read from preskill-1998-ph229-ch6, p. 17; credit from li-1996-reversibility, p. 5 |
| preskill-1998-ph229-ch6 | Preskill | 1998 | Quantum Computation (Physics 229 lecture notes, chapter 6) | Author's course page | Lecture notes | University | - | - | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf | Older chapter file, still linked on the course page, which dates chapters 1–6 to 1997–98 |
| li-1996-reversibility | Li and Vitányi | 1996 | Reversibility and adiabatic computation: trading time and space for energy | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.1996.0039 | arXiv:quant-ph/9703022 | https://arxiv.org/pdf/quant-ph/9703022v1#page=5 | arXiv v1 read, p. 5 credits Bennett 1973; journal version not read |
| shi-2003-universality | Shi | 2003 | Both Toffoli and controlled-NOT need little help to do universal quantum computation | Quantum Information and Computation | Paper | Research | - | arXiv:quant-ph/0205115 | https://arxiv.org/abs/quant-ph/0205115 | 2002 preprint; journal 2003 |
| claudon-2024-mcx | Claudon et al. | 2024 | Polylogarithmic-depth controlled-NOT gates without ancilla qubits | Nature Communications | Paper | Research | 10.1038/s41467-024-50065-x | arXiv:2312.13206 | https://arxiv.org/abs/2312.13206 | - |
| khattar-2025-conditionally-clean | Khattar and Gidney | 2025 | Rise of conditionally clean ancillae for efficient quantum circuit constructions | Quantum | Paper | Research | 10.22331/q-2025-05-21-1752 | arXiv:2407.17966 | https://arxiv.org/pdf/2407.17966v2#page=9 | v2 read, Section 5.2 |
| nie-2024-toffoli | Nie, Zi and Sun | 2024 | Quantum circuit for multi-qubit Toffoli gate with optimal resource | arXiv | Preprint | Research | - | arXiv:2402.05053 | https://arxiv.org/pdf/2402.05053v1#page=8 | v1 read, Theorem 6 |
| kirchmair-2009-ion-entanglement | Kirchmair et al. | 2009 | Deterministic entanglement of ions in thermal states of motion | New Journal of Physics | Paper | Research | 10.1088/1367-2630/11/2/023002 | arXiv:0810.0670 | https://arxiv.org/abs/0810.0670 | Sections 2–4 |
| sheldon-2016-cr | Sheldon et al. | 2016 | Procedure for systematically tuning up cross-talk in the cross-resonance gate | Physical Review A | Paper | Research | 10.1103/PhysRevA.93.060302 | arXiv:1603.04821 | https://arxiv.org/abs/1603.04821 | Fig. 1 |
| ibm-ecr-convention | IBM | - | ECRGate | Qiskit API reference | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.ECRGate | Matrix convention only |
| ibm-u-convention | IBM | - | UGate | Qiskit API reference | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.UGate | Matrix and phase convention; read 25 December 2026 |
| ibm-2024-fractional-gates | Garcia Almeida et al. | 2024 | New fractional gates reduce circuit depth for utility-scale workloads | IBM Quantum blog | Blog | Intro | - | - | https://www.ibm.com/quantum/blog/fractional-gates | 7 November 2024; read 24 December 2026 |
| ibm-2025-qiskit2 | Qiskit Team | 2025 | Qiskit SDK 2.0 release summary | IBM Quantum blog | Blog | Intro | - | - | https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary | 3 April 2025; read 24 December 2026 |
| ibm-pulse-migration | IBM | - | Migrate from Qiskit Pulse to fractional gates | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/pulse-migration | Read 24 December 2026 |
| aws-braket-pulse | Amazon Web Services | - | Pulse control on Amazon Braket | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-pulse-control.html | Read 24 December 2026 |
| bipm-si-constants | BIPM | - | SI defining constants | BIPM | Standard | University | - | - | https://www.bipm.org/en/measurement-units/si-defining-constants | Exact Boltzmann constant |
| deutsch-1985-universal | Deutsch | 1985 | Quantum theory, the Church-Turing principle and the universal quantum computer | Proceedings of the Royal Society of London A | Paper | Research | 10.1098/rspa.1985.0070 | - | https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf#page=5 | 1999 typeset copy of 1985 original, on the author's own site |
| shende-2004-minimal | Shende, Markov and Bullock | 2004 | Minimal universal two-qubit controlled-NOT-based circuits | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.062321 | arXiv:quant-ph/0308033 | https://arxiv.org/abs/quant-ph/0308033v3 | arXiv title: "Minimal Universal Two-qubit Quantum Circuits"; v3 read, Proposition III.1, PDF p. 2 |
| shende-2006-synthesis | Shende, Bullock and Markov | 2006 | Synthesis of quantum-logic circuits | IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems | Paper | Research | 10.1109/TCAD.2005.855930 | arXiv:quant-ph/0406176 | https://arxiv.org/abs/quant-ph/0406176 | - |
| coecke-2011-zx | Coecke and Duncan | 2011 | Interacting quantum observables: categorical algebra and diagrammatics | New Journal of Physics | Paper | Research | 10.1088/1367-2630/13/4/043016 | arXiv:0906.4725 | https://arxiv.org/abs/0906.4725 | - |
| benioff-1980-computer | Benioff | 1980 | The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines | Journal of Statistical Physics | Paper | Research | 10.1007/BF01011339 | - | - | No lawful free copy reached; not read from a lawful copy |
| mckay-2017-virtual-z | McKay et al. | 2017 | Efficient Z gates for quantum computing | Physical Review A | Paper | Research | 10.1103/PhysRevA.96.022330 | arXiv:1612.00858 | https://arxiv.org/abs/1612.00858 | Section I, Eqs. 10–19 |
| barenco-1995-elementary | Barenco et al. | 1995 | Elementary gates for quantum computation | Physical Review A | Paper | Research | 10.1103/PhysRevA.52.3457 | arXiv:quant-ph/9503016 | - | - |
| barker-2025-cswp39 | Barker et al. | 2026 | Considerations for Achieving Crypto Agility: Strategies and Practices | National Institute of Standards and Technology | Standard | University | 10.6028/NIST.CSWP.39-upd1 | - | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf | December 2025, updated 29 June 2026; replaces the withdrawn CSWP 39 |
| barry-2020-nv | Barry et al. | 2020 | Sensitivity optimization for NV-diamond magnetometry | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015004 | arXiv:1903.08176 | - | - |
| baumgratz-2014-coherence | Baumgratz, Cramer and Plenio | 2014 | Quantifying Coherence | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.140401 | arXiv:1311.0275 | - | - |
| beals-2001-polynomials | Beals et al. | 2001 | Quantum lower bounds by polynomials | Journal of the ACM | Paper | Research | 10.1145/502090.502097 | arXiv:quant-ph/9802049 | https://arxiv.org/abs/quant-ph/9802049 | - |
| bennett-1993-teleportation | Bennett et al. | 1993 | Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.70.1895 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11). Protocol credit only; Watrous and de Wolf cover the protocol |
| bennett-1997-strengths | Bennett et al. | 1997 | Strengths and Weaknesses of Quantum Computing | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796300933 | arXiv:quant-ph/9701001 | https://arxiv.org/abs/quant-ph/9701001 | - |
| bennett-2001-rsp | Bennett et al. | 2001 | Remote State Preparation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.077902 | arXiv:quant-ph/0006044 | - | - |
| bennett-2002-ea | Bennett et al. | 2002 | Entanglement-assisted capacity of a quantum channel and the reverse Shannon theorem | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2002.802612 | arXiv:quant-ph/0106052 | - | - |
| bergholm-2018-pennylane | Bergholm et al. | 2018 | PennyLane: Automatic differentiation of hybrid quantum-classical computations | arXiv | Paper | University | - | arXiv:1811.04968 | - | - |
| bernien-2013-heralded | Bernien et al. | 2013 | Heralded entanglement between solid-state qubits separated by three metres | Nature | Paper | Research | 10.1038/nature12016 | arXiv:1212.6136 | - | - |
| bernstein-1997-complexity | Bernstein and Vazirani | 1997 | Quantum Complexity Theory | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796300921 | - | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf | - |
| berry-2007-sparse | Berry et al. | 2006 | Efficient Quantum Algorithms for Simulating Sparse Hamiltonians | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-006-0150-x | arXiv:quant-ph/0508139 | https://arxiv.org/abs/quant-ph/0508139 | - |
| berry-2017-ode | Berry et al. | 2017 | Quantum algorithm for linear differential equations with exponentially improved dependence on precision | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-017-3002-y | arXiv:1701.03684 | https://arxiv.org/abs/1701.03684 | - |
| beverland-2022-estimation | Beverland et al. | 2022 | Assessing requirements to scale to practical quantum advantage | arXiv | Paper | Research | - | arXiv:2211.07629 | - | - |
| bharti-2022-nisq | Bharti et al. | 2022 | Noisy intermediate-scale quantum algorithms | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.015004 | arXiv:2101.08448 | https://arxiv.org/abs/2101.08448 | - |
| biasse-2016-classgroups | Biasse and Song | 2015 | Efficient quantum algorithms for computing class groups and solving the principal ideal problem in arbitrary degree number fields | Proceedings of the Twenty-Seventh Annual ACM-SIAM Symposium on Discrete Algorithms | Paper | Research | 10.1137/1.9781611974331.ch64 | - | https://fangsong.info/files/pubs/BS_SODA16.pdf#page=1 | Crossref issued 2015; SODA conference 2016. |
| blais-2021-cqed | Blais et al. | 2021 | Circuit quantum electrodynamics | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.93.025005 | arXiv:2005.12667 | - | - |
| blekos-2024-qaoa | Blekos et al. | 2024 | A review on Quantum Approximate Optimization Algorithm and its variants | Physics Reports | Review | Graduate | 10.1016/j.physrep.2024.03.002 | arXiv:2306.09198 | https://arxiv.org/abs/2306.09198 | - |
| bluvstein-2022-transport | Bluvstein et al. | 2022 | A quantum processor based on coherent transport of entangled atom arrays | Nature | Paper | Research | 10.1038/s41586-022-04592-6 | arXiv:2112.03923 | - | - |
| bluvstein-2023-logical | Bluvstein et al. | 2023 | Logical quantum processor based on reconfigurable atom arrays | Nature | Paper | Research | 10.1038/s41586-023-06927-3 | arXiv:2312.03982 | - | - |
| boixo-2018-supremacy | Boixo et al. | 2018 | Characterizing quantum supremacy in near-term devices | Nature Physics | Paper | Research | 10.1038/s41567-018-0124-x | arXiv:1608.00263 | https://arxiv.org/abs/1608.00263 | - |
| bombin-2006-color | Bombin and Martin-Delgado | 2006 | Topological Quantum Distillation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.97.180501 | arXiv:quant-ph/0605138 | - | - |
| bonillaataides-2021-xzzx | Bonilla Ataides et al. | 2021 | The XZZX surface code | Nature Communications | Paper | Research | 10.1038/s41467-021-22274-1 | arXiv:2009.07851 | - | - |
| bonnetain-2020-offline-simon | Bonnetain et al. | 2020 | Quantum Attacks without Superposition Queries: the Offline Simon's Algorithm | arXiv | Paper | Research | - | arXiv:2002.12439 | https://arxiv.org/abs/2002.12439 | - |
| bouchard-2020-hom | Bouchard et al. | 2020 | Two-photon interference: the Hong–Ou–Mandel effect | Reports on Progress in Physics | Review | University | 10.1088/1361-6633/abcd7a | arXiv:2006.09335 | - | - |
| bouland-2019-rcs | Bouland et al. | 2018 | On the complexity and verification of quantum random circuit sampling | Nature Physics | Paper | Research | 10.1038/s41567-018-0318-2 | arXiv:1803.04402 | https://arxiv.org/abs/1803.04402 | arXiv title: "Quantum Supremacy and the Complexity of Random Circuit Sampling" |
| bouland-2021-inverse-free | Bouland and Giurgica-Tiron | 2021 | Efficient Universal Quantum Compilation: An Inverse-free Solovay-Kitaev Algorithm | arXiv | Preprint | Research | - | arXiv:2112.02040 | https://arxiv.org/abs/2112.02040v1 | v1 read, 3 December 2021; no journal version named on arXiv on 25 December 2026 |
| boykin-1999-universal | Boykin et al. | 1999 | On Universal and Fault-Tolerant Quantum Computing | arXiv | Paper | Graduate | - | arXiv:quant-ph/9906054 | https://arxiv.org/abs/quant-ph/9906054 | - |
| boykin-2003-encryption | Boykin and Roychowdhury | 2003 | Optimal encryption of quantum bits | Physical Review A | Paper | Research | 10.1103/PhysRevA.67.042317 | arXiv:quant-ph/0003059 | - | - |
| brakerski-2021-quantumness | Brakerski et al. | 2021 | A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device | Journal of the ACM | Paper | Research | 10.1145/3441309 | arXiv:1804.00640 | https://arxiv.org/abs/1804.00640 | - |
| brandao-2015-reversible | Brandão and Gour | 2015 | Reversible Framework for Quantum Resource Theories | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.070503 | arXiv:1502.03149 | - | arXiv title: "The general structure of quantum resource theories" |
| branson-2003-quantum | Branson | 2003 | Quantum Physics (UCSD Physics 130) | University of California San Diego | Lecture notes | University | - | - | https://quantummechanics.ucsd.edu/ph130a/130_notes/130_notes.html | Notes dated April 2, 2003; chapter page updated 2013-04-22. |
| brassard-1997-exact-simon | Brassard and Høyer | 1997 | An Exact Quantum Polynomial-Time Algorithm for Simon's Problem | arXiv | Paper | Research | - | arXiv:quant-ph/9704027 | https://arxiv.org/abs/quant-ph/9704027v1 | v1 read; p. 8 also states Simon's own classical bound |
| brassard-1997-collision | Brassard, Hoyer and Tapp | 1997 | Quantum Algorithm for the Collision Problem | arXiv | Paper | Research | - | arXiv:quant-ph/9705002 | https://arxiv.org/abs/quant-ph/9705002 | - |
| brassard-1998-counting | Brassard, Hoyer and Tapp | 1998 | Quantum Counting | arXiv | Paper | Research | - | arXiv:quant-ph/9805082 | https://arxiv.org/abs/quant-ph/9805082 | - |
| brassard-2002-amplification | Brassard et al. | 2002 | Quantum amplitude amplification and estimation | Contemporary Mathematics | Paper | Research | 10.1090/conm/305/05215 | arXiv:quant-ph/0005055 | https://arxiv.org/abs/quant-ph/0005055 | - |
| suzuki-2020-amplitude | Suzuki et al. | 2020 | Amplitude estimation without phase estimation | Quantum Information Processing | Paper | Research | 10.1007/s11128-019-2565-2 | arXiv:1904.10246 | https://arxiv.org/abs/1904.10246v2 | v2; pp. 11 and 12 |
| grinko-2021-iterative | Grinko et al. | 2021 | Iterative Quantum Amplitude Estimation | npj Quantum Information | Paper | Research | 10.1038/s41534-021-00379-1 | arXiv:1912.05559 | https://arxiv.org/abs/1912.05559v3 | v3; Theorem 1 on pp. 3 and 4 |
| giurgica-tiron-2020-lowdepth | Giurgica-Tiron et al. | 2020 | Low depth algorithms for quantum amplitude estimation | arXiv | Paper | Research | - | arXiv:2012.03348 | https://arxiv.org/abs/2012.03348v1 | v1; p. 4 |
| gilliam-2021-adaptive | Gilliam, Woerner and Gonciulea | 2021 | Grover Adaptive Search for Constrained Polynomial Binary Optimization | Quantum | Paper | Research | 10.22331/q-2021-04-08-428 | arXiv:1912.04088 | https://arxiv.org/abs/1912.04088v3 | v3; Algorithm 1 on p. 2 |
| zhandry-2013-collision | Zhandry | 2013 | A Note on the Quantum Collision and Set Equality Problems | arXiv | Paper | Research | - | arXiv:1312.1027 | https://arxiv.org/abs/1312.1027v3 | v3; Theorem 1.1 on p. 3 |
| bonnetain-2022-reusable | Bonnetain et al. | 2022 | Finding many Collisions via Reusable Quantum Walks | arXiv | Preprint | Research | - | arXiv:2205.14023 | https://arxiv.org/abs/2205.14023v1 | v1; p. 6 on collisions without qRAM |
| magniez-2026-collision | Magniez and Zur | 2026 | Tight Time-Space Lower Bounds for Collision Finding and Element Distinctness under Label Symmetry | arXiv | Preprint | Research | - | arXiv:2609.10808 | https://arxiv.org/abs/2609.10808v2 | Preprint, v2; pp. 2 and 3, PDF pp. 4 and 5 |
| brassard-2004-telepathy | Brassard, Broadbent and Tapp | 2004 | Quantum Pseudo-Telepathy | arXiv | Review | Graduate | - | arXiv:quant-ph/0407221 | - | - |
| braunstein-2005-cv | Braunstein and van Loock | 2005 | Quantum information with continuous variables | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.77.513 | arXiv:quant-ph/0410100 | - | - |
| bravyi-1998-lattice | Bravyi and Kitaev | 1998 | Quantum codes on a lattice with boundary | arXiv | Paper | Research | - | arXiv:quant-ph/9811052 | https://arxiv.org/abs/quant-ph/9811052 | - |
| bravyi-2005-magic | Bravyi and Kitaev | 2005 | Universal quantum computation with ideal Clifford gates and noisy ancillas | Physical Review A | Paper | Research | 10.1103/PhysRevA.71.022316 | arXiv:quant-ph/0403025 | - | - |
| bravyi-2016-clifford | Bravyi and Gosset | 2016 | Improved classical simulation of quantum circuits dominated by Clifford gates | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.116.250501 | arXiv:1601.07601 | https://arxiv.org/abs/1601.07601 | - |
| bravyi-2016-trading | Bravyi, Smith and Smolin | 2016 | Trading classical and quantum computational resources | Physical Review X | Paper | Research | 10.1103/PhysRevX.6.021043 | arXiv:1506.01396 | https://arxiv.org/abs/1506.01396 | Eq. (11), Fig. 3: six-copy stabilizer decomposition |
| bravyi-2018-shallow | Bravyi, Gosset and König | 2018 | Quantum advantage with shallow circuits | Science | Paper | Research | 10.1126/science.aar3106 | arXiv:1704.00690 | https://arxiv.org/abs/1704.00690 | - |
| bravyi-2022-future | Bravyi et al. | 2022 | The future of quantum computing with superconducting qubits | Journal of Applied Physics | Review | University | 10.1063/5.0082975 | arXiv:2209.06841 | - | - |
| bravyi-2024-gross | Bravyi et al. | 2024 | High-threshold and low-overhead fault-tolerant quantum memory | Nature | Paper | Research | 10.1038/s41586-024-07107-7 | arXiv:2308.07915 | - | - |
| bremner-2011-iqp | Bremner, Jozsa and Shepherd | 2010 | Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2010.0301 | arXiv:1005.1407 | https://arxiv.org/abs/1005.1407 | - |
| bremner-2016-iqp | Bremner, Montanaro and Shepherd | 2016 | Average-case complexity versus approximate simulation of commuting quantum computations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.080501 | arXiv:1504.07999 | https://arxiv.org/abs/1504.07999 | - |
| bremner-2017-noisy-iqp | Bremner, Montanaro and Shepherd | 2017 | Achieving quantum supremacy with sparse and noisy commuting quantum computations | Quantum | Paper | Research | 10.22331/q-2017-04-25-8 | arXiv:1610.01808 | https://arxiv.org/abs/1610.01808 | - |
| breuckmann-2021-ldpc | Breuckmann and Eberhardt | 2021 | Quantum Low-Density Parity-Check Codes | PRX Quantum | Review | Graduate | 10.1103/PRXQuantum.2.040101 | arXiv:2103.06309 | - | - |
| briegel-1998-repeaters | Briegel et al. | 1998 | Quantum Repeaters: The Role of Imperfect Local Operations in Quantum Communication | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.5932 | arXiv:quant-ph/9803056 | - | arXiv title: "Quantum repeaters for communication" |
| briegel-2009-mbqc | Briegel et al. | 2009 | Measurement-based quantum computation | Nature Physics | Review | Graduate | 10.1038/nphys1157 | arXiv:0910.1116 | - | - |
| broadbent-2009-blind | Broadbent, Fitzsimons and Kashefi | 2009 | Universal Blind Quantum Computation | 2009 50th Annual IEEE Symposium on Foundations of Computer Science | Paper | Research | 10.1109/FOCS.2009.36 | arXiv:0807.4154 | - | - |
| broadbent-2015-beyond | Broadbent and Schaffner | 2015 | Quantum cryptography beyond quantum key distribution | Designs, Codes and Cryptography | Review | Graduate | 10.1007/s10623-015-0157-4 | arXiv:1510.06120 | - | - |
| broadbent-2019-uncloneable | Broadbent and Lord | 2019 | Uncloneable Quantum Encryption via Oracles | arXiv | Paper | Research | - | arXiv:1903.00130 | - | - |
| brown-2001-binomial | Brown, Cai and DasGupta | 2001 | Interval Estimation for a Binomial Proportion | Statistical Science | Paper | Graduate | 10.1214/ss/1009213286 | - | https://repository.upenn.edu/server/api/core/bitstreams/c3690c8b-efaf-485b-a984-39cfc22aae13/content | University of Pennsylvania repository copy |
| brunner-2014-bell | Brunner et al. | 2014 | Bell nonlocality | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.419 | arXiv:1303.2849 | - | - |
| bruss-1998-sixstate | Bruß | 1998 | Optimal Eavesdropping in Quantum Cryptography with Six States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.3018 | arXiv:quant-ph/9805019 | - | - |
| gottesman-lo-2003-two-way | Gottesman and Lo | 2003 | Proof of security of quantum key distribution with two-way classical communications | arXiv | Preprint | Research | - | arXiv:quant-ph/0105121 | https://arxiv.org/abs/quant-ph/0105121v2 | Error rates for BB84 and six-state; why the resend spy rules out a key |
| kraus-2005-bounds | Kraus, Gisin and Renner | 2005 | Lower and upper bounds on the secret key rate for QKD protocols using one-way classical communication | arXiv | Preprint | Research | - | arXiv:quant-ph/0410215 | https://arxiv.org/abs/quant-ph/0410215v2 | One-way upper bounds |
| smith-2008-structured | Smith, Renes and Smolin | 2008 | Structured codes improve the Bennett-Brassard-84 quantum key rate | arXiv | Preprint | Research | - | arXiv:quant-ph/0607018 | https://arxiv.org/abs/quant-ph/0607018v2 | - |
| kern-2007-one-way | Kern and Renes | 2007 | Improved one-way rates for BB84 and 6-state protocols | arXiv | Preprint | Research | - | arXiv:0712.1494 | https://arxiv.org/abs/0712.1494v1 | - |
| chau-2002-two-way | Chau | 2002 | Practical scheme to share a secret key through an up to 27.6% bit error rate quantum channel | arXiv | Preprint | Research | - | arXiv:quant-ph/0205060 | https://arxiv.org/abs/quant-ph/0205060v1 | - |
| shi-2026-thresholds | Shi et al. | 2026 | Tight error tolerance thresholds for quantum key distribution | arXiv | Preprint | Research | - | arXiv:2612.15380 | https://arxiv.org/abs/2612.15380v1 | Not peer reviewed |
| bruzewicz-2019-ions | Bruzewicz et al. | 2019 | Trapped-ion quantum computing: Progress and challenges | Applied Physics Reviews | Review | Graduate | 10.1063/1.5088164 | arXiv:1904.04178 | - | - |
| brownnutt-2015-heating | Brownnutt et al. | 2015 | Ion-trap measurements of electric-field noise near surfaces | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.1419 | arXiv:1409.6572 | https://arxiv.org/abs/1409.6572 | Cited in noise-sources, Section II.C.1, equations 11 and 12 |
| budker-2007-magnetometry | Budker and Romalis | 2007 | Optical magnetometry | Nature Physics | Review | Graduate | 10.1038/nphys566 | arXiv:physics/0611246 | - | - |
| buhrman-2001-fingerprinting | Buhrman et al. | 2001 | Quantum Fingerprinting | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.167902 | arXiv:quant-ph/0102001 | https://arxiv.org/abs/quant-ph/0102001 | - |
| gavinsky-2008-smp | Gavinsky, Regev and de Wolf | 2008 | Simultaneous Communication Protocols with Quantum and Classical Messages | arXiv | Paper | Research | - | arXiv:0807.2758 | https://arxiv.org/abs/0807.2758v2 | Sections 1 to 3, PDF pp. 1-3 |
| buhrman-2014-position | Buhrman et al. | 2014 | Position-Based Quantum Cryptography: Impossibility and Constructions | SIAM Journal on Computing | Paper | Research | 10.1137/130913687 | arXiv:1009.2490 | - | - |
| burkard-2023-spin | Burkard et al. | 2023 | Semiconductor spin qubits | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.025003 | arXiv:2112.08863 | - | - |
| cai-2016-simon | Cai and Qiu | 2016 | Optimal Separation in Exact Query Complexities for Simon's Problem | arXiv | Paper | Research | - | arXiv:1610.01920 | https://arxiv.org/abs/1610.01920v5 | v5 read, Section 4 |
| cai-2023-mitigation | Cai et al. | 2023 | Quantum error mitigation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.045005 | arXiv:2210.00921 | - | - |
| ewert-2014-ancillas | Ewert and van Loock | 2014 | 3/4-efficient Bell measurement with passive linear optics and unentangled ancillae | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.140403 | arXiv:1403.4841 | https://arxiv.org/abs/1403.4841v1 | arXiv v1 read |
| bayerbach-2023-bsm | Bayerbach et al. | 2023 | Bell-state measurement exceeding 50% success probability with linear optics | Science Advances | Paper | Research | 10.1126/sciadv.adf4080 | arXiv:2208.02271 | https://arxiv.org/abs/2208.02271v1 | arXiv v1 read |
| hauser-2025-boosted-bsm | Hauser et al. | 2025 | Boosted Bell-state measurements for photonic quantum computation | npj Quantum Information | Paper | Research | 10.1038/s41534-025-00986-2 | arXiv:2410.16380 | https://arxiv.org/abs/2410.16380v1 | arXiv v1 read |
| calsamiglia-2001-bell | Calsamiglia and Lütkenhaus | 2001 | Maximum efficiency of a linear-optical Bell-state analyzer | Applied Physics B | Paper | Research | 10.1007/s003400000484 | arXiv:quant-ph/0007058 | - | - |
| campbell-2019-qdrift | Campbell | 2019 | Random Compiler for Fast Hamiltonian Simulation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.070503 | arXiv:1811.08017 | https://arxiv.org/abs/1811.08017 | - |
| cerezo-2021-local-cost | Cerezo et al. | 2021 | Cost function dependent barren plateaus in shallow parametrized quantum circuits | Nature Communications | Paper | Research | 10.1038/s41467-021-21728-w | arXiv:2001.00550 | https://arxiv.org/abs/2001.00550 | - |
| cerezo-2021-vqa | Cerezo et al. | 2021 | Variational quantum algorithms | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-021-00348-9 | arXiv:2012.09265 | https://arxiv.org/abs/2012.09265 | - |
| cerezo-2022-qml | Cerezo et al. | 2022 | Challenges and opportunities in quantum machine learning | Nature Computational Science | Review | Graduate | 10.1038/s43588-022-00311-3 | arXiv:2303.09491 | - | - |
| cerezo-2025-simulability | Cerezo et al. | 2025 | Does provable absence of barren plateaus imply classical simulability? | Nature Communications | Paper | Research | 10.1038/s41467-025-63099-6 | arXiv:2312.09121 | https://arxiv.org/abs/2312.09121 | Perspective article. |
| chailloux-2009-coin | Chailloux and Kerenidis | 2009 | Optimal Quantum Strong Coin Flipping | 2009 50th Annual IEEE Symposium on Foundations of Computer Science | Paper | Research | 10.1109/FOCS.2009.71 | arXiv:0904.1511 | - | - |
| chakrabarti-2021-threshold | Chakrabarti et al. | 2021 | A Threshold for Quantum Advantage in Derivative Pricing | Quantum | Paper | Research | 10.22331/q-2021-06-01-463 | arXiv:2012.03819 | https://quantum-journal.org/papers/q-2021-06-01-463/ | - |
| chamberland-2020-heavy | Chamberland et al. | 2020 | Topological and Subsystem Codes on Low-Degree Graphs with Flag Qubits | Physical Review X | Paper | Research | 10.1103/PhysRevX.10.011022 | arXiv:1907.09528 | - | - |
| chao-2018-flag | Chao and Reichardt | 2018 | Quantum Error Correction with Only Two Extra Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.050502 | arXiv:1705.02329 | - | - |
| chen-2016-ir8105 | Chen et al. | 2016 | Report on Post-Quantum Cryptography | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.IR.8105 | - | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf | - |
| chen-2023-gibbs | Chen, Kastoryano and Gilyén | 2023 | An efficient and exact noncommutative quantum Gibbs sampler | arXiv | Paper | Research | - | arXiv:2311.09207 | https://arxiv.org/abs/2311.09207 | - |
| chia-2022-dequantizing | Chia et al. | 2022 | Sampling-based Sublinear Low-rank Matrix Arithmetic Framework for Dequantizing Quantum Machine Learning | Journal of the ACM | Paper | Research | 10.1145/3549524 | arXiv:1910.06151 | https://arxiv.org/abs/1910.06151 | - |
| childs-2003-exponential | Childs et al. | 2003 | Exponential algorithmic speedup by a quantum walk | Proceedings of the thirty-fifth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/780542.780552 | arXiv:quant-ph/0209131 | https://arxiv.org/abs/quant-ph/0209131 | - |
| childs-2004-dirac | Childs and Goldstone | 2004 | Spatial search and the Dirac equation | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.042312 | arXiv:quant-ph/0405120 | https://arxiv.org/abs/quant-ph/0405120 | - |
| childs-2004-spatial | Childs and Goldstone | 2004 | Spatial search by quantum walk | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.022314 | arXiv:quant-ph/0306054 | https://arxiv.org/abs/quant-ph/0306054 | - |
| childs-2010-algebraic | Childs and van Dam | 2010 | Quantum algorithms for algebraic problems | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.1 | arXiv:0812.0380 | https://arxiv.org/abs/0812.0380 | - |
| childs-2012-lcu | Childs and Wiebe | 2012 | Hamiltonian simulation using linear combinations of unitary operations | Quantum Information and Computation | Paper | Research | 10.26421/QIC12.11-12-1 | arXiv:1202.5822 | https://arxiv.org/abs/1202.5822 | - |
| childs-2014-crystal | Childs and Ge | 2014 | Spatial search by continuous-time quantum walks on crystal lattices | Physical Review A | Paper | Research | 10.1103/PhysRevA.89.052337 | arXiv:1403.2676 | https://arxiv.org/abs/1403.2676 | - |
| childs-2017-linear | Childs, Kothari and Somma | 2017 | Quantum Algorithm for Systems of Linear Equations with Exponentially Improved Dependence on Precision | SIAM Journal on Computing | Paper | Research | 10.1137/16M1087072 | arXiv:1511.02306 | https://arxiv.org/abs/1511.02306 | - |
| childs-notes | Childs | 2025 | Lecture Notes on Quantum Algorithms | University of Maryland | Lecture notes | Graduate | - | - | https://www.cs.umd.edu/~amchilds/qa/ | - |
| chitambar-2014-locc | Chitambar et al. | 2014 | Everything You Always Wanted to Know About LOCC (But Were Afraid to Ask) | Communications in Mathematical Physics | Paper | Graduate | 10.1007/s00220-014-1953-9 | arXiv:1210.4583 | - | - |
| chitambar-2019-resource | Chitambar and Gour | 2019 | Quantum resource theories | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.91.025001 | arXiv:1806.06107 | - | - |
| cirac-1999-distributed | Cirac et al. | 1999 | Distributed quantum computation over noisy channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.4249 | arXiv:quant-ph/9803017 | - | - |
| cirq-docs | Google Quantum AI | - | Cirq documentation | Official docs | Docs | Intro | - | - | https://quantumai.google/cirq | - |
| cirq-source-1-8-0 | Cirq developers | - | Cirq 1.8.0 source code | GitHub | Docs | University | - | - | https://github.com/quantumlib/Cirq/tree/v1.8.0 | Public source code; read 24 December 2026 |
| clerk-2010-noise | Clerk et al. | 2010 | Introduction to quantum noise, measurement, and amplification | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.1155 | arXiv:0810.4729 | - | - |
| cleve-1999-order | Cleve | 1999 | The query complexity of order-finding | arXiv | Paper | Research | - | arXiv:quant-ph/9911124 | https://arxiv.org/abs/quant-ph/9911124 | - |
| cleve-1999-sharing | Cleve, Gottesman and Lo | 1999 | How to Share a Quantum Secret | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.648 | arXiv:quant-ph/9901025 | - | - |
| coffman-2000-distributed | Coffman, Kundu and Wootters | 2000 | Distributed entanglement | Physical Review A | Paper | Research | 10.1103/PhysRevA.61.052306 | arXiv:quant-ph/9907047 | https://arxiv.org/abs/quant-ph/9907047v2 | Three-tangle residual, p8 |
| coles-2017-entropic | Coles et al. | 2017 | Entropic uncertainty relations and their applications | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.015002 | arXiv:1511.04857 | - | - |
| complexity-zoo | Aaronson et al. | - | Complexity Zoo | complexityzoo.net | Encyclopedia | University | - | - | https://complexityzoo.net/Complexity_Zoo | - |
| cong-2019-qcnn | Cong, Choi and Lukin | 2019 | Quantum convolutional neural networks | Nature Physics | Paper | Research | 10.1038/s41567-019-0648-8 | arXiv:1810.03787 | https://arxiv.org/abs/1810.03787 | - |
| cooper-2020-sp800208 | Cooper et al. | 2020 | Recommendation for Stateful Hash-Based Signature Schemes | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.SP.800-208 | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf | - |
| corcoles-2021-dynamic | Córcoles et al. | 2021 | Exploiting Dynamic Quantum Circuits in a Quantum Algorithm with Superconducting Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.100501 | arXiv:2102.01682 | - | - |
| cornelissen-2026-triangle | Cornelissen, Gilani and Zhou | 2026 | A Quantum Lower Bound for Triangle Finding | arXiv | Paper | Research | - | arXiv:2611.06751 | https://arxiv.org/abs/2611.06751 | Preprint, 4 November 2026, not peer-reviewed |
| costa-2022-linear | Costa et al. | 2022 | Optimal Scaling Quantum Linear-Systems Solver via Discrete Adiabatic Theorem | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.040303 | arXiv:2111.08152 | https://arxiv.org/abs/2111.08152 | arXiv title: "Optimal scaling quantum linear systems solver via discrete adiabatic theorem" |
| cronin-2009-interferometry | Cronin, Schmiedmayer and Pritchard | 2009 | Optics and interferometry with atoms and molecules | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.1051 | arXiv:0712.3703 | - | arXiv title: "Atom Interferometers" |
| cross-2017-openqasm | Cross et al. | 2017 | Open Quantum Assembly Language | arXiv | Paper | University | - | arXiv:1707.03429 | - | - |
| cross-2019-volume | Cross et al. | 2019 | Validating quantum computers using randomized model circuits | Physical Review A | Paper | Research | 10.1103/PhysRevA.100.032328 | arXiv:1811.12926 | - | - |
| cross-2022-openqasm | Cross et al. | 2022 | OpenQASM 3: A Broader and Deeper Quantum Assembly Language | ACM Transactions on Quantum Computing | Standard | University | 10.1145/3505636 | arXiv:2104.14722 | - | - |
| cuccaro-2004-adder | Cuccaro et al. | 2004 | A new quantum ripple-carry addition circuit | arXiv | Paper | Research | - | arXiv:quant-ph/0410184 | - | - |
| draper-2000-adder | Thomas G. Draper | 2000 | Addition on a Quantum Computer | arXiv | Paper | Research | - | arXiv:quant-ph/0008033 | - | - |
| cuffaro-2024-quantcomp | Cuffaro and Hagar | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| czarnik-2021-cdr | Czarnik et al. | 2021 | Error mitigation with Clifford quantum-circuit data | Quantum | Paper | Research | 10.22331/q-2021-11-26-592 | arXiv:2005.10189 | - | - |
| dahlberg-2019-linklayer | Dahlberg et al. | 2019 | A link layer protocol for quantum networks | Proceedings of the ACM Special Interest Group on Data Communication | Paper | Research | 10.1145/3341302.3342070 | arXiv:1903.09778 | - | - |
| dalzell-2023-survey | Dalzell et al. | 2025 | Quantum Algorithms | Cambridge University Press | Review | Graduate | 10.1017/9781009639651 | arXiv:2310.03011 | https://arxiv.org/abs/2310.03011 | - |
| dassarma-2015-majorana | Das Sarma, Freedman and Nayak | 2015 | Majorana Zero Modes and Topological Quantum Computation | arXiv | Review | Graduate | - | arXiv:1501.02813 | - | - |
| dawson-2005-solovay | Dawson and Nielsen | 2006 | The Solovay-Kitaev algorithm | Quantum Information and Computation | Paper | Graduate | 10.26421/QIC6.1-6 | arXiv:quant-ph/0505030 | - | - |
| degen-2017-sensing | Degen, Reinhard and Cappellaro | 2017 | Quantum sensing | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.035002 | arXiv:1611.02427 | - | - |
| kotler-2011-lockin | Kotler et al. | 2011 | Single-ion quantum lock-in amplifier | Nature | Paper | Research | 10.1038/nature10010 | arXiv:1101.4885 | https://arxiv.org/abs/1101.4885v1 | v1; one trapped strontium ion |
| huelga-1997-frequency | Huelga et al. | 1997 | Improvement of Frequency Standards with Quantum Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.79.3865 | arXiv:quant-ph/9707014 | - | arXiv title: "On the Improvement of Frequency Stardards with Quantum Entanglement" |
| delfosse-2021-unionfind | Delfosse and Nickerson | 2021 | Almost-linear time decoding algorithm for topological codes | Quantum | Paper | Research | 10.22331/q-2021-12-02-595 | arXiv:1709.06218 | https://arxiv.org/abs/1709.06218v3 | read as arXiv v3; journal text not compared |
| demkowicz-2012-elusive | Demkowicz-Dobrzański, Kołodyński and Guţă | 2012 | The elusive Heisenberg limit in quantum-enhanced metrology | Nature Communications | Paper | Research | 10.1038/ncomms2067 | arXiv:1201.3940 | - | - |
| bollinger-1996-optimal | Bollinger et al. | 1996 | Optimal frequency measurements with maximally correlated states | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.R4649 | - | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104859 | Public repository copy |
| boixo-2007-limits | Boixo et al. | 2007 | Generalized limits for single-parameter quantum estimation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.090401 | arXiv:quant-ph/0609179 | - | - |
| monz-2011-ghz | Monz et al. | 2011 | 14-qubit entanglement: creation and coherence | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.130506 | arXiv:1009.6126 | - | - |
| resch-2007-phase | Resch et al. | 2007 | Time-reversal and super-resolving phase measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.223601 | arXiv:quant-ph/0511214 | - | - |
| dennis-2002-memory | Dennis et al. | 2002 | Topological quantum memory | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1499754 | arXiv:quant-ph/0110143 | - | - |
| deraedt-2019-simulator | De Raedt et al. | 2019 | Massively parallel quantum computer simulator, eleven years later | Computer Physics Communications | Paper | Research | 10.1016/j.cpc.2018.11.005 | arXiv:1805.04708 | - | - |
| devetak-2005-private | Devetak | 2005 | The Private Classical Capacity and Quantum Capacity of a Quantum Channel | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2004.839515 | arXiv:quant-ph/0304127 | - | - |
| devitt-2016-cloud | Devitt | 2016 | Performing quantum computing experiments in the cloud | Physical Review A | Paper | University | 10.1103/PhysRevA.94.032329 | arXiv:1605.05709 | - | - |
| bristol-2013-qcloud | University of Bristol | 2013 | Quantum in the Cloud | University of Bristol news | News release | Intro | - | - | https://www.bristol.ac.uk/news/2013/9720.html | Press release of 6 September 2013 |
| ibm-2016-cloud | IBM | 2016 | IBM Makes Quantum Computing Available on IBM Cloud to Accelerate Innovation | IBM newsroom | News release | Intro | - | - | https://uk.newsroom.ibm.com/2016-May-04-IBM-Makes-Quantum-Computing-Available-on-IBM-Cloud-to-Accelerate-Innovation | Press release of 4 May 2016; the maker's own claims |
| aws-braket-how | Amazon Web Services | - | How Amazon Braket works | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-how-it-works.html | Read 24 December 2026 |
| aws-braket-queue | Amazon Web Services | - | When will my quantum task run? | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-task-when.html | Read 24 December 2026 |
| aws-braket-devices | Amazon Web Services | - | Amazon Braket supported devices and simulators | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html | Read 24 December 2026 |
| aws-braket-quotas | Amazon Web Services | - | Amazon Braket quotas | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-quotas.html | Read 24 December 2026 |
| aws-braket-results | Amazon Web Services | - | Result types | Amazon Braket Developer Guide | Documentation | University | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-result-types.html | Read 24 December 2026 |
| braket-simulator-1-43-4 | Amazon Web Services | - | Amazon Braket default simulator 1.43.4 | GitHub | Docs | University | - | - | https://github.com/amazon-braket/amazon-braket-default-simulator-python/tree/v1.43.4 | Read 24 December 2026 |
| braket-sdk-1-129-0 | Amazon Web Services | - | Amazon Braket Python SDK 1.129.0 | GitHub | Docs | University | - | - | https://github.com/amazon-braket/amazon-braket-sdk-python/tree/v1.129.0 | Read 24 December 2026 |
| aws-braket-local | Amazon Web Services | - | Testing a quantum task with the local simulator | Official docs | Docs | Intro | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-send-to-local-simulator.html | Read 24 December 2026 |
| aws-braket-ahs | Amazon Web Services | - | Hello AHS: Run your first Analog Hamiltonian Simulation | Official docs | Docs | Intro | - | - | https://docs.aws.amazon.com/braket/latest/developerguide/braket-get-started-hello-ahs.html | Read 24 December 2026 |
| azure-quantum-providers | Microsoft | 2026 | List of quantum computing providers on Azure Quantum | Microsoft Learn | Docs | University | - | - | https://learn.microsoft.com/en-us/azure/quantum/qc-target-list | Page dated 23 April 2026; read 24 December 2026 |
| ibm-fair-share | IBM Quantum | - | Fair-share scheduler | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/fair-share-scheduler | Read 24 December 2026 |
| ibm-qpu-information | IBM Quantum | - | QPU information | IBM Quantum Documentation | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/guides/qpu-information | Read 24 December 2026 |
| manin-1999-computing | Manin | 1999 | Classical computing, quantum computing, and Shor's factoring algorithm | arXiv | Review | University | - | arXiv:quant-ph/9903008 | - | Appendix: passage from his 1980 book, in English |
| monroe-1995-gate | Monroe et al. | 1995 | Demonstration of a Fundamental Quantum Logic Gate | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.75.4714 | - | https://tf.nist.gov/general/pdf/140.pdf | NIST copy |
| cory-1998-correction | Cory et al. | 1998 | Experimental Quantum Error Correction | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.2152 | arXiv:quant-ph/9802018 | - | - |
| nakamura-1999-coherent | Nakamura, Pashkin and Tsai | 1999 | Coherent control of macroscopic quantum states in a single-Cooper-pair box | Nature | Paper | Research | 10.1038/19718 | arXiv:cond-mat/9904003 | - | - |
| dicarlo-2009-processor | DiCarlo et al. | 2009 | Demonstration of two-qubit algorithms with a superconducting quantum processor | Nature | Paper | Research | 10.1038/nature08121 | arXiv:0903.2030 | - | - |
| dewolf-notes | de Wolf | 2019 | Quantum Computing: Lecture Notes | QuSoft, CWI and University of Amsterdam | Lecture notes | University | - | arXiv:1907.09415 | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | - |
| ding-2023-multiple | Ding and Lin | 2023 | Simultaneous estimation of multiple eigenvalues with short-depth quantum circuit on early fault-tolerant quantum computers | Quantum | Paper | Research | 10.22331/q-2023-10-11-1136 | arXiv:2303.05714 | https://quantum-journal.org/papers/q-2023-10-11-1136/ | - |
| divincenzo-2000-physical | DiVincenzo | 2000 | The Physical Implementation of Quantum Computation | Fortschritte der Physik | Paper | University | 10.1002/1521-3978(200009)48:9/11<771::AID-PROP771>3.0.CO;2-E | arXiv:quant-ph/0002077 | - | - |
| perez-delgado-2011-computers | Pérez-Delgado and Kok | 2011 | Quantum computers: Definition and implementations | Physical Review A | Paper | Graduate | 10.1103/PhysRevA.83.012303 | arXiv:0906.4344 | https://arxiv.org/abs/0906.4344v2 | arXiv title: "What is a quantum computer, and how do we build one?" |
| dobsicek-2007-iterative | Dobšíček et al. | 2007 | Arbitrary accuracy iterative quantum phase estimation algorithm using a single ancillary qubit: A two-qubit benchmark | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.030306 | arXiv:quant-ph/0610214 | https://arxiv.org/abs/quant-ph/0610214 | arXiv title: "Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark" |
| doherty-2013-nv | Doherty et al. | 2013 | The nitrogen-vacancy colour centre in diamond | Physics Reports | Review | Graduate | 10.1016/j.physrep.2013.02.001 | arXiv:1302.3288 | - | - |
| duan-1998-probabilistic-cloning | Duan and Guo | 1998 | Probabilistic Cloning and Identification of Linearly Independent Quantum States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.80.4999 | arXiv:quant-ph/9804064 | https://arxiv.org/abs/quant-ph/9804064 | - |
| duchi-2023-information | Duchi | 2023 | Lecture Notes on Statistics and Information Theory | Stanford University | Lecture notes | Graduate | - | - | https://web.stanford.edu/class/stats311/lecture-notes.pdf#page=36 | - |
| dur-2000-three | Dür, Vidal and Cirac | 2000 | Three qubits can be entangled in two inequivalent ways | Physical Review A | Paper | Research | 10.1103/PhysRevA.62.062314 | arXiv:quant-ph/0005115 | - | - |
| durr-1996-minimum | Durr and Hoyer | 1996 | A Quantum Algorithm for Finding the Minimum | arXiv | Paper | Research | - | arXiv:quant-ph/9607014 | https://arxiv.org/abs/quant-ph/9607014 | - |
| furrow-2008-panoply | Furrow | 2008 | A Panoply of Quantum Algorithms | Quantum Information and Computation | Paper | Research | 10.26421/QIC8.8-9-11 | arXiv:quant-ph/0606127 | https://arxiv.org/abs/quant-ph/0606127 | Journal Sections 2.4 and 3.6, weighted shortest-path improvement; the arXiv copy numbers them 3.4 and 5.1 |
| durr-2006-graph | Dürr et al. | 2006 | Quantum Query Complexity of Some Graph Problems | SIAM Journal on Computing | Paper | Research | 10.1137/050644719 | arXiv:quant-ph/0401091 | https://arxiv.org/abs/quant-ph/0401091 | - |
| eastin-2009-transversal | Eastin and Knill | 2009 | Restrictions on Transversal Encoded Quantum Gate Sets | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.102.110502 | arXiv:0811.4262 | - | - |
| eczoo | Albert and Faist (eds.) | - | The Error Correction Zoo | errorcorrectionzoo.org | Encyclopedia | University | - | - | https://errorcorrectionzoo.org/ | - |
| egger-2021-warmstart | Egger, Mareček and Woerner | 2021 | Warm-starting quantum optimization | Quantum | Paper | Research | 10.22331/q-2021-06-17-479 | arXiv:2009.10095 | https://quantum-journal.org/papers/q-2021-06-17-479/ | - |
| eisert-2020-certification | Eisert et al. | 2020 | Quantum certification and benchmarking | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-020-0186-4 | arXiv:1910.06343 | - | - |
| elitzur-1993-bomb | Elitzur and Vaidman | 1993 | Quantum mechanical interaction-free measurements | Foundations of Physics | Paper | Research | 10.1007/BF00736012 | arXiv:hep-th/9305002 | - | - |
| escher-2011-noisy | Escher, de Matos Filho and Davidovich | 2011 | General framework for estimating the ultimate precision limit in noisy quantum-enhanced metrology | Nature Physics | Paper | Research | 10.1038/nphys1958 | arXiv:1201.1693 | - | - |
| etsi-2018-wp27 | Lucamarini et al. | 2018 | Implementation Security of Quantum Cryptography: Introduction, challenges, solutions | ETSI White Paper No. 27 | Review | Graduate | - | - | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf | - |
| etsi-2019-qkd014 | ETSI | 2019 | GS QKD 014 V1.1.1: Protocol and data format of REST-based key delivery API | ETSI Group Specification | Standard | Graduate | - | - | https://www.etsi.org/deliver/etsi_gs/QKD/001_099/014/01.01.01_60/gs_QKD014v010101p.pdf | - |
| farhi-1998-trees | Farhi and Gutmann | 1998 | Quantum computation and decision trees | Physical Review A | Paper | Research | 10.1103/PhysRevA.58.915 | arXiv:quant-ph/9706062 | https://arxiv.org/abs/quant-ph/9706062 | - |
| farhi-2007-nand | Farhi, Goldstone and Gutmann | 2007 | A Quantum Algorithm for the Hamiltonian NAND Tree | arXiv | Paper | Research | - | arXiv:quant-ph/0702144 | https://arxiv.org/abs/quant-ph/0702144 | - |
| farhi-2014-qaoa | Farhi, Goldstone and Gutmann | 2014 | A Quantum Approximate Optimization Algorithm | arXiv | Paper | Research | - | arXiv:1411.4028 | https://arxiv.org/abs/1411.4028 | - |
| farhi-2018-qnn | Farhi and Neven | 2018 | Classification with Quantum Neural Networks on Near Term Processors | arXiv | Paper | Research | - | arXiv:1802.06002 | https://arxiv.org/abs/1802.06002 | - |
| fine-2017-epr | Fine | 2017 | The Einstein-Podolsky-Rosen Argument in Quantum Theory | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-epr/ | - |
| fitzsimons-2017-private | Fitzsimons | 2017 | Private quantum computation: an introduction to blind quantum computing and related protocols | npj Quantum Information | Review | Graduate | 10.1038/s41534-017-0025-3 | arXiv:1611.10107 | - | - |
| fowler-2012-surface | Fowler et al. | 2012 | Surface codes: Towards practical large-scale quantum computation | Physical Review A | Paper | Graduate | 10.1103/PhysRevA.86.032324 | arXiv:1208.0928 | - | - |
| fox-2020-industry | Fox, Zwickl and Lewandowski | 2020 | Preparing for the quantum revolution: What is the role of higher education? | Physical Review Physics Education Research | Paper | Intro | 10.1103/PhysRevPhysEducRes.16.020131 | arXiv:2006.16444 | - | - |
| foxen-2020-fsim | Foxen et al. | 2020 | Demonstrating a Continuous Set of Two-qubit Gates for Near-term Quantum Algorithms | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.120504 | arXiv:2001.08343 | - | - |
| fuchs-1999-distinguishability | Fuchs and van de Graaf | 1999 | Cryptographic distinguishability measures for quantum-mechanical states | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.761271 | arXiv:quant-ph/9712042v2 | https://arxiv.org/abs/quant-ph/9712042v2 | - |
| gao-2025-zuchongzhi | Gao et al. | 2025 | Establishing a New Benchmark in Quantum Computational Advantage with 105-qubit Zuchongzhi 3.0 Processor | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.090601 | arXiv:2412.11924 | - | - |
| geiger-2020-inertial | Geiger et al. | 2020 | High-accuracy inertial measurements with cold-atom sensors | AVS Quantum Science | Review | Graduate | 10.1116/5.0009093 | arXiv:2003.12516 | - | - |
| gu-2026-gyroscope | Gu et al. | 2026 | Restoring Velocity Immunity via Dynamic Mirror Compensation in a Large-Area Dual-Atom-Interferometer Gyroscope | arXiv | Preprint | Research | - | arXiv:2605.29929 | https://arxiv.org/abs/2605.29929v2 | v2, 29 May 2026 |
| janvier-2022-gravimeter | Janvier et al. | 2022 | Compact differential gravimeter at the quantum projection-noise limit | Physical Review A | Paper | Research | 10.1103/PhysRevA.105.022801 | arXiv:2201.03345 | https://arxiv.org/abs/2201.03345v1 | arXiv title: "A compact differential gravimeter at the quantum projection noise limit"; v1 read |
| george-2024-cmos | George et al. | 2024 | 12-spin-qubit arrays fabricated on a 300 mm semiconductor manufacturing line | arXiv | Paper | Research | - | arXiv:2410.16583 | - | - |
| georgescu-2014-simulation | Georgescu, Ashhab and Nori | 2014 | Quantum simulation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.153 | arXiv:1308.6253 | https://arxiv.org/abs/1308.6253 | - |
| gharibian-2022-guided | Gharibian and Le Gall | 2022 | Dequantizing the Quantum singular value transformation: hardness and applications to Quantum chemistry and the Quantum PCP conjecture | Proceedings of the 54th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3519935.3519991 | arXiv:2111.09079 | https://arxiv.org/abs/2111.09079 | - |
| gidney-2021-rsa | Gidney and Ekerå | 2021 | How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits | Quantum | Paper | Research | 10.22331/q-2021-04-15-433 | arXiv:1905.09749 | https://quantum-journal.org/papers/q-2021-04-15-433/ | - |
| gidney-2021-stim | Gidney | 2021 | Stim: a fast stabilizer circuit simulator | Quantum | Paper | Research | 10.22331/q-2021-07-06-497 | arXiv:2103.02202 | - | - |
| google-2021-repetition | Google Quantum AI et al. | 2021 | Exponential suppression of bit or phase errors with cyclic error correction | Nature | Paper | Research | 10.1038/s41586-021-03588-y | arXiv:2102.06132 | - | arXiv title: "Exponential suppression of bit or phase flip errors with repetitive error correction" |
| gidney-2025-million | Gidney | 2025 | How to factor 2048 bit RSA integers with less than a million noisy qubits | arXiv | Paper | Research | - | arXiv:2505.15917 | - | - |
| gilyen-2017-gradient | Gilyén, Arunachalam and Wiebe | 2017 | Optimizing quantum optimization algorithms via faster quantum gradient computation | arXiv | Paper | Research | - | arXiv:1711.00465 | https://arxiv.org/abs/1711.00465 | - |
| gilyen-2019-qsvt | Gilyén et al. | 2019 | Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics | Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3313276.3316366 | arXiv:1806.01838 | https://arxiv.org/abs/1806.01838 | - |
| giovannetti-2004-enhanced | Giovannetti, Lloyd and Maccone | 2004 | Quantum-Enhanced Measurements: Beating the Standard Quantum Limit | Science | Review | University | 10.1126/science.1104149 | arXiv:quant-ph/0412078 | - | - |
| giovannetti-2006-metrology | Giovannetti, Lloyd and Maccone | 2006 | Quantum Metrology | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.010401 | arXiv:quant-ph/0509179 | - | - |
| giovannetti-2008-qram | Giovannetti, Lloyd and Maccone | 2008 | Quantum Random Access Memory | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.160501 | arXiv:0708.1879 | https://arxiv.org/abs/0708.1879 | - |
| giovannetti-2011-metrology | Giovannetti, Lloyd and Maccone | 2011 | Advances in quantum metrology | Nature Photonics | Review | University | 10.1038/nphoton.2011.35 | arXiv:1102.2318 | - | - |
| gisin-2002-qkd | Gisin et al. | 2002 | Quantum cryptography | Reviews of Modern Physics | Review | University | 10.1103/RevModPhys.74.145 | arXiv:quant-ph/0101098 | - | - |
| elliott-2003-quantum | Elliott, Pearson and Troxel | 2003 | Quantum Cryptography in Practice | ACM SIGCOMM | Paper | Research | 10.1145/863955.863982 | arXiv:quant-ph/0307049 | - | - |
| elliott-2005-darpa | Elliott et al. | 2005 | Current status of the DARPA quantum network | Proceedings of SPIE | Paper | Research | 10.1117/12.606489 | arXiv:quant-ph/0503058 | - | - |
| pompili-2021-multinode | Pompili et al. | 2021 | Realization of a multinode quantum network of remote solid-state qubits | Science | Paper | Research | 10.1126/science.abg1919 | arXiv:2102.04471 | - | - |
| knaut-2024-memory | Knaut et al. | 2024 | Entanglement of nanophotonic quantum memory nodes in a telecom network | Nature | Paper | Research | 10.1038/s41586-024-07252-z | arXiv:2310.01316 | - | - |
| gisin-2007-communication | Gisin and Thew | 2007 | Quantum communication | Nature Photonics | Review | University | 10.1038/nphoton.2007.22 | arXiv:quant-ph/0703255 | - | - |
| lukens-2017-frequency | Lukens and Lougovski | 2016 | Frequency-encoded photonic qubits for scalable quantum information processing | Optica | Paper | Research | 10.1364/OPTICA.4.000008 | arXiv:1612.03131 | https://arxiv.org/abs/1612.03131v1 | Issue of January 2017; accepted manuscript (OSTI 1337503) states the same encoding |
| glaser-2015-control | Glaser et al. | 2015 | Training Schrödinger’s cat: quantum optimal control | The European Physical Journal D | Review | Graduate | 10.1140/epjd/e2015-60464-1 | arXiv:1508.00442 | - | - |
| google-2024-threshold | Google Quantum AI and Collaborators et al. | 2024 | Quantum error correction below the surface code threshold | Nature | Paper | Research | 10.1038/s41586-024-08449-y | arXiv:2408.13687 | - | - |
| google-2024-willow-spec | Google Quantum AI | 2024 | Willow Spec Sheet | Google Quantum AI | Report | University | - | - | https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf#page=1 | Hardware metrics, December 9, 2024. |
| google-2024-willow-blog | Neven | 2024 | Meet Willow, our state-of-the-art quantum chip | Google blog | News release | Intro | - | - | https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/ | Announcement of 9 December 2024; the maker's own claims. |
| goold-2016-thermo | Goold et al. | 2016 | The role of quantum information in thermodynamics: a topical review | Journal of Physics A: Mathematical and Theoretical | Review | Graduate | 10.1088/1751-8113/49/14/143001 | arXiv:1505.07835 | - | - |
| gottesman-1999-gate | Gottesman and Chuang | 1999 | Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations | Nature | Paper | Research | 10.1038/46503 | arXiv:quant-ph/9908010 | - | arXiv title: "Quantum Teleportation is a Universal Computational Primitive" |
| gottesman-2001-gkp | Gottesman, Kitaev and Preskill | 2001 | Encoding a qubit in an oscillator | Physical Review A | Paper | Research | 10.1103/PhysRevA.64.012310 | arXiv:quant-ph/0008040 | - | - |
| gottesman-2009-intro | Gottesman | 2009 | An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation | arXiv | Lecture notes | Graduate | - | arXiv:0904.2557 | - | - |
| gottesman-2012-telescopes | Gottesman, Jennewein and Croke | 2012 | Longer-Baseline Telescopes Using Quantum Repeaters | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.070503 | arXiv:1107.2939 | - | - |
| green-2013-quipper | Green et al. | 2013 | Quipper | Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation | Paper | Research | 10.1145/2491956.2462177 | arXiv:1304.3390 | - | - |
| greenbaum-2015-gst | Greenbaum | 2015 | Introduction to Quantum Gate Set Tomography | arXiv | Review | Graduate | - | arXiv:1509.02921 | - | - |
| griffiths-1996-semiclassical | Griffiths and Niu | 1996 | Semiclassical Fourier Transform for Quantum Computation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.76.3228 | arXiv:quant-ph/9511007 | https://arxiv.org/abs/quant-ph/9511007v1 | arXiv v1 of 1995 read; journal text not compared |
| grosshans-2002-cvqkd | Grosshans and Grangier | 2002 | Continuous Variable Quantum Cryptography Using Coherent States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.057902 | arXiv:quant-ph/0109084 | - | - |
| grosshans-2003-gaussian | Grosshans et al. | 2003 | Quantum key distribution using gaussian-modulated coherent states | Nature | Paper | Research | 10.1038/nature01289 | arXiv:quant-ph/0312016 | https://arxiv.org/abs/quant-ph/0312016v1 | Reverse reconciliation, individual Gaussian attacks |
| grover-2002-superpositions | Grover and Rudolph | 2002 | Creating superpositions that correspond to efficiently integrable probability distributions | arXiv | Paper | Research | - | arXiv:quant-ph/0208112 | https://arxiv.org/abs/quant-ph/0208112 | - |
| guillaud-2019-cat | Guillaud and Mirrahimi | 2019 | Repetition Cat Qubits for Fault-Tolerant Quantum Computation | arXiv | Paper | Research | - | arXiv:1904.09474 | - | - |
| guo-2019-distributed | Guo et al. | 2019 | Distributed quantum sensing in a continuous-variable entangled network | Nature Physics | Paper | Research | 10.1038/s41567-019-0743-x | arXiv:1905.09408 | - | - |
| goldstein-2025-bohm | Goldstein | 2025 | Bohmian Mechanics | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qm-bohm/ | Section 9, Quantum Randomness; read 25 December 2026 |
| hagar-2024-quantcomp | Hagar and Cuffaro | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| hamilton-2017-gbs | Hamilton et al. | 2017 | Gaussian Boson Sampling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.119.170501 | arXiv:1612.01199 | https://arxiv.org/abs/1612.01199 | - |
| hamming-1950-codes | Hamming | 1950 | Error Detecting and Error Correcting Codes | Bell System Technical Journal | Paper | University | 10.1002/j.1538-7305.1950.tb00463.x | - | https://archive.org/download/bstj29-2-147/bstj29-2-147_text.pdf#page=4 | Internet Archive `bstj-archives` collection; its description, signed by Rod Alferness, Chief Scientist of Bell Labs, says Bell Labs posts the journal there |
| haner-2026-ecdlog | Häner et al. | 2026 | Computing 256-bit elliptic curve discrete logarithms in 26 days on a fault-tolerant trapped-ion quantum computer with 20,000 qubits | arXiv | Paper | Research | - | arXiv:2609.05625 | https://arxiv.org/abs/2609.05625 | Preprint, not peer-reviewed |
| hangleiter-2023-sampling | Hangleiter and Eisert | 2023 | Computational advantage of quantum random sampling | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.035001 | arXiv:2206.04079 | https://arxiv.org/abs/2206.04079 | - |
| harrigan-2024-qualtran | Harrigan et al. | 2024 | Expressing and Analyzing Quantum Algorithms with Qualtran | arXiv | Paper | Research | - | arXiv:2409.04643 | - | - |
| harrow-2017-supremacy | Harrow and Montanaro | 2017 | Quantum computational supremacy | Nature | Review | University | 10.1038/nature23458 | arXiv:1809.07442 | https://arxiv.org/abs/1809.07442 | - |
| harvey-2022-spin | Harvey | 2022 | Quantum Dots/Spin Qubits | Oxford Research Encyclopedia of Physics | Encyclopedia | University | 10.1093/acrefore/9780190871994.013.83 | arXiv:2204.04261 | - | - |
| hastings-2021-floquet | Hastings and Haah | 2021 | Dynamically Generated Logical Qubits | Quantum | Paper | Research | 10.22331/q-2021-10-19-564 | arXiv:2107.02194 | - | - |
| hauke-2020-annealing | Hauke et al. | 2020 | Perspectives of quantum annealing: methods and implementations | Reports on Progress in Physics | Review | Graduate | 10.1088/1361-6633/ab85b8 | arXiv:1903.06559 | - | - |
| havlicek-2019-feature | Havlíček et al. | 2019 | Supervised learning with quantum-enhanced feature spaces | Nature | Paper | Research | 10.1038/s41586-019-0980-2 | arXiv:1804.11326 | https://arxiv.org/abs/1804.11326 | - |
| held-2022-kochenspecker | Held | 2022 | The Kochen-Specker Theorem | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/kochen-specker/ | - |
| helsen-2022-rb | Helsen et al. | 2022 | General Framework for Randomized Benchmarking | PRX Quantum | Paper | Graduate | 10.1103/PRXQuantum.3.020357 | arXiv:2010.07974 | - | - |
| henriet-2020-neutral | Henriet et al. | 2020 | Quantum computing with neutral atoms | Quantum | Review | University | 10.22331/q-2020-09-21-327 | arXiv:2006.12326 | - | - |
| hensen-2015-loophole | Hensen et al. | 2015 | Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres | Nature | Paper | Research | 10.1038/nature15759 | arXiv:1508.05949 | - | arXiv title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km" |
| herman-2022-survey | Herman et al. | 2022 | A Survey of Quantum Computing for Finance | arXiv | Review | Graduate | - | arXiv:2201.02773 | - | - |
| herrero-2017-qrng | Herrero-Collantes and Garcia-Escartin | 2017 | Quantum random number generators | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.015004 | arXiv:1604.03304 | - | - |
| herrman-2022-multi-angle | Herrman et al. | 2022 | Multi-angle quantum approximate optimization algorithm | Scientific Reports | Paper | Research | 10.1038/s41598-022-10555-8 | arXiv:2109.11455 | https://arxiv.org/abs/2109.11455 | - |
| heshami-2016-memories | Heshami et al. | 2016 | Quantum memories: emerging applications and recent advances | Journal of Modern Optics | Review | Graduate | 10.1080/09500340.2016.1148212 | arXiv:1511.04018 | - | - |
| higgott-2019-excited | Higgott, Wang and Brierley | 2019 | Variational Quantum Computation of Excited States | Quantum | Paper | Research | 10.22331/q-2019-07-01-156 | arXiv:1805.08138 | https://quantum-journal.org/papers/q-2019-07-01-156/ | - |
| higgott-2022-pymatching | Higgott | 2022 | PyMatching: A Python Package for Decoding Quantum Codes with Minimum-Weight Perfect Matching | ACM Transactions on Quantum Computing | Paper | Research | 10.1145/3505637 | arXiv:2105.13082 | - | - |
| higgott-2023-blossom | Higgott and Gidney | 2025 | Sparse Blossom: correcting a million errors per core second with minimum-weight matching | Quantum | Paper | Research | 10.22331/q-2025-01-20-1600 | arXiv:2303.15933 | https://arxiv.org/abs/2303.15933v2 | preprint of 2023, read as arXiv v2; journal text not compared |
| hilgevoord-2016-uncertainty | Hilgevoord and Uffink | 2016 | The Uncertainty Principle | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-uncertainty/ | - |
| hillery-1999-sharing | Hillery, Bužek and Berthiaume | 1999 | Quantum secret sharing | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.1829 | arXiv:quant-ph/9806063 | - | - |
| hoefler-2023-disentangling | Hoefler, Häner and Troyer | 2023 | Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage | Communications of the ACM | Paper | University | 10.1145/3571725 | arXiv:2307.00523 | https://arxiv.org/abs/2307.00523 | - |
| horodecki-1998-bound | Horodecki, Horodecki and Horodecki | 1998 | Mixed-State Entanglement and Distillation: Is there a “Bound” Entanglement in Nature? | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.80.5239 | arXiv:quant-ph/9801069 | - | - |
| horodecki-2005-partial | Horodecki, Oppenheim and Winter | 2005 | Partial quantum information | Nature | Paper | Research | 10.1038/nature03909 | arXiv:quant-ph/0505062 | - | arXiv title: "Quantum information can be negative" |
| horodecki-2006-merging | Horodecki, Oppenheim and Winter | 2006 | Quantum state merging and negative information | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-006-0118-x | arXiv:quant-ph/0512247 | https://arxiv.org/abs/quant-ph/0512247v1 | Theorem 2 p. 4: the merging cost is S(A|B), and a negative value gives ebits by LOCC; full proof in Sections III and IV, pp. 5–11 |
| horodecki-2009-entanglement | Horodecki et al. | 2009 | Quantum entanglement | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.865 | arXiv:quant-ph/0702225 | - | - |
| horsman-2012-surgery | Horsman et al. | 2012 | Surface code quantum computing by lattice surgery | New Journal of Physics | Paper | Research | 10.1088/1367-2630/14/12/123011 | arXiv:1111.4022 | - | - |
| huang-2019-assertions | Huang and Martonosi | 2019 | Statistical assertions for validating patterns and finding bugs in quantum programs | Proceedings of the 46th International Symposium on Computer Architecture | Paper | Research | 10.1145/3307650.3322213 | arXiv:1905.09721 | - | - |
| huang-2020-shadows | Huang, Kueng and Preskill | 2020 | Predicting many properties of a quantum system from very few measurements | Nature Physics | Paper | Research | 10.1038/s41567-020-0932-7 | arXiv:2002.08953 | https://arxiv.org/abs/2002.08953 | - |
| huang-2021-bounds | Huang, Kueng and Preskill | 2021 | Information-Theoretic Bounds on Quantum Advantage in Machine Learning | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.126.190505 | arXiv:2101.02464 | https://arxiv.org/abs/2101.02464 | - |
| huang-2022-experiments | Huang et al. | 2022 | Quantum advantage in learning from experiments | Science | Paper | Research | 10.1126/science.abn7293 | arXiv:2112.00778 | https://arxiv.org/abs/2112.00778 | - |
| huang-2023-heisenberg | Huang et al. | 2023 | Learning Many-Body Hamiltonians with Heisenberg-Limited Scaling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.200403 | arXiv:2210.03030 | https://arxiv.org/abs/2210.03030 | - |
| huggins-2021-virtual | Huggins et al. | 2021 | Virtual Distillation for Quantum Error Mitigation | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.041036 | arXiv:2011.07064 | - | - |
| hughes-2021-needs | Hughes et al. | 2021 | Assessing the Needs of the Quantum Industry | arXiv | Paper | Research | - | arXiv:2109.03601 | - | - |
| ibm-course-business | IBM Quantum | - | Quantum business foundations | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations | - |
| ibm-course-hpc | IBM Quantum | - | Integrating quantum and high-performance computing | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/integrating-quantum-and-high-performance-computing | - |
| ibm-course-practice | IBM Quantum | - | Quantum computing in practice | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice | - |
| ibm-course-toolsadvantage | IBM Quantum | - | Tools for quantum advantage | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage | - |
| ibm-course-useqc | IBM Quantum | - | Use a quantum computer today | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today | - |
| ibm-course-utilityscale | IBM Quantum | - | Utility-scale quantum computing | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing | - |
| ibm-diagonalization-course | IBM Quantum | - | Quantum diagonalization algorithms | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms | - |
| ibm-practice-course | IBM Quantum | - | Quantum computing in practice | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice | - |
| ibm-qml-course | IBM Quantum | - | Quantum machine learning | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning | - |
| ibm-variational-course | IBM Quantum | - | Variational algorithm design | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design | - |
| illowsky-2023-stats | Illowsky and Dean | 2023 | Introductory Statistics 2e | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/introductory-statistics-2e | - |
| ismael-2025-qm | Ismael | 2025 | Quantum Mechanics | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qm/ | - |
| itano-2006-zeno | Itano | 2006 | Perspectives on the quantum Zeno paradox | arXiv | Review | Graduate | - | arXiv:quant-ph/0612187 | - | - |
| james-2001-qubits | James et al. | 2001 | Measurement of qubits | Physical Review A | Paper | Research | 10.1103/PhysRevA.64.052312 | arXiv:quant-ph/0103121 | - | - |
| jaques-2020-grover | Jaques et al. | 2020 | Implementing Grover Oracles for Quantum Key Search on AES and LowMC | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-030-45724-2_10 | arXiv:1910.01700 | - | - |
| jaques-2025-qram | Jaques and Rattew | 2025 | QRAM: A Survey and Critique | Quantum | Review | Graduate | 10.22331/q-2025-12-02-1922 | arXiv:2305.10310 | https://quantum-journal.org/papers/q-2025-12-02-1922/ | - |
| jarret-2018-backtracking | Jarret and Wan | 2018 | Improved quantum backtracking algorithms using effective resistance estimates | Physical Review A | Paper | Research | 10.1103/PhysRevA.97.022337 | arXiv:1711.05295 | https://arxiv.org/abs/1711.05295 | - |
| javadiabhari-2024-qiskit | Javadi-Abhari et al. | 2024 | Quantum computing with Qiskit | arXiv | Paper | University | - | arXiv:2405.08810 | - | - |
| johansson-2013-qutip | Johansson, Nation and Nori | 2013 | QuTiP 2: A Python framework for the dynamics of open quantum systems | Computer Physics Communications | Paper | Graduate | 10.1016/j.cpc.2012.11.019 | arXiv:1211.6518 | - | - |
| jordan-2005-gradient | Jordan | 2005 | Fast Quantum Algorithm for Numerical Gradient Estimation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.95.050501 | arXiv:quant-ph/0405146 | https://arxiv.org/abs/quant-ph/0405146 | - |
| jordan-2012-qft | Jordan, Lee and Preskill | 2012 | Quantum Algorithms for Quantum Field Theories | Science | Paper | Research | 10.1126/science.1217069 | arXiv:1111.3633 | https://arxiv.org/abs/1111.3633 | - |
| aizenman-2021-triviality | Aizenman and Duminil-Copin | 2021 | Marginal triviality of the scaling limits of critical 4D Ising and $\phi_4^4$ models | Annals of Mathematics | Paper | Research | 10.4007/annals.2021.194.1.3 | arXiv:1912.07973 | https://arxiv.org/abs/1912.07973 | Theorem 1.2; nearest-neighbor fully Euclidean models under stated scaling assumptions. |
| feldman-1975-phi4 | Feldman and Osterwalder | 1975 | The Wightman axioms and the mass gap for weakly coupled (Φ4)3 quantum field theories | International Symposium on Mathematical Problems in Theoretical Physics | Paper | Research | - | - | https://inspirehep.net/files/ead1c7d8e3bc37c44d186514eba5ce45#page=2 | Theorems I–IV; weak-coupling construction, not a quantitative scattering rate. |
| eckmann-1979-borel | Eckmann and Epstein | 1979 | Borel summability of the mass and the S-matrix in φ4 models | IHES preprint IHES/79/P/255 | Paper | Research | - | - | https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/EPSTEIN/Depuis_1964/P_79_255/P_79_255.pdf#page=2 | Elastic two-particle scattering in two spacetime dimensions. |
| eckmann-1976-scattering | Eckmann, Epstein and Fröhlich | 1976 | Asymptotic perturbation expansion for the S-matrix and the definition of time ordered functions in relativistic quantum field models | Annales de l’Institut Henri Poincaré A | Paper | Research | - | - | https://www.numdam.org/item/AIHPA_1976__25_1_1_0.pdf#page=2 | Part I; weakly coupled scattering, not a lattice-spacing rate. |
| gubinelli-2021-phi4 | Gubinelli and Hofmanová | 2021 | A PDE construction of the Euclidean $\Phi^4_3$ quantum field theory | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-021-04022-0 | arXiv:1810.01700 | https://arxiv.org/abs/1810.01700 | Theorem 1.1; constructive Euclidean subsequential limits. |
| jordan-2014-qft-scattering | Jordan, Lee and Preskill | 2014 | Quantum Computation of Scattering in Scalar Quantum Field Theories | Quantum Information and Computation | Paper | Research | - | arXiv:1112.4833 | https://arxiv.org/abs/1112.4833v2 | Expanded version; Sections 4–5 and revised estimates. |
| go-2025-dme | Go, Kwon, Park, Patel and Wilde | 2025 | Sample-based Hamiltonian and Lindbladian simulation: non-asymptotic analysis of sample complexity | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/ae075b | arXiv:2412.02134 | https://arxiv.org/abs/2412.02134v3 | v3, Theorem 2 and Corollary 3 |
| kramer-2026-folded-dqi | Kramer, Gil-Fuster, Jones, Eisert and Schreiber | 2026 | A provable quantum advantage for approximate optimization via decoded quantum interferometry | arXiv | Preprint | Research | - | arXiv:2610.02145 | https://arxiv.org/abs/2610.02145 | v2, 2 October 2026; oracle model. |
| sun-2026-worst-opi | Sun and Wootters | 2026 | On Worst-Case Optimal Polynomial Intersection | arXiv | Preprint | Research | - | arXiv:2604.09533 | https://arxiv.org/abs/2604.09533 | v2, 27 November 2026; existential results. |
| horinaga-2026-opi | Horinaga and Yamakawa | 2026 | Worst-Case Quantum Algorithm for Optimal Polynomial Intersection Beyond Decoded Quantum Interferometry | arXiv | Paper | Research | - | arXiv:2607.14650 | https://arxiv.org/abs/2607.14650 | Preprint v2 October 2026 |
| liu-2021-kernel | Liu, Arunachalam and Temme | 2021 | A rigorous and robust quantum speed-up in supervised machine learning | Nature Physics | Paper | Research | 10.1038/s41567-021-01287-z | arXiv:2010.02174 | https://arxiv.org/abs/2010.02174 | Conditional discrete-logarithm hardness. |
| jordan-2025-dqi | Jordan, Shutty, Wootters, Zalcman, Schmidhuber, King, Isakov, Khattar and Babbush | 2025 | Optimization by decoded quantum interferometry | Nature | Paper | Research | 10.1038/s41586-025-09527-5 | arXiv:2408.08292 | https://arxiv.org/abs/2408.08292 | - |
| jozsa-2000-clock | Jozsa et al. | 2000 | Quantum Clock Synchronization Based on Shared Prior Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.2010 | arXiv:quant-ph/0004105 | - | - |
| kaplan-2016-symmetric | Kaplan et al. | 2016 | Breaking Symmetric Cryptosystems Using Quantum Period Finding | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-662-53008-5_8 | arXiv:1602.05973 | https://arxiv.org/abs/1602.05973 | arXiv v3: Theorem 1 p. 7; §3.2 pp. 11–12 credits the Even–Mansour attack to Kuwakado and Morii, ISITA 2012, pp. 312–316 (IEEE Xplore 6400943): paid, body not read here. See docs/audits/batch-12.md (#2) |
| kelly-2018-optimus | Kelly et al. | 2018 | Physical qubit calibration on a directed acyclic graph | arXiv | Paper | Research | - | arXiv:1803.03226 | - | - |
| kempe-2003-walks | Kempe | 2003 | Quantum random walks: An introductory overview | Contemporary Physics | Review | University | 10.1080/00107151031000110776 | arXiv:quant-ph/0303081 | https://arxiv.org/abs/quant-ph/0303081 | - |
| kempe-2006-local | Kempe, Kitaev and Regev | 2006 | The Complexity of the Local Hamiltonian Problem | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539704445226 | arXiv:quant-ph/0406180 | https://arxiv.org/abs/quant-ph/0406180 | - |
| khabiboulline-2019-telescopes | Khabiboulline et al. | 2019 | Optical Interferometry with Quantum Networks | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.070504 | arXiv:1809.01659 | - | - |
| khatri-2020-principles | Khatri, Lami and Wilde | 2020 | Principles of Quantum Communication Theory: A Modern Approach | arXiv | Textbook (free) | University | - | arXiv:2011.04672 | - | - |
| killoran-2019-strawberry | Killoran et al. | 2019 | Strawberry Fields: A Software Platform for Photonic Quantum Computing | Quantum | Paper | University | 10.22331/q-2019-03-11-129 | arXiv:1804.03159 | - | - |
| anand-2023-benchmarking | Anand et al. | 2023 | Classical benchmarking of zero noise extrapolation beyond the exactly-verifiable regime | arXiv | Preprint | Research | - | arXiv:2306.17839 | https://arxiv.org/abs/2306.17839v1 | v1 read |
| begusic-2023-sparse | Begušić and Chan | 2023 | Fast classical simulation of evidence for the utility of quantum computing before fault tolerance | arXiv | Preprint | Research | - | arXiv:2306.16372 | https://arxiv.org/abs/2306.16372v1 | v1 read |
| begusic-2024-converged | Begušić, Gray and Chan | 2024 | Fast and converged classical simulations of evidence for the utility of quantum computing before fault tolerance | Science Advances | Paper | Research | 10.1126/sciadv.adk4321 | arXiv:2308.05077 | https://arxiv.org/abs/2308.05077v3 | v3 read |
| dallatorre-2023-meanfield | Dalla Torre and Roses | 2023 | Dissipative mean-field theory of IBM utility experiment | arXiv | Preprint | Research | - | arXiv:2308.01339 | https://arxiv.org/abs/2308.01339v2 | v2 read |
| kechedzhi-2024-volume | Kechedzhi et al. | 2024 | Effective quantum volume, fidelity and computational cost of noisy quantum processing experiments | Future Generation Computer Systems | Paper | Research | 10.1016/j.future.2023.12.002 | arXiv:2306.15970 | https://arxiv.org/abs/2306.15970v2 | v2 read |
| liao-2023-pepo | Liao et al. | 2023 | Simulation of IBM's kicked Ising experiment with Projected Entangled Pair Operator | arXiv | Preprint | Research | - | arXiv:2308.03082 | https://arxiv.org/abs/2308.03082v1 | v1 read |
| patra-2024-gpeps | Patra et al. | 2024 | Efficient tensor network simulation of IBM's largest quantum processors | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.6.013326 | arXiv:2309.15642 | https://arxiv.org/abs/2309.15642v3 | v3 read |
| rudolph-2023-lowesa | Rudolph et al. | 2023 | Classical surrogate simulation of quantum systems with LOWESA | arXiv | Preprint | Research | - | arXiv:2308.09109 | https://arxiv.org/abs/2308.09109v1 | v1 read |
| kim-2023-utility | Kim et al. | 2023 | Evidence for the utility of quantum computing before fault tolerance | Nature | Paper | Research | 10.1038/s41586-023-06096-3 | - | https://www.nature.com/articles/s41586-023-06096-3.pdf | Open full text. |
| kimble-2008-internet | Kimble | 2008 | The quantum internet | Nature | Review | University | 10.1038/nature07127 | arXiv:0806.4195 | - | - |
| kimmel-2015-robust | Kimmel, Low and Yoder | 2015 | Robust calibration of a universal single-qubit gate set via robust phase estimation | Physical Review A | Paper | Research | 10.1103/PhysRevA.92.062315 | arXiv:1502.02677 | https://arxiv.org/abs/1502.02677 | - |
| kimmel-2017-simulation | Kimmel et al. | 2017 | Hamiltonian Simulation with Optimal Sample Complexity | npj Quantum Information | Paper | Research | 10.1038/s41534-017-0013-7 | arXiv:1608.00281 | https://arxiv.org/abs/1608.00281 | - |
| king-2025-beyond | King et al. | 2025 | Beyond-classical computation in quantum simulation | Science | Paper | Research | 10.1126/science.ado6285 | arXiv:2403.00910 | - | - |
| kirk-2023-contemporary | Kirk | 2023 | Contemporary Mathematics | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/contemporary-mathematics | - |
| kitaev-2003-anyons | Kitaev | 2003 | Fault-tolerant quantum computation by anyons | Annals of Physics | Paper | Research | 10.1016/S0003-4916(02)00018-0 | arXiv:quant-ph/9707021 | - | - |
| alicki-2009-thermalization | Alicki, Fannes and Horodecki | 2009 | On thermalization in Kitaev's 2D model | Journal of Physics A: Mathematical and Theoretical | Paper | Research | 10.1088/1751-8113/42/6/065303 | arXiv:0810.4584 | https://arxiv.org/abs/0810.4584v1 | Weak-coupling heat bath; Theorem 2 |
| kivlichan-2020-trotter | Kivlichan et al. | 2020 | Improved Fault-Tolerant Quantum Simulation of Condensed-Phase Correlated Electrons via Trotterization | Quantum | Paper | Research | 10.22331/q-2020-07-16-296 | arXiv:1902.10673 | https://quantum-journal.org/papers/q-2020-07-16-296/ | - |
| kjaergaard-2020-superconducting | Kjaergaard et al. | 2020 | Superconducting Qubits: Current State of Play | Annual Review of Condensed Matter Physics | Review | University | 10.1146/annurev-conmatphys-031119-050605 | arXiv:1905.13641 | - | - |
| kliesch-2021-certification | Kliesch and Roth | 2021 | Theory of Quantum System Certification | PRX Quantum | Review | Graduate | 10.1103/PRXQuantum.2.010201 | arXiv:2010.05925 | - | - |
| knill-1997-qec | Knill and Laflamme | 1997 | Theory of quantum error-correcting codes | Physical Review A | Paper | Research | 10.1103/PhysRevA.55.900 | arXiv:quant-ph/9604034 | https://arxiv.org/abs/quant-ph/9604034 | arXiv title: "A Theory of Quantum Error-Correcting Codes" |
| knill-1998-dqc1 | Knill and Laflamme | 1998 | Power of One Bit of Quantum Information | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.5672 | arXiv:quant-ph/9802037 | https://arxiv.org/abs/quant-ph/9802037 | - |
| knill-2001-linear | Knill, Laflamme and Milburn | 2001 | A scheme for efficient quantum computation with linear optics | Nature | Paper | Research | 10.1038/35051009 | arXiv:quant-ph/0006088 | - | arXiv title: "Efficient Linear Optics Quantum Computation" |
| koch-2007-transmon | Koch et al. | 2007 | Charge-insensitive qubit design derived from the Cooper pair box | Physical Review A | Paper | Graduate | 10.1103/PhysRevA.76.042319 | arXiv:cond-mat/0703002 | - | - |
| koehler-2026-permanent | Koehler and Leung | 2026 | Anticoncentration of the Permanent in Ginibre Ensembles | arXiv | Preprint | Research | - | arXiv:2607.20329 | https://arxiv.org/abs/2607.20329 | Preprint, not peer-reviewed; v1, 22 July 2026; Theorem 1.1 and Section 3 read |
| kok-2007-loqc | Kok et al. | 2007 | Linear optical quantum computing with photonic qubits | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.79.135 | arXiv:quant-ph/0512071 | - | arXiv title: "Review article: Linear optical quantum computing" |
| komar-2014-clocks | Kómár et al. | 2014 | A quantum network of clocks | Nature Physics | Paper | Research | 10.1038/nphys3000 | arXiv:1310.6045 | - | - |
| konig-2009-operational | Konig, Renner and Schaffner | 2009 | The Operational Meaning of Min- and Max-Entropy | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2009.2025545 | arXiv:0807.1338 | - | - |
| kop-2023-responsible | Kop et al. | 2023 | Towards responsible quantum technology, safeguarding, engaging and advancing Quantum R&D | arXiv | Paper | University | - | arXiv:2303.16671 | - | - |
| kozlowski-2023-rfc9340 | Kozlowski et al. | 2023 | Architectural Principles for a Quantum Internet | RFC Editor | Standard | University | 10.17487/RFC9340 | - | https://www.rfc-editor.org/rfc/rfc9340.html | - |
| martinis-2004-junctions | Martinis and Osborne | 2004 | Superconducting Qubits and the Physics of Josephson Junctions | arXiv (Les Houches lectures) | Lecture notes | Graduate | - | arXiv:cond-mat/0402415 | https://arxiv.org/abs/cond-mat/0402415v1 | v1 read |
| willsch-2024-harmonics | Willsch et al. | 2024 | Observation of Josephson harmonics in tunnel junctions | Nature Physics | Paper | Research | 10.1038/s41567-024-02400-8 | arXiv:2302.09192 | https://arxiv.org/abs/2302.09192v3 | v3 read |
| kim-2025-harmonics | Kim et al. | 2026 | Higher-order harmonics in Josephson tunnel junctions due to series inductance | Nature Physics | Paper | Research | 10.1038/s41567-026-03285-5 | arXiv:2507.08171 | https://arxiv.org/abs/2507.08171v1 | arXiv title: "Emergent Harmonics in Josephson Tunnel Junctions Due to Series Inductance"; arXiv v1 read |
| schirber-2025-nobel | Schirber | 2025 | Nobel Prize: Quantum Tunneling on a Large Scale | Physics (American Physical Society) | Web page | University | 10.1103/Physics.18.170 | - | https://physics.aps.org/articles/pdf/10.1103/Physics.18.170 | News article read 2026-12-24 |
| krantz-2019-guide | Krantz et al. | 2019 | A quantum engineer's guide to superconducting qubits | Applied Physics Reviews | Review | Graduate | 10.1063/1.5089550 | arXiv:1904.06560 | - | - |
| krinner-2019-cryogenic | Krinner et al. | 2019 | Engineering cryogenic setups for 100-qubit scale superconducting circuit systems | EPJ Quantum Technology | Paper | University | 10.1140/epjqt/s40507-019-0072-0 | arXiv:1806.07862 | - | - |
| kubica-2023-erasure | Kubica et al. | 2023 | Erasure Qubits: Overcoming the T1 Limit in Superconducting Circuits | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041022 | arXiv:2208.05461 | - | - |
| kuperberg-2005-dihedral | Kuperberg | 2005 | A Subexponential-Time Quantum Algorithm for the Dihedral Hidden Subgroup Problem | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539703436345 | arXiv:quant-ph/0302112 | https://arxiv.org/abs/quant-ph/0302112 | - |
| kuperberg-2011-another | Kuperberg | 2011 | Another subexponential-time quantum algorithm for the dihedral hidden subgroup problem | arXiv | Paper | Research | - | arXiv:1112.3333 | https://arxiv.org/abs/1112.3333v1 | v1 read 25 December 2026, abstract and Section 1 |
| regev-2004-dihedral | Regev | 2004 | A Subexponential Time Algorithm for the Dihedral Hidden Subgroup Problem with Polynomial Space | arXiv | Paper | Research | - | arXiv:quant-ph/0406151 | https://arxiv.org/abs/quant-ph/0406151v1 | v1 read 25 December 2026, abstract and Section 1 |
| peikert-2020-csidh | Peikert | 2020 | He Gives C-Sieves on the CSIDH | Author's website | Paper | Research | - | - | https://web.eecs.umich.edu/~cpeikert/pubs/csidh-sieve.pdf | Version of 23 February 2020, read 25 December 2026; abstract p. 1 |
| kuperberg-2023-solovay | Kuperberg | 2023 | Breaking the cubic barrier in the Solovay-Kitaev algorithm | arXiv | Preprint | Research | - | arXiv:2306.13158 | https://arxiv.org/abs/2306.13158v2 | 2023 preprint, 2025 revision |
| kwiatkowski-2026-rfc10024 | Kwiatkowski et al. | 2026 | Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3 | RFC Editor | Standard | Graduate | 10.17487/RFC10024 | - | https://www.rfc-editor.org/rfc/rfc10024.html | - |
| lanes-2025-framework | Lanes et al. | 2025 | A Framework for Quantum Advantage | arXiv | Paper | Research | - | arXiv:2506.20658 | https://arxiv.org/abs/2506.20658 | - |
| larocca-2025-barren | Larocca et al. | 2025 | Barren plateaus in variational quantum computing | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-025-00813-9 | arXiv:2405.00781 | https://arxiv.org/abs/2405.00781 | - |
| larose-2022-mitiq | LaRose et al. | 2022 | Mitiq: A software package for error mitigation on noisy quantum computers | Quantum | Paper | Graduate | 10.22331/q-2022-08-11-774 | arXiv:2009.04417 | - | - |
| larose-2024-history | LaRose | 2024 | A brief history of quantum vs classical computational advantage | arXiv | Review | University | - | arXiv:2412.14703 | - | - |
| krutyanskiy-2019-50km | Krutyanskiy et al. | 2019 | Light-matter entanglement over 50 km of optical fibre | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0186-3 | arXiv:1901.06317 | https://arxiv.org/abs/1901.06317v1 | v1 read |
| vanleent-2020-20km | van Leent et al. | 2020 | Long-distance distribution of atom-photon entanglement at telecom wavelength | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.124.010510 | arXiv:1909.01006 | https://arxiv.org/abs/1909.01006v1 | v1 read |
| vanleent-2022-33km | van Leent et al. | 2022 | Entangling single atoms over 33 km telecom fibre | Nature | Paper | Research | 10.1038/s41586-022-04764-4 | arXiv:2111.15526 | https://arxiv.org/abs/2111.15526v1 | v1 read |
| brubaker-2022-transducer | Brubaker et al. | 2022 | Optomechanical ground-state cooling in a continuous and efficient electro-optic transducer | Physical Review X | Paper | Research | 10.1103/PhysRevX.12.021062 | arXiv:2112.13429 | https://arxiv.org/abs/2112.13429v1 | v1 read |
| mirhosseini-2020-transducer | Mirhosseini et al. | 2020 | Superconducting qubit to optical photon transduction | Nature | Paper | Research | 10.1038/s41586-020-3038-6 | arXiv:2004.04838 | https://arxiv.org/abs/2004.04838v1 | v1 read; arXiv title: "Quantum transduction of optical photons from a superconducting qubit" |
| sahu-2023-entangle | Sahu et al. | 2023 | Entangling microwaves with light | Science | Paper | Research | 10.1126/science.adg3812 | arXiv:2301.03315 | https://arxiv.org/abs/2301.03315v1 | v1 read; arXiv title: "Entangling microwaves with optical light" |
| meesala-2024-entangle | Meesala et al. | 2024 | Quantum entanglement between optical and microwave photonic qubits | Physical Review X | Paper | Research | 10.1103/PhysRevX.14.031055 | arXiv:2312.13559 | https://arxiv.org/abs/2312.13559v2 | v2 read |
| vanthiel-2025-readout | van Thiel et al. | 2025 | Optical readout of a superconducting qubit using a piezo-optomechanical transducer | Nature Physics | Paper | Research | 10.1038/s41567-024-02742-3 | arXiv:2310.06026 | https://arxiv.org/abs/2310.06026v4 | v4 read |
| arnold-2025-readout | Arnold et al. | 2025 | All-optical superconducting qubit readout | Nature Physics | Paper | Research | 10.1038/s41567-024-02741-4 | arXiv:2310.16817 | https://arxiv.org/abs/2310.16817v1 | v1 read; arXiv title: "All-optical single-shot readout of a superconducting qubit" |
| werner-2026-fock | Werner et al. | 2026 | Electro-optic conversion of itinerant Fock states | arXiv | Preprint | Research | - | arXiv:2602.00928 | https://arxiv.org/abs/2602.00928v1 | v1, 31 January 2026, not peer-reviewed |
| sekine-2026-transduction | Sekine et al. | 2026 | Microwave-to-optical quantum transduction of photons for quantum interconnects | npj Nanophotonics | Review | Research | 10.1038/s44310-026-00130-8 | arXiv:2509.26349 | https://arxiv.org/abs/2509.26349v3 | v3 read |
| lauk-2020-transduction | Lauk et al. | 2020 | Perspectives on quantum transduction | Quantum Science and Technology | Review | Graduate | 10.1088/2058-9565/ab788a | arXiv:1910.04821 | - | - |
| lee-2012-triangle | Lee, Magniez and Santha | 2012 | Improved Quantum Query Algorithms for Triangle Finding and Associativity Testing | arXiv | Paper | Research | - | arXiv:1210.1014 | https://arxiv.org/abs/1210.1014 | - |
| lee-2023-evidence | Lee et al. | 2023 | Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry | Nature Communications | Paper | Research | 10.1038/s41467-023-37587-6 | arXiv:2208.02199 | - | arXiv title: "Is there evidence for exponential quantum advantage in quantum chemistry?" |
| legall-2014-triangle | Le Gall | 2014 | Improved Quantum Algorithm for Triangle Finding via Combinatorial Arguments | FOCS | Paper | Research | 10.1109/FOCS.2014.31 | arXiv:1407.0085 | https://arxiv.org/abs/1407.0085 | - |
| lehman-2015-mcs | Lehman, Leighton and Meyer | 2015 | Mathematics for Computer Science | MIT OpenCourseWare 6.042J | Textbook (free) | University | - | - | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ | - |
| lemos-2014-undetected | Lemos et al. | 2014 | Quantum imaging with undetected photons | Nature | Paper | Research | 10.1038/nature13586 | arXiv:1401.4318 | - | - |
| li-2019-sabre | Li, Ding and Xie | 2019 | Tackling the Qubit Mapping Problem for NISQ-Era Quantum Devices | Proceedings of the Twenty-Fourth International Conference on Architectural Support for Programming Languages and Operating Systems | Paper | Research | 10.1145/3297858.3304023 | arXiv:1809.02573 | - | - |
| lidar-2019-open | Lidar | 2019 | Lecture Notes on the Theory of Open Quantum Systems | arXiv | Lecture notes | University | - | arXiv:1902.00967 | - | - |
| lim-2026-loss | Lim | 2026 | Boson sampling is fragile to loss | arXiv | Paper | Research | - | arXiv:2611.01434 | https://arxiv.org/abs/2611.01434 | Preprint, not peer-reviewed |
| lin-2020-groundstate | Lin and Tong | 2020 | Near-optimal ground state preparation | Quantum | Paper | Research | 10.22331/q-2020-12-14-372 | arXiv:2002.12508 | https://quantum-journal.org/papers/q-2020-12-14-372/ | - |
| lin-2022-notes | Lin | 2022 | Lecture Notes on Quantum Algorithms for Scientific Computation | arXiv | Lecture notes | Graduate | - | arXiv:2201.08309 | https://arxiv.org/abs/2201.08309 | - |
| ling-2016-up3 | Ling, Sanny and Moebs | 2016 | University Physics Volume 3 | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/university-physics-volume-3 | - |
| linke-2017-architectures | Linke et al. | 2017 | Experimental comparison of two quantum computing architectures | Proceedings of the National Academy of Sciences | Paper | University | 10.1073/pnas.1618020114 | arXiv:1702.01852 | - | - |
| litinski-2019-game | Litinski | 2019 | A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery | Quantum | Paper | Graduate | 10.22331/q-2019-03-05-128 | arXiv:1808.02892 | - | - |
| liu-2018-born | Liu and Wang | 2018 | Differentiable learning of quantum circuit Born machines | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062324 | arXiv:1804.04168 | https://arxiv.org/abs/1804.04168 | - |
| liu-2021-nonlinear | Liu et al. | 2021 | Efficient quantum algorithm for dissipative nonlinear differential equations | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.2026805118 | arXiv:2011.03185 | https://arxiv.org/abs/2011.03185 | - |
| liu-2023-twinfield | Liu et al. | 2023 | Experimental Twin-Field Quantum Key Distribution over 1000 km Fiber Distance | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.210801 | arXiv:2303.15795 | - | - |
| gottesman-2004-gllp | Gottesman, Lo, Lütkenhaus and Preskill | 2004 | Security of quantum key distribution with imperfect devices | Quantum Information and Computation | Paper | Research | 10.26421/QIC4.5-1 | arXiv:quant-ph/0212066 | - | v3 p. 17 (eq. 50) |
| tomamichel-2012-finitekey | Tomamichel et al. | 2012 | Tight finite-key analysis for quantum cryptography | Nature Communications | Paper | Research | 10.1038/ncomms1631 | arXiv:1103.4130 | - | v2 pp. 3-7 |
| devetak-2005-distillation | Devetak and Winter | 2005 | Distillation of secret key and entanglement from quantum states | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.2004.1372 | arXiv:quant-ph/0306078 | - | v1 p. 2 |
| christandl-2009-postselection | Christandl, König and Renner | 2009 | Postselection technique for quantum channels with applications to quantum cryptography | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.102.020504 | arXiv:0809.3019 | - | v1 pp. 1-3 |
| ma-2005-practical | Ma et al. | 2005 | Practical decoy state for quantum key distribution | Physical Review A | Paper | Research | 10.1103/PhysRevA.72.012326 | arXiv:quant-ph/0503005 | - | v5 pp. 3, 5-7 |
| boaron-2018-distance | Boaron et al. | 2018 | Secure quantum key distribution over 421 km of optical fiber | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.190502 | arXiv:1807.03222 | - | v1 pp. 1-3 |
| li-2023-rate | Li et al. | 2023 | High-rate quantum key distribution exceeding 110 Mb s-1 | Nature Photonics | Paper | Research | 10.1038/s41566-023-01166-4 | arXiv:2307.02364 | - | v1 pp. 3, 9 |
| anssi-2024-qkd-position | ANSSI, BSI, NLNCSA and Swedish NCSA | 2024 | Position Paper on Quantum Key Distribution | BSI | Standard | University | - | - | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.pdf?__blob=publicationFile&v=4 | Dated 26 January 2024 on the BSI page; read 24 December 2026 |
| liu-2025-certified | Liu et al. | 2025 | Certified randomness using a trapped-ion quantum processor | Nature | Paper | Research | 10.1038/s41586-025-08737-1 | arXiv:2503.20498 | - | - |
| liu-2026-jiuzhang | Liu et al. | 2026 | Gaussian boson sampling with 1,024 squeezed states in 8,176 modes | Nature | Paper | Research | 10.1038/s41586-026-10523-6 | arXiv:2508.09092 | https://arxiv.org/abs/2508.09092 | arXiv title: "Robust quantum computational advantage with programmable 3050-photon Gaussian boson sampling". Keyed for the published article (journal text not read; preprint v3 read); liu-2025-jiuzhang4 keys the preprint itself |
| liu-2026-otoc-classical | Liu et al. | 2026 | An efficient classical algorithm for OTOCs in chaotic quantum dynamics | arXiv | Paper | Research | - | arXiv:2611.12773 | https://arxiv.org/abs/2611.12773 | Preprint, 9 November 2026, not peer-reviewed |
| bermejo-2026-otoc | Bermejo and Cerezo | 2026 | Coherent-core simulation of out-of-time-order correlators | arXiv | Preprint | Research | - | arXiv:2612.17283 | https://arxiv.org/abs/2612.17283v1 | Preprint, 10 December 2026, not peer-reviewed |
| wuttig-2026-otoc | Cárdenes Wuttig et al. | 2026 | Classical simulation of quantum scrambling experiments | arXiv | Preprint | Research | - | arXiv:2612.25068 | https://arxiv.org/abs/2612.25068v1 | Preprint, 15 December 2026, not peer-reviewed |
| lloyd-1996-simulation | Lloyd | 1996 | Universal Quantum Simulators | Science | Paper | Research | 10.1126/science.273.5278.1073 | - | - | No lawful free copy reached; not read from a lawful copy. Credit read from georgescu-2014-simulation, p. 2 |
| lloyd-1999-cv | Lloyd and Braunstein | 1999 | Quantum Computation over Continuous Variables | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.1784 | arXiv:quant-ph/9810082 | - | - |
| lloyd-2008-illumination | Lloyd | 2008 | Enhanced Sensitivity of Photodetection via Quantum Illumination | Science | Paper | Research | 10.1126/science.1160627 | arXiv:0803.2022 | - | - |
| lloyd-2014-qpca | Lloyd, Mohseni and Rebentrost | 2014 | Quantum principal component analysis | Nature Physics | Paper | Research | 10.1038/nphys3029 | arXiv:1307.0401 | https://arxiv.org/abs/1307.0401 | - |
| lo-1997-insecurity | Lo | 1997 | Insecurity of quantum secure computations | Physical Review A | Paper | Research | 10.1103/PhysRevA.56.1154 | arXiv:quant-ph/9611031 | - | - |
| lo-2000-rsp | Lo | 2000 | Classical-communication cost in distributed quantum-information processing: A generalization of quantum-communication complexity | Physical Review A | Paper | Research | 10.1103/PhysRevA.62.012313 | arXiv:quant-ph/9912009 | - | - |
| lo-2005-decoy | Lo, Ma and Chen | 2005 | Decoy State Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.94.230504 | arXiv:quant-ph/0411004 | - | - |
| lo-2012-mdi | Lo, Curty and Qi | 2012 | Measurement-Device-Independent Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.108.130503 | arXiv:1109.1473 | - | - |
| low-2017-qsp | Low and Chuang | 2017 | Optimal Hamiltonian Simulation by Quantum Signal Processing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.118.010501 | arXiv:1606.02685 | https://arxiv.org/abs/1606.02685 | - |
| low-2019-qubitization | Low and Chuang | 2019 | Hamiltonian Simulation by Qubitization | Quantum | Paper | Research | 10.22331/q-2019-07-12-163 | arXiv:1610.06546 | https://quantum-journal.org/papers/q-2019-07-12-163/ | - |
| lu-2022-micius | Lu et al. | 2022 | Micius quantum experiments in space | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.035001 | arXiv:2208.10236 | - | - |
| lubinski-2023-benchmarks | Lubinski et al. | 2023 | Application-Oriented Performance Benchmarks for Quantum Computing | IEEE Transactions on Quantum Engineering | Paper | Research | 10.1109/TQE.2023.3253761 | arXiv:2110.03137 | - | - |
| lucamarini-2018-twinfield | Lucamarini et al. | 2018 | Overcoming the rate–distance limit of quantum key distribution without quantum repeaters | Nature | Paper | Research | 10.1038/s41586-018-0066-6 | arXiv:1811.06826 | - | - |
| lucas-2014-ising | Lucas | 2014 | Ising formulations of many NP problems | Frontiers in Physics | Paper | Graduate | 10.3389/fphy.2014.00005 | arXiv:1302.5843 | - | - |
| ludlow-2015-clocks | Ludlow et al. | 2015 | Optical atomic clocks | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.637 | arXiv:1407.3493 | - | - |
| lutkenhaus-1999-bell | Lütkenhaus, Calsamiglia and Suominen | 1999 | Bell measurements for teleportation | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.3295 | arXiv:quant-ph/9809063 | - | - |
| lvovsky-2009-memory | Lvovsky, Sanders and Tittel | 2009 | Optical quantum memory | Nature Photonics | Review | Graduate | 10.1038/nphoton.2009.231 | arXiv:1002.4659 | - | - |
| lynn-continued-fractions | Lynn | - | Continued Fractions | Stanford Applied Cryptography notes | Lecture notes | University | - | - | https://crypto.stanford.edu/pbc/notes/contfrac/converge.html | Undated. |
| ma-2016-qrng | Ma et al. | 2016 | Quantum random number generation | npj Quantum Information | Review | University | 10.1038/npjqi.2016.21 | arXiv:1510.08957 | - | - |
| mackay-2003-itila | MacKay | 2003 | Information Theory, Inference, and Learning Algorithms | Cambridge University Press | Textbook (free) | University | - | - | https://www.inference.org.uk/mackay/itila/ | - |
| madsen-2022-borealis | Madsen et al. | 2022 | Quantum computational advantage with a programmable photonic processor | Nature | Paper | Research | 10.1038/s41586-022-04725-x | - | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=933674#page=1 | - |
| magesan-2011-rb | Magesan, Gambetta and Emerson | 2011 | Scalable and Robust Randomized Benchmarking of Quantum Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.180504 | arXiv:1009.3639 | - | arXiv title: "Robust randomized benchmarking of quantum processes" |
| magniez-2007-triangle | Magniez, Santha and Szegedy | 2007 | Quantum Algorithms for the Triangle Problem | SIAM Journal on Computing | Paper | Research | 10.1137/050643684 | arXiv:quant-ph/0310134 | https://arxiv.org/abs/quant-ph/0310134 | - |
| magniez-2011-search | Magniez et al. | 2011 | Search via Quantum Walk | SIAM Journal on Computing | Paper | Research | 10.1137/090745854 | arXiv:quant-ph/0608026 | https://arxiv.org/abs/quant-ph/0608026 | - |
| mahadev-2022-verification | Mahadev | 2022 | Classical Verification of Quantum Computations | SIAM Journal on Computing | Paper | Research | 10.1137/20M1371828 | arXiv:1804.01082 | https://arxiv.org/abs/1804.01082 | - |
| main-2025-distributed | Main et al. | 2025 | Distributed quantum computing across an optical network link | Nature | Paper | Research | 10.1038/s41586-024-08404-x | arXiv:2407.00835 | - | - |
| eisert-2000-nonlocal | Eisert, Jacobs, Papadopoulos and Plenio | 2000 | Optimal local implementation of nonlocal quantum gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.62.052317 | arXiv:quant-ph/0005101 | - | v2 p. 2 (Theorem 1) |
| chou-2018-teleported-gate | Chou et al. | 2018 | Deterministic teleportation of a quantum gate between two logical qubits | Nature | Paper | Research | 10.1038/s41586-018-0470-y | arXiv:1801.05283 | - | v1 p. 5 |
| daiss-2021-nonlocal-gate | Daiss et al. | 2021 | A quantum-logic gate between distant quantum-network modules | Science | Paper | Research | 10.1126/science.abe3150 | arXiv:2103.13095 | - | v1 pp. 1, 3 |
| nickerson-2013-noisy-network | Nickerson, Li and Benjamin | 2013 | Topological quantum computing with a very noisy network and local error rates approaching one percent | Nature Communications | Paper | Research | 10.1038/ncomms2773 | arXiv:1211.2217 | - | v1 pp. 1-4 |
| manetsch-2024-tweezer | Manetsch et al. | 2025 | A tweezer array with 6,100 highly coherent atomic qubits | Nature | Paper | Research | 10.1038/s41586-025-09641-4 | arXiv:2403.12021 | - | arXiv title: "A tweezer array with 6100 highly coherent atomic qubits" |
| manucharyan-2009-fluxonium | Manucharyan et al. | 2009 | Fluxonium: Single Cooper-Pair Circuit Free of Charge Offsets | Science | Paper | Research | 10.1126/science.1175552 | arXiv:0906.0831 | - | - |
| manzano-2020-lindblad | Manzano | 2020 | A short introduction to the Lindblad master equation | AIP Advances | Review | Graduate | 10.1063/1.5115323 | arXiv:1906.04478 | - | - |
| markov-2008-tensor | Markov and Shi | 2008 | Simulating Quantum Computation by Contracting Tensor Networks | SIAM Journal on Computing | Paper | Research | 10.1137/050644756 | arXiv:quant-ph/0511069 | - | - |
| massimo-2025-rfc9881 | Massimo et al. | 2025 | Internet X.509 Public Key Infrastructure -- Algorithm Identifiers for the Module-Lattice-Based Digital Signature Algorithm (ML-DSA) | RFC Editor | Standard | Graduate | 10.17487/RFC9881 | - | https://www.rfc-editor.org/rfc/rfc9881.html | - |
| mayers-1997-commitment | Mayers | 1997 | Unconditionally Secure Quantum Bit Commitment is Impossible | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.3414 | arXiv:quant-ph/9605044 | - | - |
| mayers-2003-selftesting | Mayers and Yao | 2003 | Self testing quantum apparatus | arXiv | Paper | Research | - | arXiv:quant-ph/0307205 | - | - |
| mcardle-2020-chemistry | McArdle et al. | 2020 | Quantum computational chemistry | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015003 | arXiv:1808.10402 | https://arxiv.org/abs/1808.10402 | - |
| mccaskey-2021-mlir | McCaskey and Nguyen | 2021 | A MLIR Dialect for Quantum Assembly Languages | arXiv | Paper | Research | - | arXiv:2101.11365 | - | - |
| mcclean-2017-hierarchy | McClean et al. | 2017 | Hybrid quantum-classical hierarchy for mitigation of decoherence and determination of excited states | Physical Review A | Paper | Research | 10.1103/PhysRevA.95.042308 | arXiv:1603.05681 | https://arxiv.org/abs/1603.05681 | - |
| mcewen-2021-cosmic | McEwen et al. | 2021 | Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits | Nature Physics | Paper | Research | 10.1038/s41567-021-01432-8 | arXiv:2104.05219 | - | - |
| mcewen-2024-gap | McEwen et al. | 2024 | Resisting High-Energy Impact Events through Gap Engineering in Superconducting Qubit Arrays | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.133.240601 | arXiv:2402.15644 | - | - |
| harrington-2025-cosmic | Harrington et al. | 2025 | Synchronous detection of cosmic rays and correlated errors in superconducting qubit arrays | Nature Communications | Paper | Research | 10.1038/s41467-025-61385-x | arXiv:2402.03208 | - | - |
| kurilovich-2026-bursts | Kurilovich et al. | 2026 | Correlated Phase Error Bursts in a Gap-Engineered Superconducting Qubit Array | Physical Review X | Paper | Research | 10.1103/1bl4-b2f7 | arXiv:2506.18228 | - | - |
| mcgrew-2019-rfc8554 | McGrew, Curcio and Fluhrer | 2019 | Leighton-Micali Hash-Based Signatures | RFC Editor | Standard | Graduate | 10.17487/RFC8554 | - | https://www.rfc-editor.org/rfc/rfc8554.html | - |
| mckay-2023-layer | McKay et al. | 2023 | Benchmarking Quantum Processor Performance at Scale | arXiv | Paper | Research | - | arXiv:2311.05933 | - | - |
| mi-2021-scrambling | Mi et al. | 2021 | Information scrambling in quantum circuits | Science | Paper | Research | 10.1126/science.abg5029 | arXiv:2101.08870 | https://arxiv.org/abs/2101.08870 | arXiv title: "Information Scrambling in Computationally Complex Quantum Circuits" |
| miao-2023-leakage | Miao et al. | 2023 | Overcoming leakage in quantum error correction | Nature Physics | Paper | Research | 10.1038/s41567-023-02226-w | arXiv:2211.04728 | - | - |
| mirrahimi-2014-cat | Mirrahimi et al. | 2014 | Dynamically protected cat-qubits: a new paradigm for universal quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/4/045014 | arXiv:1312.2017 | - | - |
| mitarai-2018-learning | Mitarai et al. | 2018 | Quantum circuit learning | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.032309 | arXiv:1803.00745 | https://arxiv.org/abs/1803.00745 | - |
| mitarai-2021-cutting | Mitarai and Fujii | 2021 | Constructing a virtual two-qubit gate by sampling single-qubit operations | New Journal of Physics | Paper | Research | 10.1088/1367-2630/abd7bc | arXiv:1909.07534 | - | - |
| modi-2012-discord | Modi et al. | 2012 | The classical-quantum boundary for correlations: Discord and related measures | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.84.1655 | arXiv:1112.6238 | - | - |
| monroe-2014-modular | Monroe et al. | 2014 | Large-scale modular quantum-computer architecture with atomic memory and photonic interconnects | Physical Review A | Paper | Research | 10.1103/PhysRevA.89.022317 | arXiv:1208.0391 | - | - |
| gold-2021-separate-dies | Gold et al. | 2021 | Entanglement across separate silicon dies in a modular superconducting qubit device | npj Quantum Information | Paper | Research | 10.1038/s41534-021-00484-1 | arXiv:2102.13293 | https://arxiv.org/abs/2102.13293v2 | - |
| magnard-2020-cryo-link | Magnard et al. | 2020 | Microwave quantum link between superconducting circuits housed in spatially separated cryogenic systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.260502 | arXiv:2008.01642 | https://arxiv.org/abs/2008.01642v1 | - |
| niu-2023-interconnects | Niu et al. | 2023 | Low-loss interconnects for modular superconducting quantum processors | Nature Electronics | Paper | Research | 10.1038/s41928-023-00925-z | arXiv:2302.02751 | https://arxiv.org/abs/2302.02751v1 | - |
| krutyanskiy-2023-230m | Krutyanskiy et al. | 2023 | Entanglement of trapped-ion qubits separated by 230 meters | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.050803 | arXiv:2208.14907 | https://arxiv.org/abs/2208.14907v1 | - |
| oreilly-2024-cooled | O’Reilly et al. | 2024 | Fast photon-mediated entanglement of continuously cooled trapped ions for quantum networking | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.133.090802 | arXiv:2404.16167 | https://arxiv.org/abs/2404.16167v3 | - |
| saha-2025-time-bin | Saha et al. | 2025 | High-fidelity remote entanglement of trapped atoms mediated by time-bin photons | Nature Communications | Paper | Research | 10.1038/s41467-025-57557-4 | arXiv:2406.01761 | https://arxiv.org/abs/2406.01761v1 | - |
| ramette-2024-noisy-links | Ramette et al. | 2024 | Fault-tolerant connection of error-corrected qubits with noisy links | npj Quantum Information | Paper | Research | 10.1038/s41534-024-00855-4 | arXiv:2302.01296 | https://arxiv.org/abs/2302.01296v1 | - |
| montanaro-2015-montecarlo | Montanaro | 2015 | Quantum speedup of Monte Carlo methods | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2015.0301 | arXiv:1504.06987 | https://arxiv.org/abs/1504.06987 | - |
| montanaro-2020-branch-bound | Montanaro | 2020 | Quantum speedup of branch-and-bound algorithms | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.2.013056 | arXiv:1906.10375 | https://arxiv.org/abs/1906.10375 | - |
| moody-2026-ir8547 | Moody et al. | 2026 | Transition to Post-Quantum Cryptography Standards | National Institute of Standards and Technology | Standard | University | 10.6028/NIST.IR.8547 | - | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | - |
| moore-2005-multiregister | Moore and Russell | 2005 | Tight Results on Multiregister Fourier Sampling: Quantum Measurements for Graph Isomorphism Require Entanglement | arXiv | Paper | Research | - | arXiv:quant-ph/0511149 | https://arxiv.org/abs/quant-ph/0511149 | - |
| moore-2005-strong-fourier | Moore, Russell and Schulman | 2005 | The Symmetric Group Defies Strong Fourier Sampling: Part I | arXiv | Paper | Research | - | arXiv:quant-ph/0501056 | https://arxiv.org/abs/quant-ph/0501056 | - |
| morvan-2024-rcs | Morvan et al. | 2024 | Phase transitions in random circuit sampling | Nature | Paper | Research | 10.1038/s41586-024-07998-6 | arXiv:2304.11119 | - | - |
| motta-2020-qite | Motta et al. | 2019 | Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution | Nature Physics | Paper | Research | 10.1038/s41567-019-0704-4 | arXiv:1901.07653 | https://arxiv.org/abs/1901.07653 | - |
| mottonen-2005-uniformly | Mottonen et al. | 2004 | Transformation of quantum states using uniformly controlled rotations | arXiv | Paper | Research | - | arXiv:quant-ph/0407010 | https://arxiv.org/abs/quant-ph/0407010 | - |
| murta-2020-conference | Murta et al. | 2020 | Quantum Conference Key Agreement: A Review | Advanced Quantum Technologies | Review | Graduate | 10.1002/qute.202000025 | arXiv:2003.10186 | - | - |
| myrvold-2022-issues | Myrvold | 2022 | Philosophical Issues in Quantum Theory | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-issues/ | - |
| myrvold-2024-bell | Myrvold, Genovese and Shimony | 2024 | Bell's Theorem | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/bell-theorem/ | - |
| nadlinger-2022-diqkd | Nadlinger et al. | 2022 | Experimental quantum key distribution certified by Bell's theorem | Nature | Paper | Research | 10.1038/s41586-022-04941-5 | arXiv:2109.14600 | - | - |
| nam-2018-optimization | Nam et al. | 2018 | Automated optimization of large quantum circuits with continuous parameters | npj Quantum Information | Paper | Research | 10.1038/s41534-018-0072-4 | arXiv:1710.07345 | - | - |
| nation-2021-readout | Nation et al. | 2021 | Scalable Mitigation of Measurement Errors on Quantum Computers | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.040326 | arXiv:2108.12518 | - | - |
| nayak-1999-rac | Nayak | 1999 | Optimal lower bounds for quantum automata and random access codes | 40th Annual Symposium on Foundations of Computer Science (Cat. No.99CB37039) | Paper | Research | 10.1109/SFFCS.1999.814608 | arXiv:quant-ph/9904093 | - | - |
| nayak-2008-anyons | Nayak et al. | 2008 | Non-Abelian anyons and topological quantum computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.80.1083 | arXiv:0707.1889 | - | - |
| mq-2025-parity | Microsoft Azure Quantum | 2025 | Interferometric single-shot parity measurement in InAs-Al hybrid devices | Nature | Paper | Research | 10.1038/s41586-024-08445-2 | arXiv:2401.09549 | https://arxiv.org/abs/2401.09549v4 | Preprint v4 read, not the journal text |
| mq-2025-roadmap | Microsoft Quantum | 2025 | Roadmap to fault tolerant quantum computation using topological qubit arrays | arXiv | Preprint | Research | - | arXiv:2502.12252 | https://arxiv.org/abs/2502.12252v3 | v3; a plan |
| mq-2025-xz | Microsoft Quantum | 2025 | Distinct Lifetimes for X and Z Loop Measurements in a Majorana Tetron Device | arXiv | Preprint | Research | - | arXiv:2507.08795 | https://arxiv.org/abs/2507.08795v2 | v2 |
| mq-2026-lead | Microsoft Quantum | 2026 | 20 Second Parity Lifetime in an InAs-Pb Tetron Device | arXiv | Preprint | Research | - | arXiv:2606.03884 | https://arxiv.org/abs/2606.03884v2 | v2 |
| legg-2025-parity-comment | Legg | 2025 | Comment on "Interferometric single-shot parity measurement in InAs-Al hybrid devices", Microsoft Quantum, Nature 638, 651-655 (2025) | arXiv | Preprint | Research | - | arXiv:2503.08944 | https://arxiv.org/abs/2503.08944v1 | v1 |
| legg-2025-tgp-comment | Legg | 2025 | Comment on "InAs-Al hybrid devices passing the topological gap protocol", Microsoft Quantum, Phys. Rev. B 107, 245423 (2023) | arXiv | Preprint | Research | - | arXiv:2502.19560 | https://arxiv.org/abs/2502.19560v2 | v2, 21 October 2026 |
| mq-2025-response | Microsoft Quantum | 2025 | Response to recent comments on Phys. Rev. B 107, 245423 (2023) and Subsection S4.3 of the Supp. Info. for Nature 638, 651-655 (2025) | arXiv | Preprint | Research | - | arXiv:2504.13240 | https://arxiv.org/abs/2504.13240v1 | v1 |
| stanescu-2026-tetron | Stanescu and Tewari | 2026 | Proposing one-sided tetrons as topological qubits for Majorana-based quantum computation | arXiv | Preprint | Research | - | arXiv:2610.07169 | https://arxiv.org/abs/2610.07169v1 | v1 |
| legg-2026-gap | Legg | 2026 | On the robustness of topological gap detection via transport | Nature | Paper | Research | 10.1038/s41586-026-10567-8 | - | - | Record read; text not read |
| mq-2026-gap-reply | Microsoft Azure Quantum | 2026 | Reply to: On the robustness of topological gap detection via transport | Nature | Paper | Research | 10.1038/s41586-026-10568-7 | - | - | Record read; text not read |
| mq-2023-tgp | Aghaee et al. | 2023 | InAs-Al hybrid devices passing the topological gap protocol | Physical Review B | Paper | Research | 10.1103/PhysRevB.107.245423 | - | - | Record read, correction dated 29 March 2024; text not read |
| zhang-2020-cvqkd | Zhang et al. | 2020 | Long-Distance Continuous-Variable Quantum Key Distribution over 202.81 km of Fiber | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.010502 | arXiv:2001.02555 | https://arxiv.org/abs/2001.02555v2 | Laboratory experiment; finite-size rate 6.214 bit/s |
| zhang-2021-retraction | Zhang et al. | 2021 | Retraction Note: Quantized Majorana conductance | Nature | Paper | Research | 10.1038/s41586-021-03373-x | - | - | Record read; text not read |
| mq-2025-announcement | Nayak | 2025 | Microsoft unveils Majorana 1, the world's first quantum processor powered by topological qubits | Microsoft Azure Quantum Blog | Vendor blog | Intro | - | - | https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/ | Vendor claim; 19 February 2025; read 24 December 2026 |
| ms-2025-majorana1 | Microsoft | 2025 | Microsoft's Majorana 1 chip carves new path for quantum computing | Microsoft Source | Vendor release | Intro | - | - | https://news.microsoft.com/source/features/innovation/microsofts-majorana-1-chip-carves-new-path-for-quantum-computing/ | Vendor claim; 19 February 2025; read 24 December 2026 |
| ms-2026-majorana2 | Microsoft | 2026 | Majorana 2, made more reliable with Microsoft Discovery agentic AI | Microsoft Source | Vendor release | Intro | - | - | https://news.microsoft.com/source/features/innovation/majorana-2-microsoft-discovery-agentic-ai | Vendor claim; 2 June 2026; read 24 December 2026 |
| nakamura-2020-braiding | Nakamura et al. | 2020 | Direct observation of anyonic braiding statistics | Nature Physics | Paper | Research | 10.1038/s41567-020-1019-1 | arXiv:2006.14115 | - | - |
| bartolomei-2020-collisions | Bartolomei et al. | 2020 | Fractional statistics in anyon collisions | Science | Paper | Research | 10.1126/science.aaz5601 | arXiv:2006.13157 | - | - |
| andersen-2023-braiding | Google Quantum AI and Collaborators | 2023 | Non-Abelian braiding of graph vertices in a superconducting processor | Nature | Paper | Research | 10.1038/s41586-023-05954-4 | arXiv:2210.10255 | - | - |
| iqbal-2024-nonabelian | Iqbal et al. | 2024 | Non-Abelian topological order and anyons on a trapped-ion processor | Nature | Paper | Research | 10.1038/s41586-023-06934-4 | arXiv:2305.03766 | - | - |
| iqbal-2024-feedforward | Iqbal et al. | 2024 | Topological order from measurements and feed-forward on a trapped ion quantum computer | Communications Physics | Paper | Research | 10.1038/s42005-024-01698-3 | arXiv:2302.01917 | https://arxiv.org/abs/2302.01917v3 | Toric code state on 16 qubits |
| atom-2026-toric | Atom Computing and collaborators | 2026 | Quantum error correction with the toric code | arXiv | Paper | Research | - | arXiv:2606.04079 | https://arxiv.org/abs/2606.04079v1 | Preprint; neutral atoms |
| nielsen-2004-ssa | Nielsen and Petz | 2004 | A simple proof of the strong subadditivity inequality | arXiv | Paper | Graduate | - | arXiv:quant-ph/0408130 | - | - |
| nielsen-2021-gst | Nielsen et al. | 2021 | Gate Set Tomography | Quantum | Review | Graduate | 10.22331/q-2021-10-05-557 | arXiv:2009.07301 | https://quantum-journal.org/papers/q-2021-10-05-557/ | - |
| nist-2024-fips203 | National Institute of Standards and Technology (US) | 2024 | Module-lattice-based key-encapsulation mechanism standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.203 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf | - |
| nist-2024-fips204 | National Institute of Standards and Technology (US) | 2024 | Module-lattice-based digital signature standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.204 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf | - |
| nist-2024-fips205 | National Institute of Standards and Technology (US) | 2024 | Stateless hash-based digital signature standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.205 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf | - |
| obrien-2007-optical | O'Brien | 2007 | Optical Quantum Computing | Science | Review | University | 10.1126/science.1142892 | arXiv:0803.1554 | - | - |
| ocw-2008-entropy | Penfield and Lloyd | 2008 | Information and Entropy (6.050J), course notes | MIT OpenCourseWare | Course | Intro | - | - | https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/ | - |
| oh-2024-gbs | Oh et al. | 2024 | Classical algorithm for simulating experimental Gaussian boson sampling | Nature Physics | Paper | Research | 10.1038/s41567-024-02535-8 | arXiv:2306.03709 | https://arxiv.org/abs/2306.03709 | - |
| ollivier-2001-discord | Ollivier and Zurek | 2001 | Quantum Discord: A Measure of the Quantumness of Correlations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.017901 | arXiv:quant-ph/0105072 | - | arXiv title: "Introducing Quantum Discord" |
| openqasm-3-spec | OpenQASM contributors | 2022 | OpenQASM 3.0 Specification: Gates | OpenQASM | Standard | University | - | - | https://openqasm.com/versions/3.0/language/gates.html | - |
| openqasm-31-spec | OpenQASM contributors | 2024 | OpenQASM 3.1 Specification: Gates | OpenQASM | Standard | University | - | - | https://openqasm.com/versions/3.1/language/gates.html | - |
| pan-2022-sycamore | Pan, Chen and Zhang | 2022 | Solving the Sampling Problem of the Sycamore Quantum Circuits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.129.090502 | arXiv:2111.03011 | https://arxiv.org/abs/2111.03011 | - |
| huang-2020-sycamore | Huang et al. | 2020 | Classical Simulation of Quantum Supremacy Circuits | arXiv | Preprint | Research | - | arXiv:2005.06787 | https://arxiv.org/abs/2005.06787v1 | - |
| pan-2021-sycamore | Pan and Zhang | 2021 | Simulating the Sycamore quantum supremacy circuits | arXiv | Preprint | Research | - | arXiv:2103.03074 | https://arxiv.org/abs/2103.03074v1 | - |
| liu-2021-sunway | Liu et al. | 2021 | Closing the "Quantum Supremacy" Gap: Achieving Real-Time Simulation of a Random Quantum Circuit Using a New Sunway Supercomputer | SC21 | Paper | Research | 10.1145/3458817.3487399 | arXiv:2110.14502 | https://arxiv.org/abs/2110.14502v2 | - |
| fu-2024-energetic | Fu et al. | 2024 | Achieving Energetic Superiority Through System-Level Quantum Circuit Simulation | arXiv | Preprint | Research | - | arXiv:2407.00769 | https://arxiv.org/abs/2407.00769v1 | - |
| pant-2019-routing | Pant et al. | 2019 | Routing entanglement in the quantum internet | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0139-x | arXiv:1708.07142 | - | - |
| patel-2026-joint | Patel | 2026 | Optimal Joint Lower Bound for Sparse Quantum Linear System Solvers | arXiv | Preprint | Research | - | arXiv:2609.22445 | https://arxiv.org/abs/2609.22445 | First posted 18 September 2026, v2 16 November 2026; Theorem 1, p. 5 |
| pati-2000-deleting | Kumar Pati and Braunstein | 2000 | Impossibility of deleting an unknown quantum state | Nature | Paper | Research | 10.1038/35004532 | arXiv:quant-ph/9911090 | - | - |
| pednault-2019-sycamore | Pednault et al. | 2019 | Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits | arXiv | Paper | Research | - | arXiv:1910.09534 | - | - |
| peng-2020-cutting | Peng et al. | 2020 | Simulating Large Quantum Circuits on a Small Quantum Computer | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.150504 | arXiv:1904.00102 | - | - |
| pennylane-docs | Xanadu | - | PennyLane documentation | Official docs | Docs | Intro | - | - | https://docs.pennylane.ai | - |
| peres-1996-separability | Peres | 1996 | Separability Criterion for Density Matrices | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.1413 | arXiv:quant-ph/9604005 | - | - |
| pezze-2018-metrology | Pezzè et al. | 2018 | Quantum metrology with nonclassical states of atomic ensembles | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.035005 | arXiv:1609.01609 | - | - |
| kitagawa-1993-squeezed | Kitagawa and Ueda | 1993 | Squeezed spin states | Physical Review A | Paper | Research | 10.1103/PhysRevA.47.5138 | - | https://ir.library.osaka-u.ac.jp/repo/ouka/all/77656/PhysRevA_47_06_005138.pdf | University repository copy |
| schnabel-2017-squeezed | Schnabel | 2017 | Squeezed states of light and their applications in laser interferometers | Physics Reports | Review | Graduate | 10.1016/j.physrep.2017.04.001 | arXiv:1611.03986 | - | - |
| ganapathy-2023-squeezing | Ganapathy et al. | 2023 | Broadband Quantum Enhancement of the LIGO Detectors with Frequency-Dependent Squeezing | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041021 | - | https://par.nsf.gov/servlets/purl/10557007 | Public repository copy |
| lsc-2011-geo600 | LIGO Scientific Collaboration | 2011 | A gravitational wave observatory operating beyond the quantum shot-noise limit | Nature Physics | Paper | Research | 10.1038/nphys2083 | arXiv:1109.2295 | - | - |
| pedrozo-2020-clock | Pedrozo-Peñafiel et al. | 2020 | Entanglement on an optical atomic-clock transition | Nature | Paper | Research | 10.1038/s41586-020-3006-1 | arXiv:2006.07501 | - | arXiv title: "Entanglement-Enhanced Optical Atomic Clock" |
| caves-1981-noise | Caves | 1981 | Quantum-mechanical noise in an interferometer | Physical Review D | Paper | Research | 10.1103/PhysRevD.23.1693 | - | - | No free copy found |
| pino-2021-qccd | Pino et al. | 2021 | Demonstration of the trapped-ion quantum CCD computer architecture | Nature | Paper | Research | 10.1038/s41586-021-03318-4 | arXiv:2003.01293 | - | - |
| kielpinski-2002-qccd | Kielpinski, Monroe and Wineland | 2002 | Architecture for a large-scale ion-trap quantum computer | Nature | Paper | Research | 10.1038/nature00784 | - | https://tf.nist.gov/general/pdf/1566.pdf | NIST copy, read 24 December 2026 |
| rowe-2002-transport | Rowe et al. | 2002 | Transport of quantum states and separation of ions in a dual rf ion trap | Quantum Information and Computation | Paper | Research | - | arXiv:quant-ph/0205094 | https://arxiv.org/abs/quant-ph/0205094v1 | v1 |
| sterk-2022-shuttling | Sterk et al. | 2022 | Closed-loop optimization of fast trapped-ion shuttling with sub-quanta excitation | npj Quantum Information | Paper | Research | 10.1038/s41534-022-00579-3 | arXiv:2201.07358 | https://arxiv.org/abs/2201.07358v1 | - |
| burton-2023-junction | Burton et al. | 2023 | Transport of multispecies ion crystals through a junction in a radio-frequency Paul trap | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.173202 | arXiv:2206.11888 | https://arxiv.org/abs/2206.11888v1 | v1 read |
| akhtar-2023-link | Akhtar et al. | 2023 | A high-fidelity quantum matter-link between ion-trap microchip modules | Nature Communications | Paper | Research | 10.1038/s41467-022-35285-3 | arXiv:2203.14062 | https://arxiv.org/abs/2203.14062v3 | v3 read |
| delaney-2024-grid | Delaney et al. | 2024 | Scalable multispecies ion transport in a grid-based surface-electrode trap | Physical Review X | Paper | Research | 10.1103/PhysRevX.14.041028 | arXiv:2403.00756 | https://arxiv.org/abs/2403.00756v2 | v2 read |
| quantinuum-2026-helios-sheet | Quantinuum | 2026 | Quantinuum Helios product data sheet | Quantinuum | Vendor release | Intro | - | - | https://docs.quantinuum.com/systems/data_sheets/Quantinuum%20Helios%20Product%20Data%20Sheet.pdf | Vendor claim; version 1.2, 9 June 2026; read 24 December 2026 |
| takeoka-2014-tradeoff | Takeoka, Guha and Wilde | 2014 | Fundamental rate-loss tradeoff for optical quantum key distribution | Nature Communications | Paper | Research | 10.1038/ncomms6235 | arXiv:1504.06390 | https://arxiv.org/abs/1504.06390v1 | arXiv v1 read |
| wilde-2017-private-converse | Wilde, Tomamichel and Berta | 2017 | Converse bounds for private communication over quantum channels | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2017.2648825 | arXiv:1602.08898 | https://arxiv.org/abs/1602.08898v3 | arXiv v3 read |
| pirandola-2017-repeater-chains | Pirandola | 2017 | Capacities of repeater-assisted quantum communications | arXiv | Preprint | Research | - | arXiv:1601.00966 | https://arxiv.org/abs/1601.00966v4 | arXiv v4 read; first posted 2016. Journal version: "End-to-end capacities of a quantum communication network", Communications Physics, 2019, DOI 10.1038/s42005-019-0147-3 (record only, text not read) |
| pirandola-2017-limits | Pirandola et al. | 2017 | Fundamental limits of repeaterless quantum communications | Nature Communications | Paper | Research | 10.1038/ncomms15043 | arXiv:1510.08863 | - | - |
| petrovich-2025-hollow | Petrovich et al. | 2025 | Broadband optical fibre with an attenuation lower than 0.1 decibel per kilometre | Nature Photonics | Paper | Research | 10.1038/s41566-025-01747-5 | arXiv:2503.21467 | - | arXiv title: "First broadband optical fibre with an attenuation lower than 0.1 decibel per kilometre" |
| ralph-2008-noiseless | Ralph and Lund | 2008 | Nondeterministic noiseless linear amplification of quantum systems | arXiv | Paper | Research | - | arXiv:0809.0326 | - | - |
| xiang-2010-noiseless | Xiang et al. | 2010 | Heralded noiseless linear amplification and distillation of entanglement | Nature Photonics | Paper | Research | 10.1038/nphoton.2010.35 | arXiv:0907.3638 | - | arXiv title: "Noiseless Linear Amplification and Distillation of Entanglement" |
| pirandola-2018-teleportation-simulation | Pirandola, Laurenza and Braunstein | 2018 | Teleportation simulation of bosonic Gaussian channels: strong and uniform convergence | The European Physical Journal D | Paper | Research | 10.1140/epjd/e2018-90253-1 | arXiv:1712.01615v5 | https://arxiv.org/abs/1712.01615v5 | Sections III–IV and VI.B: strong/bounded-uniform simulation and adaptive peeling; proof follow-up #486, no learner pick. |
| bennett-1992-bbm | Bennett, Brassard and Mermin | 1992 | Quantum cryptography without Bell's theorem | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.68.557 | - | - | Paid; body not read. The protocol is cited from pirandola-2020-advances |
| koashi-2003-uncharacterized | Koashi and Preskill | 2003 | Secure quantum key distribution with an uncharacterized source | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.90.057902 | arXiv:quant-ph/0208155 | https://arxiv.org/abs/quant-ph/0208155v2 | arXiv v2 read |
| lecaron-2026-deployed | Lecaron et al. | 2026 | Deployed quantum key distribution network: further, longer and more users | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/aea928 | arXiv:2511.02578 | https://arxiv.org/abs/2511.02578v2 | arXiv v2 read, not the journal version |
| vyvlecka-2026-bbm92 | Vyvlecka et al. | 2026 | Deployed entanglement-based BBM92 quantum key distribution using frequency-converted photons emitted by a quantum dot | arXiv | Preprint | Research | - | arXiv:2610.37268 | https://arxiv.org/abs/2610.37268v1 | Preprint |
| pirandola-2020-advances | Pirandola et al. | 2020 | Advances in quantum cryptography | Advances in Optics and Photonics | Review | Graduate | 10.1364/AOP.361502 | arXiv:1906.01645 | - | - |
| pironio-2010-random | Pironio et al. | 2010 | Random numbers certified by Bell’s theorem | Nature | Paper | Research | 10.1038/nature09008 | arXiv:0911.3427 | - | - |
| plenio-2005-measures | Plenio and Virmani | 2005 | An introduction to entanglement measures | arXiv | Review | Graduate | - | arXiv:quant-ph/0504163 | - | - |
| pompili-2022-stack | Pompili et al. | 2022 | Experimental demonstration of entanglement delivery using a quantum network stack | npj Quantum Information | Paper | Research | 10.1038/s41534-022-00631-2 | arXiv:2111.11332 | - | - |
| pirker-2019-stack | Pirker and Dür | 2019 | A quantum network stack and protocols for reliable entanglement-based networks | New Journal of Physics | Paper | Research | 10.1088/1367-2630/ab05f7 | arXiv:1810.03556 | - | v1 p. 7 |
| kozlowski-2020-protocol | Kozlowski, Dahlberg and Wehner | 2020 | Designing a quantum network protocol | Proceedings of the 16th International Conference on emerging Networking EXperiments and Technologies | Paper | Research | 10.1145/3386367.3431293 | arXiv:2010.02575 | - | v1 pp. 6-7 |
| delledonne-2025-qnodeos | Delle Donne et al. | 2025 | An operating system for executing applications on quantum network nodes | Nature | Paper | Research | 10.1038/s41586-025-08704-w | arXiv:2407.18306 | - | v1 p. 1 (preprint) |
| portmann-2022-security | Portmann and Renner | 2022 | Security in quantum cryptography | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.025008 | arXiv:2102.00021 | - | - |
| preskill-2012-crossroads | Preskill | 2012 | Quantum computing and the entanglement frontier | arXiv | Paper | University | - | arXiv:1203.5813 | - | - |
| preskill-2016-shannon | Preskill | 2016 | Quantum Shannon Theory | arXiv | Lecture notes | Graduate | - | arXiv:1604.07450 | - | - |
| preskill-2018-qft | Preskill | 2018 | Simulating quantum field theory with a quantum computer | arXiv (LATTICE2018) | Paper | Research | - | arXiv:1811.10085 | https://arxiv.org/abs/1811.10085 | Section 4.4 discusses limits of rigorous continuum error estimates. |
| preskill-2021-forty | Preskill | 2021 | Quantum computing 40 years later | arXiv | Review | Intro | - | arXiv:2106.10522 | - | - |
| preskill-nisq | Preskill | 2018 | Quantum Computing in the NISQ era and beyond | Quantum | Paper | University | 10.22331/q-2018-08-06-79 | arXiv:1801.00862 | - | - |
| primaatmaja-2023-diqkd | Primaatmaja et al. | 2023 | Security of device-independent quantum key distribution protocols: a review | Quantum | Review | Graduate | 10.22331/q-2023-03-02-932 | arXiv:2206.04960 | https://quantum-journal.org/papers/q-2023-03-02-932/ | - |
| proctor-2018-networked | Proctor, Knott and Dunningham | 2018 | Multiparameter Estimation in Networked Quantum Sensors | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.080501 | arXiv:1702.04271 | - | arXiv title: "Networked quantum sensing" |
| proctor-2024-benchmarking | Proctor et al. | 2024 | Benchmarking quantum computers | arXiv | Review | Research | - | arXiv:2407.08828 | - | - |
| qdk-docs | Microsoft | - | Azure Quantum and Quantum Development Kit documentation | Official docs | Docs | Intro | - | - | https://learn.microsoft.com/azure/quantum/ | - |
| powershell-environment-variables | Microsoft | - | about_Environment_Variables | Official docs | Docs | Intro | - | - | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables | Read 24 December 2026 |
| qdk-source-1-35-0 | Microsoft | - | Microsoft Quantum Development Kit 1.35.0 source code | GitHub | Docs | University | - | - | https://github.com/microsoft/qdk/tree/v1.35.0 | Read 24 December 2026 |
| svore-2018-qsharp | Svore et al. | 2018 | Q#: Enabling scalable quantum computing and development with a high-level domain-specific language | arXiv | Docs | University | - | - | https://arxiv.org/pdf/1803.00652v1 | Read 24 December 2026 |
| qiskit-docs | IBM Quantum | - | Qiskit documentation | Official docs | Docs | Intro | - | - | https://quantum.cloud.ibm.com/docs | - |
| cuquantum-docs | NVIDIA | - | cuQuantum documentation | Official docs | Docs | University | - | - | https://docs.nvidia.com/cuda/cuquantum/latest/custatevec/index.html | read 2026-12-24, version 26.12.0 |
| qiskit-source-2-6-3 | Qiskit developers | - | Qiskit 2.6.3 source code | GitHub | Docs | University | - | - | https://github.com/Qiskit/qiskit/tree/2.6.3 | Public source code; read 24 December 2026 |
| qsim-docs | Google Quantum AI | - | qsim documentation | Official docs | Docs | University | - | - | https://quantumai.google/qsim | - |
| pennylane-source-0-45-1 | PennyLane developers | - | PennyLane 0.45.1 source code | GitHub | Docs | University | - | - | https://github.com/PennyLaneAI/pennylane/tree/v0.45.1 | Read 24 December 2026 |
| qualtran-docs | Google Quantum AI | - | Qualtran documentation | Official docs | Docs | University | - | - | https://quantumai.google/qualtran | - |
| quek-2024-limits | Quek et al. | 2024 | Exponentially tighter bounds on limitations of quantum error mitigation | Nature Physics | Paper | Research | 10.1038/s41567-024-02536-7 | arXiv:2210.11505 | - | - |
| quetschlich-2023-mqtbench | Quetschlich, Burgholzer and Wille | 2023 | MQT Bench: Benchmarking Software and Design Automation Tools for Quantum Computing | Quantum | Paper | Research | 10.22331/q-2023-07-20-1062 | arXiv:2204.13719 | - | - |
| ragavan-2024-factoring | Ragavan and Vaikuntanathan | 2024 | Space-Efficient and Noise-Robust Quantum Factoring | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-031-68391-6_4 | arXiv:2310.00899 | https://arxiv.org/abs/2310.00899 | - |
| raussendorf-2001-oneway | Raussendorf and Briegel | 2001 | A One-Way Quantum Computer | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.86.5188 | arXiv:quant-ph/0010033 | - | arXiv title: "Quantum computing via measurements only" |
| regev-2025-factoring | Regev | 2025 | An Efficient Quantum Factoring Algorithm | Journal of the ACM | Paper | Research | 10.1145/3708471 | arXiv:2308.06572 | https://arxiv.org/abs/2308.06572 | - |
| ekera-2024-comparison | Ekerå and Gärtner | 2024 | A high-level comparison of state-of-the-art quantum algorithms for breaking asymmetric cryptography | arXiv | Preprint | Research | - | arXiv:2405.14381 | https://arxiv.org/abs/2405.14381v1 | v1 read 25 December 2026, abstract and Section 5 (PDF p. 19) |
| kahanamoku-2025-pebbling | Kahanamoku-Meyer, Ragavan and Van Kirk | 2025 | Parallel Spooky Pebbling Makes Regev Factoring More Practical | arXiv | Preprint | Research | - | arXiv:2510.08432 | https://arxiv.org/abs/2510.08432v3 | v3 of 3 July 2026 read 25 December 2026, abstract |
| vankirk-2026-streaming | Van Kirk and Gidney | 2026 | Streaming Regev's Quantum Factoring Algorithm | arXiv | Preprint | Research | - | arXiv:2610.06733 | https://arxiv.org/abs/2610.06733v1 | v1 of 5 October 2026 read 25 December 2026, abstract; not peer-reviewed |
| reiher-2017-femoco | Reiher et al. | 2017 | Elucidating reaction mechanisms on quantum computers | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.1619152114 | arXiv:1605.03590 | https://arxiv.org/abs/1605.03590 | - |
| roetteler-2017-ecc | Roetteler et al. | 2017 | Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-319-70697-9_9 | arXiv:1706.06752 | - | - |
| ross-2014-synthesis | Ross and Selinger | 2014 | Optimal ancilla-free Clifford+T approximation of z-rotations | arXiv | Paper | Research | - | arXiv:1403.2975 | - | - |
| kliuchnikov-2012-exact | Kliuchnikov, Maslov and Mosca | 2012 | Fast and efficient exact synthesis of single qubit unitaries generated by Clifford and T gates | arXiv | Paper | Research | - | arXiv:1206.5236 | - | - |
| giles-2012-exact | Giles and Selinger | 2012 | Exact synthesis of multiqubit Clifford+T circuits | arXiv | Paper | Research | - | arXiv:1212.0506 | - | - |
| giles-2013-normal-form | Giles and Selinger | 2013 | Remarks on Matsumoto and Amano's normal form for single-qubit Clifford+T operators | arXiv | Paper | Research | - | arXiv:1312.6584 | - | - |
| gosset-2013-tcount | Gosset et al. | 2013 | An algorithm for the T-count | arXiv | Paper | Research | - | arXiv:1308.4134 | - | - |
| jones-2012-toffoli | Jones | 2012 | Novel constructions for the fault-tolerant Toffoli gate | arXiv | Paper | Research | - | arXiv:1212.5069 | - | - |
| howard-2017-robustness | Howard and Campbell | 2017 | Application of a resource theory for magic states to fault-tolerant quantum computing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.118.090501 | arXiv:1609.07488 | - | - |
| kliuchnikov-2022-shorter | Kliuchnikov et al. | 2022 | Shorter quantum circuits via single-qubit gate approximation | arXiv | Paper | Research | - | arXiv:2203.10064 | - | - |
| bocharov-2014-rus | Bocharov, Roetteler and Svore | 2014 | Efficient synthesis of universal Repeat-Until-Success circuits | arXiv | Paper | Research | - | arXiv:1404.5320 | - | - |
| roszak-2021-spin-echo | Roszak and Cywiński | 2021 | Qubit-environment-entanglement generation and the spin echo | Physical Review A | Paper | Research | 10.1103/PhysRevA.103.032208 | arXiv:2007.02656 | https://arxiv.org/abs/2007.02656 | - |
| saffman-2010-rydberg | Saffman, Walker and Mølmer | 2010 | Quantum information with Rydberg atoms | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.2313 | arXiv:0909.4777 | - | - |
| jaksch-2000-fast | Jaksch et al. | 2000 | Fast quantum gates for neutral atoms | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.2208 | arXiv:quant-ph/0004038 | - | - |
| levine-2019-parallel | Levine et al. | 2019 | Parallel implementation of high-fidelity multiqubit gates with neutral atoms | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.170503 | arXiv:1908.06101 | - | - |
| evered-2023-parallel | Evered et al. | 2023 | High-fidelity parallel entangling gates on a neutral-atom quantum computer | Nature | Paper | Research | 10.1038/s41586-023-06481-y | arXiv:2304.05420 | - | - |
| evered-2026-entangling | Evered et al. | 2026 | High-fidelity entangling gates and nonlocal circuits with neutral atoms | arXiv | Preprint | Research | - | arXiv:2604.25987 | - | - |
| safronova-2018-newphysics | Safronova et al. | 2018 | Search for new physics with atoms and molecules | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.025008 | arXiv:1710.01833 | - | - |
| sarovar-2020-crosstalk | Sarovar et al. | 2020 | Detecting crosstalk errors in quantum information processors | Quantum | Paper | Research | 10.22331/q-2020-09-11-321 | arXiv:1908.09855 | - | - |
| scarani-2005-cloning | Scarani et al. | 2005 | Quantum cloning | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.77.1225 | arXiv:quant-ph/0511088 | - | - |
| martinez-mateo-2015-cascade | Martinez-Mateo et al. | 2015 | Demystifying the information reconciliation protocol Cascade | Quantum Information and Computation | Paper | Research | 10.26421/qic15.5-6-6 | arXiv:1407.3257 | https://arxiv.org/abs/1407.3257v2 | arXiv v2 read |
| mueller-2025-reconciliation | Mueller et al. | 2025 | Performance of Cascade and LDPC Codes for Information Reconciliation on Industrial Quantum Key Distribution Systems | IET Quantum Communication | Paper | Research | 10.1049/qtc2.70003 | arXiv:2408.15758 | https://arxiv.org/abs/2408.15758v1 | arXiv v1 read, not the journal version |
| tomamichel-2017-reconciliation | Tomamichel et al. | 2017 | Fundamental finite key limits for one-way information reconciliation in quantum key distribution | Quantum Information Processing | Paper | Research | 10.1007/s11128-017-1709-5 | arXiv:1401.5194 | https://arxiv.org/abs/1401.5194v2 | arXiv v2 read |
| ma-2007-entangled | Ma, Fung and Lo | 2007 | Quantum key distribution with entangled photon sources | Physical Review A | Paper | Research | 10.1103/physreva.76.012307 | arXiv:quant-ph/0703122 | https://arxiv.org/abs/quant-ph/0703122v1 | arXiv v1 read |
| machnes-2011-control | Machnes et al. | 2011 | Comparing, optimizing, and benchmarking quantum-control algorithms in a unifying programming framework | Physical Review A | Paper | Research | 10.1103/PhysRevA.84.022305 | arXiv:1011.4874 | - | v2 pp. 1-2, 8 |
| scarani-2009-qkd | Scarani et al. | 2009 | The security of practical quantum key distribution | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.1301 | arXiv:0802.4155 | - | - |
| salvail-2010-trusted | Salvail et al. | 2010 | Security of trusted repeater quantum key distribution networks | Journal of Computer Security | Paper | Research | 10.3233/JCS-2010-0373 | arXiv:0904.4072 | https://arxiv.org/abs/0904.4072v1 | - |
| peev-2009-secoqc | Peev et al. | 2009 | The SECOQC quantum key distribution network in Vienna | New Journal of Physics | Paper | Research | 10.1088/1367-2630/11/7/075001 | - | https://iogs.hal.science/hal-00559693v1/document | Repository copy of the open access article |
| sasaki-2011-tokyo | Sasaki et al. | 2011 | Field test of quantum key distribution in the Tokyo QKD Network | Optics Express | Paper | Research | 10.1364/OE.19.010387 | arXiv:1103.3566 | https://arxiv.org/abs/1103.3566v1 | - |
| stucki-2011-swissquantum | Stucki et al. | 2011 | Long-term performance of the SwissQuantum quantum key distribution network in a field environment | New Journal of Physics | Paper | Research | 10.1088/1367-2630/13/12/123001 | arXiv:1203.4940 | https://arxiv.org/abs/1203.4940v1 | - |
| cas-2021-network | Chinese Academy of Sciences | 2021 | World's First Integrated Quantum Communication Network | Chinese Academy of Sciences news | Report | University | - | - | https://english.cas.cn/newsroom/research_news/phys/202101/t20210107_261465.shtml | Institute release of 7 January 2021; the journal paper was not opened |
| schlosshauer-2019-decoherence | Schlosshauer | 2019 | Quantum decoherence | Physics Reports | Review | University | 10.1016/j.physrep.2019.10.001 | arXiv:1911.06282 | - | - |
| schmidt-2025-resqt | Schmidt et al. | 2025 | Current and Future Directions for Responsible Quantum Technologies: A ResQT Community Perspective | arXiv | Paper | Research | - | arXiv:2509.19815 | - | - |
| schuld-2019-feature | Schuld and Killoran | 2019 | Quantum Machine Learning in Feature Hilbert Spaces | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.122.040504 | arXiv:1803.07128 | https://arxiv.org/abs/1803.07128 | - |
| schuld-2019-gradients | Schuld et al. | 2019 | Evaluating analytic gradients on quantum hardware | Physical Review A | Paper | Research | 10.1103/PhysRevA.99.032331 | arXiv:1811.11184 | https://arxiv.org/abs/1811.11184 | - |
| sedlacek-2012-microwave | Sedlacek et al. | 2012 | Microwave electrometry with Rydberg atoms in a vapour cell using bright atomic resonances | Nature Physics | Paper | Research | 10.1038/nphys2423 | arXiv:1205.4461 | - | arXiv title: "Quantum Assisted Electrometry using Bright Atomic Resonances" |
| sedrakyan-2026-rcs | Sedrakyan et al. | 2026 | Quantum computational advantage in random-circuit sampling on IBM superconducting quantum computers | arXiv | Paper | Research | - | arXiv:2609.28657 | https://arxiv.org/abs/2609.28657v3 | Preprint, 23 September 2026; v3 submitted 27 November 2026, manuscript dated 1 December 2026. |
| seeley-2012-bk | Seeley, Richard and Love | 2012 | The Bravyi-Kitaev transformation for quantum computation of electronic structure | The Journal of Chemical Physics | Paper | Graduate | 10.1063/1.4768229 | arXiv:1208.5986 | https://arxiv.org/abs/1208.5986 | - |
| sep-church-turing | Copeland | 2023 | The Church-Turing Thesis | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/church-turing/ | - |
| sep-quantum-computing | Hagar and Cuffaro | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| shannon-1948-communication | Shannon | 1948 | A Mathematical Theory of Communication | Bell System Technical Journal | Paper | Research | 10.1002/j.1538-7305.1948.tb01338.x | - | https://archive.org/download/bstj27-3-379/bstj27-3-379_text.pdf#page=23 | Internet Archive `bstj-archives` collection, as hamming-1950-codes |
| shapiro-2020-illumination | Shapiro | 2020 | The Quantum Illumination Story | IEEE Aerospace and Electronic Systems Magazine | Review | University | 10.1109/MAES.2019.2957870 | arXiv:1910.12277 | - | - |
| shapiro-2009-coherent | Shapiro and Lloyd | 2009 | Quantum illumination versus coherent-state target detection | New Journal of Physics | Paper | Research | 10.1088/1367-2630/11/6/063045 | arXiv:0902.0986 | https://arxiv.org/abs/0902.0986v1 | - |
| guha-2009-receivers | Guha and Erkmen | 2009 | Gaussian-state quantum-illumination receivers for target detection | Physical Review A | Paper | Research | 10.1103/PhysRevA.80.052310 | arXiv:0911.0950 | https://arxiv.org/abs/0911.0950v1 | - |
| lopaeva-2013-illumination | Lopaeva et al. | 2013 | Experimental Realization of Quantum Illumination | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.110.153603 | arXiv:1303.4304 | https://arxiv.org/abs/1303.4304v1 | arXiv title: "Experimental realisation of quantum illumination" |
| zhandry-2025-group-actions | Zhandry | 2025 | Quantum Money from Abelian Group Actions | TheoretiCS | Paper | Research | 10.46298/theoretics.25.18 | arXiv:2307.12120 | - | - |
| zhang-2015-illumination | Zhang et al. | 2015 | Entanglement-Enhanced Sensing in a Lossy and Noisy Environment | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.114.110506 | arXiv:1411.5969 | https://arxiv.org/abs/1411.5969v1 | - |
| chang-2019-radar | Chang et al. | 2019 | Quantum-enhanced noise radar | Applied Physics Letters | Paper | Research | 10.1063/1.5085002 | arXiv:1812.03778 | https://arxiv.org/abs/1812.03778v1 | - |
| luong-2020-radar | Luong et al. | 2020 | Receiver Operating Characteristics for a Prototype Quantum Two-Mode Squeezing Radar | IEEE Transactions on Aerospace and Electronic Systems | Paper | Research | 10.1109/TAES.2019.2951213 | arXiv:1903.00101 | https://arxiv.org/abs/1903.00101v1 | - |
| barzanjeh-2020-microwave | Barzanjeh et al. | 2020 | Microwave quantum illumination using a digital receiver | Science Advances | Paper | Research | 10.1126/sciadv.abb0451 | arXiv:1908.03058 | https://arxiv.org/abs/1908.03058v3 | - |
| assouly-2023-radar | Assouly et al. | 2023 | Quantum advantage in microwave quantum radar | Nature Physics | Paper | Research | 10.1038/s41567-023-02113-4 | arXiv:2211.05684 | https://arxiv.org/abs/2211.05684v2 | arXiv title: "Demonstration of Quantum Advantage in Microwave Quantum Radar" |
| karsa-2024-radar | Karsa et al. | 2024 | Quantum illumination and quantum radar: a brief overview | Reports on Progress in Physics | Review | Graduate | 10.1088/1361-6633/ad6279 | arXiv:2310.06049 | https://arxiv.org/abs/2310.06049v3 | - |
| shepherd-2009-iqp | Shepherd and Bremner | 2009 | Temporally unstructured quantum computation | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2008.0443 | arXiv:0809.0847 | https://arxiv.org/abs/0809.0847 | arXiv title: "Instantaneous Quantum Computation" |
| shor-1995-memory | Shor | 1995 | Scheme for reducing decoherence in quantum computer memory | Physical Review A | Paper | Research | 10.1103/PhysRevA.52.R2493 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11; a course-site scan is not used). gottesman-2009-intro §2.1 p. 2 (ref. [43]) and aaronson-2018-notes §27.2.1 p. 242 credit the nine-qubit code to Shor 1995. |
| shor-2000-simple | Shor and Preskill | 2000 | Simple Proof of Security of the BB84 Quantum Key Distribution Protocol | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.441 | arXiv:quant-ph/0003004 | - | - |
| bennett-1992-b92 | Bennett | 1992 | Quantum cryptography using any two nonorthogonal states | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.68.3121 | - | - | Paid; body not read here (no free copy at the publisher or in an open repository by OpenAlex, 2026-12-24). The B92 lesson credits the protocol through gisin-2002-qkd section II.D.1 |
| tamaki-2003-b92 | Tamaki, Koashi and Imoto | 2003 | Unconditionally secure key distribution based on two nonorthogonal states | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.90.167904 | arXiv:quant-ph/0212162 | https://arxiv.org/abs/quant-ph/0212162v2 | - |
| tamaki-2004-b92-loss | Tamaki and Lütkenhaus | 2004 | Unconditional security of the Bennett 1992 quantum key-distribution over lossy and noisy channel | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.032316 | arXiv:quant-ph/0308048 | https://arxiv.org/abs/quant-ph/0308048v2 | - |
| lydersen-2010-blinding | Lydersen et al. | 2010 | Hacking commercial quantum cryptography systems by tailored bright illumination | Nature Photonics | Paper | Research | 10.1038/nphoton.2010.214 | arXiv:1008.4593 | https://arxiv.org/abs/1008.4593v2 | - |
| brassard-2000-limitations | Brassard et al. | 2000 | Limitations on practical quantum cryptography | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.1330 | arXiv:quant-ph/9911054 | https://arxiv.org/abs/quant-ph/9911054v1 | arXiv title: "Security Aspects of Practical Quantum Cryptography" |
| gisin-2006-trojan | Gisin et al. | 2006 | Trojan-horse attacks on quantum-key-distribution systems | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.022320 | arXiv:quant-ph/0507063 | https://arxiv.org/abs/quant-ph/0507063v2 | - |
| gerhardt-2011-eavesdropper | Gerhardt et al. | 2011 | Full-field implementation of a perfect eavesdropper on a quantum cryptography system | Nature Communications | Paper | Research | 10.1038/ncomms1348 | arXiv:1011.0105 | https://arxiv.org/abs/1011.0105v2 | - |
| zhao-2006-decoy | Zhao et al. | 2006 | Experimental Quantum Key Distribution with Decoy States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.070502 | arXiv:quant-ph/0503192 | - | v4 pp. 1, 3-4 |
| zhang-2022-diqkd | Zhang et al. | 2022 | A device-independent quantum key distribution system for distant users | Nature | Paper | Research | 10.1038/s41586-022-04891-y | arXiv:2110.00575 | - | v1 pp. 1, 3, 5; arXiv title: "Experimental device-independent quantum key distribution between distant users" |
| zhao-2008-time-shift | Zhao et al. | 2008 | Quantum hacking: experimental demonstration of time-shift attack against practical quantum-key-distribution systems | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.042333 | arXiv:0704.3253 | https://arxiv.org/abs/0704.3253v3 | - |
| jain-2015-trojan | Jain et al. | 2015 | Risk analysis of Trojan-horse attacks on practical quantum key distribution systems | IEEE Journal of Selected Topics in Quantum Electronics | Paper | Research | 10.1109/JSTQE.2014.2365585 | arXiv:1408.0492 | https://arxiv.org/abs/1408.0492v2 | - |
| bsi-2023-implementation | Marquardt et al. | 2023 | Implementation attacks against QKD systems | German Federal Office for Information Security (BSI) | Report | Graduate | - | - | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/Studies/QKD-Systems/QKD-Systems.pdf?__blob=publicationFile&v=3 | Study dated 21 December 2023; read 24 December 2026 |
| shor-2008-dqc1 | Shor and Jordan | 2008 | Estimating Jones polynomials is a complete problem for one clean qubit | Quantum Information and Computation | Paper | Research | 10.26421/QIC8.8-9-1 | arXiv:0707.2831 | https://arxiv.org/abs/0707.2831 | - |
| sivarajah-2020-tket | Sivarajah et al. | 2020 | t\|ket⟩: a retargetable compiler for NISQ devices | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/ab8e92 | arXiv:2003.10611 | - | - |
| ding-2025-source | Ding et al. | 2025 | High-efficiency single-photon source above the loss-tolerant threshold for efficient linear optical quantum computing | Nature Photonics | Paper | Research | 10.1038/s41566-025-01639-8 | arXiv:2311.08347 | https://arxiv.org/abs/2311.08347v2 | arXiv v2 read 2026-12-24 |
| psiquantum-2025-platform | PsiQuantum team | 2025 | A manufacturable platform for photonic quantum computing | Nature | Paper | Research | 10.1038/s41586-025-08820-7 | arXiv:2404.17570 | https://arxiv.org/abs/2404.17570v1 | arXiv v1 read, not the journal version |
| shen-2025-squeezing | Shen et al. | 2025 | Strong nanophotonic quantum squeezing exceeding 3.5 dB in a foundry-compatible Kerr microresonator | Optica | Paper | Research | 10.1364/optica.542968 | arXiv:2411.11679 | https://arxiv.org/abs/2411.11679v1 | arXiv v1 read |
| chang-2021-detectors | Chang et al. | 2021 | Detecting telecom single photons with 99.5−2.07+0.5% system detection efficiency and high time resolution | APL Photonics | Paper | Research | 10.1063/5.0039772 | arXiv:2011.08941 | https://arxiv.org/abs/2011.08941v1 | arXiv title: "Detecting Infrared Single Photons with Near-Unity System Detection Efficiency"; v1 read |
| marsili-2013-detectors | Marsili et al. | 2013 | Detecting single infrared photons with 93% system efficiency | Nature Photonics | Paper | Research | 10.1038/nphoton.2013.13 | arXiv:1209.5774 | https://arxiv.org/abs/1209.5774v1 | arXiv v1 read 2026-12-24 |
| rini-2016-squeezing | Rini | 2016 | A Tight Squeeze | Physics (American Physical Society) | Web page | University | 10.1103/Physics.9.s96 | - | https://physics.aps.org/articles/v9/s96 | Synopsis read 2026-12-24 |
| slussarenko-2019-photonic | Slussarenko and Pryde | 2019 | Photonic quantum information processing: A concise review | Applied Physics Reviews | Review | University | 10.1063/1.5115814 | arXiv:1907.06331 | - | - |
| smith-2008-superactivation | Smith and Yard | 2008 | Quantum Communication with Zero-Capacity Channels | Science | Paper | Research | 10.1126/science.1162242 | arXiv:0807.4935 | - | - |
| smith-2016-quil | Smith, Curtis and Zeng | 2016 | A Practical Quantum Instruction Set Architecture | arXiv | Paper | University | - | arXiv:1608.03355 | - | - |
| qrisp-readme | Eclipse Qrisp developers | - | Qrisp README | GitHub | Docs | Intro | - | - | https://github.com/eclipse-qrisp/Qrisp | Read 24 December 2026 |
| pyquil-docs | Rigetti | - | pyQuil documentation | Official docs | Docs | Intro | - | - | https://pyquil-docs.rigetti.com/en/stable/ | Read 24 December 2026 |
| somma-2008-annealing | Somma et al. | 2008 | Quantum Simulations of Classical Annealing Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.101.130504 | arXiv:0712.1008 | https://arxiv.org/abs/0712.1008 | arXiv title: "Quantum Simulated Annealing" |
| somoroff-2023-coherence | Somoroff et al. | 2023 | Millisecond Coherence in a Superconducting Qubit | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.267001 | arXiv:2103.08578 | - | - |
| sorensen-1999-ions | Sørensen and Mølmer | 1999 | Quantum computation with ions in thermal motion | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.1971 | arXiv:quant-ph/9810039 | - | - |
| stamatopoulos-2020-option | Stamatopoulos et al. | 2020 | Option Pricing using Quantum Computers | Quantum | Paper | Research | 10.22331/q-2020-07-06-291 | arXiv:1905.02666 | https://quantum-journal.org/papers/q-2020-07-06-291/ | - |
| stebila-2026-rfc9954 | Stebila, Fluhrer and Gueron | 2026 | Hybrid Key Exchange in TLS 1.3 | RFC Editor | Standard | Graduate | 10.17487/RFC9954 | - | https://www.rfc-editor.org/rfc/rfc9954.html | - |
| stilckfranca-2021-limitations | Stilck França and García-Patrón | 2021 | Limitations of optimization algorithms on noisy quantum devices | Nature Physics | Paper | Research | 10.1038/s41567-021-01356-3 | arXiv:2009.05532 | https://arxiv.org/abs/2009.05532 | - |
| strang-2016-calculus | Strang and Herman | 2016 | Calculus, Volumes 1 to 3 | OpenStax, Rice University | Textbook (free) | Intro | - | - | https://openstax.org/details/books/calculus-volume-1 | - |
| streltsov-2017-coherence | Streltsov, Adesso and Plenio | 2017 | Colloquium : Quantum coherence as a resource | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.041003 | arXiv:1609.02439 | - | - |
| supic-2020-selftesting | Šupić and Bowles | 2020 | Self-testing of quantum systems: a review | Quantum | Review | Graduate | 10.22331/q-2020-09-30-337 | arXiv:1904.10042 | https://quantum-journal.org/papers/q-2020-09-30-337/ | - |
| takagi-2022-limits | Takagi et al. | 2022 | Fundamental limits of quantum error mitigation | npj Quantum Information | Paper | Research | 10.1038/s41534-022-00618-z | arXiv:2109.04457 | - | - |
| tan-2008-illumination | Tan et al. | 2008 | Quantum Illumination with Gaussian States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.101.253601 | arXiv:0810.0534 | - | - |
| tang-2019-recommendation | Tang | 2019 | A quantum-inspired classical algorithm for recommendation systems | Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3313276.3316310 | arXiv:1807.04271 | https://arxiv.org/abs/1807.04271 | - |
| achlioptas-2007-fast-svd | Achlioptas and McSherry | 2007 | Fast computation of low-rank matrix approximations | Journal of the ACM | Paper | Research | 10.1145/1219092.1219097 | - | - | No lawful free copy reached; not read from a lawful copy |
| temme-2011-metropolis | Temme et al. | 2011 | Quantum Metropolis sampling | Nature | Paper | Research | 10.1038/nature09770 | arXiv:0911.3635 | https://arxiv.org/abs/0911.3635 | - |
| temme-2017-mitigation | Temme, Bravyi and Gambetta | 2017 | Error Mitigation for Short-Depth Quantum Circuits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.119.180509 | arXiv:1612.02058 | - | - |
| terhal-2015-qec | Terhal | 2015 | Quantum error correction for quantum memories | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.307 | arXiv:1302.3428 | - | - |
| tindall-2024-kicked | Tindall et al. | 2024 | Efficient Tensor Network Simulation of IBM’s Eagle Kicked Ising Experiment | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010308 | arXiv:2306.14887 | - | - |
| tindall-2025-dynamics | Tindall et al. | 2026 | Dynamics of disordered quantum systems with two- and three-dimensional tensor networks | Science | Paper | Research | 10.1126/science.adx2728 | arXiv:2503.05693 | - | Science 392, 868-872; first posted March 2025 |
| mauron-2025-tvmc | Mauron and Carleo | 2025 | Challenging the quantum advantage frontier with large-scale classical simulations of annealing dynamics | arXiv | Preprint | Research | - | arXiv:2503.08247 | https://arxiv.org/abs/2503.08247v1 | v1, 11 March 2025 |
| king-2025-comment | King et al. | 2025 | Comment on: "Dynamics of disordered quantum systems with two- and three-dimensional tensor networks" | arXiv | Preprint | Research | - | arXiv:2504.06283 | https://arxiv.org/abs/2504.06283v1 | v1, 25 March 2025; D-Wave coauthors |
| nocera-2025-evaluating | Nocera et al. | 2025 | Evaluating classical simulations with a quantum processor | arXiv | Preprint | Research | - | arXiv:2508.15759 | https://arxiv.org/abs/2508.15759v1 | v1, 21 August 2025; D-Wave coauthors |
| dwave-2026-statement | D-Wave | 2026 | D-Wave's quantum supremacy result stands | D-Wave press release | Vendor claim | Research | - | - | https://www.dwavequantum.com/company/newsroom/press-release/d-wave-s-quantum-supremacy-result-stands/ | 26 May 2026; read 24 December 2026 |
| dwave-qubo-docs | D-Wave | - | QUBOs and Ising models | Official docs | Docs | Intro | - | - | https://docs.dwavequantum.com/en/latest/quantum_research/qubo_ising.html | Read 24 December 2026 |
| pypi-release-data | Python Package Index | - | Release data of the five kits | Official docs | Docs | Intro | - | - | https://pypi.org/pypi/pyquil/json | Read 24 December 2026 |
| strawberryfields-repository | Xanadu | - | Strawberry Fields repository | GitHub | Docs | Intro | - | - | https://github.com/XanaduAI/strawberryfields | Read 24 December 2026 |
| dwave-ocean-docs | D-Wave | - | Ocean SDK | Official docs | Docs | Intro | - | - | https://docs.dwavequantum.com/en/latest/ocean/index.html | Read 24 December 2026 |
| classiq-qmod-docs | Classiq | - | Qmod - the Quantum Modeling Language | Official docs | Docs | Intro | - | - | https://docs.classiq.io/qmod-reference | Read 24 December 2026 |
| sels-2026-wigner | Sels | 2026 | Truncated Wigner dynamics of biclique quantum spin glasses | arXiv | Preprint | Research | - | arXiv:2606.20187 | https://arxiv.org/abs/2606.20187v1 | v1, 18 June 2026 |
| wiersema-2026-tvmc | Wiersema | 2026 | Numerical simulation of D-Wave's quantum advantage experiment with time-dependent variational Monte Carlo | arXiv | Preprint | Research | - | arXiv:2609.01719 | https://arxiv.org/abs/2609.01719v1 | v1, 1 September 2026 |
| tomamichel-2016-finite | Tomamichel | 2016 | Quantum Information Processing with Finite Resources | SpringerBriefs in Mathematical Physics | Textbook (free) | Graduate | 10.1007/978-3-319-21891-5 | arXiv:1504.00233 | - | - |
| tomesh-2022-supermarq | Tomesh et al. | 2022 | SupermarQ: A Scalable Quantum Benchmark Suite | 2022 IEEE International Symposium on High-Performance Computer Architecture (HPCA) | Paper | Research | 10.1109/HPCA53966.2022.00050 | arXiv:2202.11045 | - | - |
| tulsi-2008-spatial | Tulsi | 2008 | Faster quantum walk algorithm for the two-dimensional spatial search | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.012310 | arXiv:0801.0497 | https://arxiv.org/abs/0801.0497 | - |
| turan-2018-sp80090b | Turan et al. | 2018 | Recommendation for the entropy sources used for random bit generation | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.SP.800-90B | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf | - |
| barker-2025-sp80090c | Barker et al. | 2025 | Recommendation for Random Bit Generator (RBG) Constructions | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.SP.800-90C | - | https://csrc.nist.gov/pubs/sp/800/90/c/final | - |
| uola-2020-steering | Uola et al. | 2020 | Quantum steering | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015001 | arXiv:1903.06663 | - | - |
| inagaki-2013-300km | Inagaki et al. | 2013 | Entanglement distribution over 300 km of fiber | Optics Express | Paper | Research | 10.1364/OE.21.023241 | arXiv:1310.5473 | https://arxiv.org/abs/1310.5473v1 | arXiv v1 read |
| wengerowsky-2019-submarine | Wengerowsky et al. | 2020 | Passively stable distribution of polarisation entanglement over 192 km of deployed optical fibre | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0238-8 | arXiv:1907.04864 | https://arxiv.org/abs/1907.04864v1 | arXiv v1 (2019) read |
| neumann-2022-248km | Neumann et al. | 2022 | Continuous entanglement distribution over a transnational 248 km fiber link | Nature Communications | Paper | Research | 10.1038/s41467-022-33919-0 | arXiv:2203.12417 | https://arxiv.org/abs/2203.12417v1 | arXiv v1 read |
| zhang-2024-conditional | Zhang et al. | 2024 | Realizing Scalable Conditional Operations through Auxiliary Energy Levels | arXiv | Preprint | Research | - | arXiv:2407.06687 | https://arxiv.org/abs/2407.06687v3 | read 24 December 2026 |
| zhou-2018-qec-metrology | Zhou et al. | 2018 | Achieving the Heisenberg limit in quantum metrology using quantum error correction | Nature Communications | Paper | Research | 10.1038/s41467-017-02510-3 | arXiv:1706.02445 | https://arxiv.org/abs/1706.02445v2 | Preprint read, not the journal text |
| zhuang-2025-404km | Zhuang et al. | 2025 | Ultrabright Entanglement Based Quantum Key Distribution over a 404 km Optical Fiber | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.230801 | arXiv:2408.04361 | https://arxiv.org/abs/2408.04361v3 | arXiv v3 read |
| du-2025-155km | Du et al. | 2025 | Entanglement distribution over 155 km metropolitan fiber using a CMOS-compatible silicon chip | Newton | Paper | Research | 10.1016/j.newton.2025.100303 | arXiv:2409.17558 | https://arxiv.org/abs/2409.17558v2 | arXiv v2 read |
| ursin-2007-144km | Ursin et al. | 2007 | Entanglement-based quantum communication over 144 km | Nature Physics | Paper | Research | 10.1038/nphys629 | arXiv:quant-ph/0607182 | - | arXiv title: "Free-Space distribution of entanglement and single photons over 144 km" |
| vanapeldoorn-2020-sdp | van Apeldoorn et al. | 2020 | Quantum SDP-Solvers: Better upper and lower bounds | Quantum | Paper | Research | 10.22331/q-2020-02-14-230 | arXiv:1705.01843 | https://quantum-journal.org/papers/q-2020-02-14-230/ | - |
| van-apeldoorn-2019-improved-sdp | van Apeldoorn and Gilyén | 2019 | Improvements in Quantum SDP-Solving with Applications | ICALP | Paper | Research | 10.4230/LIPIcs.ICALP.2019.99 | arXiv:1804.05058 | https://arxiv.org/abs/1804.05058 | - |
| vandam-1998-interrogation | van Dam | 1998 | Quantum oracle interrogation: getting all information for almost half the price | Proceedings of the 39th Annual Symposium on Foundations of Computer Science | Paper | Research | 10.1109/SFCS.1998.743486 | arXiv:quant-ph/9805006 | https://arxiv.org/abs/quant-ph/9805006v3 | v3 read 25 December 2026 |
| vandam-2006-shift | van Dam, Hallgren and Ip | 2006 | Quantum Algorithms for Some Hidden Shift Problems | SIAM Journal on Computing | Paper | Research | 10.1137/S009753970343141X | arXiv:quant-ph/0211140 | https://arxiv.org/abs/quant-ph/0211140 | - |
| vandenberg-2023-pec | van den Berg et al. | 2023 | Probabilistic error cancellation with sparse Pauli–Lindblad models on noisy quantum processors | Nature Physics | Paper | Research | 10.1038/s41567-023-02042-2 | arXiv:2201.09866 | - | - |
| vandersypen-2001-shor | Vandersypen et al. | 2001 | Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance | Nature | Paper | Research | 10.1038/414883a | arXiv:quant-ph/0112176 | - | - |
| vandersypen-2005-nmr | Vandersypen and Chuang | 2005 | NMR techniques for quantum control and computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.76.1037 | arXiv:quant-ph/0404064 | - | - |
| vandewetering-2020-zx | van de Wetering | 2020 | ZX-calculus for the working quantum computer scientist | arXiv | Review | Graduate | - | arXiv:2012.13966 | - | - |
| debeaudrap-2022-extraction | de Beaudrap, Kissinger and van de Wetering | 2022 | Circuit Extraction for ZX-Diagrams Can Be #P-Hard | 49th International Colloquium on Automata, Languages, and Programming (ICALP 2022), LIPIcs 229 | Paper | Research | - | arXiv:2202.09194 | https://arxiv.org/pdf/2202.09194v1#page=9 | arXiv v1 read, Theorem 3.1; proceedings copy not read |
| nishimura-2002-uniform | Nishimura and Ozawa | 2002 | Computational complexity of uniform quantum circuit families and quantum Turing machines | Theoretical Computer Science | Paper | Research | 10.1016/s0304-3975(01)00111-6 | arXiv:quant-ph/9906095 | https://arxiv.org/pdf/quant-ph/9906095v3#page=25 | arXiv v3 read, Theorem 5.2 and Remark 1; journal version not read |
| amy-2013-mitm | Amy, Maslov, Mosca and Roetteler | 2013 | A Meet-in-the-Middle Algorithm for Fast Synthesis of Depth-Optimal Quantum Circuits | IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems | Paper | Research | 10.1109/TCAD.2013.2244643 | arXiv:1206.0758 | https://arxiv.org/pdf/1206.0758v3#page=7 | v3; T depth in Section 3.1, PDF page 7 |
| vandewetering-amy-2023-hard | van de Wetering and Amy | 2023 | Optimising quantum circuits is generally hard | arXiv | Preprint | Research | - | arXiv:2310.05958 | https://arxiv.org/abs/2310.05958v3 | Preprint; v3 of 12 August 2024 |
| vatan-2004-optimal | Vatan and Williams | 2004 | Optimal quantum circuits for general two-qubit gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.032315 | arXiv:quant-ph/0308006 | - | - |
| vazirani-2004-cs294 | Vazirani | 2004 | CS 294-2 Quantum Computation, Fall 2004: Lecture Notes | UC Berkeley | Lecture notes | University | - | - | https://people.eecs.berkeley.edu/~vazirani/f04quantum/quantum.html | - |
| vazirani-2009-cs294 | Vazirani | 2009 | CS 294 Quantum Computation, Spring 2009: Lecture Notes | UC Berkeley | Lecture notes | University | - | - | https://people.eecs.berkeley.edu/~vazirani/s09quantum.html | - |
| vedral-1996-arithmetic | Vedral, Barenco and Ekert | 1996 | Quantum networks for elementary arithmetic operations | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.147 | arXiv:quant-ph/9511018 | - | - |
| veitch-2014-magic | Veitch et al. | 2014 | The resource theory of stabilizer quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/1/013009 | arXiv:1307.7171 | - | - |
| vidal-2003-simulation | Vidal | 2003 | Efficient Classical Simulation of Slightly Entangled Quantum Computations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.91.147902 | arXiv:quant-ph/0301063 | - | - |
| vidal-2004-universal | Vidal and Dawson | 2004 | Universal quantum circuit for two-qubit transformations with three controlled-NOT gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.010301 | arXiv:quant-ph/0307177 | - | - |
| shende-2004-recognizing | Shende, Bullock and Markov | 2004 | Recognizing small-circuit structure in two-qubit operators | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.012310 | arXiv:quant-ph/0308045 | https://arxiv.org/abs/quant-ph/0308045v3 | arXiv title: "Recognizing Small-Circuit Structure in Two-Qubit Operators and Timing Hamiltonians to Compute Controlled-Not Gates"; v3 read, Propositions III.1 to III.3, PDF p. 2 |
| villalonga-2021-gbs | Villalonga et al. | 2021 | Efficient approximation of experimental Gaussian boson sampling | arXiv | Paper | Research | - | arXiv:2109.11525 | https://arxiv.org/abs/2109.11525 | - |
| viola-1999-decoupling | Viola, Knill and Lloyd | 1999 | Dynamical Decoupling of Open Quantum Systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.2417 | arXiv:quant-ph/9809071 | - | - |
| wack-2021-clops | Wack et al. | 2021 | Quality, Speed, and Scale: three key attributes to measure the performance of near-term quantum computers | arXiv | Paper | Research | - | arXiv:2110.14108 | - | - |
| wallman-2016-twirling | Wallman and Emerson | 2016 | Noise tailoring for scalable quantum computation via randomized compiling | Physical Review A | Paper | Research | 10.1103/PhysRevA.94.052325 | arXiv:1512.01098 | - | - |
| wang-2023-groundenergy | Wang et al. | 2023 | Quantum algorithm for ground state energy estimation using circuit depth with exponentially improved dependence on precision | Quantum | Paper | Research | 10.22331/q-2023-11-06-1167 | arXiv:2209.06811 | https://quantum-journal.org/papers/q-2023-11-06-1167/ | - |
| wang-2024-rfc9583 | Wang et al. | 2024 | Application Scenarios for the Quantum Internet | RFC Editor | Standard | Graduate | 10.17487/RFC9583 | - | https://www.rfc-editor.org/rfc/rfc9583.html | - |
| wehner-2018-vision | Wehner, Elkouss and Hanson | 2018 | Quantum internet: A vision for the road ahead | Science | Review | Graduate | 10.1126/science.aam9288 | - | - | Stages, publisher layout pp. 4-6 |
| stolk-2024-metro | Stolk et al. | 2024 | Metropolitan-scale heralded entanglement of solid-state qubits | Science Advances | Paper | Research | 10.1126/sciadv.adp6442 | arXiv:2404.03723 | https://arxiv.org/abs/2404.03723v1 | - |
| liu-2024-metro | Liu et al. | 2024 | Creation of memory–memory entanglement in a metropolitan quantum network | Nature | Paper | Research | 10.1038/s41586-024-07308-0 | arXiv:2309.00221 | https://arxiv.org/abs/2309.00221v1 | arXiv title: "A multinode quantum network over a metropolitan area" |
| borges-2026-network | Borges et al. | 2026 | A deployed four-city entanglement-based QKD network with real-time key delivery, benchmarked against finite-key security bounds | arXiv | Preprint | Research | - | arXiv:2611.17265 | https://arxiv.org/abs/2611.17265v1 | Preprint, 12 November 2026, not peer reviewed |
| joshi-2020-network | Joshi et al. | 2020 | A trusted node–free eight-user metropolitan quantum communication network | Science Advances | Paper | Research | 10.1126/sciadv.aba0959 | arXiv:1907.08229 | https://arxiv.org/abs/1907.08229v4 | arXiv title: "A trusted-node-free eight-user metropolitan quantum communication network" |
| watrous-2006-qcnotes | Watrous | 2006 | Quantum Computation, lecture notes (CPSC 519/619) | University of Calgary | Lecture notes | University | - | - | https://cs.uwaterloo.ca/~watrous/QC-notes/ | - |
| wg14-2011-n1570 | ISO/IEC JTC1/SC22/WG14 | 2011 | Programming languages: C, Committee Draft N1570 | WG14 document archive | Standard | University | - | - | https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf | Free draft of C11; section 7.22.2.2, sample rand; read 25 December 2026 |
| w3c-2017-webcrypto | W3C | 2017 | Web Cryptography API | W3C Recommendation | Standard | University | - | - | https://www.w3.org/TR/2017/REC-WebCryptoAPI-20170126/ | - |
| watrous-2025-understanding | Watrous | 2025 | Understanding Quantum Information and Computation | IBM Quantum Learning | Course | Intro | - | arXiv:2507.11536 | https://arxiv.org/abs/2507.11536v1 | Author’s free Director’s Cut of the course |
| watrous-tqi | Watrous | 2018 | The Theory of Quantum Information | Cambridge University Press (free PDF from the author) | Textbook (free) | Graduate | 10.1017/9781316848142 | - | https://cs.uwaterloo.ca/~watrous/TQI/ | - |
| wehner-2008-noisy | Wehner, Schaffner and Terhal | 2008 | Cryptography from Noisy Storage | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.220502 | arXiv:0711.2895 | - | - |
| whitfield-2011-simulation | Whitfield, Biamonte and Aspuru-Guzik | 2011 | Simulation of electronic structure Hamiltonians using quantum computers | Molecular Physics | Paper | Research | 10.1080/00268976.2011.552441 | arXiv:1001.3855 | - | - |
| wilde-qit | Wilde | 2016 | Quantum Information Theory | Cambridge University Press (free arXiv copy) | Textbook (free) | Graduate | 10.1017/9781316809976 | arXiv:1106.1445 | https://arxiv.org/abs/1106.1445 | arXiv title: "From Classical to Quantum Shannon Theory" |
| wiseman-2007-steering | Wiseman, Jones and Doherty | 2007 | Steering, Entanglement, Nonlocality, and the Einstein-Podolsky-Rosen Paradox | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.140402 | arXiv:quant-ph/0612147 | - | arXiv title: "Steering, Entanglement, Nonlocality, and the EPR Paradox" |
| wocjan-2006-bqpcomplete | Wocjan and Zhang | 2006 | Several natural BQP-Complete problems | arXiv | Paper | Research | - | arXiv:quant-ph/0606179 | https://arxiv.org/abs/quant-ph/0606179v1 | Version 1, §§2.1, 3–4; LHES membership caveat in #521 |
| wocjan-2008-sampling | Wocjan and Abeyesinghe | 2008 | Speedup via quantum sampling | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.042336 | arXiv:0804.4259 | https://arxiv.org/abs/0804.4259 | - |
| wu-2022-erasure | Wu et al. | 2022 | Erasure conversion for fault-tolerant quantum computing in alkaline earth Rydberg atom arrays | Nature Communications | Paper | Research | 10.1038/s41467-022-32094-6 | arXiv:2201.03540 | - | - |
| xu-2020-realistic | Xu et al. | 2020 | Secure quantum key distribution with realistic devices | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.025002 | arXiv:1903.09051 | - | - |
| yao-1993-circuit | Yao | 1993 | Quantum circuit complexity | Proceedings of 1993 IEEE 34th Annual Foundations of Computer Science | Paper | Research | 10.1109/SFCS.1993.366852 | - | - | No lawful free copy reached; not read from a lawful copy. Result read from molina-2019-qtm, pp. 1–2 |
| yehuda-2026-almost-laws | Yehuda | 2026 | Improved Almost laws for SO(3) | arXiv | Preprint | Research | - | arXiv:2607.15811 | https://arxiv.org/abs/2607.15811v1 | v1, 17 July 2026; read 25 December 2026 |
| molina-2019-qtm | Molina and Watrous | 2019 | Revisiting the simulation of quantum Turing machines by quantum circuits | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.2018.0767 | arXiv:1808.01701 | https://arxiv.org/pdf/1808.01701v1#page=1 | arXiv v1 (2018) read; journal version not read |
| yin-2017-satellite | Yin et al. | 2017 | Satellite-based entanglement distribution over 1200 kilometers | Science | Paper | Research | 10.1126/science.aan3211 | arXiv:1707.01339 | - | - |
| liao-2017-satellite-qkd | Liao et al. | 2017 | Satellite-to-ground quantum key distribution | Nature | Paper | Research | 10.1038/nature23655 | arXiv:1707.00542 | https://arxiv.org/abs/1707.00542v1 | - |
| liao-2018-relay | Liao et al. | 2018 | Satellite-Relayed Intercontinental Quantum Network | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.030501 | arXiv:1801.04418 | https://arxiv.org/abs/1801.04418v1 | - |
| li-2025-microsatellite | Li et al. | 2025 | Microsatellite-based real-time quantum key distribution | Nature | Paper | Research | 10.1038/s41586-025-08739-z | arXiv:2408.10994 | https://arxiv.org/abs/2408.10994v1 | Preprint of August 2024 read; the journal version was not opened |
| villar-2020-cubesat | Villar et al. | 2020 | Entanglement demonstration on board a nano-satellite | Optica | Paper | Research | 10.1364/OPTICA.387306 | arXiv:2006.14430 | https://arxiv.org/abs/2006.14430v1 | - |
| takenaka-2017-socrates | Takenaka et al. | 2017 | Satellite-to-ground quantum-limited communication using a 50-kg-class microsatellite | Nature Photonics | Paper | Research | 10.1038/nphoton.2017.107 | arXiv:1707.08154 | https://arxiv.org/abs/1707.08154v1 | - |
| ustc-2025-jinan | University of Science and Technology of China | 2025 | USTC Develops Quantum Microsatellite and Achieves Real-Time Quantum Key Distribution Between Microsatellite and Mobile Ground Stations | USTC news | Report | University | - | - | https://en.ustc.edu.cn/info/1007/5032.htm | University release of 20 March 2025; the journal paper was not opened |
| esa-2022-eagle1 | European Space Agency | 2022 | Eagle-1 | ESA web page | Report | University | - | - | https://www.esa.int/Applications/Connectivity_and_Secure_Communications/Eagle-1 | Read 24 December 2026 |
| zhandry-2019-lightning | Zhandry | 2019 | Quantum Lightning Never Strikes the Same State Twice | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-030-17659-4_14 | arXiv:1711.02276 | - | - |
| zhang-2021-distributed | Zhang and Zhuang | 2021 | Distributed quantum sensing | Quantum Science and Technology | Review | Graduate | 10.1088/2058-9565/abd4c3 | arXiv:2010.14744 | - | - |
| zhang-2023-scaling | Zhang et al. | 2023 | Quantum scaling atomic superheterodyne receiver | EPJ Quantum Technology | Paper | Research | 10.1140/epjqt/s40507-023-00198-7 | arXiv:2307.15492 | - | - |
| zhang-2026-calibration | Zhang et al. | 2026 | High-Precision Calibration Workflow Achieves Above 99.9% CZ Gate Fidelity on a Scalable Superconducting Processor | arXiv | Preprint | Research | - | arXiv:2607.01422 | https://arxiv.org/abs/2607.01422v1 | v1, 1 July 2026 |
| zhao-2020-software | Zhao | 2020 | Quantum Software Engineering: Landscapes and Horizons | arXiv | Review | Research | - | arXiv:2007.07047 | - | - |
| zhao-2024-leapfrogging | Zhao et al. | 2024 | Leapfrogging Sycamore: harnessing 1432 GPUs for 7× faster quantum random circuit sampling | National Science Review | Paper | Research | 10.1093/nsr/nwae317 | arXiv:2406.18889 | https://arxiv.org/abs/2406.18889 | Published online 12 September 2024; 2025 issue. |
| zhong-2020-jiuzhang | Zhong et al. | 2020 | Quantum computational advantage using photons | Science | Paper | Research | 10.1126/science.abe8770 | arXiv:2012.01625 | https://arxiv.org/abs/2012.01625 | - |
| zhu-2021-zuchongzhi | Zhu et al. | 2021 | Quantum Computational Advantage via 60-Qubit 24-Cycle Random Circuit Sampling | arXiv | Preprint | Research | - | arXiv:2109.03494 | https://arxiv.org/abs/2109.03494v2 | - |
| wu-2021-zuchongzhi | Wu et al. | 2021 | Strong quantum computational advantage using a superconducting quantum processor | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.180501 | arXiv:2106.14734 | https://arxiv.org/abs/2106.14734v1 | - |
| kalachev-2021-sampling | Kalachev et al. | 2021 | Classical Sampling of Random Quantum Circuits with Bounded Fidelity | arXiv | Preprint | Research | - | arXiv:2112.15083 | https://arxiv.org/abs/2112.15083v1 | - |
| zhong-2021-jiuzhang2 | Zhong et al. | 2021 | Phase-Programmable Gaussian Boson Sampling Using Stimulated Squeezed Light | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.180502 | arXiv:2106.15534 | https://arxiv.org/abs/2106.15534v2 | - |
| deng-2023-jiuzhang3 | Deng et al. | 2023 | Gaussian Boson Sampling with Pseudo-Photon-Number Resolving Detectors and Quantum Computational Advantage | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.131.150601 | arXiv:2304.12240 | https://arxiv.org/abs/2304.12240v3 | - |
| liu-2025-jiuzhang4 | Liu et al. | 2025 | Robust quantum computational advantage with programmable 3050-photon Gaussian boson sampling | arXiv | Preprint | Research | - | arXiv:2508.09092 | https://arxiv.org/abs/2508.09092v3 | Nature text (2026) not read. Preprint of the work keyed liu-2026-jiuzhang, kept because ustc-advantage cites this version |
| qi-2020-noisy | Qi et al. | 2020 | Regimes of classical simulability for noisy Gaussian boson sampling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.124.100502 | arXiv:1905.12075 | https://arxiv.org/abs/1905.12075v2 | - |
| martinez-cifuentes-2023-squashed | Martínez-Cifuentes et al. | 2023 | Classical models may be a better explanation of the Jiuzhang 1.0 Gaussian Boson Sampler than its targeted squeezed light model | Quantum | Paper | Research | 10.22331/q-2023-08-08-1076 | arXiv:2207.10058 | https://arxiv.org/abs/2207.10058v6 | - |
| liu-2025-low-entanglement | Liu et al. | 2025 | Efficient simulation of low-entanglement bosonic Gaussian states in polynomial time | arXiv | Preprint | Research | - | arXiv:2512.10643 | https://arxiv.org/abs/2512.10643v2 | - |
| deng-2023-graphs | Deng et al. | 2023 | Solving Graph Problems Using Gaussian Boson Sampling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.190601 | arXiv:2302.00936 | https://arxiv.org/abs/2302.00936v2 | - |
| oh-2024-graphs | Oh et al. | 2024 | Quantum-inspired classical algorithm for graph problems by Gaussian boson sampling | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.020341 | arXiv:2302.00536 | https://arxiv.org/abs/2302.00536v2 | - |
| zhu-2006-transverse | Zhu, Monroe and Duan | 2006 | Trapped ion quantum computation with transverse phonon modes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.97.050505 | arXiv:quant-ph/0601159 | https://arxiv.org/abs/quant-ph/0601159v1 | - |
| zulehner-2017-dd | Zulehner and Wille | 2017 | Advanced simulation of quantum computations | arXiv | Paper | Research | - | arXiv:1707.00865 | https://arxiv.org/abs/1707.00865v3 | v3 |
| zwiebach-2013-805 | Zwiebach | 2013 | 8.05 Quantum Physics II, Fall 2013: Lecture Notes | MIT OpenCourseWare | Lecture notes | University | - | - | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/pages/lecture-notes/ | - |
| zwiebach-2016-804 | Zwiebach | 2016 | 8.04 Quantum Physics I, Spring 2016: Lecture Notes | MIT OpenCourseWare | Lecture notes | University | - | - | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/pages/lecture-notes/ | - |
| dasu-2026-logical | Dasu et al. | 2026 | Computing with many encoded logical qubits beyond break-even | arXiv | Preprint | Research | - | arXiv:2602.22211 | https://arxiv.org/abs/2602.22211 | - |
| lavasani-2026-color | Lavasani et al. | 2026 | Quantum error correction well below the color code threshold | arXiv | Preprint | Research | - | arXiv:2610.24077 | https://arxiv.org/abs/2610.24077 | - |
| paetznick-2024-logical | Paetznick et al. | 2024 | Demonstration of logical qubits and repeated error correction with better-than-physical error rates | arXiv | Paper | Research | - | arXiv:2404.02280 | https://arxiv.org/abs/2404.02280 | - |
| reichardt-2024-neutral | Reichardt et al. | 2024 | Fault-tolerant quantum computation with a neutral atom processor | arXiv | Paper | Research | - | arXiv:2411.11822 | https://arxiv.org/abs/2411.11822 | - |
| quantinuum-2026-skinny | Quantinuum | 2026 | Skinny Logic: Quantum Codes Go on a Diet | Quantinuum | Report | Intro | - | - | https://www.quantinuum.com/blog/skinny-logic-quantum-codes-go-on-a-diet | March 4 announcement |
| wootters-1998-formation | Wootters | 1998 | Entanglement of Formation of an Arbitrary State of Two Qubits | Physical Review Letters | Paper | Research | - | arXiv:quant-ph/9709029 | https://arxiv.org/abs/quant-ph/9709029 | - |
| vidal-2002-negativity | Vidal and Werner | 2002 | A computable measure of entanglement | Physical Review A | Paper | Research | - | arXiv:quant-ph/0102117 | https://arxiv.org/abs/quant-ph/0102117 | - |
| christandl-2004-squashed | Christandl and Winter | 2004 | "Squashed Entanglement" - An Additive Entanglement Measure | Journal of Mathematical Physics | Paper | Research | - | arXiv:quant-ph/0308088 | https://arxiv.org/abs/quant-ph/0308088 | - |
| bennett-1996-purification | Bennett et al. | 1996 | Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.76.722 | arXiv:quant-ph/9511027 | https://arxiv.org/abs/quant-ph/9511027 | BBPSSW recurrence protocol |
| deutsch-1996-qpa | Deutsch et al. | 1996 | Quantum Privacy Amplification and the Security of Quantum Cryptography over Noisy Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.2818 | arXiv:quant-ph/9604039 | https://arxiv.org/abs/quant-ph/9604039 | DEJMPS recurrence variant |
| tomamichel-2011-uncertainty | Tomamichel and Renner | 2011 | Uncertainty Relation for Smooth Entropies | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.110506 | arXiv:1009.2015 | https://arxiv.org/abs/1009.2015 | arXiv title: "The Uncertainty Relation for Smooth Entropies" |
| horodecki-1996-inseparability | Horodecki and Horodecki | 1996 | Information-theoretic aspects of inseparability of mixed states | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.1838 | arXiv:quant-ph/9607007 | https://arxiv.org/abs/quant-ph/9607007 | Theorem 1: separable states have S(AB) >= max(S(A), S(B)). arXiv title: "Information-theoretic aspects of quantum inseparability of mixed states" |
| henderson-2001-correlations | Henderson and Vedral | 2001 | Classical, quantum and total correlations | Journal of Physics A: Mathematical and General | Paper | Research | 10.1088/0305-4470/34/35/315 | arXiv:quant-ph/0105028 | https://arxiv.org/abs/quant-ph/0105028 | - |
| boyer-2016-zero-discord | Boyer | 2016 | Zero discord implies classicality | arXiv | Paper | Research | - | arXiv:1608.08136 | https://arxiv.org/abs/1608.08136v1 | Petz proof and arbitrary POVM extension pp. 1–2; #494 independently reconstructs the characterization |
| ruskai-2002-equality | Ruskai | 2002 | Inequalities for Quantum Entropy: A Review with Conditions for Equality | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1497701 | arXiv:quant-ph/0205064 | https://arxiv.org/abs/quant-ph/0205064 | Sec. 7.2: Holevo bound equality only for commuting states |
| hastings-2009-superadditivity | Hastings | 2009 | Superadditivity of communication capacity using entangled inputs | Nature Physics | Paper | Research | 10.1038/nphys1224 | arXiv:0809.3972 | https://arxiv.org/abs/0809.3972 | - |
| nussbaum-2009-chernoff | Nussbaum and Szkoła | 2009 | The Chernoff lower bound for symmetric quantum hypothesis testing | The Annals of Statistics | Paper | Research | 10.1214/08-AOS593 | arXiv:quant-ph/0607216 | https://arxiv.org/abs/quant-ph/0607216 | - |
| kalev-2008-broadcast | Kalev and Hen | 2008 | No-Broadcasting Theorem and Its Classical Counterpart | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.210502 | arXiv:0704.1754 | https://arxiv.org/abs/0704.1754 | arXiv title: "The No-Broadcasting Theorem and its Classical Counterpart" |
| divincenzo-1998-noisy | DiVincenzo, Shor and Smolin | 1998 | Quantum-channel capacity of very noisy channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.57.830 | arXiv:quant-ph/9706061 | https://arxiv.org/abs/quant-ph/9706061 | arXiv title: "Quantum Channel Capacity of Very Noisy Channels" |
| devetak-2005-simultaneous | Devetak and Shor | 2005 | The Capacity of a Quantum Channel for Simultaneous Transmission of Classical and Quantum Information | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-005-1317-6 | arXiv:quant-ph/0311131 | https://arxiv.org/abs/quant-ph/0311131 | Degradable channels: Appendix B |
| renner-2005-thesis | Renner | 2005 | Security of Quantum Key Distribution | PhD thesis, ETH Zurich | Paper | Research | - | arXiv:quant-ph/0512258 | https://arxiv.org/abs/quant-ph/0512258 | Min- and max-entropy: Section 3.1; H_max is log rank |
| renes-2012-compression | Renes and Renner | 2012 | One-Shot Classical Data Compression With Quantum Side Information and the Distillation of Common Randomness or Secret Keys | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2011.2177589 | arXiv:1008.0452 | https://arxiv.org/abs/1008.0452 | - |
| poyatos-1997-qpt | Poyatos, Cirac and Zoller | 1997 | Complete Characterization of a Quantum Process: The Two-Bit Quantum Gate | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.390 | arXiv:quant-ph/9611013 | https://arxiv.org/abs/quant-ph/9611013 | arXiv title: "Complete Characterization of a Quantum Process: the Two-Bit Quantum Gate" |
| blume-kohout-2017-gst | Blume-Kohout et al. | 2017 | Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography | Nature Communications | Paper | Research | 10.1038/ncomms14485 | arXiv:1605.07674 | https://arxiv.org/abs/1605.07674 | - |
| cai-2004-wiretap | Cai, Winter and Yeung | 2004 | Quantum privacy and quantum wiretap channels | Problems of Information Transmission | Paper | Research | 10.1007/s11122-005-0002-x | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt#page=15 | Original Russian text (Problemy Peredachi Informatsii 40(4), printed pp. 26–47), §5 Theorem 3 Eqs. (24)–(25), PDF p15 (printed p. 40); Theorem 4, PDF p17 (printed p. 42). Mobile publisher full text downloaded HTTP 200; desktop route returned 403. English DOI retained. |
| smith-2008-private | Smith | 2008 | Private classical capacity with a symmetric side channel and its application to quantum cryptography | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.022306 | arXiv:0705.3838 | https://arxiv.org/abs/0705.3838 | arXiv title: "The private classical capacity with a symmetric side channel and its application to quantum cryptography" ; P=Q for degradable channels (abstract)|
| emerson-2005-twirl | Emerson, Alicki and Życzkowski | 2005 | Scalable noise estimation with random unitary operators | Journal of Optics B: Quantum and Semiclassical Optics | Paper | Research | 10.1088/1464-4266/7/10/021 | arXiv:quant-ph/0503243 | https://arxiv.org/abs/quant-ph/0503243 | arXiv title: "Scalable Noise Estimation with Random Unitary Operators" |
| magesan-2012-interleaved | Magesan et al. | 2012 | Efficient Measurement of Quantum Gate Error by Interleaved Randomized Benchmarking | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.080505 | arXiv:1203.4550 | https://arxiv.org/abs/1203.4550 | - |
| hayashi-2006-qrac | Hayashi et al. | 2006 | (4,1)-Quantum random access coding does not exist—one qubit is not enough to recover one of four bits | New Journal of Physics | Paper | Research | 10.1088/1367-2630/8/8/129 | arXiv:quant-ph/0604061 | https://arxiv.org/abs/quant-ph/0604061 | arXiv title: "(4,1)-Quantum Random Access Coding Does Not Exist"; also credits Chuang for the 3-to-1 code |
| winter-2016-coherence | Winter and Yang | 2016 | Operational Resource Theory of Coherence | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.116.120404 | arXiv:1506.07975 | https://arxiv.org/abs/1506.07975v3 | Theorems 6 and 8 (PDF pp. 3–4) |
| streltsov-2015-entanglement | Streltsov et al. | 2015 | Measuring Quantum Coherence with Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.020403 | arXiv:1502.05876 | https://arxiv.org/abs/1502.05876 | - |
| koashi-2001-mixed | Koashi and Imoto | 2001 | Compressibility of Quantum Mixed-State Signals | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.017902 | arXiv:quant-ph/0103128 | https://arxiv.org/abs/quant-ph/0103128 | arXiv title: "Compressibility of Mixed-State Signals" |
| reeb-2014-landauer | Reeb and Wolf | 2014 | An improved Landauer principle with finite-size corrections | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/10/103011 | arXiv:1306.4352 | https://arxiv.org/abs/1306.4352 | - |
| brandao-2015-second | Brandão et al. | 2015 | The second laws of quantum thermodynamics | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.1411728112 | arXiv:1305.5278 | https://arxiv.org/abs/1305.5278v4 | Appendix C; Appendix F Theorems 18, 20, distinct catalyst models; Appendix G error regimes |
| ambainis-2008-sr | Ambainis, Leung, Mančinska and Ozols | 2008 | Quantum Random Access Codes with Shared Randomness | arXiv | Paper | Research | - | arXiv:0810.2937 | https://arxiv.org/abs/0810.2937 | - |
| horodecki-2005-bound-key | Horodecki, Horodecki, Horodecki and Oppenheim | 2005 | Secure key from bound entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.94.160502 | arXiv:quant-ph/0309110 | https://arxiv.org/abs/quant-ph/0309110 | - |
| campbell-2010-bound | Campbell and Browne | 2010 | Bound States for Magic State Distillation in Fault-Tolerant Quantum Computation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.104.030503 | arXiv:0908.0836 | https://arxiv.org/abs/0908.0836 | - |
| veitch-2012-negativity | Veitch et al. | 2012 | Negative quasi-probability as a resource for quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/14/11/113011 | arXiv:1201.1256 | https://arxiv.org/abs/1201.1256 | arXiv title: "Negative Quasi-Probability as a Resource for Quantum Computation" |
| bennett-1992-superdense | Bennett and Wiesner | 1992 | Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.69.2881 | - | - | Paid; body not read here (no author, publisher or repository copy found, 2026-12-11; a university course copy exists but is not used, owner decision on #504). watrous-tqi §6.5 p. 389 (PDF p. 397) credits dense coding to this paper; protocol in watrous-2025-understanding §4.2 and watrous-tqi Example 6.55. See docs/audits/repairs/504.md |
| king-2003-depolarizing | King | 2003 | The capacity of the quantum depolarizing channel | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2002.806153 | arXiv:quant-ph/0204172 | https://arxiv.org/abs/quant-ph/0204172 | First arXiv version 2002; additivity of the Holevo quantity for the depolarizing channel |
| lieb-1973-ssa | Lieb and Ruskai | 1973 | Proof of the strong subadditivity of quantum-mechanical entropy | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1666274 | - | - | Paid; body not read here. nielsen-2004-ssa p. 2 credits the original proof to Lieb and Ruskai; a proof is in Watrous §5.2.3 and in nielsen-2004-ssa. See docs/audits/batch-15-historical.md |
| hayden-2004-ssa-equality | Hayden, Jozsa, Petz and Winter | 2004 | Structure of states which satisfy strong subadditivity of quantum entropy with equality | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-004-1049-z | arXiv:quant-ph/0304007 | https://arxiv.org/abs/quant-ph/0304007 | Theorem 6: equality iff the system B splits as a direct sum of tensor products (quantum Markov chain); eq. 6 writes the gap as a relative-entropy difference |
| shor-2004-additivity | Shor | 2004 | Equivalence of additivity questions in quantum information theory | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-003-0981-7 | arXiv:quant-ph/0305035 | https://arxiv.org/abs/quant-ph/0305035 | First arXiv version 2003 |
| smith-2008-symmetric | Smith, Smolin and Winter | 2008 | The quantum capacity with symmetric side channels | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2008.928269 | arXiv:quant-ph/0607039 | https://arxiv.org/abs/quant-ph/0607039 | First arXiv version 2006; assisted capacity Q_A |
| cirelson-1980-chsh | Cirel'son | 1980 | Quantum generalizations of Bell's inequality | Letters in Mathematical Physics | Paper | Research | 10.1007/BF00417500 | - | https://ma.huji.ac.il/~ohadfeld/Tsirelson/download/qbell80.pdf#page=2 | Theorem 1; operator proof also in Brunner et al. §II.C.1 |
| storz-2023-bell | Storz et al. | 2023 | Loophole-free Bell inequality violation with superconducting circuits | Nature | Paper | Research | 10.1038/s41586-023-05885-0 | - | https://circuitqedsherbrooke.ca/wp-content/uploads/2024/07/s41586-023-05885-0.pdf#page=5 | Fig. 5, results and statistical analysis |
| fischer-2001-zeno | Fischer et al. | 2001 | Observation of the Quantum Zeno and Anti-Zeno Effects in an Unstable System | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.040402 | arXiv:quant-ph/0104035 | https://arxiv.org/abs/quant-ph/0104035 | Figs. 3–5, measured survival and anti-Zeno |
| popescu-1994-axiom | Popescu and Rohrlich | 1994 | Quantum nonlocality as an axiom | Foundations of Physics | Paper | Research | 10.1007/BF02058098 | - | - | PR box; see Brunner et al. §II.C.2 |
| pawlowski-2009-ic | Pawłowski et al. | 2009 | Information causality as a physical principle | Nature | Paper | Research | 10.1038/nature08400 | arXiv:0905.2292 | - | - |
| navascues-2008-hierarchy | Navascués, Pironio and Acín | 2008 | A convergent hierarchy of semidefinite programs characterizing the set of quantum correlations | New Journal of Physics | Paper | Research | 10.1088/1367-2630/10/7/073013 | arXiv:0803.4290 | - | - |
| navascues-2009-glance | Navascués and Wunderlich | 2009 | A glance beyond the quantum model | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.2009.0453 | arXiv:0907.0372 | - | Macroscopic locality; see Brunner et al. §V.C.2.a |
| cavalcanti-2010-ml | Cavalcanti, Salles and Scarani | 2010 | Macroscopically local correlations can violate information causality | Nature Communications | Paper | Research | 10.1038/ncomms1138 | arXiv:1008.2624 | - | - |
| gachechiladze-2026-ic | Gachechiladze and Miklin | 2026 | Information Causality Characterizes the Set of Quantum Correlations in the Simplest Bell Scenario | arXiv | Preprint | Research | - | arXiv:2609.10508 | https://arxiv.org/abs/2609.10508v1 | Posted 9 September 2026; not peer reviewed |
| horodecki-1995-chsh | Horodecki, Horodecki and Horodecki | 1995 | Violating Bell inequality by mixed states: necessary and sufficient condition | Physics Letters A | Paper | Research | 10.1016/0375-9601(95)00214-N | - | - | Two-qubit CHSH criterion; also used by steering |
| hall-cheng-2022-chsh | Hall and Cheng | 2022 | Generalising the Horodecki criterion to nonprojective qubit observables | Journal of Physics A | Paper | Research | 10.1088/1751-8121/ac44ee | arXiv:2109.09890 | https://arxiv.org/abs/2109.09890v3 | arXiv title: "Generalising the Horodecki criterion to nonprojective qubit measurements"; Eq. 9: all binary observables can attain max(2, H(T)). |
| mckague-2012-singlet | McKague, Yang and Scarani | 2012 | Robust self-testing of the singlet | Journal of Physics A: Mathematical and Theoretical | Paper | Research | 10.1088/1751-8113/45/45/455304 | arXiv:1203.2976 | - | - |
| kaniewski-2016-bounds | Kaniewski | 2016 | Analytic and Nearly Optimal Self-Testing Bounds for the Clauser-Horne-Shimony-Holt and Mermin Inequalities | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.070402 | arXiv:1604.08176 | - | - |
| coladangelo-2017-pure | Coladangelo, Goh and Scarani | 2017 | All pure bipartite entangled states can be self-tested | Nature Communications | Paper | Research | 10.1038/ncomms15485 | arXiv:1611.08062 | - | - |
| reichardt-2013-classical | Reichardt, Unger and Vazirani | 2013 | Classical command of quantum systems | Nature | Paper | Research | 10.1038/nature12035 | arXiv:1209.0449 | - | arXiv title: "Classical command of quantum systems via rigidity of CHSH games" |
| werner-1989-hidden | Werner | 1989 | Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model | Physical Review A | Paper | Research | 10.1103/PhysRevA.40.4277 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11). Model for p up to 1/2; see Uola et al. §III.A |
| cavalcanti-2009-steering | Cavalcanti et al. | 2009 | Experimental criteria for steering and the Einstein-Podolsky-Rosen paradox | Physical Review A | Paper | Research | 10.1103/PhysRevA.80.032112 | arXiv:0907.1109 | - | - |
| acin-2006-grothendieck | Acín, Gisin and Toner | 2006 | Grothendieck's constant and local models for noisy entangled quantum states | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.062105 | arXiv:quant-ph/0606138 | - | - |
| vertesi-2008-werner | Vértesi | 2008 | More efficient Bell inequalities for Werner states | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.032112 | arXiv:0806.0096 | - | - |
| hirsch-2017-werner | Hirsch et al. | 2017 | Better local hidden variable models for two-qubit Werner states and an upper bound on the Grothendieck constant K_G(3) | Quantum | Paper | Research | 10.22331/q-2017-04-25-3 | arXiv:1609.06114 | - | - |
| designolle-2023-fw | Designolle et al. | 2023 | Improved local models and new Bell inequalities via Frank-Wolfe algorithms | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.5.043059 | arXiv:2302.04721 | https://arxiv.org/abs/2302.04721v4 | Corrected v4, Table I and Eqs. 4–5; rounded historical thresholds |
| designolle-2026-grothendieck | Designolle, Vértesi and Pokutta | 2026 | Better bounds on finite-order Grothendieck constants with applications to Bell nonlocality | Physical Review A | Paper | Research | 10.1103/m5mn-c5dx | arXiv:2409.03739 | https://arxiv.org/abs/2409.03739v4 | arXiv title: "Better bounds on finite-order Grothendieck constants"; Table II(b), exact reported d=3 lower bound |
| marton-2026-ibb | Márton et al. | 2026 | Exact classical bounds of bipartite correlation Bell inequalities using improved branch-and-bound | arXiv | Preprint | Research | - | arXiv:2611.22893 | https://arxiv.org/abs/2611.22893v1 | Preprint, Table 4: exact classical bound, numerical vector value; #491 rational witness |
| zhang-2024-werner-steering | Zhang and Chitambar | 2024 | Exact Steering Bound for Two-Qubit Werner States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.132.250201 | arXiv:2309.09960 | https://arxiv.org/abs/2309.09960 | Exact single-round POVM steering threshold |
| renner-2024-qubit-compatibility | Renner | 2024 | Compatibility of Generalized Noisy Qubit Measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.132.250202 | arXiv:2309.12290 | https://arxiv.org/abs/2309.12290 | Local models for Werner states with arbitrary POVMs |
| renner-wolf-2023-rebuttal | Renner and Wolf | 2023 | The debate over QKD: A rebuttal to the NSA's objections | arXiv | Preprint | Graduate | - | arXiv:2307.15116 | https://arxiv.org/abs/2307.15116v1 | v1, 27 July 2023; quotes the NSA page as read 26 July 2023 |
| hausel-2000-cube | Hausel, Makai and Szűcs | 2000 | Inscribing cubes and covering by rhombic dodecahedra via equivariant topology | Mathematika | Paper | Research | 10.1112/S0025579300015965 | arXiv:math/9906066 | https://arxiv.org/abs/math/9906066v2 | Theorem 1 and Proposition 4, §2; cube lemma for #492 proof supplement |
| quintino-2015-general | Quintino et al. | 2015 | Inequivalence of entanglement, steering, and Bell nonlocality for general measurements | Physical Review A | Paper | Research | 10.1103/PhysRevA.92.032107 | arXiv:1501.03332 | - | - |
| barrett-2002-povm | Barrett | 2002 | Nonsequential positive-operator-valued measurements on entangled mixed states do not always violate a Bell inequality | Physical Review A | Paper | Research | 10.1103/PhysRevA.65.042302 | arXiv:quant-ph/0107045 | - | - |
| popescu-1995-hidden | Popescu | 1995 | Bell's inequalities and density matrices: revealing "hidden" nonlocality | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.74.2619 | arXiv:quant-ph/9502005 | https://arxiv.org/abs/quant-ph/9502005 | See Brunner et al. §III.A |
| werner-2001-dense | Werner | 2001 | All teleportation and dense coding schemes | Journal of Physics A | Paper | Research | 10.1088/0305-4470/34/35/332 | arXiv:quant-ph/0003070 | https://arxiv.org/abs/quant-ph/0003070 | Dense coding for d levels from unitary operator bases |
| horodecki-2008-key | Horodecki, Pankowski, Horodecki and Horodecki | 2008 | Low-Dimensional Bound Entanglement With One-Way Distillable Cryptographic Key | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2008.921709 | arXiv:quant-ph/0506203 | https://arxiv.org/abs/quant-ph/0506203 | PPT 4 by 4 state, eq. 15 |
| saunders-2010-steering | Saunders et al. | 2010 | Experimental EPR-steering using Bell-local states | Nature Physics | Paper | Research | 10.1038/nphys1766 | arXiv:0909.0805 | https://arxiv.org/abs/0909.0805 | arXiv title: "Experimental EPR-Steering of Bell-local States"; Platonic-solid axes in Fig. 2 |
| divianszky-2017-qutrit | Diviánszky, Bene and Vértesi | 2017 | Qutrit witness from the Grothendieck constant of order four | Physical Review A | Paper | Research | 10.1103/PhysRevA.96.012113 | arXiv:1707.04719 | https://arxiv.org/abs/1707.04719 | Upper bound 0.6964 on the Werner Bell threshold; listed in Designolle et al. 2023, Table I |
| li-2017-zne | Li and Benjamin | 2017 | Efficient Variational Quantum Simulator Incorporating Active Error Minimization | Physical Review X | Paper | Research | 10.1103/PhysRevX.7.021050 | arXiv:1611.09301 | - | arXiv title: "Efficient variational quantum simulator incorporating active error minimisation" |
| motzoi-2009-drag | Motzoi et al. | 2009 | Simple Pulses for Elimination of Leakage in Weakly Nonlinear Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.103.110501 | arXiv:0901.0534 | - | - |
| cywinski-2008-filter | Cywiński et al. | 2008 | How to enhance dephasing time in superconducting qubits | Physical Review B | Paper | Research | 10.1103/PhysRevB.77.174509 | arXiv:0712.2225 | - | - |
| ezzell-2023-dd | Ezzell et al. | 2023 | Dynamical decoupling for superconducting qubits: A performance survey | Physical Review Applied | Paper | Research | 10.1103/PhysRevApplied.20.064027 | arXiv:2207.03670 | - | - |
| postler-2022-ft | Postler et al. | 2022 | Demonstration of fault-tolerant universal quantum gate operations | Nature | Paper | Research | 10.1038/s41586-022-04721-1 | arXiv:2111.12654 | - | - |
| chamberland-2018-flag | Chamberland and Beverland | 2018 | Flag fault-tolerant error correction with arbitrary distance codes | Quantum | Paper | Research | 10.22331/q-2018-02-08-53 | arXiv:1708.02246 | - | - |
| shor-1996-ft | Shor | 1996 | Fault-tolerant quantum computation | Proceedings of the 37th Annual Symposium on Foundations of Computer Science (FOCS) | Paper | Research | 10.1109/SFCS.1996.548464 | arXiv:quant-ph/9605011 | - | - |
| laflamme-1996-perfect | Laflamme et al. | 1996 | Perfect Quantum Error Correcting Code | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.198 | arXiv:quant-ph/9602019 | https://arxiv.org/abs/quant-ph/9602019 | arXiv title: "Perfect Quantum Error Correction Code" |
| steane-1996-prl | Steane | 1996 | Error Correcting Codes in Quantum Theory | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.793 | - | - | No free copy found. The same construction is in Sec. 3.3 of steane-1996-multiple |
| steane-1996-multiple | Steane | 1996 | Multiple-particle interference and quantum error correction | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.1996.0136 | arXiv:quant-ph/9601029 | https://arxiv.org/abs/quant-ph/9601029 | arXiv title: "Multiple Particle Interference and Quantum Error Correction"; lesson links arXiv v3 pages 17, 18 and 20 |
| calderbank-1996-good | Calderbank and Shor | 1996 | Good quantum error-correcting codes exist | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.1098 | arXiv:quant-ph/9512032 | https://arxiv.org/abs/quant-ph/9512032 | Theorem 1 is on page 11 of arXiv v2; abstract gives the rate 1 - 2H2(2t/n) |
| anderson-2014-conversion | Anderson, Duclos-Cianci and Poulin | 2014 | Fault-Tolerant Conversion between the Steane and Reed-Muller Quantum Codes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.080501 | arXiv:1403.2734 | https://arxiv.org/abs/1403.2734 | arXiv title: "Fault-tolerant conversion between the Steane and Reed-Muller quantum codes" |
| zeng-2007-transversality | Zeng, Cross and Chuang | 2007 | Transversality versus Universality for Additive Quantum Codes | arXiv | Paper | Research | - | arXiv:0706.1382 | https://arxiv.org/abs/0706.1382 | Published in IEEE Transactions on Information Theory (2011) |
| hahn-1950-echoes | Hahn | 1950 | Spin Echoes | Physical Review | Paper | Research | 10.1103/PhysRev.80.580 | - | - | No lawful free copy reached; not read from a lawful copy. Credit read from degen-2017-sensing, p. 20 |
| carr-1954-purcell | Carr and Purcell | 1954 | Effects of Diffusion on Free Precession in Nuclear Magnetic Resonance Experiments | Physical Review | Paper | Research | 10.1103/PhysRev.94.630 | - | - | No lawful free copy reached; not read from a lawful copy. Credit read from degen-2017-sensing, p. 21 |
| yoder-2016-twist | Yoder and Kim | 2016 | The surface code with a twist | arXiv | Paper | Research | - | arXiv:1612.04795 | - | Cited in fault-tolerance: a two-extra-qubit scheme for the Steane code, earlier than Chao and Reichardt, who credit it in their Table I |
| rains-1999-distance-two | Rains | 1999 | Quantum codes of minimum distance two | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.746807 | arXiv:quant-ph/9704043 | https://arxiv.org/abs/quant-ph/9704043 | Lesson links arXiv v1 page 9 (Corollary 10: every ((5,2,3)) code is locally equivalent to the [[5,1,3]]) |
| rains-2000-polynomial-invariants | Rains | 2000 | Polynomial invariants of quantum codes | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.817508 | arXiv:quant-ph/9704042 | https://arxiv.org/abs/quant-ph/9704042v1 | Theorem 6, PDF pp. 8–9: quartic commutator used in #516 proof follow-up |
| endo-2018-practical | Endo, Benjamin and Li | 2018 | Practical Quantum Error Mitigation for Near-Future Applications | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.031027 | arXiv:1712.09271 | - | - |
| kandala-2019-mitigation | Kandala et al. | 2019 | Error mitigation extends the computational reach of a noisy quantum processor | Nature | Paper | Research | 10.1038/s41586-019-1040-7 | arXiv:1805.04492 | - | arXiv title: "Extending the computational reach of a noisy superconducting quantum processor" |
| giurgica-tiron-2020-zne | Giurgica-Tiron et al. | 2020 | Digital zero noise extrapolation for quantum error mitigation | 2020 IEEE International Conference on Quantum Computing and Engineering (QCE) | Paper | Research | 10.1109/QCE49297.2020.00045 | arXiv:2005.10921 | - | - |
| dankert-2009-twirl | Dankert et al. | 2009 | Exact and approximate unitary 2-designs and their application to fidelity estimation | Physical Review A | Paper | Research | 10.1103/PhysRevA.80.012304 | arXiv:quant-ph/0606161 | - | arXiv title: "Exact and Approximate Unitary 2-Designs: Constructions and Applications" |
| hashim-2021-rc | Hashim et al. | 2021 | Randomized Compiling for Scalable Quantum Computing on a Noisy Superconducting Quantum Processor | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.041039 | arXiv:2010.00215 | - | arXiv title: "Randomized compiling for scalable quantum computing on a noisy superconducting quantum processor" |
| mcardle-2019-sv | McArdle, Yuan and Benjamin | 2019 | Error-Mitigated Digital Quantum Simulation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.122.180501 | arXiv:1807.02467 | - | - |
| bonet-monroig-2018-sv | Bonet-Monroig et al. | 2018 | Low-cost error mitigation by symmetry verification | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062339 | arXiv:1807.10050 | - | - |
| koczor-2021-esd | Koczor | 2021 | Exponential Error Suppression for Near-Term Quantum Devices | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.031057 | arXiv:2011.05942 | - | - |
| ghosh-2012-surface | Ghosh, Fowler and Geller | 2012 | Surface code with decoherence: An analysis of three superconducting architectures | Physical Review A | Paper | Research | 10.1103/PhysRevA.86.062318 | arXiv:1210.5799 | https://arxiv.org/abs/1210.5799 | Lesson cites Sec. II.C, Eq. 10 (twirled amplitude and phase damping) |
| poulin-2005-subsystem | Poulin | 2005 | Stabilizer Formalism for Operator Quantum Error Correction | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.95.230504 | arXiv:quant-ph/0508131 | https://arxiv.org/abs/quant-ph/0508131 | - |
| aliferis-2007-bs | Aliferis and Cross | 2007 | Subsystem Fault Tolerance with the Bacon-Shor Code | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.220502 | arXiv:quant-ph/0610063 | https://arxiv.org/abs/quant-ph/0610063 | Abstract: lower bound 1.94e-4 on the threshold for adversarial stochastic noise (read from the arXiv abstract) |
| aliferis-2007-thesis | Aliferis | 2007 | Level Reduction and the Quantum Threshold Theorem | California Institute of Technology | Thesis | Research | - | arXiv:quant-ph/0703230 | https://arxiv.org/pdf/quant-ph/0703230v2#page=99 | PhD thesis, arXiv v2 (2011); Ch. 5.3.3.2 Eqs. 5.17-5.19, independent check of published Bacon-Shor threshold recurrence |
| bravyi-2006-ising | Bravyi | 2006 | Universal quantum computation with the ν=5∕2 fractional quantum Hall state | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.042313 | arXiv:quant-ph/0511178 | https://arxiv.org/abs/quant-ph/0511178v1 | v1 pp. 1-2; journal text not read |
| bravyi-2010-tradeoffs | Bravyi, Poulin and Terhal | 2010 | Tradeoffs for Reliable Quantum Information Storage in 2D Systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.104.050503 | arXiv:0909.5200 | https://arxiv.org/abs/0909.5200 | Abstract: k d^2 = O(n) for local 2D codes |
| bravyi-2010-stability | Bravyi, Hastings and Michalakis | 2010 | Topological quantum order: stability under local perturbations | Journal of Mathematical Physics | Paper | Research | 10.1063/1.3490195 | arXiv:1001.0344 | https://arxiv.org/abs/1001.0344v1 | Theorem 1: zero temperature, weak static local perturbations |
| tillich-2014-hgp | Tillich and Zemor | 2014 | Quantum LDPC Codes With Positive Rate and Minimum Distance Proportional to the Square Root of the Blocklength | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2013.2292061 | arXiv:0903.0566 | https://arxiv.org/abs/0903.0566 | arXiv title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2}" |
| rowshan-2026-bb-distance | Rowshan and Devitt | 2026 | Logical Operator Decomposition for Distance Analysis of Bivariate Bicycle Codes | arXiv | Paper | Research | - | arXiv:2609.39395 | https://arxiv.org/abs/2609.39395v2 | Preprint v2, exact distance search. |
| wang-2025-low-overhead | Wang et al. | 2025 | Demonstration of low-overhead quantum error correction codes | arXiv | Paper | Research | - | arXiv:2505.09684 | https://arxiv.org/abs/2505.09684 | Hardware demonstration; preprint. |
| panteleev-2022-good | Panteleev and Kalachev | 2022 | Asymptotically good Quantum and locally testable classical LDPC codes | Proceedings of the 54th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3519935.3520017 | arXiv:2111.03654 | https://arxiv.org/abs/2111.03654 | arXiv title: "Asymptotically Good Quantum and Locally Testable Classical LDPC Codes" |
| perlin-2026-ft | Perlin et al. | 2026 | Fault-Tolerant Execution of Error-Corrected Quantum Algorithms | Physical Review X | Paper | Research | 10.1103/gnq3-c2df | arXiv:2603.04584 | https://arxiv.org/abs/2603.04584 | Phys. Rev. X 16, 041048 (19 November 2026), open access (CC BY). arXiv title: "Fault-tolerant execution of error-corrected quantum algorithms" |
| he-2025-iceberg | He et al. | 2025 | Performance of quantum approximate optimization with quantum error detection | Communications Physics | Paper | Research | 10.1038/s42005-025-02136-8 | arXiv:2409.12104 | https://arxiv.org/abs/2409.12104 | arXiv title: "Performance of Quantum Approximate Optimization with Quantum Error Detection" |
| gottesman-2014-constant | Gottesman | 2014 | Fault-Tolerant quantum computation with constant overhead | Quantum Information and Computation | Paper | Research | 10.26421/QIC14.15-16-5 | arXiv:1310.2984 | https://arxiv.org/abs/1310.2984 | arXiv title: "Fault-Tolerant Quantum Computation with Constant Overhead" |
| chamberland-2022-cat | Chamberland et al. | 2022 | Building a Fault-Tolerant Quantum Computer Using Concatenated Cat Codes | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.010329 | arXiv:2012.04108 | https://arxiv.org/abs/2012.04108 | arXiv title: "Building a fault-tolerant quantum computer using concatenated cat codes" |
| bravyi-2012-haah | Bravyi and Haah | 2012 | Magic-state distillation with low overhead | Physical Review A | Paper | Research | 10.1103/PhysRevA.86.052329 | arXiv:1209.2426 | https://arxiv.org/abs/1209.2426 | arXiv title: "Magic state distillation with low overhead" |
| gidney-2024-cultivation | Gidney, Shutty and Jones | 2024 | Magic state cultivation: growing T states as cheap as CNOT gates | arXiv | Preprint | Research | - | arXiv:2409.17595 | https://arxiv.org/abs/2409.17595 | Preprint (September 2024); check for a journal version |
| lacroix-2024-color | Lacroix et al. | 2025 | Scaling and logic in the colour code on a superconducting quantum processor | Nature | Paper | Research | 10.1038/s41586-025-09061-4 | arXiv:2412.14256 | https://arxiv.org/abs/2412.14256 | Nature 645, 614 (2025); first arXiv version December 2024; arXiv title: "Scaling and logic in the color code on a superconducting quantum processor" |
| bravyi-2013-topological | Bravyi and König | 2013 | Classification of Topologically Protected Gates for Local Stabilizer Codes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.110.170503 | arXiv:1206.1609 | https://arxiv.org/abs/1206.1609 | arXiv title: "Classification of topologically protected gates for local stabilizer codes" |
| bombin-2015-gauge | Bombín | 2015 | Gauge color codes: optimal transversal gates and gauge fixing in topological stabilizer codes | New Journal of Physics | Paper | Research | 10.1088/1367-2630/17/8/083002 | arXiv:1311.0879 | https://arxiv.org/abs/1311.0879 | arXiv title: "Gauge Color Codes: Optimal Transversal Gates and Gauge Fixing in Topological Stabilizer Codes" |
| kubica-2015-universal | Kubica and Beverland | 2015 | Universal transversal gates with color codes: A simplified approach | Physical Review A | Paper | Research | 10.1103/PhysRevA.91.032330 | arXiv:1410.0069 | https://arxiv.org/abs/1410.0069 | arXiv title: "Universal transversal gates with color codes - a simplified approach" |
| gidney-2023-color | Gidney and Jones | 2023 | New circuits and an open source decoder for the color code | arXiv | Preprint | Research | - | arXiv:2312.08813 | https://arxiv.org/abs/2312.08813 | Preprint (December 2023); check for a journal version |
| napp-2013-bs | Napp and Preskill | 2013 | Optimal Bacon-Shor codes | arXiv (published in Quantum Information and Computation 2013, not checked here) | Paper | Research | - | arXiv:1209.0794 | https://arxiv.org/abs/1209.0794 | Sec. 3: no accuracy threshold for the m x m family alone; optimal finite size, for example p = 0.001 gives a 173 × 173 grid |
| yoder-2025-gross | Yoder et al. | 2025 | Tour de gross: A modular quantum computer based on bivariate bicycle codes | arXiv (preprint) | Preprint | Research | - | arXiv:2506.03094 | https://arxiv.org/abs/2506.03094 | Fault-tolerant logical instruction set for the gross and two-gross codes, circuit-noise simulation only; v1 3 Jun 2025 |
| putterman-2025-cat | Putterman et al. | 2025 | Hardware-efficient quantum error correction via concatenated bosonic qubits | Nature | Paper | Research | 10.1038/s41586-025-08642-7 | arXiv:2409.13025 | https://arxiv.org/abs/2409.13025 | Nature 638, 927 |
| yamasaki-2024-constant | Yamasaki and Koashi | 2024 | Time-Efficient Constant-Space-Overhead Fault-Tolerant Quantum Computation | Nature Physics | Paper | Research | 10.1038/s41567-023-02325-8 | arXiv:2207.08826 | https://arxiv.org/abs/2207.08826 | Nat. Phys. 20, 247 |
| gottesman-2000-local | Gottesman | 2000 | Fault-tolerant quantum computation with local gates | Journal of Modern Optics | Paper | Research | 10.1080/09500340008244046 | arXiv:quant-ph/9903099 | https://arxiv.org/abs/quant-ph/9903099 | J. Mod. Opt. 47, 333 |
| hastings-2018-sublog | Hastings and Haah | 2018 | Distillation with Sublogarithmic Overhead | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.050504 | arXiv:1709.03543 | https://arxiv.org/abs/1709.03543 | PRL 120, 050504 |
| wills-2025-constant | Wills, Hsieh and Yamasaki | 2025 | Constant-overhead magic state distillation | Nature Physics | Paper | Research | 10.1038/s41567-025-03026-0 | arXiv:2408.07764 | https://arxiv.org/abs/2408.07764 | Nat. Phys. 21, 1842 |
| rosenfeld-2025-cultivation | Rosenfeld et al. | 2025 | Magic state cultivation on a superconducting quantum processor | arXiv | Preprint | Research | - | arXiv:2512.13908 | https://arxiv.org/abs/2512.13908 | Preprint (December 2025); no journal version found |
| erhard-2021-surgery | Erhard et al. | 2021 | Entangling logical qubits with lattice surgery | Nature | Paper | Research | 10.1038/s41586-020-03079-6 | arXiv:2006.03071 | https://arxiv.org/abs/2006.03071 | Nature 589, 220 |
| wang-2026-surgery | Wang et al. | 2026 | A superconducting surface-code processor with lattice-surgery logical operations | arXiv | Preprint | Research | - | arXiv:2606.06598 | https://arxiv.org/abs/2606.06598 | Preprint (June 2026) |
| lin-2026-surface | Lin et al. | 2026 | Surface code logical operations on a superconducting quantum processor | arXiv | Preprint | Research | - | arXiv:2607.01473 | https://arxiv.org/abs/2607.01473 | Preprint (July 2026) |
| muller-2019-tls | Müller, Cole and Lisenfeld | 2019 | Towards understanding two-level-systems in amorphous solids: insights from quantum circuits | Reports on Progress in Physics | Review | Graduate | 10.1088/1361-6633/ab3a7e | arXiv:1705.01108 | https://arxiv.org/abs/1705.01108 | arXiv title: "Towards understanding two-level-systems in amorphous solids -- Insights from quantum circuits" |
| paladino-2014-1f | Paladino et al. | 2014 | 1/f noise: Implications for solid-state quantum information | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.361 | arXiv:1304.7925 | https://arxiv.org/abs/1304.7925 | - |
| harty-2014-spam | Harty et al. | 2014 | High-Fidelity Preparation, Gates, Memory, and Readout of a Trapped-Ion Quantum Bit | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.220501 | arXiv:1403.1524 | https://arxiv.org/abs/1403.1524 | arXiv title: "High-fidelity preparation, gates, memory and readout of a trapped-ion quantum bit" |
| walter-2017-readout | Walter et al. | 2017 | Rapid High-Fidelity Single-Shot Dispersive Readout of Superconducting Qubits | Physical Review Applied | Paper | Research | 10.1103/PhysRevApplied.7.054020 | arXiv:1701.06933 | - | arXiv title: "Realizing Rapid, High-Fidelity, Single-Shot Dispersive Readout of Superconducting Qubits" |
| gambetta-2007-readout | Gambetta et al. | 2007 | Protocols for optimal readout of qubits using a continuous quantum nondemolition measurement | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.012325 | arXiv:cond-mat/0701078 | - | - |
| sank-2016-mist | Sank et al. | 2016 | Measurement-Induced State Transitions in a Superconducting Qubit: Beyond the Rotating Wave Approximation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.190503 | arXiv:1606.05721 | - | - |
| kitaev-1995-stabilizer | Kitaev | 1995 | Quantum measurements and the Abelian Stabilizer Problem | arXiv | Paper | Research | - | arXiv:quant-ph/9511026 | https://arxiv.org/abs/quant-ph/9511026 | First arXiv version 1995 |
| grimsley-2018-adapt | Grimsley et al. | 2019 | An adaptive variational algorithm for exact molecular simulations on a quantum computer | Nature Communications | Paper | Research | 10.1038/s41467-019-10988-2 | arXiv:1812.11173 | https://arxiv.org/abs/1812.11173 | First arXiv version 2018 |
| erickson-2019-algorithms | Erickson | 2019 | Algorithms | Author's website | Book | University | - | - | https://jeffe.cs.illinois.edu/teaching/algorithms/book/12-nphard.pdf#page=24 | 1st edition, June 2019, CC BY 4.0; Chapter 12, Hamiltonian cycle, PDF pages 20 to 24 |
| farhi-2000-adiabatic | Farhi et al. | 2000 | Quantum Computation by Adiabatic Evolution | arXiv | Paper | Research | - | arXiv:quant-ph/0001106 | https://arxiv.org/abs/quant-ph/0001106 | First arXiv version 2000 |
| bernien-2017-simulator | Bernien et al. | 2017 | Probing many-body dynamics on a 51-atom quantum simulator | arXiv | Paper | Research | - | arXiv:1707.04344 | https://arxiv.org/abs/1707.04344 | First arXiv version 2017 |
| kandala-2017-vqe | Kandala et al. | 2017 | Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets | arXiv | Paper | Research | - | arXiv:1704.05018 | https://arxiv.org/abs/1704.05018 | First arXiv version 2017 |
| montanaro-2015-backtracking | Montanaro | 2015 | Quantum walk speedup of backtracking algorithms | arXiv | Paper | Research | - | arXiv:1509.02374 | https://arxiv.org/abs/1509.02374 | First arXiv version 2015 |
| mcclean-2018-barren | McClean et al. | 2018 | Barren plateaus in quantum neural network training landscapes | Nature Communications | Paper | Research | 10.1038/s41467-018-07090-4 | arXiv:1803.11173 | https://arxiv.org/abs/1803.11173 | First arXiv version 2018 |
| kwiat-1999-interrogation | Kwiat et al. | 1999 | High-efficiency quantum interrogation measurements via the quantum Zeno effect | arXiv | Paper | Research | - | arXiv:quant-ph/9909083 | https://arxiv.org/abs/quant-ph/9909083 | First arXiv version 1999 |
| clifford-2017-boson | Clifford and Clifford | 2018 | The Classical Complexity of Boson Sampling | SODA 2018 | Paper | Research | 10.1137/1.9781611975031.10 | arXiv:1706.01260 | https://arxiv.org/abs/1706.01260 | First arXiv version 2017 |
| lee-2020-thc | Lee et al. | 2020 | Even more efficient quantum computations of chemistry through tensor hypercontraction | arXiv | Paper | Research | - | arXiv:2011.03494 | https://arxiv.org/abs/2011.03494 | First arXiv version 2020 |
| roetteler-2008-bent | Roetteler | 2008 | Quantum algorithms for highly non-linear Boolean functions | arXiv | Paper | Research | - | arXiv:0811.3208 | https://arxiv.org/abs/0811.3208 | First arXiv version 2008 |
| childs-2013-boolean-shift | Childs, Kothari, Ozols and Roetteler | 2013 | Easy and hard functions for the Boolean hidden shift problem | arXiv | Paper | Research | - | arXiv:1304.4642 | https://arxiv.org/abs/1304.4642v1 | v1; Theorem 8 on p. 6 |
| childs-2010-isogenies | Childs, Jao and Soukharev | 2010 | Constructing elliptic curve isogenies in quantum subexponential time | arXiv | Paper | Research | - | arXiv:1012.4019 | https://arxiv.org/abs/1012.4019 | First arXiv version 2010 |
| mcardle-2018-imaginary | McArdle et al. | 2019 | Variational ansatz-based quantum simulation of imaginary time evolution | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0187-2 | arXiv:1804.03023 | https://arxiv.org/abs/1804.03023 | First arXiv version 2018 |
| coppersmith-1994-aqft | Coppersmith | 1994 | An approximate Fourier transform useful in quantum factoring | arXiv | Paper | Research | - | arXiv:quant-ph/0201067 | https://arxiv.org/abs/quant-ph/0201067v1 | IBM Research Report RC19642 of 1994, on arXiv since 2002; gate count on PDF p. 7 |
| cleve-2000-parallel | Cleve and Watrous | 2000 | Fast parallel circuits for the quantum Fourier transform | arXiv | Paper | Research | - | arXiv:quant-ph/0006004 | https://arxiv.org/abs/quant-ph/0006004v1 | v1; Theorems 1 and 2 on p. 3 |
| cleve-1997-revisited | Cleve et al. | 1997 | Quantum Algorithms Revisited | arXiv | Paper | Research | - | arXiv:quant-ph/9708016 | https://arxiv.org/abs/quant-ph/9708016 | First arXiv version 1997 |
| wang-2020-qudits | Wang et al. | 2020 | Qudits and high-dimensional quantum computing | arXiv | Paper | Research | - | arXiv:2008.00959 | https://arxiv.org/abs/2008.00959 | First arXiv version 2020 |
| pilatte-2024-correctness | Pilatte | 2024 | Unconditional correctness of recent quantum algorithms for factoring and computing discrete logarithms | arXiv | Paper | Research | - | arXiv:2404.16450 | https://arxiv.org/abs/2404.16450 | First arXiv version 2024; journal version Forum of Mathematics, Pi 14 (2026), e5 |
| van-apeldoorn-2019-games | van Apeldoorn and Gilyén | 2019 | Quantum algorithms for zero-sum games | arXiv | Paper | Research | - | arXiv:1904.03180 | https://arxiv.org/abs/1904.03180 | First arXiv version 2019 |
| vazquez-2024-cutting | Carrera Vazquez et al. | 2024 | Combining quantum processors with real-time classical communication | Nature | Paper | Research | 10.1038/s41586-024-08178-2 | arXiv:2402.17833 | - | v2 (6 January 2025) pp. 1-3, 10 |
| cortes-2021-krylov | Cortes and Gray | 2021 | Quantum Krylov subspace algorithms for ground and excited state energy estimation | arXiv | Paper | Research | - | arXiv:2109.06868 | https://arxiv.org/abs/2109.06868 | First arXiv version 2021 |
| robledo-moreno-2024-chemistry | Robledo-Moreno et al. | 2025 | Chemistry beyond the scale of exact diagonalization on a quantum-centric supercomputer | Science Advances | Paper | Research | 10.1126/sciadv.adu9991 | arXiv:2405.05068 | https://arxiv.org/abs/2405.05068 | First arXiv version 2024 |
| reinholdt-2025-qsci | Reinholdt et al. | 2025 | Critical Limitations in Quantum-Selected Configuration Interaction Methods | arXiv | Paper | Research | - | arXiv:2501.07231 | https://arxiv.org/abs/2501.07231 | Numerical comparison, v5 June 2025 |
| lloyd-2014-tda | Lloyd, Garnerone and Zanardi | 2016 | Quantum algorithms for topological and geometric analysis of data | Nature Communications | Paper | Research | 10.1038/ncomms10138 | arXiv:1408.3106 | https://arxiv.org/abs/1408.3106 | arXiv title: "Quantum algorithms for topological and geometric analysis of big data"; First arXiv version 2014 |
| berry-2022-tda | Berry et al. | 2024 | Analyzing Prospects for Quantum Advantage in Topological Data Analysis | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010319 | arXiv:2209.13581 | https://arxiv.org/abs/2209.13581 | v3, Section IV A and Appendix F |
| akhalwaya-2025-betti-monte-carlo | Akhalwaya et al. | 2025 | Comparing quantum and classical Monte Carlo algorithms for estimating Betti numbers of clique complexes | Quantum | Paper | Research | 10.22331/q-2025-10-31-1901 | arXiv:2408.16934 | https://arxiv.org/abs/2408.16934 | - |
| aharonov-2003-toffoli | Aharonov | 2003 | A Simple Proof that Toffoli and Hadamard are Quantum Universal | arXiv | Paper | Research | - | arXiv:quant-ph/0301040 | https://arxiv.org/abs/quant-ph/0301040 | First arXiv version 2003 |
| ozawa-2002-noise | Ozawa | 2002 | Universally valid reformulation of the Heisenberg uncertainty principle on noise and disturbance in measurement | arXiv | Paper | Research | - | arXiv:quant-ph/0207121 | https://arxiv.org/abs/quant-ph/0207121 | First arXiv version 2002 |
| busch-2013-disturbance | Busch, Lahti and Werner | 2013 | Proof of Heisenberg's error-disturbance relation | arXiv | Paper | Research | - | arXiv:1306.1565 | https://arxiv.org/abs/1306.1565 | First arXiv version 2013 |
| nakanishi-2018-subspace | Nakanishi, Mitarai and Fujii | 2019 | Subspace-search variational quantum eigensolver for excited states | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.1.033062 | arXiv:1810.09434 | https://arxiv.org/abs/1810.09434 | First arXiv version 2018 |
| leditzky-2017-low-noise | Leditzky, Leung and Smith | 2017 | Quantum and private capacities of low-noise channels | arXiv | Paper | Research | - | arXiv:1705.04335 | https://arxiv.org/abs/1705.04335 | First arXiv version 2017 |
| tonomura-1989-single | Tonomura et al. | 1989 | Demonstration of single-electron buildup of an interference pattern | American Journal of Physics | Paper | Research | 10.1119/1.16104 | - | - | No lawful free copy reached; not read from a lawful copy. The laboratory's own account: hitachi-doubleslit |
| hitachi-doubleslit | Hitachi | - | Double-slit experiment | Hitachi research pages | Web page | Intro | - | - | https://www.hitachi.com/rd/research/materials/quantum/doubleslit/ | The laboratory's own account of the experiment; undated, read 24 December 2026 |
| bach-2013-double | Bach et al. | 2013 | Controlled double-slit electron diffraction | New Journal of Physics | Paper | Research | 10.1088/1367-2630/15/3/033018 | arXiv:1210.6243 | https://iopscience.iop.org/1367-2630/15/3/033018/pdf/1367-2630_15_3_033018.pdf#page=3 | Publisher open access PDF. Published dimensions differ from preprint |
| walborn-2002-eraser | Walborn et al. | 2002 | Double-slit quantum eraser | Physical Review A | Paper | Research | 10.1103/PhysRevA.65.033818 | arXiv:quant-ph/0106078 | https://arxiv.org/abs/quant-ph/0106078v1 | arXiv title: "A double-slit quantum eraser"; v1 read, journal text not read; read 25 December 2026 |
| jacques-2005-single | Jacques et al. | 2005 | Single-photon wavefront-splitting interference | The European Physical Journal D | Paper | Research | 10.1140/epjd/e2005-00201-y | arXiv:2011.12664 | https://arxiv.org/abs/2011.12664v1 | arXiv title: "Single photon wavefront-splitting interference: An illustration of the light quantum in action"; v1 read, journal text not read; read 25 December 2026 |
| gerlach-1922-quantization | Gerlach and Stern | 1922 | Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld | Zeitschrift für Physik | Paper | Research | 10.1007/BF01326983 | - | https://arxiv.org/abs/2301.11343 | English translation by Bauer (2023); Results |
| jennewein-2000-random | Jennewein et al. | 2000 | A fast and compact quantum random number generator | Review of Scientific Instruments | Paper | Research | 10.1063/1.1150518 | arXiv:quant-ph/9912118 | https://arxiv.org/abs/quant-ph/9912118 | Sections II–IV |
| kavuri-2025-curby | Kavuri et al. | 2025 | Traceable random numbers from a non-local quantum advantage | Nature | Paper | Research | 10.1038/s41586-025-09054-3 | arXiv:2411.05247 | https://arxiv.org/abs/2411.05247v1 | arXiv v1 read, not the journal version |
| liu-2021-expansion | Liu et al. | 2021 | Device-independent randomness expansion against quantum side information | Nature Physics | Paper | Research | 10.1038/s41567-020-01147-2 | arXiv:1912.11159 | https://arxiv.org/abs/1912.11159v2 | arXiv v2 read |
| pironio-2013-private | Pironio and Massar | 2013 | Security of practical private randomness generation | Physical Review A | Paper | Research | 10.1103/physreva.87.012336 | arXiv:1111.6056 | https://arxiv.org/abs/1111.6056v5 | arXiv v5 read |
| fehr-2013-composability | Fehr, Gelles and Schaffner | 2013 | Security and composability of randomness expansion from Bell inequalities | Physical Review A | Paper | Research | 10.1103/physreva.87.012335 | arXiv:1111.6052 | https://arxiv.org/abs/1111.6052v3 | arXiv v3 read |
| bierhorst-2018-random | Bierhorst et al. | 2018 | Experimentally generated randomness certified by the impossibility of superluminal signals | Nature | Paper | Research | 10.1038/s41586-018-0019-0 | arXiv:1803.06219 | https://arxiv.org/abs/1803.06219 | Main results and supplementary security model |
| itano-1990-zeno | Itano et al. | 1990 | Quantum Zeno effect | Physical Review A | Paper | Research | 10.1103/PhysRevA.41.2295 | - | https://tf.nist.gov/general/pdf/858.pdf#page=4 | Table I and comparison with experiment |
| misra-1977-zeno | Misra and Sudarshan | 1977 | The Zeno’s paradox in quantum theory | Journal of Mathematical Physics | Paper | Research | 10.1063/1.523304 | - | https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf#page=4 | Theorem 1 |
| kwiat-1995-ifm | Kwiat et al. | 1995 | Interaction-free measurement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.74.4763 | - | - | No lawful free copy reached; not read from a lawful copy |
| epr-1935 | Einstein, Podolsky and Rosen | 1935 | Can quantum-mechanical description of physical reality be considered complete? | Physical Review | Paper | Research | 10.1103/PhysRev.47.777 | - | - | No lawful free copy reached; not read from a lawful copy. The argument is read from fine-2017-epr |
| bell-1964-epr | Bell | 1964 | On the Einstein Podolsky Rosen paradox | Physics Physique Fizika | Paper | Research | 10.1103/PhysicsPhysiqueFizika.1.195 | - | - | No lawful free copy reached; not read from a lawful copy |
| chsh-1969 | Clauser, Horne, Shimony and Holt | 1969 | Proposed experiment to test local hidden-variable theories | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.23.880 | - | - | No lawful free copy reached; not read from a lawful copy |
| giustina-2015-bell | Giustina et al. | 2015 | Significant-loophole-free test of Bell’s theorem with entangled photons | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.250401 | arXiv:1511.03190 | https://arxiv.org/abs/1511.03190 | Experimental design, statistical evaluation |
| shalm-2015-bell | Shalm et al. | 2015 | Strong loophole-free test of local realism | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.250402 | arXiv:1511.03189 | https://arxiv.org/abs/1511.03189 | arXiv title: "A strong loophole-free test of local realism"; experimental design and statistical evaluation |
| bohm-1957-epr | Bohm and Aharonov | 1957 | Discussion of experimental proof for the paradox of Einstein, Rosen, and Podolsky | Physical Review | Paper | Research | 10.1103/PhysRev.108.1070 | - | - | No lawful free copy reached; not read from a lawful copy. Bohm's 1951 spin version read from fine-2017-epr, Section 3.1 |
| vijayadharan-2026-bell | Vijayadharan et al. | 2026 | Postselection-loophole-free Bell test under strict spacetime constraints | arXiv | Preprint | Research | - | arXiv:2608.28190 | https://arxiv.org/abs/2608.28190v1 | PDF p3 detection limitation and distance; p7 CHSH estimate |
| parfenyev-2026-zeno | Parfenyev and Belan | 2026 | Bounds and sufficient conditions in quantum Zeno effect | arXiv | Preprint | Research | - | arXiv:2611.01679 | https://arxiv.org/abs/2611.01679v1 | Sections V and VIII; theoretical bounds and numerical illustration |
| kumar-2025-contextuality | Kumar et al. | 2025 | Quantum-Classical Separation in Bounded-Resource Tasks Arising from Measurement Contextuality | arXiv | Preprint | Research | - | arXiv:2512.02284 | https://arxiv.org/abs/2512.02284v1 | Fig. 1D and experimental magic-square results; same quantum processor |
| zeng-2026-collapse | Zeng et al. | 2026 | Precision tests of nonlinear and stochastic modifications of quantum mechanics with a 1D quantum gas | arXiv | Preprint | Research | - | arXiv:2609.07195 | https://arxiv.org/abs/2609.07195v1 | PDF p3–4, calibration and proposed sensitivity, not a new collapse observation |
| brassard-2004-ghz | Brassard, Broadbent and Tapp | 2004 | Recasting Mermin's multi-player game into the framework of pseudo-telepathy | arXiv | Paper | Research | - | arXiv:quant-ph/0408052 | https://arxiv.org/abs/quant-ph/0408052v1 | Game and classical bound |
| gottesman-1998-heisenberg | Gottesman | 1998 | The Heisenberg Representation of Quantum Computers | arXiv | Paper | Graduate | - | arXiv:quant-ph/9807006 | https://arxiv.org/abs/quant-ph/9807006 | Section 8 |
| qiskit-aer-estimator-v2 | Qiskit Aer | - | EstimatorV2 | Qiskit Aer | Official docs | Intermediate | - | - | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.primitives.EstimatorV2.html#qiskit_aer.primitives.EstimatorV2.run | run method |
| wootters-1982-cloning | Wootters and Zurek | 1982 | A single quantum cannot be cloned | Nature | Paper | Research | 10.1038/299802a0 | - | - | No lawful free copy reached; not read from a lawful copy |
| clarke-2001-idp | Clarke, Chefles, Barnett and Riis | 2001 | Experimental demonstration of optimal unambiguous state discrimination | Physical Review A | Paper | Research | 10.1103/PhysRevA.63.040305 | arXiv:quant-ph/0007063 | https://arxiv.org/abs/quant-ph/0007063v1 | Equations 1–2, experiment |
| schwindt-1999-duality | Schwindt, Kwiat and Englert | 1999 | Quantitative wave-particle duality and non-erasing quantum erasure | Physical Review A | Paper | Research | - | arXiv:quant-ph/9908072 | https://arxiv.org/abs/quant-ph/9908072v1 | Equation 1 and experimental test |
| schlosshauer-2005-measurement | Schlosshauer | 2005 | Decoherence, the measurement problem, and interpretations of quantum mechanics | Reviews of Modern Physics | Review | Research | - | arXiv:quant-ph/0312059 | https://arxiv.org/abs/quant-ph/0312059 | Measurement model and interpretation |
| passon-2006-bohmian | Passon | 2006 | What you always wanted to know about Bohmian mechanics but were afraid to ask | arXiv | Review | Graduate | - | arXiv:quant-ph/0611032 | https://arxiv.org/pdf/quant-ph/0611032v1#page=10 | Section 3.3 (p. 10) quotes the three claims of Maudlin 1995, p. 7; read 25 December 2026 |
| xenon-2026-collapse | Aprile et al. | 2026 | Challenging Spontaneous Quantum Collapse with the XENONnT Dark Matter Detector | Physical Review Letters | Paper | Research | 10.1103/2jm3-4976 | arXiv:2506.05507 | https://arxiv.org/pdf/2506.05507v2#page=4 | arXiv title: "Challenging Spontaneous Quantum Collapse with XENONnT"; v2 p. 4: limit on the CSL rate, GRW values excluded; read 25 December 2026 |
| kochen-1967-problem | Kochen and Specker | 1967 | The problem of hidden variables in quantum mechanics | Journal of Mathematics and Mechanics | Paper | Research | - | - | https://www.iumj.indiana.edu/IUMJ/FTDLOAD/1968/17/17004/pdf#page=11 | Theorem 1, pp. 69–70 (original scan) |
| mermin-1990-simple | Mermin | 1990 | Simple unified form for the major no-hidden-variables theorems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.65.3373 | - | - | No lawful free copy reached; not read from a lawful copy. Magic square read from dewolf-notes, Section 17.3 |
| durr-2004-observables | Dürr, Goldstein and Zanghì | 2004 | Quantum equilibrium and the role of operators as observables in quantum theory | Journal of Statistical Physics | Paper | Research | - | arXiv:quant-ph/0308038 | https://arxiv.org/abs/quant-ph/0308038v2 | Sections 2.6 and 8.3 |
| lanyon-2009-qudits | Lanyon et al. | 2008 | Simplifying quantum logic using higher-dimensional Hilbert spaces | Nature Physics | Paper | Research | 10.1038/nphys1150 | arXiv:0804.0272 | https://arxiv.org/abs/0804.0272v1 | arXiv title: "Quantum computing using shortcuts through higher dimensions"; published online 2008, volume 2009; Figure 1 |
| fein-2019-superposition | Fein et al. | 2019 | Quantum superposition of molecules beyond 25 kDa | Nature Physics | Paper | Research | 10.1038/s41567-019-0663-9 | - | https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41567-019-0663-9/MediaObjects/41567_2019_663_MOESM1_ESM.pdf#page=4 | Publisher's free supplement: p. 4, the molecules used; Supplementary Figure 5 (pp. 6 and 11), interference scan |
| pedalino-2026-interferometry | Pedalino et al. | 2026 | Probing quantum mechanics with nanoparticle matter-wave interferometry | Nature | Paper | Research | 10.1038/s41586-025-09917-9 | arXiv:2507.21211 | https://arxiv.org/abs/2507.21211v1 | arXiv title: "Probing quantum mechanics using nanoparticle Schrödinger cats"; Figure 2 |
| bassi-2003-dynamical | Bassi and Ghirardi | 2003 | Dynamical reduction models | Physics Reports | Review | Research | 10.1016/S0370-1573(03)00103-0 | arXiv:quant-ph/0302164 | https://arxiv.org/abs/quant-ph/0302164v2 | Section 6, GRW localization |
| barnett-2008-discrimination | Barnett and Croke | 2008 | Quantum state discrimination | arXiv | Review | Graduate | - | arXiv:0810.1970 | https://arxiv.org/abs/0810.1970 | Equations 37–40; published review 2009 |
| sun-2026-complementarity | Sun et al. | 2026 | Trace-distance-based complementarity relations in a multipath interferometer | arXiv | Preprint | Research | - | arXiv:2609.24074 | https://arxiv.org/abs/2609.24074v1 | §I, two-path case p. 11, §IV |
| strzalka-2026-dephasing | Strzałka et al. | 2026 | Qubit-environment entanglement in pure dephasing dynamics for mixed initial states | arXiv | Preprint | Research | - | arXiv:2610.36936 | https://arxiv.org/abs/2610.36936v1 | Sections III–IV and VI |
| zurek-2003-decoherence | Zurek | 2003 | Decoherence, einselection, and the quantum origins of the classical | Reviews of Modern Physics | Review | Graduate | - | arXiv:quant-ph/0105127 | https://arxiv.org/abs/quant-ph/0105127 | Review of decoherence |
| fuchs-2014-qbism | Fuchs, Mermin and Schack | 2014 | An Introduction to QBism with an Application to the Locality of Quantum Mechanics | American Journal of Physics | Paper | Research | - | arXiv:1311.5253 | https://arxiv.org/abs/1311.5253v1 | QBism authors’ own formulation pp. 1–2 |
| dvorak-2025-uncertainty | Dvorak et al. | 2025 | Tight qubit uncertainty relations studied through weak values in neutron interferometry | Physical Review Research | Paper | Research | - | arXiv:2505.22221 | https://arxiv.org/abs/2505.22221 | §III, neutron interferometry and separate error definitions |
| everett-1957-relative | Everett | 1957 | Relative State Formulation of Quantum Mechanics | Reviews of Modern Physics | Paper | Research | 10.1103/RevModPhys.29.454 | - | - | No lawful free copy reached; not read from a lawful copy |
| hoeffding-1963-bounds | Hoeffding | 1963 | Probability inequalities for sums of bounded random variables | Journal of the American Statistical Association | Paper | Research | 10.1080/01621459.1963.10500830 | - | - | No lawful free copy reached; not read from a lawful copy. The bound is read from duchi-2023-information, p. 67 |
| nist-2022-codata | CODATA | 2022 | Recommended values of the fundamental physical constants | NIST | Reference | University | - | - | https://physics.nist.gov/cuu/pdf/all.pdf#page=2 | Electron moment p. 2; proton moment p. 3 (signed) |
| pan-2000-ghz | Pan et al. | 2000 | Experimental test of quantum nonlocality in three-photon Greenberger–Horne–Zeilinger entanglement | Nature | Paper | Research | - | - | https://web.physics.ucsb.edu/~quopt/ghz.pdf#page=4 | Postselected fourfold experiment, measured visibility and limitations |
| bohm-1952-hidden | Bohm | 1952 | A suggested interpretation of the quantum theory in terms of hidden variables. I | Physical Review | Paper | Research | 10.1103/PhysRev.85.166 | - | - | No lawful free copy reached; not read from a lawful copy |
| greenberger-1990-bell | Greenberger, Horne, Shimony and Zeilinger | 1990 | Bell’s theorem without inequalities | American Journal of Physics | Paper | Research | 10.1119/1.16243 | - | - | No lawful free copy reached; not read from a lawful copy |
| osborne-2006-monogamy | Osborne and Verstraete | 2006 | General Monogamy Inequality for Bipartite Qubit Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.220503 | arXiv:quant-ph/0502176 | https://arxiv.org/abs/quant-ph/0502176v5 | General qubit monogamy; 2005 preprint, 2006 journal |
| nayak-2026-bounded-tomography | Nayak and Zhou | 2026 | Optimal Low-Rank Quantum State Tomography with Bounded-Sample Joint Measurements | arXiv | Preprint | Research | - | arXiv:2609.10514 | https://arxiv.org/abs/2609.10514v1 | Theorems 1.1–1.2, rank and joint-copy bounds |
| chen-2026-channel-tomography | Chen and Oufkir | 2026 | Quantum channel tomography: optimal bounds in the near-boundary regime | arXiv | Preprint | Research | - | arXiv:2611.03639 | https://arxiv.org/abs/2611.03639v1 | Theorems 1.2 and 1.4, near-boundary regime |
| zambrano-2026-noniid | Zambrano | 2026 | Quantum tomography for non-iid sources | arXiv | Preprint | Research | - | arXiv:2602.22057 | https://arxiv.org/abs/2602.22057v1 | Theorem 1, conditional time-averaged state |
| horodecki-1996-ppt | Horodecki, Horodecki and Horodecki | 1996 | Separability of mixed states: necessary and sufficient conditions | Physics Letters A | Paper | Research | 10.1016/S0375-9601(96)00706-2 | arXiv:quant-ph/9605038 | https://arxiv.org/abs/quant-ph/9605038v2 | Theorem 3 |
| horodecki-1997-ppt-entangled | Horodecki | 1997 | Separability criterion and inseparable mixed states with positive partial transposition | Physics Letters A | Paper | Research | 10.1016/S0375-9601(97)00416-7 | arXiv:quant-ph/9703004 | https://arxiv.org/abs/quant-ph/9703004v2 | 2×4 PPT entangled construction, pp. 10–12 |
| bennett-1996-concentration | Bennett, Bernstein, Popescu and Schumacher | 1996 | Concentrating partial entanglement by local operations | Physical Review A | Paper | Research | 10.1103/PhysRevA.53.2046 | arXiv:quant-ph/9511030 | https://arxiv.org/abs/quant-ph/9511030v1 | Concentration and dilution; preprint 1995 |
| woronowicz-1976-lowdim | Woronowicz | 1976 | Positive maps of low dimensional matrix algebras | Reports on Mathematical Physics | Paper | Research | 10.1016/0034-4877(76)90038-0 | - | https://users.fuw.edu.pl/~slworono/PDF-y/Marsylia/Lowdim.pdf#page=8 | Author’s 1975 preprint, §3, rank-one residuals |
| vidal-1999-single-copy | Vidal | 1999 | Entanglement of pure states for a single copy | arXiv | Paper | Research | - | arXiv:quant-ph/9902033 | https://arxiv.org/abs/quant-ph/9902033v2 | Optimal probability for a pure-state conversion |
| ou-2006-higher-monogamy | Ou | 2006 | Violation of monogamy inequality for higher-dimensional objects | arXiv | Paper | Research | - | arXiv:quant-ph/0612127 | https://arxiv.org/abs/quant-ph/0612127v3 | Qutrit counterexample |
| verstraete-2002-fidelity | Verstraete and Verschelde | 2002 | On the fidelity of mixed states of two qubits | arXiv | Paper | Research | - | arXiv:quant-ph/0203073 | https://arxiv.org/abs/quant-ph/0203073v3 | Lemma 1, rank-two reduction used in monogamy proof. v3 is the published paper; v2 (read in batch 05) holds parts I and II under another title, with the same Lemma 1 |
| weir-2018-trine | Weir et al. | 2018 | Optimal measurement strategies for the trine states with arbitrary prior probabilities | arXiv | Paper | Research | - | arXiv:1803.03590 | https://arxiv.org/abs/1803.03590v1 | Trine discrimination |
| weiner-2026-profiles | Weiner | 2026 | Classical, quantum, and general probabilistic state-discrimination profiles | arXiv | Preprint | Research | - | arXiv:2609.17920 | https://arxiv.org/abs/2609.17920v1 | Section 6.2, trine |
| schmid-2018-correlations | Schmid, Ried and Spekkens | 2018 | Why initial system-environment correlations do not imply the failure of complete positivity: a causal perspective | arXiv | Paper | Research | - | arXiv:1806.02381 | https://arxiv.org/abs/1806.02381v3 | Causal interpretation of initial system-environment correlations |
| stinespring-1955-positive | Stinespring | 1955 | Positive functions on C*-algebras | Proceedings of the American Mathematical Society | Paper | Research | 10.1090/S0002-9939-1955-0069403-4 | - | https://community.ams.org/journals/proc/1955-006-02/S0002-9939-1955-0069403-4/S0002-9939-1955-0069403-4.pdf#page=2 | Theorem 1 |
| choi-1975-cp | Choi | 1975 | Completely positive linear maps on complex matrices | Linear Algebra and its Applications | Paper | Research | 10.1016/0024-3795(75)90075-0 | - | https://core.ac.uk/download/pdf/82789302.pdf#page=2 | Theorems 1–2 |
| uhlmann-1976-transition | Uhlmann | 1976 | The “transition probability” in the state space of a ∗-algebra | Reports on Mathematical Physics | Paper | Research | 10.1016/0034-4877(76)90060-4 | - | https://www.physik.uni-leipzig.de/~uhlmann/PDF/Uh76a.pdf#page=1 | Equation 1, squared convention |
| gurvits-2003-separability | Gurvits | 2003 | Classical deterministic complexity of Edmonds’ problem and Quantum Entanglement | arXiv | Paper | Research | - | arXiv:quant-ph/0303055 | https://arxiv.org/abs/quant-ph/0303055v1 | Section 6, rational weak-membership complexity, not a fixed-dimensional PPT runtime |

| jansen-2007-adiabatic | Jansen, Ruskai and Seiler | 2007 | Bounds for the adiabatic approximation with applications to quantum computation | Journal of Mathematical Physics | Paper | Research | 10.1063/1.2798382 | arXiv:quant-ph/0603175 | https://arxiv.org/abs/quant-ph/0603175 | Theorems 3–4 |
| simon-1997-power | Simon | 1997 | On the Power of Quantum Computation | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796298637 | - | - | No lawful free copy reached; not read from a lawful copy. Separation read from dewolf-notes, Chapter 3 |
| koiran-2005-simon | Koiran, Nesme and Portier | 2005 | A quantum lower bound for the query complexity of Simon's problem | arXiv | Paper | Research | - | arXiv:quant-ph/0501060 | https://arxiv.org/abs/quant-ph/0501060v1 | v1 read, Theorem 1 |
| shor-1997-algorithms | Shor | 1997 | Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539795293172 | arXiv:quant-ph/9508027 | https://arxiv.org/abs/quant-ph/9508027 | Sections 4–6; first arXiv version 1995 |
| ettinger-1999-hsp | Ettinger, Høyer and Knill | 1999 | Hidden Subgroup States are Almost Orthogonal | arXiv | Preprint | Research | - | arXiv:quant-ph/9901034 | https://arxiv.org/abs/quant-ph/9901034 | Theorem 1, bounded-error query complexity |
| hallgren-2007-pell | Hallgren | 2007 | Polynomial-Time Quantum Algorithms for Pell’s Equation and the Principal Ideal Problem | Journal of the ACM | Paper | Research | 10.1145/1206035.1206039 | - | https://www.cse.psu.edu/~sjh26/pell.pdf#page=12 | Theorems 1–3 and Corollary 5.1; author's copy |
| eisentrager-2014-units | Eisenträger, Hallgren, Kitaev and Song | 2014 | A quantum algorithm for computing the unit group of an arbitrary degree number field | Proceedings of the forty-sixth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/2591796.2591860 | - | https://www.cse.psu.edu/~sjh26/units-stoc.pdf#page=1 | Theorems 1.2, 5.7, 6.1 |
| grover-1996-search | Grover | 1996 | A fast quantum mechanical algorithm for database search | Proceedings of the twenty-eighth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/237814.237866 | arXiv:quant-ph/9605043 | https://arxiv.org/abs/quant-ph/9605043 | Original search algorithm |

| regev-2009-lwe | Regev | 2009 | On lattices, learning with errors, random linear codes, and cryptography | Journal of the ACM | Paper | Research | 10.1145/1568318.1568324 | arXiv:2401.03703 | https://arxiv.org/abs/2401.03703v1 | arXiv v1 (2024) read |
| fouque-2020-falcon | Fouque et al. | 2020 | Falcon: Fast-Fourier lattice-based compact signatures over NTRU, specification v1.2 | Falcon submission to NIST | Report | Research | - | - | https://falcon-sign.info/falcon.pdf | Submitters' specification, not a standard |
| regev-2004-lattice | Regev | 2004 | Quantum Computation and Lattice Problems | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539703440678 | arXiv:cs/0304005 | https://arxiv.org/abs/cs/0304005 | 2003 arXiv version |
| deutsch-jozsa-1992 | Deutsch and Jozsa | 1992 | Rapid solution of problems by quantum computation | Proceedings of the Royal Society of London A | Paper | Research | 10.1098/rspa.1992.0167 | - | - | No lawful free copy reached; not read from a lawful copy |
| castryck-2018-csidh | Castryck et al. | 2018 | CSIDH: An Efficient Post-Quantum Commutative Group Action | IACR ePrint | Paper | Research | - | - | https://pure.tue.nl/ws/portalfiles/portal/115703333/2018_383.pdf#page=21 | ePrint 2018/383, group action and attack model |

| deboer-2025-sunits | de Boer and Felderhoff | 2025 | Quantumly Computing S-unit Groups in Quantified Polynomial Time and Space | IACR ePrint | Preprint | Research | - | - | https://koendeboer.com/publication/quantumoracle/QuantumComputingSunits.pdf#page=3 | ePrint 2025/1825; author PDF of 22 October 2025 (the 21 February 2026 ePrint PDF was not read); Sections 1 and 2.7, Appendix I.1 |
| biasse-2025-sunits | Biasse and Song | 2025 | An efficient quantum algorithm for computing S-units and its applications | arXiv | Preprint | Research | - | arXiv:2510.02280 | https://arxiv.org/pdf/2510.02280v2#page=3 | v2 of 24 November 2025; Section 1 |

| bartlett-2002-gaussian | Bartlett, Sanders, Braunstein and Nemoto | 2002 | Efficient Classical Simulation of Continuous Variable Quantum Information Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.097904 | arXiv:quant-ph/0109047 | https://arxiv.org/abs/quant-ph/0109047v2 | Theorem 2, Gaussian-state simulation |

| li-2026-spatial | Li | 2026 | Electrostatic Limits on Quantum Spatial Search | arXiv | Preprint | Research | - | arXiv:2610.23560 | https://arxiv.org/abs/2610.23560v1 | 16 October 2026; Theorem S3.2, two-dimensional torus |
| aharonov-1993-walk | Aharonov, Davidovich and Zagury | 1993 | Quantum random walks | Physical Review A | Paper | Research | 10.1103/PhysRevA.48.1687 | - | https://ldavid.if.ufrj.br/wp-content/uploads/Aharonov.pdf#page=1 | Original scanned article |
| szegedy-2004-walk | Szegedy | 2004 | Spectra of Quantized Walks and a $\sqrt{δε}$ rule | arXiv | Paper | Research | - | arXiv:quant-ph/0401053 | https://arxiv.org/abs/quant-ph/0401053 | Spectral theorem for two reflections |
| shi-2001-collision | Shi | 2001 | Quantum lower bounds for the collision and the element distinctness problems | arXiv | Preprint | Research | - | arXiv:quant-ph/0112086 | https://arxiv.org/abs/quant-ph/0112086 | Section 4; conference 2002 |
| kutin-2005-collision | Kutin | 2005 | Quantum Lower Bound for the Collision Problem with Small Range | Theory of Computing | Paper | Research | 10.4086/toc.2005.v001a002 | - | https://theoryofcomputing.org/articles/v001a002/v001a002.pdf#page=2 | Theorem 1.1 on PDF p. 2; Section 3 from PDF p. 5 |
| carette-2016-triangle | Carette, Laurière and Magniez | 2016 | Extended Learning Graphs for Triangle Finding | arXiv | Paper | Research | - | arXiv:1609.07786 | https://arxiv.org/abs/1609.07786 | Journal version 2020; dense bound O(n^(5/4)) |
| kintali-2026-triangle | Kintali | 2026 | Quantum Triangle Finding via Triangle-Free Templates and Density-Sensitive Search | Author preprint | Preprint | Research | - | - | https://shivakintali.github.io/papers/Quantum-Triangle.pdf#page=2 | 20 September 2026; subpolynomial improvement, query model |
| berry-2015-taylor | Berry et al. | 2015 | Simulating Hamiltonian dynamics with a truncated Taylor series | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.114.090502 | arXiv:1412.4687 | https://arxiv.org/abs/1412.4687 | Equations 1–15, truncated Taylor series and robust amplitude amplification |
| farhi-2008-nand | Farhi, Goldstone and Gutmann | 2007 | A Quantum Algorithm for the Hamiltonian NAND Tree | arXiv | Paper | Research | - | arXiv:quant-ph/0702144 | https://arxiv.org/abs/quant-ph/0702144 | Journal version 2008; balanced tree scattering |
| feynman-1982-simulation | Feynman | 1982 | Simulating Physics with Computers | International Journal of Theoretical Physics | Paper | Research | 10.1007/BF02650179 | - | - | No lawful free copy reached; not read from a lawful copy. Credit read from georgescu-2014-simulation, p. 2 |
| martyn-2021-unification | Martyn et al. | 2021 | Grand Unification of Quantum Algorithms | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.040203 | arXiv:2105.02859 | https://arxiv.org/abs/2105.02859 | - |
| motlagh-2024-gqsp | Motlagh and Wiebe | 2024 | Generalized Quantum Signal Processing | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.020368 | arXiv:2308.01501 | https://arxiv.org/abs/2308.01501 | - |
| caesura-2025-chemistry | Caesura et al. | 2025 | Faster quantum chemistry simulations on a quantum computer with improved tensor factorization and active volume compilation | arXiv | Paper | Research | - | arXiv:2501.06165 | https://arxiv.org/abs/2501.06165v3 | 2026 revision |
| kroell-2026-cat | Kroell et al. | 2026 | Ground-state energy estimation compiled on cat qubits: 6 808 qubits for FeMoco-54 in 23.6 hours | arXiv | Paper | Research | - | arXiv:2610.37840 | https://arxiv.org/abs/2610.37840v2 | November 2026 revision, preprint |
| zhai-2026-femoco | Zhai et al. | 2026 | Classical quantum chemical solution of the FeMo-cofactor model to chemical accuracy and its implications | Science Advances | Paper | Research | 10.1126/sciadv.aeg7106 | arXiv:2601.04621 | https://arxiv.org/abs/2601.04621v2 | arXiv title: "Classical computational simulation of the FeMo-cofactor model to chemical accuracy and its implications" |
| wecker-2015-correlated | Wecker et al. | 2015 | Solving strongly correlated electron models on a quantum computer | arXiv | Paper | Research | - | arXiv:1506.05135 | https://arxiv.org/abs/1506.05135 | - |
| martinez-2016-lattice | Martinez et al. | 2016 | Real-time dynamics of lattice gauge theories with a few-qubit quantum computer | Nature | Paper | Research | - | arXiv:1605.04570 | https://arxiv.org/abs/1605.04570 | - |
| bravo-prieto-2026-optimal | Bravo-Prieto, Harrow and Kothari | 2026 | An Optimal Quantum Linear Systems Algorithm | arXiv | Paper | Research | - | arXiv:2609.35660 | https://arxiv.org/abs/2609.35660 | September 2026 preprint |
| shin-2026-learning | Shin, Lee and Oh | 2026 | Heisenberg-Limited Hamiltonian Learning Without Short-Time Control | PRX Quantum | Paper | Research | 10.1103/kjvf-jgqj | arXiv:2604.27838 | https://arxiv.org/abs/2604.27838 | - |
| liu-2026-correction | Liu et al. | 2026 | Correction to Supporting Information for Liu et al., Efficient quantum algorithm for dissipative nonlinear differential equations | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.2615307123 | - | https://pmc.ncbi.nlm.nih.gov/articles/PMC13213974/ | Corrigendum, May 2026 |
| lin-2022-early-ft | Lin and Tong | 2022 | Heisenberg-Limited Ground-State Energy Estimation for Early Fault-Tolerant Quantum Computers | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.010318 | arXiv:2102.11340 | https://arxiv.org/abs/2102.11340 | - |
| ding-2023-qcels | Ding and Lin | 2023 | Even Shorter Quantum Circuit for Phase Estimation on Early Fault-Tolerant Quantum Computers with Applications to Ground-State Energy Estimation | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.4.020331 | arXiv:2211.11973 | https://arxiv.org/abs/2211.11973 | - |
| bravyi-2019-symmetry | Bravyi et al. | 2019 | Obstacles to State Preparation and Variational Optimization from Symmetry Protection | arXiv | Paper | Research | - | arXiv:1910.08980 | https://arxiv.org/abs/1910.08980 | - |
| hadfield-2019-alternating | Hadfield et al. | 2019 | From the Quantum Approximate Optimization Algorithm to a Quantum Alternating Operator Ansatz | Algorithms | Paper | Research | 10.3390/a12020034 | arXiv:1709.03489 | https://arxiv.org/abs/1709.03489 | - |

| peruzzo-2014-vqe | Peruzzo et al. | 2014 | A variational eigenvalue solver on a photonic quantum processor | Nature Communications | Paper | Research | 10.1038/ncomms5213 | arXiv:1304.3061 | https://arxiv.org/abs/1304.3061 | arXiv title: "A variational eigenvalue solver on a quantum processor"; Algorithms 1–2 and Fig. 1 |

| tilly-2022-vqe | Tilly et al. | 2022 | The Variational Quantum Eigensolver: A review of methods and best practices | Physics Reports | Paper | Research | 10.1016/j.physrep.2022.08.003 | arXiv:2111.05176 | https://arxiv.org/abs/2111.05176 | Section 5.1.2 |

| lloyd-2018-qgan | Lloyd and Weedbrook | 2018 | Quantum Generative Adversarial Learning | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.040502 | arXiv:1804.09139 | https://arxiv.org/abs/1804.09139 | - |

| amin-2018-qbm | Amin et al. | 2018 | Quantum Boltzmann Machine | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.021050 | arXiv:1601.02036 | https://arxiv.org/abs/1601.02036 | - |

| benedetti-2019-generative | Benedetti et al. | 2019 | A generative modeling approach for benchmarking and training shallow quantum circuits | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0157-8 | arXiv:1801.07686 | https://arxiv.org/abs/1801.07686 | - |

| kerenidis-2017-recommendation | Kerenidis and Prakash | 2017 | Quantum Recommendation Systems | LIPIcs, Volume 67, ITCS 2017 | Paper | Research | 10.4230/LIPIcs.ITCS.2017.49 | arXiv:1603.08675 | https://arxiv.org/abs/1603.08675 | Theorems 5.1–5.3 |

| aaronson-2018-shadow-tomography | Aaronson | 2018 | Shadow tomography of quantum states | Proceedings of the 50th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3188745.3188802 | arXiv:1711.01053 | https://arxiv.org/abs/1711.01053 | - |

| chen-2024-pauli | Chen, Gong and Ye | 2024 | Optimal Tradeoffs for Estimating Pauli Observables | 2024 IEEE 65th Annual Symposium on Foundations of Computer Science (FOCS) | Paper | Research | 10.1109/FOCS61266.2024.00072 | arXiv:2404.19105 | https://arxiv.org/abs/2404.19105 | Theorem 2 and Sections 6.2, 8.2.1 |

| romero-2017-ucc | Romero et al. | 2017 | Strategies for quantum computing molecular energies using the unitary coupled cluster ansatz | arXiv | Paper | Research | - | arXiv:1701.02691 | https://arxiv.org/abs/1701.02691 | Eqs. 20–21 |

| rosmanis-2026-dqi | Rosmanis | 2026 | A nearly linear-time Decoded Quantum Interferometry algorithm for the Optimal Polynomial Intersection problem | arXiv | Preprint | Research | - | arXiv:2601.15171 | https://arxiv.org/abs/2601.15171 | Preprint, Theorem 1.1 and Section 2.1 |

| gao-2023-games | Gao et al. | 2023 | Logarithmic-Regret Quantum Learning Algorithms for Zero-Sum Games | arXiv | Paper | Research | - | arXiv:2304.14197 | https://arxiv.org/abs/2304.14197 | Theorem 1.1 and Corollary 1.2 |

| tang-2021-qpca | Tang | 2021 | Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.060503 | arXiv:1811.00414 | https://arxiv.org/abs/1811.00414 | - |

| gao-2024-xeb | Gao et al. | 2024 | Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010334 | arXiv:2112.01657 | https://arxiv.org/abs/2112.01657 | - |

| bouland-2026-boson | Bouland et al. | 2026 | Complexity-Theoretic Foundations of BosonSampling with a Linear Number of Modes | Physical Review X | Paper | Research | 10.1103/xc7b-sjm5 | arXiv:2312.00286 | https://arxiv.org/abs/2312.00286 | - |

| rajakumar-2025-iqp | Rajakumar, Watson and Liu | 2025 | Polynomial-Time Classical Simulation of Noisy IQP Circuits with Constant Depth | Proceedings of the 2025 Annual ACM-SIAM Symposium on Discrete Algorithms (SODA) | Paper | Research | 10.1137/1.9781611978322.30 | arXiv:2403.14607 | https://arxiv.org/abs/2403.14607 | - |

| quesada-2018-torontonian | Quesada, Arrazola and Killoran | 2018 | Gaussian boson sampling using threshold detectors | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062322 | arXiv:1807.01639 | https://arxiv.org/abs/1807.01639 | - |

| clifford-2024-boson | Clifford and Clifford | 2024 | Faster classical boson sampling | Physica Scripta | Paper | Research | 10.1088/1402-4896/ad4688 | arXiv:2005.04214 | https://arxiv.org/abs/2005.04214 | - |

| shen-2026-bucket | Shen et al. | 2026 | A bucket-brigade quantum random access memory | Nature Physics | Paper | Research | 10.1038/s41567-026-03218-2 | arXiv:2506.16682 | https://arxiv.org/abs/2506.16682 | arXiv title: "Experimental realization of the bucket-brigade quantum random access memory" |

| cesa-2026-qram | Cesa, Bernien and Pichler | 2026 | Resource-state quantum RAM for fast and error-correctable queries | Nature Communications | Paper | Research | 10.1038/s41467-026-73275-x | arXiv:2503.19172 | https://arxiv.org/abs/2503.19172 | - |

| fortnow-1999-quantum | Fortnow and Rogers | 1999 | Complexity limitations on quantum computation | Journal of Computer and System Sciences | Paper | Research | 10.1006/jcss.1999.1651 | arXiv:cs/9811023 | https://arxiv.org/abs/cs/9811023 | - |

| woerner-2019-risk | Woerner and Egger | 2019 | Quantum risk analysis | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0130-6 | arXiv:1806.06893 | https://arxiv.org/abs/1806.06893 | - |

| rebentrost-2018-option | Rebentrost, Gupt and Bromley | 2018 | Quantum computational finance: Monte Carlo pricing of financial derivatives | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.022321 | arXiv:1805.00109 | https://arxiv.org/abs/1805.00109 | - |

| montanaro-2016-overview | Montanaro | 2016 | Quantum algorithms: an overview | npj Quantum Information | Paper | Research | 10.1038/npjqi.2015.23 | arXiv:1511.04206 | https://arxiv.org/abs/1511.04206 | - |

| kuperberg-2015-jones | Kuperberg | 2015 | How Hard Is It to Approximate the Jones Polynomial? | Theory of Computing | Paper | Research | 10.4086/toc.2015.v011a006 | arXiv:0908.0512 | https://arxiv.org/abs/0908.0512 | - |

| laakkonen-2026-jones | Laakkonen et al. | 2026 | End-to-End Quantum Algorithms for the Jones Polynomial | PRX Quantum | Paper | Research | 10.1103/jgv8-l3j1 | arXiv:2503.05625 | https://arxiv.org/abs/2503.05625 | First arXiv version 2025; PRX Quantum 7, 020355 (2026) |

| stamatopoulos-2024-qsp | Stamatopoulos and Zeng | 2024 | Derivative Pricing using Quantum Signal Processing | Quantum | Paper | Research | 10.22331/q-2024-04-30-1322 | arXiv:2307.14310 | https://arxiv.org/abs/2307.14310 | Section 6 and Table 1 |
| lubotzky-1988-ramanujan | Lubotzky, Phillips and Sarnak | 1988 | Ramanujan graphs | Combinatorica | Paper | Research | 10.1007/BF02126799 | - | https://math.huji.ac.il/~alexlub/PAPERS/ramanujan%20graphs/ramanujanGraphs.pdf#page=9 | Theorem 4.1 and Eq. (1.5), proof dependency for qLDPC |
| cleve-2016-design | Cleve et al. | 2015 | Near-linear constructions of exact unitary 2-designs | arXiv | Paper | Research | - | arXiv:1501.04592 | https://arxiv.org/abs/1501.04592v3 | QIC 16 (2016), Secs. 4 and 6, proof dependency for mitigation limits |
| zukowski-1993-swapping | Żukowski et al. | 1993 | ''Event-ready-detectors'' Bell experiment via entanglement swapping | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.71.4287 | - | - | Free to Read at the publisher (full PDF without login, 2026-12-24); no reader link, as the link rules allow no APS Letters pages; p. 4287 names entanglement swapping |
| pan-1998-swapping | Pan et al. | 1998 | Experimental Entanglement Swapping: Entangling Photons That Never Interacted | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.80.3891 | - | - | Free to Read at the publisher (full PDF without login, 2026-12-24); no reader link, as the link rules allow no APS Letters pages; pp. 3892–3893 |
| jennewein-2001-swapping | Jennewein et al. | 2001 | Experimental Nonlocality Proof of Quantum Teleportation and Entanglement Swapping | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.017903 | arXiv:quant-ph/0201134 | https://arxiv.org/abs/quant-ph/0201134v1 | PDF pp. 4–5 |
| pati-2000-rsp | Pati | 2000 | Minimum classical bit for remote preparation and measurement of a qubit | Physical Review A | Paper | Research | 10.1103/PhysRevA.63.014302 | arXiv:quant-ph/9907022 | https://arxiv.org/abs/quant-ph/9907022v3 | arXiv title: "Minimum cbits for remote preperation and measurement of a qubit" |
| bennett-2005-rsp | Bennett et al. | 2005 | Remote preparation of quantum states | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2004.839476 | arXiv:quant-ph/0307100 | https://arxiv.org/abs/quant-ph/0307100v3 | Theorems 5 and 7, Corollary 6 (PDF p. 4) |
| bennett-1984-bb84 | Bennett and Brassard | 1984 | Quantum cryptography: Public key distribution and coin tossing | Proc. IEEE International Conference on Computers, Systems and Signal Processing | Paper | Research | - | arXiv:2003.06557 | https://arxiv.org/abs/2003.06557v1 | The authors' scan of the 1984 paper; abstract page 2003 upload, conference pages 175-179 |
| tomamichel-2017-qkd | Tomamichel and Leverrier | 2017 | A largely self-contained and complete security proof for quantum key distribution | Quantum | Paper | Research | 10.22331/q-2017-07-14-14 | arXiv:1506.08458 | https://arxiv.org/abs/1506.08458v3 | Section 3.1, assumptions (PDF pp. 7-9) |
| qin-2007-qss | Qin et al. | 2007 | Cryptanalysis of the Hillery-Bužek-Berthiaume quantum secret-sharing protocol | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.062324 | arXiv:0801.2418 | https://arxiv.org/abs/0801.2418v2 | Participant attack on the key-sharing protocol, PDF pp. 1-4 |
| rivest-1978-rsa | Rivest, Shamir and Adleman | 1978 | A Method for Obtaining Digital Signatures and Public-Key Cryptosystems | Communications of the ACM | Paper | Research | 10.1145/359340.359342 | - | https://people.csail.mit.edu/rivest/Rsapaper.pdf | Author copy; section VI |
| diffie-1976-directions | Diffie and Hellman | 1976 | New Directions in Cryptography | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.1976.1055638 | - | https://ee.stanford.edu/~hellman/publications/24.pdf | Author copy |
| boneh-1999-rsa | Boneh | 1999 | Twenty Years of Attacks on the RSA Cryptosystem | Notices of the American Mathematical Society | Paper | Research | - | - | https://crypto.stanford.edu/~dabo/papers/RSA-survey.pdf | Author copy |
| certicom-2009-sec1 | Certicom Research | 2009 | SEC 1: Elliptic Curve Cryptography, version 2.0 | Standards for Efficient Cryptography Group | Standard | Graduate | - | - | https://www.secg.org/sec1-v2.pdf | - |
| proos-2003-ecc | Proos and Zalka | 2003 | Shor's discrete logarithm quantum algorithm for elliptic curves | arXiv | Paper | Research | - | arXiv:quant-ph/0301141 | https://arxiv.org/abs/quant-ph/0301141 | - |
| yan-2022-factoring | Yan et al. | 2022 | Factoring integers with sublinear resources on a superconducting quantum processor | arXiv | Preprint | Research | - | arXiv:2212.12372 | https://arxiv.org/abs/2212.12372v1 | Claim tested in khattar-2023-factoring |
| khattar-2023-factoring | Khattar and Yosri | 2023 | A comment on "Factoring integers with sublinear resources on a superconducting quantum processor" | arXiv | Preprint | Research | - | arXiv:2307.09651 | https://arxiv.org/abs/2307.09651v2 | - |
| rescorla-2026-tls13 | Rescorla | 2026 | The Transport Layer Security (TLS) Protocol Version 1.3 | RFC Editor (RFC 9846) | Standard | Graduate | 10.17487/RFC9846 | - | https://www.rfc-editor.org/rfc/rfc9846.html | Obsoletes RFC 8446 |
| dierks-2008-tls12 | Dierks and Rescorla | 2008 | The Transport Layer Security (TLS) Protocol Version 1.2 | RFC Editor (RFC 5246) | Standard | Graduate | 10.17487/RFC5246 | - | https://www.rfc-editor.org/rfc/rfc5246.html | Obsoleted by RFC 8446 and then 9846; cited for TLS 1.2 |
| litinski-2023-ecc | Litinski | 2023 | How to compute a 256-bit elliptic curve private key with only 50 million Toffoli gates | arXiv | Preprint | Research | - | arXiv:2306.08585 | https://arxiv.org/abs/2306.08585 | - |
| ncsc-2025-pqc | National Cyber Security Centre | 2025 | Timelines for migration to post-quantum cryptography | National Cyber Security Centre | Standard | University | - | - | https://www.ncsc.gov.uk/guidance/pqc-migration-timelines | Published 20 March 2025 |
| ncsc-2025-quantum-networking | National Cyber Security Centre | 2025 | Quantum networking technologies | National Cyber Security Centre | Standard | University | - | - | https://www.ncsc.gov.uk/paper/quantum-networking-technologies | Version 1.0, 5 August 2025; read 24 December 2026 |
| mosca-2012-qkd-ake | Mosca, Stebila and Ustaoglu | 2012 | Quantum key distribution in the classical authenticated key exchange framework | arXiv | Preprint | Research | - | arXiv:1206.6150 | https://arxiv.org/abs/1206.6150v1 | QKD with computationally secure signatures; long-term secrecy |
| nist-pqc-project | National Institute of Standards and Technology (US) | 2026 | Post-Quantum Cryptography (project page) | National Institute of Standards and Technology | Standard | University | - | - | https://csrc.nist.gov/projects/post-quantum-cryptography | Read 24 December 2026 |
| nist-2026-sp800230ipd | National Institute of Standards and Technology (US) | 2026 | Additional SLH-DSA parameter sets for limited signature use cases (SP 800-230, initial public draft) | National Institute of Standards and Technology | Standard | Graduate | - | - | https://csrc.nist.gov/pubs/sp/800/230/ipd | Draft of 13 April 2026 |
| sutherland-2022-sidh | Sutherland | 2022 | Castryck-Decru attack on SIKE SIDH (a very rough overview) | Slides, MIT | Lecture notes | Research | - | - | https://math.mit.edu/~drew/CastryckDecruSikeAttack.pdf | 1 August 2022; a summary of the attack paper |
| clay-p-vs-np | Clay Mathematics Institute | 2026 | P vs NP (Millennium Problem page) | Clay Mathematics Institute | Web page | University | - | - | https://www.claymath.org/millennium/p-vs-np/ | Listed as unsolved, read 24 December 2026 |
| rescorla-2026-ech | Rescorla, Oku, Sullivan and Wood | 2026 | TLS Encrypted Client Hello | RFC Editor (RFC 9849) | Standard | Graduate | 10.17487/RFC9849 | - | https://www.rfc-editor.org/rfc/rfc9849.html | - |
| barnes-2022-hpke | Barnes, Bhargavan, Lipp and Wood | 2022 | Hybrid Public Key Encryption | RFC Editor (RFC 9180) | Standard | Graduate | 10.17487/RFC9180 | - | https://www.rfc-editor.org/rfc/rfc9180.html | - |
| lo-chau-1997-commitment | Lo and Chau | 1997 | Is Quantum Bit Commitment Really Possible? | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.3410 | arXiv:quant-ph/9603004 | https://arxiv.org/abs/quant-ph/9603004v2 | The same attack, exact and approximate cases (PDF p. 3) |
| dariano-2007-commitment | D'Ariano et al. | 2007 | Reexamination of quantum bit commitment: The possible and the impossible | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.032328 | arXiv:quant-ph/0605224 | https://arxiv.org/abs/quant-ph/0605224v2 | Definitions 1 and 2, Theorem 4 (PDF pp. 8 and 16) |
| morimae-2022-commitments | Morimae and Yamakawa | 2022 | Quantum Commitments and Signatures Without One-Way Functions | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-031-15802-5_10 | arXiv:2112.06369 | https://arxiv.org/abs/2112.06369v3 | Theorem 1.1 |
| kaniewski-2013-relativistic | Kaniewski et al. | 2013 | Secure Bit Commitment From Relativistic Constraints | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2013.2247463 | arXiv:1206.1740 | https://arxiv.org/abs/1206.1740v3 | Theorem V.1 (PDF p. 10) |
| dfrss-2007-uncertainty | Damgård, Fehr, Renner, Salvail and Schaffner | 2007 | A tight high-order entropic quantum uncertainty relation with applications | CRYPTO | Paper | Research | 10.1007/978-3-540-74143-5_20 | arXiv:quant-ph/0612014 | https://arxiv.org/abs/quant-ph/0612014v2 | - |
| buhrman-2012-insecurity | Buhrman, Christandl and Schaffner | 2012 | Complete insecurity of quantum protocols for classical two-party computation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.160501 | arXiv:1201.0849 | https://arxiv.org/abs/1201.0849v2 | - |
| dupuis-2015-sampling | Dupuis, Fawzi and Wehner | 2015 | Entanglement sampling and applications | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2014.2371464 | arXiv:1305.1316 | https://arxiv.org/abs/1305.1316v3 | - |
| damgard-2008-bounded | Damgård et al. | 2008 | Cryptography in the Bounded-Quantum-Storage Model | SIAM Journal on Computing | Paper | Research | 10.1137/060651343 | arXiv:quant-ph/0508222 | https://arxiv.org/abs/quant-ph/0508222v2 | Definitions 4.3 and 4.4, Theorem 4.5 (PDF pp. 23-24) |
| konig-2012-noisy | Konig, Wehner and Wullschleger | 2012 | Unconditional Security From Noisy Quantum Storage | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2011.2177772 | arXiv:0906.1030 | https://arxiv.org/abs/0906.1030v4 | Theorem I.1, informal (PDF p. 3) |
| chailloux-2011-commitment | Chailloux and Kerenidis | 2011 | Optimal Bounds for Quantum Bit Commitment | 2011 IEEE 52nd Annual Symposium on Foundations of Computer Science | Paper | Research | 10.1109/FOCS.2011.42 | arXiv:1102.1678 | https://arxiv.org/abs/1102.1678v1 | Theorems 1 and 2 (PDF p. 3) |
| hardy-2004-cheat | Hardy and Kent | 2004 | Cheat Sensitive Quantum Bit Commitment | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.92.157901 | arXiv:quant-ph/9911043 | https://arxiv.org/abs/quant-ph/9911043v5 | Abstract and the proof of cheat sensitivity |
| chandran-2009-position | Chandran et al. | 2009 | Position Based Cryptography | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-642-03356-8_23 | - | - | Cited without a link: the reference check does not accept the publisher PDF. Theorem 1 (PDF p. 9) |
| kent-2011-tagging | Kent, Munro and Spiller | 2011 | Quantum tagging: Authenticating location via quantum information and relativistic signaling constraints | Physical Review A | Paper | Research | 10.1103/PhysRevA.84.012326 | arXiv:1008.2147 | https://arxiv.org/abs/1008.2147v6 | arXiv title: "Quantum Tagging: Authenticating Location via Quantum Information and Relativistic Signalling Constraints". Teleportation attacks (PDF pp. 5-6) |
| beigi-konig-2011-position | Beigi and König | 2011 | Simplified instantaneous non-local quantum computation with applications to position-based cryptography | New Journal of Physics | Paper | Research | 10.1088/1367-2630/13/9/093036 | arXiv:1101.1065 | https://arxiv.org/abs/1101.1065v3 | Theorem III.1 (PDF p. 9) |
| tomamichel-2013-monogamy | Tomamichel et al. | 2013 | A monogamy-of-entanglement game with applications to device-independent quantum cryptography | New Journal of Physics | Paper | Research | 10.1088/1367-2630/15/10/103002 | arXiv:1210.4359 | https://arxiv.org/abs/1210.4359v3 | Proposition 6 and Corollary 7 (PDF p. 14) |
| bluhm-2022-position | Bluhm, Christandl and Speelman | 2022 | A single-qubit position verification protocol that is secure against multi-qubit attacks | Nature Physics | Paper | Research | 10.1038/s41567-022-01577-0 | arXiv:2104.06301 | https://arxiv.org/abs/2104.06301v3 | Theorems 1.1 to 1.3 (PDF pp. 9-10) |
| unruh-2014-position | Unruh | 2014 | Quantum Position Verification in the Random Oracle Model | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-662-44381-1_1 | - | - | Cited without a link: the reference check does not accept the publisher PDF. Theorem 2 (PDF p. 4), Theorem 6 (p. 12) |
| may-2026-nlqc | May | 2026 | Entanglement cost in non-local quantum computation | arXiv | Lecture notes | Research | - | arXiv:2605.02840 | https://arxiv.org/abs/2605.02840v4 | Lower bounds so far are linear (PDF p. 134) |
| may-2026-cds | May | 2026 | Conditional disclosure of secrets with polynomial randomness and quantum communication | arXiv | Preprint | Research | - | arXiv:2612.12420 | https://arxiv.org/abs/2612.12420v1 | Not peer reviewed; proofs not checked here |
| microsoft-resource-estimator | Microsoft | 2026 | Introduction to the resource estimator | Microsoft Learn | Docs | Graduate | - | - | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation | Page dated 17 June 2026; read 24 December 2026 |
| bogner-2026-routing | Bogner | 2026 | Linear entanglement suffices for f-routing | arXiv | Preprint | Research | - | arXiv:2611.30947 | https://arxiv.org/abs/2611.30947v1 | Not peer reviewed; proofs not checked here |
| newhouse-2023-sp1800-38 | Newhouse et al. | 2023 | Migration to Post-Quantum Cryptography (SP 1800-38, preliminary draft) | National Institute of Standards and Technology | Standard | University | - | - | https://csrc.nist.gov/pubs/sp/1800/38/iprd-(1) | Publication page; preliminary draft of 19 December 2023 |
| bipm-2019-si | BIPM | 2019 | The International System of Units (SI), 9th edition | Bureau International des Poids et Mesures | Standard | University | - | - | https://www.bipm.org/en/publications/si-brochure | Version 4.01 read |
| bipm-2026-mep-ampere | BIPM | 2026 | Mise en pratique for the definition of the ampere and other electric units in the SI | Bureau International des Poids et Mesures | Standard | University | - | - | https://www.bipm.org/en/publications/mises-en-pratique | Appendix 2 v1.01, 2 November 2026 |
| brun-picard-2016-ampere | Brun-Picard et al. | 2016 | Practical quantum realization of the ampere from the elementary charge | Physical Review X | Paper | Research | 10.1103/PhysRevX.6.041051 | arXiv:1606.03964 | https://arxiv.org/abs/1606.03964v2 | arXiv title: "Practical quantum realization of the ampere from the electron charge" |
| janssen-2012-graphene | Janssen et al. | 2012 | Precision comparison of the quantum Hall effect in graphene and gallium arsenide | Metrologia | Paper | Research | 10.1088/0026-1394/49/3/294 | arXiv:1202.2985 | https://arxiv.org/abs/1202.2985v1 | v1 read |
| cgpm-2026-second | General Conference on Weights and Measures | 2026 | On the future definition of the second | Bureau International des Poids et Mesures (Resolution 4) | Standard | University | 10.59161/CGPM2026RES4E | - | https://www.bipm.org/en/committees/cg/cgpm/28-2026/resolution-4 | - |
| nist-beam-clocks | National Institute of Standards and Technology | 2026 | Beams of Atoms: The First Atomic Clocks | National Institute of Standards and Technology | Encyclopedia | Undergraduate | - | - | https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/beams-atoms-first-atomic-clocks | Web page read 2026-12-24 |
| chou-2010-clocks | Chou et al. | 2010 | Optical Clocks and Relativity | Science | Paper | Research | 10.1126/science.1192720 | - | https://tf.nist.gov/general/pdf/2447.pdf | NIST copy |
| bothwell-2021-redshift | Bothwell et al. | 2021 | Resolving the gravitational redshift within a millimeter atomic sample | arXiv | Preprint | Research | - | arXiv:2109.12238 | https://arxiv.org/abs/2109.12238 | - |
| grotti-2023-levelling | Grotti et al. | 2023 | Long-distance chronometric leveling with a portable optical clock | arXiv | Preprint | Research | - | arXiv:2309.14953 | https://arxiv.org/abs/2309.14953v3 | v3 read |
| arnold-2026-lutetium | Arnold et al. | 2026 | Lu+ optical frequency references with accuracy verified at the 19th digit | Nature | Paper | Research | 10.1038/s41586-026-11072-8 | arXiv:2512.07346 | https://arxiv.org/abs/2512.07346v2 | Nature version open access, read 2026-12-24 |
| iaea-livechart | IAEA Nuclear Data Section | 2026 | Live Chart of Nuclides | International Atomic Energy Agency | Encyclopedia | University | - | - | https://nds.iaea.org/relnsd/v1/data?fields=ground_states&nuclides=133cs | Data row for cesium-133 |
| shaw-2023-loading | Shaw et al. | 2023 | Dark-State Enhanced Loading of an Optical Tweezer Array | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.193402 | arXiv:2302.10855 | https://arxiv.org/abs/2302.10855v1 | Introduction and abstract, PDF p. 1 |
| endres-2016-assembly | Endres et al. | 2016 | Cold Matter Assembled Atom-by-Atom | arXiv | Paper | Research | - | arXiv:1607.03044 | https://arxiv.org/abs/1607.03044v1 | Journal version in Science |
| chiu-2025-continuous | Chiu et al. | 2025 | Continuous operation of a coherent 3,000-qubit system | Nature | Paper | Research | 10.1038/s41586-025-09596-6 | arXiv:2506.20660 | https://arxiv.org/abs/2506.20660v2 | v2 is dated May 2026, after publication |
| clements-2016-interferometers | Clements et al. | 2016 | Optimal design for universal multiport interferometers | Optica | Paper | Research | 10.1364/OPTICA.3.001460 | arXiv:1603.08788 | https://arxiv.org/abs/1603.08788v2 || arXiv title: "An Optimal Design for Universal Multiport Interferometers" |
| branczyk-2017-hom | Brańczyk | 2017 | Hong-Ou-Mandel Interference | arXiv | Lecture notes | Research | - | arXiv:1711.00080 | https://arxiv.org/abs/1711.00080v1 | Section 3, PDF p. 3 |
| garcia-escartin-2013-swaphom | Garcia-Escartin and Chamorro-Posada | 2013 | The SWAP test and the Hong-Ou-Mandel effect are equivalent | arXiv | Preprint | Research | - | arXiv:1303.6814 | https://arxiv.org/abs/1303.6814v1 | - |
| garcia-patron-2006-gaussian | García-Patrón and Cerf | 2006 | Unconditional Optimality of Gaussian Attacks against Continuous-Variable Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.97.190503 | arXiv:quant-ph/0608032 | https://arxiv.org/abs/quant-ph/0608032v1 | v1 pp. 1-2; arXiv title: "Unconditional optimality of Gaussian attacks against continuous-variable QKD" |
| mosley-2007-heralded | Mosley et al. | 2007 | Heralded generation of ultrafast single photons in pure quantum states | arXiv | Preprint | Research | - | arXiv:0711.1054 | https://arxiv.org/abs/0711.1054v1 | Purity and indistinguishability |
| hong-1987-hom | Hong, Ou and Mandel | 1987 | Measurement of subpicosecond time intervals between two photons by interference | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.59.2044 | - | https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.59.2044 | Abstract read; body not read |
| eisert-2005-optimizing | Eisert | 2005 | Optimizing Linear Optics Quantum Gates | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.95.040502 | arXiv:quant-ph/0409156 | https://arxiv.org/abs/quant-ph/0409156v4 | - |
| knill-2002-postselection | Knill | 2002 | Quantum gates using linear optics and postselection | Physical Review A | Paper | Research | 10.1103/PhysRevA.66.052306 | arXiv:quant-ph/0110144 | https://arxiv.org/abs/quant-ph/0110144v2 | arXiv title: "A Note on Linear Optics Gates by Post-Selection" |
| knill-2003-bounds | Knill | 2003 | Bounds on the probability of success of postselected nonlinear sign shifts implemented with linear optics | Physical Review A | Paper | Research | 10.1103/PhysRevA.68.064303 | arXiv:quant-ph/0307015 | https://arxiv.org/abs/quant-ph/0307015v1 | arXiv title: "Bounds on the Probability of Success of Postselected Non-linear Sign Shifts Implemented with Linear Optics" |
| ralph-2002-cnot | Ralph et al. | 2002 | Linear optical controlled-NOT gate in the coincidence basis | Physical Review A | Paper | Research | 10.1103/PhysRevA.65.062324 | arXiv:quant-ph/0112088 | https://arxiv.org/abs/quant-ph/0112088v1 | arXiv title: "Linear Optical CNOT Gate in the Coincidence Basis" |
| okamoto-2011-cnot | Okamoto et al. | 2011 | Realization of a Knill-Laflamme-Milburn controlled-NOT photonic quantum circuit combining effective optical nonlinearities | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.1018839108 | arXiv:1006.4743 | https://arxiv.org/abs/1006.4743v1 | arXiv title: "Realization of a Knill-Laflamme-Milburn C-NOT gate -a photonic quantum circuit combining effective optical nonlinearities" |
| baldwin-2022-volume | Baldwin et al. | 2022 | Re-examining the quantum volume test: Ideal distributions, compiler optimizations, confidence intervals, and scalable resource estimations | Quantum | Paper | Research | 10.22331/q-2022-05-09-707 | arXiv:2110.14808 | https://arxiv.org/abs/2110.14808v3 | - |
| jurcevic-2021-volume | Jurcevic et al. | 2021 | Demonstration of quantum volume 64 on a superconducting quantum computing system | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/abe519 | arXiv:2008.08571 | https://arxiv.org/abs/2008.08571v2 | - |
| moses-2023-racetrack | Moses et al. | 2023 | A Race-Track Trapped-Ion Quantum Processor | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041052 | arXiv:2305.03828 | https://arxiv.org/abs/2305.03828v2 | - |
| quantinuum-2025-volume-blog | Quantinuum | 2025 | Quantinuum Dominates the Quantum Landscape: New World-Record in Quantum Volume | Quantinuum blog | Vendor blog | Undergraduate | - | - | https://www.quantinuum.com/blog/quantum-volume-milestone | Vendor claim |
| quantinuum-2025-release | Quantinuum | 2025 | Quantinuum Systems Releases November 3rd, 2025 | Quantinuum documentation | Vendor release | Undergraduate | - | - | https://docs.quantinuum.com/product-updates/posts/systems_11_2025/ | Vendor claim |
| aqt-2026-volume | Alpine Quantum Technologies | 2026 | AQT Sets New European Industry Standard: Introducing the LYNX Series with Record-Breaking Quantum Volume | AQT | Vendor release | Undergraduate | - | - | https://www.aqt.eu/lynx-quantum-volume-record/ | Vendor claim |
| babbush-2026-ecc | Babbush et al. | 2026 | Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations | arXiv | Paper | Research | - | arXiv:2603.28846 | https://arxiv.org/abs/2603.28846v2 | Preprint |
| brenner-2025-wire | Brenner, Piveteau and Sutter | 2025 | Optimal wire cutting with classical communication | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2025.3601047 | arXiv:2302.03366 | - | v1 pp. 11-12 |
| cain-2026-atoms | Cain et al. | 2026 | Shor's algorithm is possible with as few as 10,000 reconfigurable atomic qubits | arXiv | Paper | Research | - | arXiv:2603.28627 | https://arxiv.org/abs/2603.28627v1 | Preprint |
| caneva-2011-crab | Caneva, Calarco and Montangero | 2011 | Chopped random-basis quantum optimization | Physical Review A | Paper | Research | 10.1103/PhysRevA.84.022326 | arXiv:1103.0855 | - | v2 pp. 1-3 |
| webster-2026-pinnacle | Webster et al. | 2026 | The Pinnacle Architecture: Reducing the cost of breaking RSA-2048 to 100 000 physical qubits using quantum LDPC codes | arXiv | Paper | Research | - | arXiv:2602.11457 | https://arxiv.org/abs/2602.11457v2 | Preprint |
| webster-2026-fixed | Webster, Peham and Cohen | 2026 | The Pinnacle Architecture with fixed connectivity of degree eight | arXiv | Paper | Research | - | arXiv:2609.21249 | https://arxiv.org/abs/2609.21249v1 | Preprint |
| werninghaus-2021-control | Werninghaus et al. | 2021 | Leakage reduction in fast superconducting qubit gates via optimal control | npj Quantum Information | Paper | Research | 10.1038/s41534-020-00346-2 | arXiv:2003.05952 | - | v1 pp. 1-4 |
| xue-2026-modular | Xue and Covey | 2026 | Factoring 2048 bit RSA integers with a half-million-qubit modular atomic processor | arXiv | Paper | Research | - | arXiv:2605.03951 | https://arxiv.org/abs/2605.03951v2 | Preprint |
| pappalardo-2026-cat | Pappalardo et al. | 2026 | Shor's algorithm compiled on cat qubits: 22 593 qubits for RSA-2048 in 3.14 days | arXiv | Paper | Research | - | arXiv:2610.37839 | https://arxiv.org/abs/2610.37839v2 | Preprint |
| piveteau-2024-knitting | Piveteau and Sutter | 2024 | Circuit knitting with classical communication | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2023.3310797 | arXiv:2205.00016 | - | v2 pp. 3, 10, 12 |
| mosca-2026-timeline | Mosca and Piani | 2026 | Quantum Threat Timeline Report 2025 | Global Risk Institute | Paper | University | - | - | https://globalriskinstitute.org/mp-files/pdf-quantum-threat-timeline-report-2025.pdf/ | Survey report, March 2026 |
| barrett-2005-efficient | Barrett and Kok | 2005 | Efficient high-fidelity quantum computation using matter qubits and linear optics | Physical Review A | Paper | Research | 10.1103/PhysRevA.71.060310 | arXiv:quant-ph/0408040 | https://arxiv.org/abs/quant-ph/0408040v2 | journal text not read |
| humphreys-2018-deterministic | Humphreys et al. | 2018 | Deterministic delivery of remote entanglement on a quantum network | Nature | Paper | Research | 10.1038/s41586-018-0200-5 | arXiv:1712.07567 | https://arxiv.org/abs/1712.07567v2 | journal text not read |
| matsukevich-2008-bell | Matsukevich et al. | 2008 | Bell inequality violation with two remote atomic qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.150404 | arXiv:0801.2184 | https://arxiv.org/abs/0801.2184v1 | journal text not read |
| stephenson-2020-network | Stephenson et al. | 2020 | High-rate, high-fidelity entanglement of qubits across an elementary quantum network | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.124.110501 | arXiv:1911.10841 | https://arxiv.org/abs/1911.10841v2 | journal text not read |
| duan-2001-dlcz | Duan et al. | 2001 | Long-distance quantum communication with atomic ensembles and linear optics | Nature | Paper | Research | 10.1038/35106500 | arXiv:quant-ph/0105105 | https://arxiv.org/abs/quant-ph/0105105v1 | journal text not read |
| sangouard-2011-ensembles | Sangouard et al. | 2011 | Quantum repeaters based on atomic ensembles and linear optics | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.83.33 | arXiv:0906.2699 | https://arxiv.org/abs/0906.2699v2 | journal text not read |
| muralidharan-2016-architectures | Muralidharan et al. | 2016 | Optimal architectures for long distance quantum communication | Scientific Reports | Paper | Research | 10.1038/srep20463 | arXiv:1509.08435 | https://arxiv.org/abs/1509.08435v1 | journal text not read; arXiv title: "Efficient long distance quantum communication" |
| azuma-2015-all-photonic | Azuma, Tamaki and Lo | 2015 | All-photonic quantum repeaters | Nature Communications | Paper | Research | 10.1038/ncomms7787 | arXiv:1309.7207 | https://arxiv.org/abs/1309.7207v1 | journal text not read |
| bhaskar-2020-memory | Bhaskar et al. | 2020 | Experimental demonstration of memory-enhanced quantum communication | Nature | Paper | Research | 10.1038/s41586-020-2103-5 | arXiv:1909.01323 | https://arxiv.org/abs/1909.01323v1 | journal text not read |
| krutyanskiy-2023-node | Krutyanskiy et al. | 2023 | Telecom-wavelength quantum repeater node based on a trapped-ion processor | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.213601 | arXiv:2210.05418 | https://arxiv.org/abs/2210.05418v2 | journal text not read |
| luo-2026-420km | Luo et al. | 2026 | Entangling quantum memories through a 420 km long fiber | Physical Review Letters | Paper | Research | 10.1103/ccd6-rf1s | arXiv:2504.05660 | https://arxiv.org/abs/2504.05660v1 | arXiv title: "Entangling quantum memories over 420 km in fiber"; journal text not read |
| liu-2026-ion-memory | Liu et al. | 2026 | Long-lived remote ion–ion entanglement for scalable quantum repeaters | Nature | Paper | Research | 10.1038/s41586-026-10177-4 | arXiv:2602.08472 | https://arxiv.org/abs/2602.08472v1 | arXiv title: "A building block of quantum repeaters for scalable quantum networks"; journal text not read |
| ghafari-2026-distillation | Ghafari et al. | 2026 | Entanglement distillation rates exceeding the direct transmission bound | Science Advances | Paper | Research | 10.1126/sciadv.aeh0530 | arXiv:2503.21133 | https://arxiv.org/abs/2503.21133v1 | journal text not read |
| liu-2020-distributed | Liu et al. | 2020 | Distributed quantum phase estimation with entangled photons | Nature Photonics | Paper | Research | 10.1038/s41566-020-00718-2 | arXiv:2102.11679 | https://arxiv.org/abs/2102.11679v1 | journal text not read |
| zhao-2021-field | Zhao et al. | 2021 | Field demonstration of distributed quantum sensing without post-selection | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.031009 | arXiv:2011.02807 | https://arxiv.org/abs/2011.02807v1 | journal text not read |
| hyllus-2012-fisher | Hyllus et al. | 2012 | Fisher information and multiparticle entanglement | Physical Review A | Paper | Research | 10.1103/PhysRevA.85.022321 | arXiv:1006.4366 | https://arxiv.org/abs/1006.4366v3 | journal text not read |
| strobel-2014-fisher | Strobel et al. | 2014 | Fisher information and entanglement of non-Gaussian spin states | Science | Paper | Research | 10.1126/science.1250147 | arXiv:1507.03782 | https://arxiv.org/abs/1507.03782v1 | journal text not read |
| brown-2023-imaging | Brown et al. | 2023 | Interferometric imaging using shared quantum entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.131.210801 | arXiv:2212.07395 | https://arxiv.org/abs/2212.07395v4 | journal text not read |
| stas-2026-interferometry | Stas et al. | 2026 | Entanglement-assisted non-local optical interferometry in a quantum network | Nature | Paper | Research | 10.1038/s41586-026-10171-w | arXiv:2509.09464 | https://arxiv.org/abs/2509.09464v2 | journal text not read |
| tenbrummelaar-2005-chara | ten Brummelaar et al. | 2005 | First results from the CHARA array, II: a description of the instrument | The Astrophysical Journal | Paper | Research | 10.1086/430729 | arXiv:astro-ph/0504082 | https://arxiv.org/abs/astro-ph/0504082v1 | journal text not read |
| tsang-2011-interferometry | Tsang | 2011 | Quantum nonlocality in weak-thermal-light interferometry | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.107.270402 | arXiv:1108.1829 | https://arxiv.org/abs/1108.1829v2 | journal text not read |
| wang-2025-interferometer | Wang et al. | 2025 | Memory-assisted nonlocal interferometer towards long-baseline telescopes | arXiv | Paper | Research | - | arXiv:2511.10988 | https://arxiv.org/abs/2511.10988v1 | preprint; no journal version found |
| capote-2025-o4 | Capote et al. | 2025 | Advanced LIGO detector performance in the fourth observing run | Physical Review D | Paper | Research | 10.1103/PhysRevD.111.062002 | arXiv:2411.14607 | https://arxiv.org/abs/2411.14607v1 | journal text not read |
| jia-2024-sql | Jia et al. | 2024 | Squeezing the quantum noise of a gravitational-wave detector below the standard quantum limit | Science | Paper | Research | 10.1126/science.ado8069 | arXiv:2404.14569 | https://arxiv.org/abs/2404.14569v3 | journal text not read |
| kimble-2001-qnd | Kimble et al. | 2001 | Conversion of conventional gravitational-wave interferometers into quantum nondemolition interferometers by modifying their input and/or output optics | Physical Review D | Paper | Research | 10.1103/PhysRevD.65.022002 | arXiv:gr-qc/0008026 | https://arxiv.org/abs/gr-qc/0008026v2 | journal text not read |
| tse-2019-squeezing | Tse et al. | 2019 | Quantum-Enhanced Advanced LIGO Detectors in the Era of Gravitational-Wave Astronomy | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.231107 | - | https://authors.library.caltech.edu/records/crg0q-cxa33/files/PhysRevLett.123.231107.pdf | free library copy |
| ananth-2020-leasing | Ananth and La Placa | 2020 | Secure Software Leasing | arXiv | Paper | Research | - | arXiv:2005.05289 | https://arxiv.org/abs/2005.05289v2 | journal or conference text not read |
| ananth-2026-unclonable | Ananth, Ragavan and Sahai | 2026 | Unconditional Unclonable Encryption | arXiv | Paper | Research | - | arXiv:2607.21551 | https://arxiv.org/abs/2607.21551v4 | preprint |
| behera-2026-monogamy | Behera, Cakan and Goyal | 2026 | Decisional Monogamy-of-Entanglement for Coset States and Applications to Unclonable Cryptography with Correlated Challenges | arXiv | Paper | Research | - | arXiv:2608.18841 | https://arxiv.org/abs/2608.18841v2 | preprint |
| bhattacharyya-2026-arbitrary | Bhattacharyya, Broadbent and Culf | 2026 | Unconditional uncloneable encryption of arbitrary messages | arXiv | Paper | Research | - | arXiv:2607.28561 | https://arxiv.org/abs/2607.28561v2 | preprint |
| coladangelo-2020-compare | Coladangelo, Majenz and Poremba | 2020 | Quantum copy-protection of compute-and-compare programs in the quantum random oracle model | arXiv | Paper | Research | - | arXiv:2009.13865 | https://arxiv.org/abs/2009.13865v5 | journal text not read |
| coladangelo-2021-cosets | Coladangelo et al. | 2021 | Hidden Cosets and Applications to Unclonable Cryptography | arXiv | Paper | Research | - | arXiv:2107.05692 | https://arxiv.org/abs/2107.05692v3 | conference text not read |
| coladangelo-2026-bb84 | Coladangelo, Liu and Xie | 2026 | Unclonable encryption from BB84 states: a simultaneous Goldreich-Levin reduction | arXiv | Paper | Research | - | arXiv:2608.17629 | https://arxiv.org/abs/2608.17629v2 | preprint |
| ragavan-2026-pauli | Ragavan | 2026 | Efficient Unclonable Encryption from Pauli Eigenstates | arXiv | Paper | Research | - | arXiv:2607.21811 | https://arxiv.org/abs/2607.21811v2 | preprint |
| gidney-2021-honeycomb | Gidney et al. | 2021 | A Fault-Tolerant Honeycomb Memory | Quantum | Paper | Research | 10.22331/q-2021-12-20-605 | arXiv:2108.10457 | https://arxiv.org/abs/2108.10457v2 | read as arXiv v2; journal text not compared |
| sun-2025-floquet-bacon-shor | Sun et al. | 2025 | Logical Operations with a Dynamical Qubit in Floquet-Bacon-Shor Code | Physical Review Letters | Paper | Research | 10.1103/425n-6k9s | arXiv:2503.03867 | https://arxiv.org/abs/2503.03867v4 | read as arXiv v4; journal text not compared |
| wootton-2022-floquet | Wootton | 2022 | Measurements of Floquet code plaquette stabilizers | arXiv | Paper | Research | - | arXiv:2210.13154 | https://arxiv.org/abs/2210.13154v1 | preprint |
| mclauchlan-2026-compass | McLauchlan et al. | 2026 | Error-Corrected Memory and Logic on a Heavy-Hex Superconducting-Qubit Processor | arXiv | Paper | Research | - | arXiv:2610.11658 | https://arxiv.org/abs/2610.11658v1 | preprint |
| roffe-2020-bposd | Roffe et al. | 2020 | Decoding across the quantum low-density parity-check code landscape | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.2.043423 | arXiv:2005.07016 | https://arxiv.org/abs/2005.07016v2 | read as arXiv v2; journal text not compared; arXiv title: "Decoding Across the Quantum LDPC Code Landscape" |
| bausch-2024-alphaqubit | Bausch et al. | 2024 | Learning high-accuracy error decoding for quantum processors | Nature | Paper | Research | 10.1038/s41586-024-08148-8 | arXiv:2310.05900 | https://arxiv.org/abs/2310.05900v1 | read as arXiv v1 (2023), titled Learning to Decode the Surface Code; journal text not compared; arXiv title: "Learning to Decode the Surface Code with a Recurrent, Transformer-Based Neural Network" |
| iyengar-2021-rfc9000 | Iyengar and Thomson | 2021 | QUIC: A UDP-Based Multiplexed and Secure Transport | RFC Editor (RFC 9000) | Standard | Graduate | 10.17487/RFC9000 | - | https://www.rfc-editor.org/rfc/rfc9000.html | read 24 December 2026 |
| chu-2013-rfc6928 | Chu et al. | 2013 | Increasing TCP's Initial Window | RFC Editor (RFC 6928) | Standard | Graduate | 10.17487/RFC6928 | - | https://www.rfc-editor.org/rfc/rfc6928.html | Experimental; April 2013; read 24 December 2026 |
| turner-2009-rfc5480 | Turner et al. | 2009 | Elliptic Curve Cryptography Subject Public Key Information | RFC Editor (RFC 5480) | Standard | Graduate | 10.17487/RFC5480 | - | https://www.rfc-editor.org/rfc/rfc5480.html | read 24 December 2026 |
| jones-2015-rfc7518 | Jones | 2015 | JSON Web Algorithms (JWA) | RFC Editor (RFC 7518) | Standard | Graduate | 10.17487/RFC7518 | - | https://www.rfc-editor.org/rfc/rfc7518.html | read 24 December 2026 |
| laurie-2013-rfc6962 | Laurie, Langley and Kasper | 2013 | Certificate Transparency | RFC Editor (RFC 6962) | Standard | Graduate | 10.17487/RFC6962 | - | https://www.rfc-editor.org/rfc/rfc6962.html | Experimental; read 24 December 2026 |
| hollebeek-2026-tls-mldsa | Hollebeek, Schmieg and Westerbaan | 2026 | Use of ML-DSA in TLS 1.3 | IETF Internet-Draft | Docs | Graduate | - | - | https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/ | Revision 06 of 11 September 2026, in the RFC Editor queue; read 24 December 2026 |
| benjamin-2026-mtc | Benjamin et al. | 2026 | Merkle Tree Certificates | IETF Internet-Draft | Docs | Graduate | - | - | https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/ | Revision of 2 December 2026, a draft; read 24 December 2026 |
| tldr-fail-2023-buggy-servers | tldr.fail | 2023 | Buggy servers that fail on a post-quantum ClientHello | tldr.fail | Web page | University | - | - | https://tldr.fail/ | read 24 December 2026 |
| bernstein-2024-kyberslash | Bernstein et al. | 2024 | KyberSlash: division timings depending on secrets in Kyber software | kyberslash.cr.yp.to | Web page | Graduate | - | - | https://kyberslash.cr.yp.to/index.html | Introduction page, version of 24 June 2024; read 24 December 2026 |
| vanmeter-2012-path-selection | Van Meter et al. | 2012 | Path Selection for Quantum Repeater Networks | arXiv | Preprint | Research | - | arXiv:1206.5655 | https://arxiv.org/abs/1206.5655v1 | v1; read 24 December 2026 |
| shchukin-2021-swapping | Shchukin and van Loock | 2021 | Optimal entanglement swapping in quantum repeaters | arXiv | Preprint | Research | - | arXiv:2109.00793 | https://arxiv.org/abs/2109.00793v1 | v1; read 24 December 2026 |
| mai-2025-swapping-orders | Mai et al. | 2025 | Towards Optimal Orders for Entanglement Swapping in Path Graphs: A Greedy Approach | arXiv | Preprint | Research | - | arXiv:2504.14040 | https://arxiv.org/abs/2504.14040v3 | v3 of 10 September 2025; read 24 December 2026 |

## Learn more

| stop | key | Part | Link |
|---|---|---|---|
| binary | kirk-2023-contemporary | Section 4.3, Converting with Base Systems | https://openstax.org/books/contemporary-mathematics/pages/4-3-converting-with-base-systems |
| binary | watrous-2025-understanding | The Bernstein-Vazirani problem | https://arxiv.org/pdf/2507.11536v1#page=148 |
| powers-and-logs | abramson-2021-precalc | Section 4.3, Logarithmic Functions | https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions |
| powers-and-logs | abramson-2021-precalc | Section 4.5, Logarithmic Properties | https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties |
| powers-and-logs | lehman-2015-mcs | Section 14.2, Counting Sequences | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=561 |
| probability | illowsky-2023-stats | Section 3.1, Terminology | https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology |
| probability | illowsky-2023-stats | Section 3.2, Independent and Mutually Exclusive Events | https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events |
| probability | illowsky-2023-stats | Section 4.2, Mean or Expected Value and Standard Deviation | https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation |
| stochastic-matrices | watrous-2025-understanding | Probabilistic operations and stochastic matrices | https://arxiv.org/pdf/2507.11536v1#page=16 |
| stochastic-matrices | aaronson-2018-qclec | Section 2.1, Linear Algebra Approach to Probability Theory | https://www.scottaaronson.com/qclec.pdf#page=15 |
| trigonometry | abramson-2021-precalc | Section 5.1, Angles | https://openstax.org/books/precalculus-2e/pages/5-1-angles |
| trigonometry | abramson-2021-precalc | Section 5.2, Unit Circle: Sine and Cosine Functions | https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions |
| trigonometry | abramson-2021-precalc | Section 7.3, Double-Angle, Half-Angle, and Reduction Formulas | https://openstax.org/books/precalculus-2e/pages/7-3-double-angle-half-angle-and-reduction-formulas |
| complex-numbers | abramson-2021-precalc | Section 3.1, Complex Numbers | https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers |
| complex-numbers | abramson-2021-precalc | Section 8.5, Polar Form of Complex Numbers | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers |
| euler-formula | abramson-2021-precalc | Section 8.5, Polar Form of Complex Numbers | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers |
| euler-formula | abramson-2021-precalc | Section 7.2, Sum and Difference Identities | https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities |
| euler-formula | aaronson-2018-qclec | Section 3.2, Equation (3.4) (Euler's equation) | https://www.scottaaronson.com/qclec.pdf#page=22 |
| roots-of-unity | dewolf-notes | Section 4.1, The classical discrete Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=41 |
| roots-of-unity | aaronson-2018-qclec | Section 20.1, Quantum Fourier Transform | https://www.scottaaronson.com/qclec.pdf#page=159 |
| vectors | strang-2016-calculus | Calculus Volume 3, Section 2.1, Vectors in the Plane | https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane |
| vectors | strang-2016-calculus | Calculus Volume 3, Section 2.2, Vectors in Three Dimensions | https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions |
| vectors | dewolf-notes | Appendix A.3, Inner product and norms for vectors | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 |
| vector-spaces | zwiebach-2013-805 | Linear Algebra notes, Section 1, Vector spaces and dimensionality | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=1 |
| vector-spaces | dewolf-notes | Appendix A.1, Vector spaces | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| dirac-notation | watrous-2025-understanding | Classical states and probability vectors | https://arxiv.org/pdf/2507.11536v1#page=10 |
| dirac-notation | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| dirac-notation | dewolf-notes | Appendix A.10, Dirac notation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| inner-product | watrous-2025-understanding | Inner products | https://arxiv.org/pdf/2507.11536v1#page=79 |
| inner-product | zwiebach-2013-805 | Linear Algebra notes, Section 5, Gram-Schmidt | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=18 |
| inner-product | dewolf-notes | Appendix A.3, Inner product and norms for vectors | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 |
| outer-product | zwiebach-2013-805 | Bra-ket notes, Section 2.1, Projection Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 |
| outer-product | dewolf-notes | Appendix A.10, Dirac notation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| matrices | abramson-2021-precalc | Section 9.5, Matrices and Matrix Operations | https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations |
| matrices | abramson-2021-precalc | Section 9.7, Solving Systems with Inverses | https://openstax.org/books/precalculus-2e/pages/9-7-solving-systems-with-inverses |
| matrices | dewolf-notes | Appendix A.2, Matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| linear-maps | zwiebach-2013-805 | Linear Algebra notes, Section 2, Changing basis | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=9 |
| linear-maps | zwiebach-2013-805 | Linear Algebra notes, Section 2, Linear operators and matrices | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=5 |
| conjugate-transpose | zwiebach-2013-805 | Bra-ket notes, Section 2.2, Adjoint of a linear operator | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=8 |
| conjugate-transpose | zwiebach-2013-805 | Linear Algebra notes, Section 6, Linear functionals and adjoint operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=20 |
| conjugate-transpose | dewolf-notes | Appendix A.2, Matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| eigen | zwiebach-2013-805 | Linear Algebra notes, Section 3, Eigenvalues and eigenvectors | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=11 |
| eigen | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| unitary-matrices | dewolf-notes | Appendix A.4, Unitary matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 |
| unitary-matrices | watrous-2025-understanding | Unitary operations | https://arxiv.org/pdf/2507.11536v1#page=24 |
| unitary-matrices | zwiebach-2013-805 | Linear Algebra notes, Section 7, Hermitian and Unitary operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 |
| hermitian-matrices | zwiebach-2013-805 | Linear Algebra notes, Section 7, Hermitian and Unitary operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 |
| hermitian-matrices | dewolf-notes | Appendix A.5, Diagonalization and singular values: Hermitian matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=208 |
| projectors | watrous-2025-understanding | Projection matrices | https://arxiv.org/pdf/2507.11536v1#page=85 |
| projectors | zwiebach-2013-805 | Linear Algebra notes, Section 5, Orthonormal basis and orthogonal projectors | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=18 |
| projectors | zwiebach-2013-805 | Bra-ket notes, Section 2.1, Projection Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 |
| spectral-theorem | watrous-2025-understanding | Spectral theorem | https://arxiv.org/pdf/2507.11536v1#page=191 |
| spectral-theorem | zwiebach-2013-805 | Uncertainty notes, Section 6, The Spectral Theorem | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=12 |
| spectral-theorem | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| matrix-functions | aaronson-2018-qclec | Section 25.2.1, Matrix Exponentiation | https://www.scottaaronson.com/qclec.pdf#page=209 |
| matrix-functions | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.3, Calculation of the unitary time evolution operator | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=15 |
| commutators | wilde-qit | Section 3.3.2, Commutators and Anticommutators | https://arxiv.org/pdf/1106.1445v8#page=81 |
| commutators | zwiebach-2013-805 | Spin notes, Section 3, Properties of Pauli matrices and index notation | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=12 |
| commutators | zwiebach-2013-805 | Uncertainty notes, Section 7, Simultaneous Diagonalization of Hermitian Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=16 |
| trace | dewolf-notes | Appendix A.7, Trace | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=209 |
| trace | zwiebach-2013-805 | Linear Algebra notes, Section 2, Changing basis (the trace is basis independent) | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=9 |
| trace | watrous-2025-understanding | The trace of a matrix | https://arxiv.org/pdf/2507.11536v1#page=263 |
| tensor-product | watrous-2025-understanding | Tensor products of vectors | https://arxiv.org/pdf/2507.11536v1#page=37 |
| tensor-product | dewolf-notes | Appendix A.6, Tensor products | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=208 |
| tensor-product | zwiebach-2013-805 | Tensor product notes, Section 1, Introduction to the Tensor Product | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=1 |
| positive-matrices | watrous-2025-understanding | Positive semidefinite matrices | https://arxiv.org/pdf/2507.11536v1#page=263 |
| positive-matrices | watrous-tqi | Section 1.1.2, Positive semidefinite operators | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=25 |
| svd-polar | watrous-tqi | Section 1.1.3, The singular value theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=36 |
| svd-polar | watrous-tqi | Section 1.1.3, Polar decompositions | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=38 |
| svd-polar | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| matrix-norms | watrous-tqi | Section 1.1.3, Norms of operators | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=39 |
| matrix-norms | wilde-qit | Section 9.1.1, Trace Norm | https://arxiv.org/pdf/1106.1445v8#page=250 |
| matrix-norms | wilde-qit | Section 9.1.3, Trace Distance as a Probability Difference | https://arxiv.org/pdf/1106.1445v8#page=254 |
| spherical-coordinates | strang-2016-calculus | Calculus Volume 3, Section 2.7, Cylindrical and Spherical Coordinates | https://openstax.org/books/calculus-volume-3/pages/2-7-cylindrical-and-spherical-coordinates |
| spherical-coordinates | watrous-2025-understanding | Qubit states as points on a sphere | https://arxiv.org/pdf/2507.11536v1#page=275 |
| su2 | wilde-qit | Section 3.3.5, Rotation Operators | https://arxiv.org/pdf/1106.1445v8#page=83 |
| su2 | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| su2 | branson-2003-quantum | Derive Spin 1/2 Rotation Matrices | https://quantummechanics.ucsd.edu/ph130a/130_notes/node279.html |
| modular-arithmetic | lehman-2015-mcs | Section 8.6, Modular Arithmetic | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=272 |
| modular-arithmetic | lehman-2015-mcs | Section 8.2, The Greatest Common Divisor (Euclid's algorithm) | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=257 |
| modular-arithmetic | watrous-2025-understanding | Some basic number theory | https://arxiv.org/pdf/2507.11536v1#page=222 |
| groups | dewolf-notes | Section 6.1.1, Group theory reminder | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=57 |
| groups | dewolf-notes | Section 20.1, Stabilizer states (Pauli group) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| gf2 | watrous-2025-understanding | Classical post-processing | https://arxiv.org/pdf/2507.11536v1#page=158 |
| gf2 | dewolf-notes | Section 3.2, The quantum algorithm (Simon) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=35 |
| gf2 | aaronson-2004-stabilizer | Section III, Tableau algorithm (rowsum) | https://arxiv.org/pdf/quant-ph/0406196v5#page=4 |
| continued-fractions | dewolf-notes | Section 5.4, Continued fractions | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=53 |
| continued-fractions | aaronson-2018-qclec | Section 21.1, Continued Fraction Algorithm | https://www.scottaaronson.com/qclec.pdf#page=170 |
| continued-fractions | lynn-continued-fractions | Convergence, Bounds (Legendre’s theorem) | https://crypto.stanford.edu/pbc/notes/contfrac/converge.html |
| discrete-fourier | dewolf-notes | Section 4.1, The classical discrete Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=41 |
| discrete-fourier | dewolf-notes | Section 4.2, The Fast Fourier Transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=42 |
| discrete-fourier | aaronson-2018-qclec | Section 20.1, Quantum Fourier Transform | https://www.scottaaronson.com/qclec.pdf#page=159 |
| big-o | watrous-2025-understanding | Asymptotic notation | https://arxiv.org/pdf/2507.11536v1#page=177 |
| big-o | watrous-2025-understanding | Polynomial versus exponential cost | https://arxiv.org/pdf/2507.11536v1#page=180 |
| big-o | lehman-2015-mcs | Section 13.7, Asymptotic Notation | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=537 |
| derivatives | strang-2016-calculus | Calculus Volume 1, Section 3.1, Defining the Derivative | https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative |
| derivatives | strang-2016-calculus | Calculus Volume 3, Section 4.6, Directional Derivatives and the Gradient | https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient |
| calculus-odes | strang-2016-calculus | Calculus Volume 2, Section 4.1, Basics of Differential Equations | https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations |
| calculus-odes | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.2, Deriving the Schrödinger equation | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=12 |
| calculus-odes | aaronson-2018-qclec | Section 25.2, Hamiltonians | https://www.scottaaronson.com/qclec.pdf#page=208 |
| numerical-optimization | strang-2016-calculus | Calculus Volume 3, Section 4.7, Maxima/Minima Problems | https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems |
| numerical-optimization | dewolf-notes | Section 19.4.1, Variational quantum algorithms | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=181 |
| statistics | illowsky-2023-stats | Section 7.1, The Central Limit Theorem for Sample Means | https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages |
| statistics | illowsky-2023-stats | Section 8.3, A Population Proportion | https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion |
| statistics | brown-2001-binomial | Section 4.2.1, The Clopper-Pearson interval | https://repository.upenn.edu/server/api/core/bitstreams/c3690c8b-efaf-485b-a984-39cfc22aae13/content#page=13 |
| probabilistic-bits | watrous-2025-understanding | Classical states and probability vectors | https://arxiv.org/pdf/2507.11536v1#page=10 |
| probabilistic-bits | aaronson-2018-qclec | Section 2.1, Linear Algebra Approach to Probability Theory | https://www.scottaaronson.com/qclec.pdf#page=15 |
| double-slit | ling-2016-up3 | Section 4.3, Double-Slit Diffraction, Example 4.4 | https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction |
| double-slit | hitachi-doubleslit | Figure 2, single electrons building up the interference pattern | https://www.hitachi.com/rd/research/materials/quantum/doubleslit/ |
| double-slit | bach-2013-double | Sections 2–3, Figs. 2–3 | https://iopscience.iop.org/1367-2630/15/3/033018/pdf/1367-2630_15_3_033018.pdf#page=4 |
| qubit | watrous-2025-understanding | Quantum state vectors | https://arxiv.org/pdf/2507.11536v1#page=18 |
| qubit | dewolf-notes | Section 1.3, Qubits and quantum memory | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=19 |
| qubit | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| superposition | dewolf-notes | Section 1.2.1, Superposition | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 |
| superposition | watrous-2025-understanding | Examples of qubit states | https://arxiv.org/pdf/2507.11536v1#page=19 |
| superposition | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| measurement | watrous-2025-understanding | Measuring quantum states | https://arxiv.org/pdf/2507.11536v1#page=23 |
| measurement | dewolf-notes | Section 1.2.2, Measurement | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16 |
| measurement | vazirani-2009-cs294 | Lecture 1, Section 0.5, Measurement Principle | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=4 |
| quantum-random | jennewein-2000-random | Sections II–IV | https://arxiv.org/abs/quant-ph/9912118 |
| quantum-random | bierhorst-2018-random | Experimental results and security assumptions | https://arxiv.org/abs/1803.06219 |
| quantum-random | watrous-2025-understanding | Measuring quantum states | https://arxiv.org/pdf/2507.11536v1#page=23 |
| polarization | vazirani-2009-cs294 | Lecture 1, Section 0.7, Examples of Qubits: photon polarization | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=5 |
| polarization | ling-2016-up3 | Section 1.7, Polarization | https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization |
| stern-gerlach | gerlach-1922-quantization | Results, translated original | https://arxiv.org/abs/2301.11343 |
| stern-gerlach | zwiebach-2013-805 | Spin notes, Section 1, The Stern-Gerlach Experiment | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=1 |
| stern-gerlach | ling-2016-up3 | Section 8.3, Electron Spin | https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin |
| bloch | watrous-2025-understanding | Qubit states as points on a sphere | https://arxiv.org/pdf/2507.11536v1#page=275 |
| bloch | aaronson-2018-qclec | Section 7.1, The Bloch Sphere | https://www.scottaaronson.com/qclec.pdf#page=51 |
| bloch | zwiebach-2013-805 | Spin notes, Section 4, Spin states in arbitrary direction | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=16 |
| phase | watrous-2025-understanding | Irrelevance of global phases | https://arxiv.org/pdf/2507.11536v1#page=91 |
| phase | aaronson-2018-qclec | Section 3.3.1, Global and Relative Phase | https://www.scottaaronson.com/qclec.pdf#page=23 |
| interference | aaronson-2018-qclec | Section 3.3, Quantum Interference | https://www.scottaaronson.com/qclec.pdf#page=22 |
| interference | vazirani-2009-cs294 | Lecture 1, Section 0.1, Young's double-slit experiment | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=1 |
| bases | vazirani-2009-cs294 | Lecture 1, Section 0.7.1, Measurement example I | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=5 |
| bases | dewolf-notes | Section 1.2.2, Measurement | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16 |
| bases | watrous-2025-understanding | Projective measurements | https://arxiv.org/pdf/2507.11536v1#page=87 |
| mach-zehnder | zwiebach-2016-804 | Chapter 2, Section 1, Mach-Zehder Interferometer | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/afaef4b8271759d352ac75c4e85eaee6_MIT8_04S16_LecNotes2.pdf#page=1 |
| bomb-tester | elitzur-1993-bomb | Section 4 | https://arxiv.org/abs/hep-th/9305002 |
| bomb-tester | kwiat-1999-interrogation | Fig. 3 | https://arxiv.org/abs/quant-ph/9909083 |
| quantum-zeno | misra-1977-zeno | Theorem 1 | https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf#page=4 |
| quantum-zeno | itano-1990-zeno | TABLE I | https://tf.nist.gov/general/pdf/858.pdf#page=4 |
| quantum-zeno | itano-2006-zeno | Section 4, The IHBW Experiment | https://arxiv.org/abs/quant-ph/0612187 |
| multi-qubit | watrous-2025-understanding | Quantum states | https://arxiv.org/pdf/2507.11536v1#page=49 |
| multi-qubit | watrous-2025-understanding | Ordering Cartesian product state sets | https://arxiv.org/pdf/2507.11536v1#page=34 |
| multi-qubit | aaronson-2018-qclec | Section 5.3, Multi-Qubit States and Operations | https://www.scottaaronson.com/qclec.pdf#page=38 |
| partial-measurement | watrous-2025-understanding | Partial measurements | https://arxiv.org/pdf/2507.11536v1#page=55 |
| partial-measurement | aaronson-2018-qclec | Section 5.3, Multi-Qubit States: the Partial Measurement Rule | https://www.scottaaronson.com/qclec.pdf#page=38 |
| entanglement | watrous-2025-understanding | Entangled states | https://arxiv.org/pdf/2507.11536v1#page=52 |
| entanglement | aaronson-2018-qclec | Section 5.3.2, Entanglement | https://www.scottaaronson.com/qclec.pdf#page=40 |
| entanglement | zwiebach-2013-805 | Tensor product notes, Section 2, Entangled States | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=8 |
| epr | fine-2017-epr | Section 1.2, The argument in the text | https://plato.stanford.edu/entries/qt-epr/#ArguText |
| bell-test | dewolf-notes | Section 17.2, CHSH: Clauser-Horne-Shimony-Holt | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=159 |
| bell-test | hensen-2015-loophole | Experimental setup and results | https://arxiv.org/abs/1508.05949 |
| bell-test | shalm-2015-bell | Experimental design and results | https://arxiv.org/abs/1511.03189 |
| ghz-w | watrous-2025-understanding | GHZ and W states | https://arxiv.org/pdf/2507.11536v1#page=54 |
| ghz-w | aaronson-2018-qclec | Section 10.1.2, The GHZ State and Monogamy of Entanglement | https://www.scottaaronson.com/qclec.pdf#page=73 |
| ghz-w | dur-2000-three | Full paper | https://arxiv.org/abs/quant-ph/0005115 |
| ghz-paradox | brassard-2004-ghz | Sections 2–4, game and classical bound (PDF pp. 3–7) | https://arxiv.org/abs/quant-ph/0408052v1 |
| ghz-paradox | brassard-2004-telepathy | Section 3, Parity Games | https://arxiv.org/abs/quant-ph/0407221 |
| contextuality | held-2022-kochenspecker | Section 1, Introduction | https://plato.stanford.edu/entries/kochen-specker/#intro |
| contextuality | dewolf-notes | Section 17.3, Magic square game | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=160 |
| no-signaling | aaronson-2018-qclec | Section 6.1.3, Partial Trace and Reduced Density Matrices (no-communication) | https://www.scottaaronson.com/qclec.pdf#page=48 |
| no-signaling | watrous-2025-understanding | Section 9.4, Reduced states and the partial trace | https://arxiv.org/pdf/2507.11536v1#page=285 |
| no-cloning | watrous-2025-understanding | No-cloning theorem | https://arxiv.org/pdf/2507.11536v1#page=93 |
| no-cloning | duan-1998-probabilistic-cloning | Theorem 1, exact probabilistic cloning (PDF pp. 3–6) | https://arxiv.org/abs/quant-ph/9804064v1 |
| state-discrimination | watrous-2025-understanding | Discriminating between two states | https://arxiv.org/pdf/2507.11536v1#page=347 |
| state-discrimination | watrous-2025-understanding | Non-orthogonal states cannot be perfectly discriminated | https://arxiv.org/pdf/2507.11536v1#page=95 |
| state-discrimination | watrous-tqi | Theorem 3.4, Holevo–Helstrom | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=136 |
| postulates | dewolf-notes | Section 1.2, Quantum mechanics | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 |
| postulates | vazirani-2009-cs294 | Lecture 1, Section 0.2, Basic Quantum Mechanics | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=2 |
| postulates | ismael-2025-qm | Section 3, Quantum Mechanics | https://plato.stanford.edu/entries/qm/#QuanMech |
| observables | watrous-2025-understanding | Hermitian matrix observables | https://arxiv.org/pdf/2507.11536v1#page=410 |
| observables | zwiebach-2016-804 | Lecture 9, Section 1, Observables and Hermitian operators | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/be7c26e13550f3b3cc7f3f7a87f00d44_MIT8_04S16_LecNotes9.pdf#page=1 |
| expectation-values | wilde-qit | Section 3.4.1, Probability, Expectation, and Variance of an Operator | https://arxiv.org/pdf/1106.1445v8#page=87 |
| expectation-values | aaronson-2018-qclec | Section 25.2.2, Energy (expectation value of H) | https://www.scottaaronson.com/qclec.pdf#page=212 |
| expectation-values | zwiebach-2016-804 | Lecture 8, Section 2, Expectation Values of Operators | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/72de1b688f3f40e1c42b26b3da29585a_MIT8_04S16_LecNotes8.pdf#page=4 |
| uncertainty | zwiebach-2013-805 | Uncertainty notes, Section 2, The Uncertainty Principle | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=3 |
| uncertainty | hilgevoord-2016-uncertainty | Section 2.5, Mathematical elaboration | https://plato.stanford.edu/entries/qt-uncertainty/#MathElab |
| uncertainty | wilde-qit | Section 3.4.2, The Uncertainty Principle | https://arxiv.org/pdf/1106.1445v8#page=89 |
| time-evolution | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.1, Unitary time evolution | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=10 |
| time-evolution | zwiebach-2013-805 | Two State Systems notes, Section 2, Spin precession in a magnetic field | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/7c376a3b5b27e5ea586a7e37b85a05d3_MIT8_05F13_Chap_07.pdf#page=2 |
| time-evolution | aaronson-2018-qclec | Section 25.2, Hamiltonians | https://www.scottaaronson.com/qclec.pdf#page=208 |
| pictures | zwiebach-2013-805 | Quantum Dynamics notes, Section 3, Heisenberg dynamics | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=18 |
| pictures | wilde-qit | Section 4.4.5, Unital Maps and Adjoints of Quantum Channels (Heisenberg picture) | https://arxiv.org/pdf/1106.1445v8#page=157 |
| pictures | gottesman-1998-heisenberg | Section 8, classical simulation (PDF p. 17) | https://arxiv.org/abs/quant-ph/9807006 |
| mixed-states | aaronson-2018-qclec | Section 6.1, Mixed States | https://www.scottaaronson.com/qclec.pdf#page=43 |
| mixed-states | watrous-2025-understanding | Probabilistic selections of density matrices | https://arxiv.org/pdf/2507.11536v1#page=268 |
| mixed-states | schlosshauer-2019-decoherence | Section 2, proper and improper mixtures (PDF p. 9) | https://arxiv.org/pdf/1911.06282v1#page=9 |
| density-matrix | watrous-2025-understanding | Density matrix basics | https://arxiv.org/pdf/2507.11536v1#page=262 |
| density-matrix | watrous-2025-understanding | Convex combinations of points | https://arxiv.org/pdf/2507.11536v1#page=280 |
| density-matrix | aaronson-2018-qclec | Section 6.1.1, Density Matrices | https://www.scottaaronson.com/qclec.pdf#page=44 |
| noise-channels | watrous-2025-understanding | Examples of qubit channels | https://arxiv.org/pdf/2507.11536v1#page=299 |
| noise-channels | wilde-qit | Section 4.7, Examples of Quantum Channels | https://arxiv.org/pdf/1106.1445v8#page=172 |
| noise-channels | wilde-qit | Section 4.7.5, Amplitude Damping Channels | https://arxiv.org/pdf/1106.1445v8#page=176 |
| decoherence | schwindt-1999-duality | Equation 1, wave-particle duality (PDF p. 1) | https://arxiv.org/abs/quant-ph/9908072v1 |
| decoherence | schlosshauer-2019-decoherence | Section 2, reduced state and interference (PDF pp. 5–7) | https://arxiv.org/abs/1911.06282 |
| decoherence | roszak-2021-spin-echo | Sections II–III, reversing dephasing (PDF p. 2 onward) | https://arxiv.org/abs/2007.02656v2 |
| qudits | watrous-2025-understanding | Quantum states of other systems | https://arxiv.org/pdf/2507.11536v1#page=21 |
| qudits | wilde-qit | Section 3.7.1, Qudits | https://arxiv.org/pdf/1106.1445v8#page=110 |
| qudits | lanyon-2009-qudits | Figure 1, qudit circuit (PDF p. 2) | https://arxiv.org/abs/0804.0272v1 |
| measurement-problem | myrvold-2022-issues | Section 4.1, The measurement problem formulated | https://plato.stanford.edu/entries/qt-issues/#MeasProbForm |
| measurement-problem | bacciagaluppi-2025-decoherence | Section 2.1, Solving the measurement problem? | https://plato.stanford.edu/entries/qm-decoherence/#SolMeaPro |
| measurement-problem | schlosshauer-2019-decoherence | Section 7.1, measurement problem (PDF pp. 57 and 58) | https://arxiv.org/abs/1911.06282v1 |
| interpretations | aaronson-2018-qclec | Lecture 12, Interpretations of Quantum Mechanics | https://www.scottaaronson.com/qclec.pdf#page=83 |
| interpretations | myrvold-2022-issues | Section 4.2, Approaches to the measurement problem | https://plato.stanford.edu/entries/qt-issues/#ApprMeasProb |
| interpretations | bassi-2003-dynamical | Section 6, GRW localization (PDF pp. 41–52) | https://arxiv.org/abs/quant-ph/0302164v2 |
| partial-trace | watrous-2025-understanding | Reduced states and the partial trace | https://arxiv.org/pdf/2507.11536v1#page=285 |
| partial-trace | aaronson-2018-qclec | Section 6.1.3, Partial Trace and Reduced Density Matrices | https://www.scottaaronson.com/qclec.pdf#page=48 |
| partial-trace | wilde-qit | Section 4.3.3, Local Density Operators and Partial Trace | https://arxiv.org/pdf/1106.1445v8#page=139 |
| schmidt | watrous-2025-understanding | Schmidt decompositions | https://arxiv.org/pdf/2507.11536v1#page=359 |
| schmidt | aaronson-2018-qclec | Section 11.1, Schmidt Decomposition | https://www.scottaaronson.com/qclec.pdf#page=77 |
| schmidt | dewolf-notes | Section 18.3, Reduced density matrices and the Schmidt decomposition | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=170 |
| purification | watrous-2025-understanding | Unitary equivalence of purifications | https://arxiv.org/pdf/2507.11536v1#page=363 |
| purification | wilde-qit | Section 5.1, Purification | https://arxiv.org/pdf/1106.1445v8#page=184 |
| purification | watrous-2025-understanding | Hughston–Jozsa–Wootters theorem | https://arxiv.org/pdf/2507.11536v1#page=366 |
| entanglement-entropy | aaronson-2018-qclec | Section 11.2.1, Entanglement Entropy | https://www.scottaaronson.com/qclec.pdf#page=79 |
| entanglement-entropy | wilde-qit | Section 11.2.1, Marginal Entropies of a Pure Bipartite State | https://arxiv.org/pdf/1106.1445v8#page=325 |
| entanglement-entropy | bennett-1996-concentration | Concentration by Schmidt projection (p. 5); dilution (pp. 15–16) | https://arxiv.org/pdf/quant-ph/9511030v1#page=5 |
| separability | horodecki-1996-ppt | Theorem 3, low-dimensional PPT criterion (p. 8) | https://arxiv.org/abs/quant-ph/9605038v2 |
| separability | peres-1996-separability | Equations 1–7, partial transpose and example (pp. 2–3) | https://arxiv.org/abs/quant-ph/9604005 |
| separability | watrous-tqi | Section 6.2.3, Bound entanglement and partial transposition | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=360 |
| monogamy | aaronson-2018-qclec | Section 10.1.2, The GHZ State and Monogamy of Entanglement | https://www.scottaaronson.com/qclec.pdf#page=73 |
| monogamy | coffman-2000-distributed | The tangle (PDF p. 3), the three-qubit inequality (p. 5), mixed states (p. 6) and the three-way tangle (pp. 8-10) | https://arxiv.org/abs/quant-ph/9907047v2 |
| monogamy | osborne-2006-monogamy | The inequality for any number of qubits, Eq. (1) (PDF p. 1), and its proof (pp. 2-3) | https://arxiv.org/abs/quant-ph/0502176v5 |
| locc | watrous-tqi | Section 6.1.2, Separable maps and the LOCC paradigm | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=332 |
| locc | chitambar-2014-locc | What LOCC allows, round by round (Section 2.2, PDF pp. 5-6) | https://arxiv.org/abs/1210.4583v2 |
| locc | nielsen-1999-conversion | Theorem 1, deterministic pure-state transformation (PDF p. 1) | https://arxiv.org/abs/quant-ph/9811053v2 |
| povm | watrous-2025-understanding | General measurement definition | https://arxiv.org/pdf/2507.11536v1#page=330 |
| povm | watrous-2025-understanding | Naimark theorem statement and proof | https://arxiv.org/pdf/2507.11536v1#page=340 |
| povm | dewolf-notes | Section 15.1, projective measurements and POVMs on mixed states (printed p. 128) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 |
| channels | watrous-2025-understanding | Quantum channel basics | https://arxiv.org/pdf/2507.11536v1#page=294 |
| channels | watrous-2025-understanding | Kraus representations | https://arxiv.org/pdf/2507.11536v1#page=310 |
| channels | wilde-qit | Theorem 4.4.1, Choi-Kraus, and Choi's test | https://arxiv.org/pdf/1106.1445v8#page=151 |
| channel-representations | watrous-2025-understanding | Stinespring representations | https://arxiv.org/pdf/2507.11536v1#page=303 |
| channel-representations | watrous-2025-understanding | Choi matrix definition | https://arxiv.org/pdf/2507.11536v1#page=314 |
| channel-representations | watrous-tqi | Section 2.2.2, Representations and characterizations of channels | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=85 |
| distance-measures | watrous-2025-understanding | Definition of fidelity | https://arxiv.org/pdf/2507.11536v1#page=369 |
| distance-measures | wilde-qit | Section 9.1, Trace Distance | https://arxiv.org/pdf/1106.1445v8#page=250 |
| distance-measures | fuchs-1999-distinguishability | Theorem 1, Eq. 46 (root-fidelity convention) (PDF p. 17) | https://arxiv.org/abs/quant-ph/9712042v2 |
| tomography | watrous-2025-understanding | Single-qubit tomography with Pauli measurements | https://arxiv.org/pdf/2507.11536v1#page=351 |
| tomography | james-2001-qubits | Section IV, physical maximum-likelihood estimation (PDF p. 8) | https://arxiv.org/abs/quant-ph/0103121v1 |
| tomography | huang-2020-shadows | Theorem 1, prediction of many observables, not full state tomography (PDF p. 3) | https://arxiv.org/abs/2002.08953v2 |
| classical-gates | watrous-2025-understanding | Boolean circuits | https://arxiv.org/pdf/2507.11536v1#page=70 |
| classical-gates | aaronson-2018-qclec | Section 16.2.1, NAND universality, Figure 16.1 | https://www.scottaaronson.com/qclec.pdf#page=127 |
| classical-gates | dewolf-notes | Section 2.1.1, Classical circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=25 |
| gates | watrous-2025-understanding | Unitary operations | https://arxiv.org/pdf/2507.11536v1#page=24 |
| gates | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| gates | aaronson-2018-qclec | Section 4.1, Quantum Gates | https://www.scottaaronson.com/qclec.pdf#page=25 |
| pauli | watrous-2025-understanding | Examples of unitary operations on qubits | https://arxiv.org/pdf/2507.11536v1#page=25 |
| pauli | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| pauli | dewolf-notes | Appendix A.9, The Pauli matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| hadamard | watrous-2025-understanding | Hadamard operation | https://arxiv.org/pdf/2507.11536v1#page=26 |
| hadamard | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| phase-gates | watrous-2025-understanding | Phase operations | https://arxiv.org/pdf/2507.11536v1#page=26 |
| phase-gates | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| rotations | cross-2022-openqasm | Section 4.1, equations 1–2, rotation convention (PDF p. 12) | https://arxiv.org/abs/2104.14722v2 |
| rotations | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| single-qubit-unitary | cross-2017-openqasm | Section 2, equation 2, U(θ,φ,λ) up to global phase (PDF p. 5) | https://arxiv.org/abs/1707.03429v2 |
| single-qubit-unitary | cross-2022-openqasm | Section 4.1, equations 1–2, phase convention (PDF p. 12) | https://arxiv.org/abs/2104.14722v2 |
| single-qubit-unitary | openqasm-3-spec | Built-in single-qubit gate U (current online phase convention differs from the paper) | https://openqasm.com/versions/3.0/language/gates.html#built-in-single-qubit-gate-u |
| shots | illowsky-2023-stats | Section 4.3, Binomial Distribution | https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution |
| shots | duchi-2023-information | Section 4.1, Corollary 4.1.10 and the classical Hoeffding bound | https://web.stanford.edu/class/stats311/lecture-notes.pdf#page=67 |
| cnot | watrous-2025-understanding | Controlled-unitary operations | https://arxiv.org/pdf/2507.11536v1#page=67 |
| cnot | dewolf-notes | Section 1.4, CNOT | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=22 |
| cnot | aaronson-2018-qclec | Section 5.3.1, Multi-Qubit Operations | https://www.scottaaronson.com/qclec.pdf#page=38 |
| circuits | watrous-2025-understanding | Circuits: Quantum circuits | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits#quantum-circuits |
| circuits | aaronson-2018-qclec | Section 4.2, Quantum Circuit Notation | https://www.scottaaronson.com/qclec.pdf#page=29 |
| circuits | dewolf-notes | Section 2.1.2, Quantum circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=26 |
| bell-states | watrous-2025-understanding | Multiple systems: Bell states | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#bell-states |
| bell-states | zwiebach-2013-805 | Tensor product notes, Section 3, Bell basis states | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=9 |
| controlled-gates | watrous-2025-understanding | Multiple systems: Controlled-unitary operations | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#controlled-unitary-operations |
| controlled-gates | wilde-qit | Section 3.5.3, Controlled Gates | https://arxiv.org/abs/1106.1445 |
| controlled-gates | barenco-1995-elementary | Lemmas 4.3, 5.1 and 5.2 and Corollary 5.3, pp. 9 to 11, controlled gates | https://arxiv.org/abs/quant-ph/9503016 |
| toffoli | watrous-2025-understanding | Classical computations on quantum computers: Toffoli gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#toffoli-gates |
| toffoli | watrous-2025-understanding | Multiple systems: The swap operation | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#the-swap-operation |
| toffoli | shi-2003-universality | Theorem 1.1 (journal: Theorem 1), Toffoli and any basis-changing one-qubit real gate are universal; proof in Section 3 | https://arxiv.org/abs/quant-ph/0205115 |
| fredkin | aaronson-2018-qclec | Section 16.2.1, the Fredkin gate (controlled-SWAP) swaps the second and third bits when the first bit is 1 | https://www.scottaaronson.com/qclec.pdf#page=128 |
| fredkin | preskill-1998-ph229-ch6 | Section 6.1.4: the Fredkin gate, Eq. (6.44), swaps y and z when x = 1; the sentence under it says x = 0, which does not fit the equation | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf#page=16 |
| multi-controlled | barenco-1995-elementary | Section 7, n-Bit Networks | https://arxiv.org/abs/quant-ph/9503016 |
| multi-controlled | claudon-2024-mcx | Results, Propositions 1–3; distinct cost models | https://arxiv.org/abs/2312.13206 |
| multi-controlled | khattar-2025-conditionally-clean | Section 5.2, 2n-3 Toffolis with one clean helper | https://arxiv.org/pdf/2407.17966v2#page=9 |
| two-qubit-gates | krantz-2019-guide | Sections IV.E and IV.G, iSWAP and cross-resonance interactions | https://arxiv.org/abs/1904.06560 |
| two-qubit-gates | sorensen-1999-ions | Full paper, trapped-ion entangling gate | https://arxiv.org/abs/quant-ph/9810039 |
| two-qubit-gates | foxen-2020-fsim | Full paper, fSim gate family | https://arxiv.org/abs/2001.08343 |
| circuit-identities | dewolf-notes | Chapter 1, Exercises 3 and 4: HXH = Z, and Hadamards that turn a CNOT around | https://arxiv.org/pdf/1907.09415v6#page=23 |
| circuit-identities | wilde-qit | Section 3.3.4, Hadamard Gate | https://markwilde.com/qit-notes.pdf#page=80 |
| phase-kickback | watrous-2025-understanding | Deutsch's algorithm: Further remarks on the phase kickback | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm#further-remarks-on-the-phase-kickback |
| phase-kickback | watrous-2025-understanding | Phase estimation procedure: Using the phase kickback | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure#using-the-phase-kickback |
| phase-kickback | cleve-1997-revisited | Section 1, Eq. (1.2), the eigenvalue is kicked back; then section 2, Deutsch’s problem | https://arxiv.org/pdf/quant-ph/9708016v1#page=3 |
| mid-circuit | ibm-feedforward | if statement: measure a qubit, apply X if the result is 1, and measure again | https://quantum.cloud.ibm.com/docs/en/qiskit/classical-feedforward-and-control-flow#if-statement |
| mid-circuit | corcoles-2021-dynamic | Fig. 3, time of measuring and resetting a qubit inside a running circuit | https://arxiv.org/pdf/2102.01682v1#page=4 |
| deferred-measurement | watrous-2025-understanding | Measuring computational cost: The principle of deferred measurement | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#the-principle-of-deferred-measurement |
| deferred-measurement | vazirani-2009-cs294 | Lecture 2, Section 2, The Principle of Safe Storage | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture2.pdf#page=2 |
| parity-measurement | watrous-2025-understanding | Repetition code revisited: Pauli observables for the repetition code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#pauli-observables-for-the-repetition-code |
| parity-measurement | watrous-2025-understanding | Repetition codes: Bit-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors |
| hadamard-test | childs-notes | Section 16.1, The Hadamard test | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=75 |
| hadamard-test | cleve-1997-revisited | Section 1, Eq. (1.2) and Fig. 2: the same circuit when the data is an eigenstate of U | https://arxiv.org/pdf/quant-ph/9708016v1#page=3 |
| swap-test | dewolf-notes | Section 16.6, Fig. 16.3: the SWAP-test | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=153 |
| swap-test | childs-notes | Section 15.3, The swap test | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=73 |
| swap-test | buhrman-2001-fingerprinting | Section 2, pp. 3–4, Fig. 1 | https://arxiv.org/pdf/quant-ph/0102001v1#page=3 |
| reversible | watrous-2025-understanding | Classical computations on quantum computers | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations |
| reversible | preskill-1998-ph229-ch6 | Section 6.1.5: compute, copy the output, run backward | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf#page=17 |
| reversible | reeb-2014-landauer | Theorem 3: Landauer's bound as an equality, with its assumptions | https://arxiv.org/pdf/1306.4352v3#page=9 |
| oracles | watrous-2025-understanding | The query model of computation: Query gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/query-model-of-computation#query-gates |
| oracles | watrous-2025-understanding | Description of Grover's algorithm: Phase query gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description#phase-query-gates |
| oracles | cleve-1997-revisited | Section 3, Eq. (3.5), phase kickback for n input bits | https://arxiv.org/pdf/quant-ph/9708016v1#page=7 |
| quantum-parallelism | dewolf-notes | Section 2.3, Quantum parallelism | https://arxiv.org/pdf/1907.09415v6#page=28 |
| quantum-parallelism | dewolf-notes | Section 15.2, Holevo's theorem: quantum encodings and their limits | https://arxiv.org/pdf/1907.09415v6#page=140 |
| quantum-parallelism | cleve-1997-revisited | Section 2, exact Deutsch circuit | https://arxiv.org/pdf/quant-ph/9708016v1#page=5 |
| ancillas | childs-notes | Section 1.3, Universal gate sets (ancilla qubits) | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=10 |
| ancillas | barenco-1995-elementary | Lemma 7.2 and the note after its proof, borrowed qubits in any start state | https://arxiv.org/pdf/quant-ph/9503016v1#page=18 |
| ancillas | watrous-2025-understanding | Classical computations on quantum computers: Cleaning up the garbage | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage |
| uncomputation | watrous-2025-understanding | Classical computations on quantum computers: Cleaning up the garbage | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage |
| uncomputation | aaronson-2018-qclec | Section 17.2, Quantum Garbage Collection | https://www.scottaaronson.com/qclec.pdf#page=135 |
| uncomputation | preskill-1998-ph229-ch6 | Section 6.1.5: compute, copy the output, run backward | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf#page=17 |
| quantum-arithmetic | vedral-1996-arithmetic | Section III.A, Plain adder: carries in helpers, then undone | https://arxiv.org/pdf/quant-ph/9511018v1#page=3 |
| quantum-arithmetic | cuccaro-2004-adder | Section 2, Figs. 1 to 4: MAJ, UMA and the adder with one helper | https://arxiv.org/pdf/quant-ph/0410184v1#page=2 |
| quantum-arithmetic | draper-2000-adder | Section 5, Quantum Addition: the phases that add | https://arxiv.org/pdf/quant-ph/0008033v1#page=6 |
| universal | dewolf-notes | Section 2.2, Universality of various sets of elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=28 |
| universal | barenco-1995-elementary | Section 8: every gate from one-qubit gates and CNOT | https://arxiv.org/pdf/quant-ph/9503016v1#page=27 |
| universal | boykin-1999-universal | Section 3, A Proof of Universality: H and T come near every one-qubit gate | https://arxiv.org/pdf/quant-ph/9906054v1#page=4 |
| pauli-strings | watrous-2025-understanding | Pauli operations: Pauli operations on multiple qubits | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/pauli-operations-and-observables#pauli-operations-on-multiple-qubits |
| pauli-strings | dewolf-notes | Section 20.1, Stabilizer states | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| pauli-rotations | whitfield-2011-simulation | Section 4.2, Quantum circuit primitives | https://arxiv.org/abs/1001.3855 |
| clifford-group | dewolf-notes | Section 20.2, Clifford circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=186 |
| clifford-group | watrous-2025-understanding | Stabilizer codes: Clifford operations | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#clifford-operations |
| clifford-group | gottesman-1998-heisenberg | Sections 2–3, Pauli conjugation | https://arxiv.org/abs/quant-ph/9807006 |
| clifford-t | bravyi-2016-clifford | Section I, equations (2)–(4), task-specific simulation bounds | https://arxiv.org/abs/1601.07601 |
| clifford-t | childs-notes | Chapter 3, Quantum circuit synthesis over Clifford+T | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=19 |
| clifford-t | boykin-1999-universal | Proof of universality of Hadamard, T and CNOT | https://arxiv.org/abs/quant-ph/9906054 |
| circuit-cost | watrous-2025-understanding | Measuring computational cost: Circuit size and depth | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#circuit-size-and-depth |
| circuit-cost | watrous-2025-understanding | Measuring computational cost: Assigning costs to different gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#assigning-costs-to-different-gates |
| circuit-cost | amy-2013-mitm | Section 3.1, T depth | https://arxiv.org/pdf/1206.0758v3#page=7 |
| native-gates | qiskit-docs | QPU information: Supported instructions | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information#supported-instructions |
| native-gates | krantz-2019-guide | Section IV.D.2, virtual Z gate, Eq. (100) | https://arxiv.org/pdf/1904.06560v5#page=30 |
| native-gates | mckay-2017-virtual-z | Eq. (19), every one-qubit gate from Z turns and two X half-pulses | https://arxiv.org/pdf/1612.00858v2#page=3 |
| transpilation | qiskit-docs | Transpiler stages | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages |
| transpilation | li-2019-sabre | Section IV.B, Algorithm 1, routing heuristic | https://arxiv.org/pdf/1809.02573v2#page=5 |
| transpilation | sivarajah-2020-tket | Section 5, compiler passes; Section 7, mapping to the device (from page 19) | https://arxiv.org/pdf/2003.10611v2#page=13 |
| circuit-languages | cross-2022-openqasm | Sections 4 and 5, OpenQASM 3 language, control and timing (PDF pp. 11 to 41) | https://arxiv.org/pdf/2104.14722v2#page=11 |
| circuit-languages | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| circuit-languages | cirq-docs | Circuits | https://quantumai.google/cirq/build/circuits |
| classical-simulation | bravyi-2016-clifford | Section I, equations (2)–(4), simulation with T gates (PDF p. 2) | https://arxiv.org/pdf/1601.07601v3#page=2 |
| classical-simulation | markov-2008-tensor | Theorem 4.6, bounded-arity circuit tensor contraction (PDF p. 12) | https://arxiv.org/pdf/quant-ph/0511069v7#page=12 |
| classical-simulation | aaronson-2004-stabilizer | Section III, tableau algorithm (PDF p. 4) | https://arxiv.org/pdf/quant-ph/0406196v5#page=4 |
| decomposition | aaronson-2018-qclec | Section 16.1, Complexity of General Unitaries: Counting Argument | https://www.scottaaronson.com/qclec.pdf#page=124 |
| decomposition | shende-2006-synthesis | Table 1, CNOT counts of several methods and the lower bound (PDF p. 14) | https://arxiv.org/pdf/quant-ph/0406176v5#page=14 |
| decomposition | barenco-1995-elementary | Section 8, two-level unitary decomposition and Gray code (PDF pp. 27 and 28) | https://arxiv.org/pdf/quant-ph/9503016v1#page=27 |
| two-qubit-synthesis | vatan-2004-optimal | Theorems 5 and 6 and Figs. 6 and 7 (PDF p. 4) | https://arxiv.org/pdf/quant-ph/0308006v3#page=4 |
| two-qubit-synthesis | vidal-2004-universal | Theorems 1 and 2, when three CNOTs are needed (PDF pp. 1 to 3) | https://arxiv.org/pdf/quant-ph/0307177v2#page=2 |
| qubit-routing | qiskit-docs | Transpiler stages: Routing stage | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages#routing-stage |
| qubit-routing | li-2019-sabre | Section IV, the search, the reverse pass and the cost function (PDF pp. 4 to 8) | https://arxiv.org/pdf/1809.02573v2#page=4 |
| stabilizer-states | dewolf-notes | Section 20.1, Stabilizer states | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| stabilizer-states | aaronson-2018-qclec | Lecture 28, The Stabilizer Formalism | https://www.scottaaronson.com/qclec.pdf#page=249 |
| stabilizer-states | aaronson-2004-stabilizer | Theorem 1 and section III, states fixed by Pauli rules and their storage (PDF p. 3) | https://arxiv.org/pdf/quant-ph/0406196v5#page=3 |
| gottesman-knill | dewolf-notes | Section 20.3, Efficient simulation of Cliffords: Gottesman-Knill theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=187 |
| gottesman-knill | aaronson-2018-qclec | Section 28.1, The Gottesman-Knill Theorem | https://www.scottaaronson.com/qclec.pdf#page=253 |
| gottesman-knill | aaronson-2004-stabilizer | Section III, the tableau algorithm and its costs (PDF pp. 3 to 5) | https://arxiv.org/pdf/quant-ph/0406196v5#page=4 |
| solovay-kitaev | childs-notes | Chapter 2, Efficient universality of quantum circuits | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=15 |
| solovay-kitaev | kuperberg-2023-solovay | Theorem 1.1, improved length exponent (2025 revision of 2023 preprint) | https://arxiv.org/abs/2306.13158v2 |
| solovay-kitaev | dawson-2005-solovay | Sections 3–5, recurrence and commutator construction | https://arxiv.org/abs/quant-ph/0505030 |
| gate-teleportation | watrous-2025-understanding | Controlling error propagation: Implementing gates with magic states | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/fault-tolerant-quantum-computing/controlling-error-propagation#implementing-gates-with-magic-states |
| gate-teleportation | bravyi-2005-magic | Section III, magic states and injection | https://arxiv.org/pdf/quant-ph/0403025v2#page=4 |
| gate-teleportation | gottesman-1999-gate | Section II, equations 2 to 4: any gate whose Pauli corrections are Clifford | https://arxiv.org/pdf/quant-ph/9908010v1#page=3 |
| who-builds | doe-qis-centers | The five US national research centers | https://science.osti.gov/Initiatives/QIS/QIS-Centers |
| who-builds | darpa-qbi | Companies a US program is assessing | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative |
| zx-calculus | vandewetering-2020-zx | Section 4, The ZX-calculus | https://arxiv.org/pdf/2012.13966v1#page=18 |
| zx-calculus | coecke-2011-zx | Theorem 7.11, spider fusion with phases | https://arxiv.org/pdf/0906.4725v3#page=51 |
| qtm | deutsch-1985-universal | Section 2, quantum computer model | https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf#page=5 |
| qtm | molina-2019-qtm | Introduction: Yao's result in both directions (pp. 1–2) | https://arxiv.org/pdf/1808.01701v1#page=1 |
| qtm | bernstein-1997-complexity | Introduction, polynomial simulation overhead and circuit equivalence | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=3 |
| mbqc | dewolf-notes | Section 20.6, One-way quantum computing | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=190 |
| mbqc | briegel-2009-mbqc | Introduction, and "Entanglement as a resource for computational power" (pp. 9–10) | https://arxiv.org/abs/0910.1116 |
| mbqc | raussendorf-2001-oneway | Full paper | https://arxiv.org/abs/quant-ph/0010033 |
| adiabatic | aaronson-2018-qclec | Section 26.2, The Adiabatic Algorithm | https://www.scottaaronson.com/qclec.pdf#page=223 |
| adiabatic | aharonov-2007-adiabatic | Theorem 1.1, equal power up to polynomial cost; proof in Section 3 | https://arxiv.org/pdf/quant-ph/0405098v2#page=3 |
| adiabatic | jansen-2007-adiabatic | Theorem 3, a proved bound with gap and derivatives | https://arxiv.org/pdf/quant-ph/0603175v3#page=4 |
| topological-model | nayak-2008-anyons | Section IV, computing with anyons: Ising braids, then Fibonacci anyons | https://arxiv.org/pdf/0707.1889v2#page=52 |
| topological-model | freedman-2002-universal | Theorem 4.1, density of the braids | https://arxiv.org/pdf/quant-ph/0001108v2#page=17 |
| cv-model | lloyd-1999-cv | Pages 4-5, the Kerr step to all polynomials | https://arxiv.org/pdf/quant-ph/9810082v1#page=4 |
| cv-model | braunstein-2005-cv | Section VI, Quantum Computation with Continuous Variables | https://arxiv.org/pdf/quant-ph/0410100v1#page=48 |
| cv-model | bartlett-2002-gaussian | Theorem 2, efficient Gaussian simulation | https://arxiv.org/pdf/quant-ph/0109047v2#page=4 |
| deutsch | watrous-2025-understanding | Quantum query algorithms: Deutsch's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm |
| deutsch | aaronson-2018-qclec | Lecture 17.3, Deutsch's Algorithm | https://www.scottaaronson.com/qclec.pdf#page=138 |
| deutsch | cleve-1997-revisited | Section 2, Deutsch’s Problem: the circuit that never fails | https://arxiv.org/pdf/quant-ph/9708016v1#page=4 |
| deutsch-jozsa | watrous-2025-understanding | Quantum query algorithms: The Deutsch-Jozsa problem | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm#the-deutsch-jozsa-problem |
| deutsch-jozsa | cleve-1997-revisited | Section 3, Generalisations of Deutsch’s Problem | https://arxiv.org/pdf/quant-ph/9708016v1#page=6 |
| bernstein-vazirani | watrous-2025-understanding | Quantum query algorithms: The Bernstein-Vazirani problem | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm#the-bernstein-vazirani-problem |
| bernstein-vazirani | dewolf-notes | Section 2.4.2, Bernstein-Vazirani | https://arxiv.org/pdf/1907.09415v6#page=31 |
| bernstein-vazirani | bernstein-1997-complexity | Section 8.4, the parity problem and Fourier sampling | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=47 |
| simon | watrous-2025-understanding | Quantum query algorithms: Simon's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm |
| simon | dewolf-notes | Chapter 3, Simon's Algorithm | https://arxiv.org/pdf/1907.09415v6#page=35 |
| hidden-shift | vandam-2006-shift | Section 4 and Theorem 1, shifted Legendre symbol, pp. 5 and 6 | https://arxiv.org/pdf/quant-ph/0211140v1#page=5 |
| hidden-shift | roetteler-2008-bent | Section 4, Theorems 6 to 9, bent functions, pp. 9 to 12 | https://arxiv.org/pdf/0811.3208v2#page=9 |
| hidden-shift | childs-2010-isogenies | Section 5, from isogenies to a hidden shift, pp. 9 to 11 | https://arxiv.org/pdf/1012.4019v3#page=9 |
| qft | watrous-2025-understanding | Phase estimation procedure: Quantum Fourier transform | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure#quantum-fourier-transform |
| qft | dewolf-notes | Section 4.4, The quantum Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=43 |
| qft | cleve-1997-revisited | Section 4 and Figure 5, the circuit, pp. 8 and 9 | https://arxiv.org/pdf/quant-ph/9708016v1#page=8 |
| phase-estimation | watrous-2025-understanding | Phase estimation and factoring: Phase estimation procedure | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure |
| phase-estimation | dewolf-notes | Section 4.6, Application: phase estimation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=45 |
| phase-estimation | cleve-1997-revisited | Section 5, pp. 10 and 11; tail bound in Appendix C, pp. 17 and 18 | https://arxiv.org/pdf/quant-ph/9708016v1#page=10 |
| iterative-qpe | lin-2022-notes | Section 3.2, Quantum phase estimation (Kitaev's method) | https://arxiv.org/pdf/2201.08309v1#page=42 |
| iterative-qpe | dobsicek-2007-iterative | Iterative PEA: feedback angle, off-grid odds | https://arxiv.org/pdf/quant-ph/0610214v3#page=2 |
| iterative-qpe | kitaev-1995-stabilizer | Section 3, Eqs. (16)-(17) and Lemmas 9 and 10 | https://arxiv.org/pdf/quant-ph/9511026v1#page=16 |
| order-finding | watrous-2025-understanding | Shor's algorithm: Order finding through phase estimation | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm#order-finding-through-phase-estimation |
| order-finding | dewolf-notes | Section 5.3, Shor's period-finding algorithm | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=51 |
| order-finding | shor-1997-algorithms | Section 5, order finding, chance per run and continued fractions | https://arxiv.org/pdf/quant-ph/9508027v2#page=16 |
| shor | watrous-2025-understanding | Shor's algorithm: Factoring by order finding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm#factoring-by-order-finding |
| shor | dewolf-notes | Section 5.2, Reduction from factoring to period-finding | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=49 |
| shor | shor-1997-algorithms | Section 5, Prime factorization: the reduction and its success chance | https://arxiv.org/pdf/quant-ph/9508027v2#page=15 |
| discrete-log | shor-1997-algorithms | Section 6, original discrete logarithm algorithm, p. 19 | https://arxiv.org/pdf/quant-ph/9508027v2#page=19 |
| discrete-log | roetteler-2017-ecc | Resource estimates, p. 4 | https://arxiv.org/pdf/1706.06752v3#page=4 |
| discrete-log | haner-2026-ecdlog | Sections II.B and II.C, p. 6, and Table I, p. 8: modeled resources per attempt | https://arxiv.org/pdf/2609.05625v1#page=6 |
| abelian-hsp | dewolf-notes | Section 6.2, An efficient quantum algorithm if G is Abelian | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=59 |
| abelian-hsp | childs-notes | Section 6.1, The abelian HSP | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=33 |
| abelian-hsp | algorithm-zoo | Abelian Hidden Subgroup | https://quantumalgorithmzoo.org/#abelian_HSP |
| non-abelian-hsp | ettinger-1999-hsp | Theorem 1, bounded-error query bound | https://arxiv.org/abs/quant-ph/9901034 |
| non-abelian-hsp | moore-2005-strong-fourier | Section 6.2, strong Fourier bound | https://arxiv.org/abs/quant-ph/0501056 |
| non-abelian-hsp | moore-2005-multiregister | Theorem 1 and Sections 4–5, entangled measurements | https://arxiv.org/abs/quant-ph/0511149 |
| kuperberg | childs-notes | Chapter 13, Kuperberg's algorithm for the dihedral HSP | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=63 |
| kuperberg | childs-2010-algebraic | Section VII.F, The Kuperberg sieve, PDF p. 29 | https://arxiv.org/pdf/0812.0380v1#page=29 |
| kuperberg | kuperberg-2005-dihedral | Section 3, Algorithm 3.1 and Theorem 3.2, PDF pp. 4 and 5 | https://www.math.ucdavis.edu/static/research/infovault/greg/SIAM_JC-35-05.pdf#page=4 |
| pell-number-fields | hallgren-2007-pell | Theorem 2, regulator; Theorem 3 and Section 5, ideal and class group | https://www.cse.psu.edu/~sjh26/pell.pdf#page=12 |
| pell-number-fields | biasse-2016-classgroups | Theorems 1.1–1.3 and Sections 4–5 | https://fangsong.info/files/pubs/BS_SODA16.pdf#page=2 |
| pell-number-fields | eisentrager-2014-units | Theorems 5.7–6.1, continuous hidden subgroup | https://www.cse.psu.edu/~sjh26/units-stoc.pdf#page=1 |
| regev-factoring | regev-2025-factoring | Statement of the result and Theorem 1.1, pp. 2 and 3 | https://arxiv.org/pdf/2308.06572v3#page=2 |
| regev-factoring | ragavan-2024-factoring | Table 1, qubits and gates compared, PDF p. 6 | https://arxiv.org/pdf/2310.00899v5#page=6 |
| regev-factoring | pilatte-2024-correctness | Theorems 1.1 and 1.2, p. 2, unconditional modified algorithms | https://arxiv.org/pdf/2404.16450v3#page=2 |
| grover | watrous-2025-understanding | Grover's algorithm: Description of Grover's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description |
| grover | grover-1996-search | Section 3, the algorithm, p. 3 | https://arxiv.org/pdf/quant-ph/9605043v3#page=3 |
| grover | bennett-1997-strengths | Section 3, query lower bound, pp. 7 and 8 | https://arxiv.org/pdf/quant-ph/9701001v1#page=7 |
| amplitude-amplification | dewolf-notes | Section 7.3, Amplitude amplification | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=68 |
| amplitude-amplification | lin-2022-notes | Section 2.3, Amplitude amplification, PDF p. 33 | https://arxiv.org/pdf/2201.08309v1#page=33 |
| amplitude-amplification | brassard-2002-amplification | Section 2, Theorems 2 to 4, pp. 4 to 11 | https://arxiv.org/pdf/quant-ph/0005055v1#page=4 |
| quantum-counting | childs-notes | Section 19.3, Amplitude amplification and quantum counting | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=96 |
| quantum-counting | brassard-1998-counting | Section 4 and Theorem 5, p. 8 | https://arxiv.org/pdf/quant-ph/9805082v1#page=8 |
| quantum-counting | brassard-2002-amplification | Section 4, Theorems 13 to 17, pp. 21 to 24 | https://arxiv.org/pdf/quant-ph/0005055v1#page=21 |
| amplitude-estimation | lin-2022-notes | Section 4.2, Amplitude estimation, PDF p. 57 | https://arxiv.org/pdf/2201.08309v1#page=57 |
| amplitude-estimation | dalzell-2023-survey | Section 14.2, Amplitude estimation, PDF p. 256 | https://arxiv.org/pdf/2310.03011v2#page=256 |
| amplitude-estimation | brassard-2002-amplification | Section 4, Theorems 11 and 12, pp. 17 to 19 | https://arxiv.org/pdf/quant-ph/0005055v1#page=17 |
| minimum-finding | durr-1996-minimum | Theorem 1 and the algorithm, p. 1; proof, p. 2 | https://arxiv.org/pdf/quant-ph/9607014v2#page=1 |
| minimum-finding | dalzell-2023-survey | Section 4.1, Search algorithms a la Grover (minimum finding), PDF p. 75 | https://arxiv.org/pdf/2310.03011v2#page=75 |
| collision-finding | brassard-1997-collision | Section 2, collision algorithm, pp. 3 to 6 | https://arxiv.org/pdf/quant-ph/9705002v1#page=3 |
| collision-finding | shi-2001-collision | Section 4, collision lower bound, p. 7 | https://arxiv.org/pdf/quant-ph/0112086v1#page=7 |
| collision-finding | kutin-2005-collision | Section 3, small range proof | https://theoryofcomputing.org/articles/v001a002/v001a002.pdf#page=5 |
| backtracking | montanaro-2015-backtracking | Theorems 1–2, detection and finding | https://arxiv.org/abs/1509.02374 |
| backtracking | montanaro-2020-branch-bound | Theorem 1, branch and bound | https://arxiv.org/abs/1906.10375 |
| backtracking | ambainis-2019-dp | Section 3.1, hypercube path algorithm | https://arxiv.org/abs/1807.05209 |
| quantum-walks | dewolf-notes | Section 8.2, Quantum walks | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=76 |
| quantum-walks | kempe-2003-walks | Section III, The quantum random walk | https://arxiv.org/abs/quant-ph/0303081 |
| quantum-walks | aharonov-1993-walk | Original quantum random walk article, pp. 1687–1690 | https://ldavid.if.ufrj.br/wp-content/uploads/Aharonov.pdf#page=1 |
| ctqw | childs-notes | Section 17.1, Continuous-time quantum walk | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=81 |
| ctqw | kempe-2003-walks | Section III.B, Continuous time quantum random walk | https://arxiv.org/abs/quant-ph/0303081 |
| ctqw | farhi-1998-trees | Full paper: quantum walks on decision trees | https://arxiv.org/abs/quant-ph/9706062 |
| spatial-search | tulsi-2008-spatial | Section III, two-dimensional control-qubit search | https://arxiv.org/abs/0801.0497 |
| spatial-search | childs-2004-spatial | Full paper: spatial search by quantum walk | https://arxiv.org/abs/quant-ph/0306054 |
| spatial-search | li-2026-spatial | Theorem S3.2 and Section S4, local-search lower bound | https://arxiv.org/abs/2610.23560v1 |
| glued-trees | childs-notes | Section 17.4, Black-box traversal of the glued trees graph | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=83 |
| glued-trees | childs-2003-exponential | Full paper: exponential speedup by quantum walk | https://arxiv.org/abs/quant-ph/0209131 |
| szegedy-walk | childs-notes | Section 18.2, How to quantize a Markov chain | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=90 |
| szegedy-walk | szegedy-2004-walk | Spectral theorem for two reflections | https://arxiv.org/abs/quant-ph/0401053 |
| szegedy-walk | magniez-2011-search | Full paper: search via quantum walk (MNRS) | https://arxiv.org/abs/quant-ph/0608026 |
| element-distinctness | childs-notes | Section 20.1, Element distinctness | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=99 |
| element-distinctness | dewolf-notes | Section 8.3.2, Finding collisions (element distinctness) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=79 |
| element-distinctness | ambainis-2007-distinctness | Full paper: walk algorithm for element distinctness | https://arxiv.org/abs/quant-ph/0311001 |
| triangle-finding | legall-2014-triangle | Theorem 1.1, combinatorial approach | https://arxiv.org/abs/1407.0085 |
| triangle-finding | carette-2016-triangle | Theorem 5.2, extended learning graphs | https://arxiv.org/abs/1609.07786 |
| triangle-finding | cornelissen-2026-triangle | Theorem 1.1 and Section 5, query lower bound | https://arxiv.org/abs/2611.06751v1 |
| nand-tree | farhi-2008-nand | Sections II–IV, Hamiltonian NAND tree | https://arxiv.org/abs/quant-ph/0702144 |
| nand-tree | reichardt-2011-reflections | Formula evaluation via span programs | https://arxiv.org/abs/1005.1601 |
| nand-tree | childs-notes | Section 24.4, Formulas and games | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=125 |
| graph-queries | dalzell-2023-survey | Section 4.1, Search algorithms a la Grover (graph problems) | https://arxiv.org/abs/2310.03011 |
| graph-queries | durr-2006-graph | Full paper: query complexity of graph problems | https://arxiv.org/abs/quant-ph/0401091 |
| graph-queries | furrow-2008-panoply | Section 3.6, improved weighted shortest-path query bound, with the tool of Section 2.4 | https://www.rintonpress.com/xxqic8/qic-8-89/0834-0859.pdf#page=14 |
| simulation | georgescu-2014-simulation | Section IV.A, digital quantum simulation | https://arxiv.org/pdf/1308.6253v3#page=4 |
| simulation | childs-notes | Section 27, Simulating Hamiltonian dynamics | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=141 |
| analog-simulation | georgescu-2014-simulation | Section IV.B, Analog quantum simulation | https://arxiv.org/abs/1308.6253 |
| analog-simulation | bernien-2017-simulator | Figure 6b, quench of the 51-atom array | https://arxiv.org/abs/1707.04344 |
| trotter | dewolf-notes | Section 9.2, Method 1: Lie-Suzuki-Trotter methods | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=84 |
| trotter | lin-2022-notes | Section 5.1, Trotter splitting | https://arxiv.org/abs/2201.08309 |
| trotter | childs-notes | Section 27.3, Product formulas | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=142 |
| qdrift | dalzell-2023-survey | Section 11.2, qDRIFT | https://arxiv.org/abs/2310.03011 |
| qdrift | campbell-2019-qdrift | Full paper: random compiler (qDRIFT) | https://arxiv.org/abs/1811.08017 |
| lcu | childs-2012-lcu | Linear combinations of unitaries | https://arxiv.org/abs/1202.5822 |
| lcu | berry-2015-taylor | Equations 1–15, Taylor-series simulation | https://arxiv.org/abs/1412.4687 |
| lcu | childs-notes | Section 28.3, Linear combinations of unitaries | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=148 |
| block-encoding | dewolf-notes | Section 9.4, Method 3: Transforming block-encoded matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=88 |
| block-encoding | lin-2022-notes | Section 6.2, Block encoding | https://arxiv.org/abs/2201.08309 |
| block-encoding | dalzell-2023-survey | Section 10.1, Block-encodings | https://arxiv.org/abs/2310.03011 |
| qsp | childs-notes | Section 29.2, Quantum signal processing | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=152 |
| qsp | lin-2022-notes | Section 7.6, Quantum signal processing | https://arxiv.org/abs/2201.08309 |
| qsp | dalzell-2023-survey | Section 10.3, Quantum signal processing | https://arxiv.org/abs/2310.03011 |
| qubitization | childs-notes | Section 29.3, Qubitization | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=154 |
| qubitization | lin-2022-notes | Section 7.1, Qubitization of Hermitian matrices | https://arxiv.org/abs/2201.08309 |
| qubitization | low-2019-qubitization | Full paper: Hamiltonian simulation by qubitization | https://arxiv.org/abs/1610.06546 |
| qsvt | lin-2022-notes | Section 8.3, Quantum singular value transformation | https://arxiv.org/abs/2201.08309 |
| qsvt | dalzell-2023-survey | Section 10.5, Quantum singular value transformation | https://arxiv.org/abs/2310.03011 |
| qsvt | gilyen-2019-qsvt | Full paper: QSVT | https://arxiv.org/abs/1806.01838 |
| fermion-mapping | mcardle-2020-chemistry | Section IV.B, Second quantised encoding methods (Jordan-Wigner, Bravyi-Kitaev) | https://arxiv.org/abs/1808.10402 |
| fermion-mapping | seeley-2012-bk | Full paper: Jordan-Wigner and Bravyi-Kitaev mappings | https://arxiv.org/abs/1208.5986 |
| electronic-structure | dalzell-2023-survey | Section 2.1, Simulating electrons in molecules and materials | https://arxiv.org/abs/2310.03011 |
| electronic-structure | mcardle-2020-chemistry | Section V.A, Quantum phase estimation | https://arxiv.org/abs/1808.10402 |
| electronic-structure | aspuruguzik-2005-energies | Full paper: molecular energies by phase estimation | https://arxiv.org/abs/quant-ph/0604193 |
| ground-state-prep | lin-2022-notes | Section 7.8, Application: Ground state preparation | https://arxiv.org/abs/2201.08309 |
| ground-state-prep | lin-2020-groundstate | Full paper: near-optimal ground state preparation | https://arxiv.org/abs/2002.12508 |
| early-ft-qpe | wang-2023-groundenergy | Full paper: short-depth ground energy estimation | https://arxiv.org/abs/2209.06811 |
| early-ft-qpe | ding-2023-multiple | Full paper: multiple eigenvalues with short circuits (QMEGS) | https://arxiv.org/abs/2303.05714 |
| femoco | dalzell-2023-survey | Section 2.1, Existing resource estimates (FeMoco) | https://arxiv.org/abs/2310.03011 |
| femoco | reiher-2017-femoco | Full paper: FeMoco reaction mechanisms | https://arxiv.org/abs/1605.03590 |
| condensed-matter | dalzell-2023-survey | Section 1.1, Fermi-Hubbard model | https://arxiv.org/abs/2310.03011 |
| condensed-matter | dalzell-2023-survey | Section 1.2, Spin models | https://arxiv.org/abs/2310.03011 |
| condensed-matter | kivlichan-2020-trotter | Full paper: Trotter simulation of correlated electrons | https://arxiv.org/abs/1902.10673 |
| lattice-gauge | dalzell-2023-survey | Section 3.1, Quantum field theories | https://arxiv.org/abs/2310.03011 |
| lattice-gauge | jordan-2012-qft | Full paper: quantum algorithms for quantum field theories | https://arxiv.org/abs/1111.3633 |
| lattice-gauge | preskill-2018-qft | Section 4.4, limits of rigorous continuum-error estimates | https://arxiv.org/abs/1811.10085 |
| gibbs-sampling | dalzell-2023-survey | Section 15, Gibbs sampling | https://arxiv.org/abs/2310.03011 |
| gibbs-sampling | chen-2023-gibbs | Full paper: exact noncommutative Gibbs sampler | https://arxiv.org/abs/2311.09207 |
| gibbs-sampling | temme-2011-metropolis | Full paper: quantum Metropolis sampling | https://arxiv.org/abs/0911.3635 |
| hamiltonian-learning | huang-2023-heisenberg | Full paper: Heisenberg-limited Hamiltonian learning | https://arxiv.org/abs/2210.03030 |
| hamiltonian-learning | anshu-2021-learning | Full paper: sample-efficient learning of many-body systems | https://arxiv.org/abs/2004.07266 |
| hhl | harrow-2009-linear-systems | Full paper: Quantum algorithm for solving linear systems of equations | https://arxiv.org/abs/0811.3171 |
| hhl | dewolf-notes | Section 10.2, The basic HHL algorithm for linear systems | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=96 |
| hhl | aaronson-2015-fineprint | Full article: the caveats of HHL | https://www.scottaaronson.com/papers/qml.pdf |
| linear-solvers | dalzell-2023-survey | Section 18, Quantum linear system solvers | https://arxiv.org/abs/2310.03011 |
| linear-solvers | lin-2022-notes | Section 8.4, Application: Solve linear systems of equations | https://arxiv.org/abs/2201.08309 |
| linear-solvers | childs-2017-linear | Full paper: linear systems with better precision (CKS) | https://arxiv.org/abs/1511.02306 |
| differential-equations | dalzell-2023-survey | Section 7, Solving differential equations | https://arxiv.org/abs/2310.03011 |
| differential-equations | lin-2022-notes | Section 4.5, Solve linear differential equations | https://arxiv.org/abs/2201.08309 |
| differential-equations | liu-2021-nonlinear | Full paper: dissipative nonlinear differential equations | https://arxiv.org/abs/2011.03185 |
| gradient-estimation | dalzell-2023-survey | Section 19, Quantum gradient estimation | https://arxiv.org/abs/2310.03011 |
| gradient-estimation | algorithm-zoo | Gradient Estimation and Learning Polynomials | https://quantumalgorithmzoo.org/#gradients |
| gradient-estimation | jordan-2005-gradient | Full paper: Jordan's gradient algorithm | https://arxiv.org/abs/quant-ph/0405146 |
| adiabatic-optimization | aaronson-2018-qclec | Lecture 26.2, The Adiabatic Algorithm | https://www.scottaaronson.com/qclec.pdf#page=223 |
| adiabatic-optimization | childs-notes | Section 31.1, An adiabatic optimization algorithm | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=165 |
| adiabatic-optimization | dalzell-2023-survey | Section 16, Quantum adiabatic algorithm | https://arxiv.org/abs/2310.03011 |
| qaoa | farhi-2014-qaoa | Full paper: the original QAOA | https://arxiv.org/abs/1411.4028 |
| qaoa | blekos-2024-qaoa | Section 2.5, The Quantum Approximate Optimization Algorithm (QAOA) | https://arxiv.org/abs/2306.09198 |
| qaoa-variants | blekos-2024-qaoa | Section 3.1, Ansatz Variants | https://arxiv.org/abs/2306.09198 |
| qaoa-variants | egger-2021-warmstart | Full paper: warm-starting quantum optimization | https://arxiv.org/abs/2009.10095 |
| dqi | jordan-2025-dqi | Full paper: optimization through Fourier transformation and decoding | https://arxiv.org/abs/2408.08292 |
| dqi | kramer-2026-folded-dqi | Theorem 1, folded oracle query separation | https://arxiv.org/abs/2610.02145 |
| dqi | sun-2026-worst-opi | Corollary 1.6, limits of original semicircle guarantee | https://arxiv.org/abs/2604.09533 |
| sdp-solvers | dalzell-2023-survey | Section 5.2, Conic programming: Solving LPs, SOCPs, and SDPs | https://arxiv.org/abs/2310.03011 |
| sdp-solvers | vanapeldoorn-2020-sdp | Full paper: quantum SDP solvers | https://quantum-journal.org/papers/q-2020-02-14-230/pdf/ |
| sdp-solvers | algorithm-zoo | Semidefinite Programming | https://quantumalgorithmzoo.org/#semidefinite |
| variational | ibm-variational-course | Variational algorithms | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/variational-algorithms |
| variational | dewolf-notes | Section 19.4.1, Variational quantum algorithms | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=181 |
| variational | cerezo-2021-vqa | Full review: variational quantum algorithms | https://arxiv.org/abs/2012.09265 |
| ansatz | ibm-variational-course | Ansaetze and variational forms | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/ansaetze-and-variational-forms |
| ansatz | cerezo-2021-vqa | Section II.B, Ansatzes | https://arxiv.org/abs/2012.09265 |
| parameter-shift | schuld-2019-gradients | Full paper: analytic gradients on hardware | https://arxiv.org/abs/1811.11184 |
| parameter-shift | cerezo-2021-vqa | Section II.C.1, Parameter-shift rule | https://arxiv.org/abs/2012.09265 |
| parameter-shift | mitarai-2018-learning | Full paper: quantum circuit learning | https://arxiv.org/abs/1803.00745 |
| vqe | ibm-variational-course | Instances and extensions: Variational Quantum Eigensolver (VQE) | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/instances-and-extensions#variational-quantum-eigensolver-vqe |
| vqe | peruzzo-2014-vqe | Algorithms 1–2 and Figure 1 | https://arxiv.org/abs/1304.3061 |
| vqe | tilly-2022-vqe | Section 5, Measurement and optimization | https://arxiv.org/abs/2111.05176 |
| adapt-vqe | bharti-2022-nisq | ADAPT-VQE (in Resource-aware circuit design) | https://arxiv.org/abs/2101.08448 |
| vqd | higgott-2019-excited | Full paper: variational quantum deflation | https://quantum-journal.org/papers/q-2019-07-01-156/pdf/ |
| vqd | nakanishi-2018-subspace | Section II.C, weighted SSVQE | https://arxiv.org/abs/1810.09434 |
| vqd | ibm-variational-course | Instances and extensions: Subspace Search VQE (SSVQE) | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/instances-and-extensions#subspace-search-vqe-ssvqe |
| imaginary-time | motta-2020-qite | Full paper: quantum imaginary time evolution (QITE) | https://arxiv.org/abs/1901.07653 |
| subspace-methods | ibm-diagonalization-course | Krylov quantum diagonalization | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms/krylov |
| subspace-methods | ibm-diagonalization-course | Sample-based Quantum Diagonalization (SQD) | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms/sqd-overview |
| subspace-methods | mcclean-2017-hierarchy | Full paper: quantum subspace expansion | https://arxiv.org/abs/1603.05681 |
| barren-plateaus | larocca-2025-barren | Full review: barren plateaus | https://arxiv.org/abs/2405.00781 |
| barren-plateaus | ibm-variational-course | Optimization loops: Barren Plateaus | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/optimization-loops#barren-plateaus |
| barren-plateaus | cerezo-2021-vqa | Section IV.A.1, Barren plateaus | https://arxiv.org/abs/2012.09265 |
| data-encoding | ibm-qml-course | Data encoding: Methods of encoding | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/data-encoding#methods-of-encoding |
| data-encoding | dalzell-2023-survey | Section 17.2, Preparing quantum states from classical data | https://arxiv.org/abs/2310.03011 |
| quantum-kernels | ibm-qml-course | Quantum kernels: Introduction to quantum kernels | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/quantum-kernel-methods#introduction-to-quantum-kernels |
| quantum-kernels | havlicek-2019-feature | Full paper: quantum enhanced feature spaces | https://arxiv.org/abs/1804.11326 |
| quantum-kernels | schuld-2019-feature | Full paper: kernels in feature Hilbert spaces | https://arxiv.org/abs/1803.07128 |
| qnn | ibm-qml-course | Quantum variational circuits and quantum neural networks | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/qvc-qnn |
| qnn | farhi-2018-qnn | Full paper: classification with QNNs | https://arxiv.org/abs/1802.06002 |
| qnn | cong-2019-qcnn | Full paper: quantum convolutional neural networks | https://arxiv.org/abs/1810.03787 |
| quantum-generative | dalzell-2023-survey | Section 9.2, Quantum machine learning via energy-based models | https://arxiv.org/abs/2310.03011 |
| quantum-generative | liu-2018-born | Full paper: quantum circuit Born machines | https://arxiv.org/abs/1804.04168 |
| qpca | dewolf-notes | Section 19.3, Unsupervised learning from quantum data (quantum PCA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=179 |
| qpca | lloyd-2014-qpca | Full paper: quantum principal component analysis | https://arxiv.org/abs/1307.0401 |
| recommendation | tang-2019-recommendation | Full paper: the dequantized recommendation algorithm | https://arxiv.org/abs/1807.04271 |
| recommendation | dewolf-notes | Section 19.4.2, Some provable quantum speed-ups for optimization (recommendation systems) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=182 |
| recommendation | kerenidis-2017-recommendation | Theorems 5.1–5.3, recommendation sampling | https://arxiv.org/abs/1603.08675 |
| tda | dalzell-2023-survey | Section 9.4, Topological data analysis | https://arxiv.org/abs/2310.03011 |
| classical-shadows | huang-2020-shadows | Full paper: classical shadows | https://arxiv.org/abs/2002.08953 |
| classical-shadows | dalzell-2023-survey | Section 21, Quantum tomography (classical shadows) | https://arxiv.org/abs/2310.03011 |
| classical-shadows | aaronson-2018-shadow-tomography | Theorem 2, shadow tomography | https://arxiv.org/abs/1711.01053 |
| quantum-data-advantage | huang-2021-bounds | Full paper: bounds on quantum advantage in learning | https://arxiv.org/abs/2101.02464 |
| quantum-data-advantage | huang-2022-experiments | Full paper: quantum advantage in learning from experiments | https://arxiv.org/abs/2112.00778 |
| quantum-data-advantage | chen-2024-pauli | Theorem 2, two-copy Pauli estimation | https://arxiv.org/abs/2404.19105 |
| mc-speedup | montanaro-2015-montecarlo | Full paper: quantum speedup of Monte Carlo methods | https://arxiv.org/abs/1504.06987 |
| mc-speedup | dalzell-2023-survey | Section 8.2, Monte Carlo methods: Option pricing | https://arxiv.org/abs/2310.03011 |
| option-pricing | dalzell-2023-survey | Section 8.2, Monte Carlo methods: Option pricing | https://arxiv.org/abs/2310.03011 |
| option-pricing | stamatopoulos-2020-option | Full paper: option pricing using quantum computers | https://quantum-journal.org/papers/q-2020-07-06-291/pdf/ |
| option-pricing | chakrabarti-2021-threshold | Full paper: threshold for advantage in derivative pricing | https://quantum-journal.org/papers/q-2021-06-01-463/pdf/ |
| markov-speedup | childs-notes | Section 18.4, Hitting times | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=92 |
| markov-speedup | somma-2008-annealing | Full paper: quantum simulated annealing | https://arxiv.org/abs/0712.1008 |
| markov-speedup | wocjan-2008-sampling | Full paper: speed-up via quantum sampling | https://arxiv.org/abs/0804.4259 |
| rcs | harrow-2017-supremacy | Section: Random quantum circuits | https://arxiv.org/abs/1809.07442 |
| rcs | boixo-2018-supremacy | Full paper: characterizing supremacy in near-term devices | https://arxiv.org/abs/1608.00263 |
| rcs | arute-2019-supplementary | Section VII, Quantum circuits | https://arxiv.org/abs/1910.11333 |
| xeb | arute-2019-supplementary | Section IV, XEB theory | https://arxiv.org/abs/1910.11333 |
| xeb | boixo-2018-supremacy | Full paper: cross entropy benchmarking | https://arxiv.org/abs/1608.00263 |
| xeb | hangleiter-2023-sampling | Section V.B, Sample-efficient classical verification via cross-entropy | https://arxiv.org/abs/2206.04079 |
| boson-sampling | harrow-2017-supremacy | Section: Boson sampling | https://arxiv.org/abs/1809.07442 |
| boson-sampling | hangleiter-2023-sampling | Section II.C, Boson sampling | https://arxiv.org/abs/2206.04079 |
| gbs | hamilton-2017-gbs | Full paper: Gaussian boson sampling | https://arxiv.org/abs/1612.01199 |
| gbs | zhong-2020-jiuzhang | Full paper: Jiuzhang experiment | https://arxiv.org/abs/2012.01625 |
| gbs | hangleiter-2023-sampling | Section II.D, Gaussian boson sampling | https://arxiv.org/abs/2206.04079 |
| iqp | bremner-2011-iqp | Full paper: IQP sampling and the polynomial hierarchy | https://arxiv.org/abs/1005.1407 |
| iqp | shepherd-2009-iqp | Full paper: instantaneous quantum computation | https://arxiv.org/abs/0809.0847 |
| iqp | harrow-2017-supremacy | IQP circuits (Figure 2, Example of an IQP circuit) | https://arxiv.org/abs/1809.07442 |
| otoc-echoes | mi-2021-scrambling | Full paper: OTOCs on a quantum processor | https://arxiv.org/abs/2101.08870 |
| otoc-echoes | abanin-2025-echoes | Full paper: Google 2025 quantum echoes | https://arxiv.org/abs/2506.10191 |
| otoc-echoes | liu-2026-otoc-classical | Full preprint: classical estimation of typical 1D OTOCs | https://arxiv.org/abs/2611.12773 |
| simon-attacks | kaplan-2016-symmetric | Full paper: breaking symmetric crypto with period finding | https://arxiv.org/abs/1602.05973 |
| state-prep | dalzell-2023-survey | Section 17.2, Preparing quantum states from classical data | https://arxiv.org/abs/2310.03011 |
| state-prep | grover-2002-superpositions | Full paper: Grover-Rudolph state preparation | https://arxiv.org/abs/quant-ph/0208112 |
| state-prep | mottonen-2005-uniformly | Full paper: uniformly controlled rotations | https://arxiv.org/abs/quant-ph/0407010 |
| qram | dalzell-2023-survey | Section 17.1, Quantum random access memory | https://arxiv.org/abs/2310.03011 |
| qram | jaques-2025-qram | Full paper: QRAM survey and critique | https://quantum-journal.org/papers/q-2025-12-02-1922/pdf/ |
| qram | giovannetti-2008-qram | Full paper: bucket-brigade QRAM | https://arxiv.org/abs/0708.1879 |
| jones-polynomial | childs-notes | Section 16.2, The Jones polynomial | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=75 |
| jones-polynomial | aharonov-2009-jones | Full paper: polynomial algorithm for the Jones polynomial | https://arxiv.org/abs/quant-ph/0511096 |
| jones-polynomial | laakkonen-2026-jones | Sections II.C and IV, hardware benchmark and projected crossover | https://arxiv.org/abs/2503.05625 |
| complexity-basics | aaronson-2018-qclec | Lecture 24.3, Quantum Complexity Theory | https://www.scottaaronson.com/qclec.pdf#page=204 |
| complexity-basics | watrous-2006-qcnotes | Lecture 22: Promise problems and complexity classes | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=1 |
| complexity-basics | dewolf-notes | Section 13.2, Classical and quantum complexity classes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=122 |
| speedup-types | aaronson-2018-qclec | Lecture 17.1, Quantum Query Complexity | https://www.scottaaronson.com/qclec.pdf#page=133 |
| speedup-types | hoefler-2023-disentangling | Full article: which speedups pay off in practice | https://arxiv.org/abs/2307.00523 |
| extended-church-turing | aaronson-2018-qclec | Lecture 1: Course Introduction and The Extended Church-Turing Thesis | https://www.scottaaronson.com/qclec.pdf#page=7 |
| extended-church-turing | sep-church-turing | Section 6.2, Computational complexity: the Extended Church-Turing thesis | https://plato.stanford.edu/entries/church-turing/#CompCompExteChurTuriThes |
| limits | aaronson-2018-qclec | Lecture 25.1, Quantum Algorithms for NP-complete Problems | https://www.scottaaronson.com/qclec.pdf#page=207 |
| limits | dewolf-notes | Section 15.2, Quantum encodings and their limits (Holevo) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 |
| limits | bennett-1997-strengths | Section 3, black-box search lower bound | https://arxiv.org/abs/quant-ph/9701001 |
| query-model | childs-notes | Section 21.1, Quantum query complexity | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=105 |
| query-model | dewolf-notes | Section 11.1, Introduction (query lower bounds) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=101 |
| query-model | cleve-1997-revisited | Section 3, the one-query parity circuit | https://arxiv.org/abs/quant-ph/9708016 |
| bqp | fortnow-1999-quantum | Theorem 3.1 and Corollary 3.5, counting-class containment | https://arxiv.org/abs/cs/9811023 |
| bqp | watrous-2006-qcnotes | Lecture 22: BQP | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=4 |
| bqp | dewolf-notes | Section 13.2, Classical and quantum complexity classes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=122 |
| bqp-vs-np | aaronson-2018-qclec | Lecture 25.1, Quantum Algorithms for NP-complete Problems | https://www.scottaaronson.com/qclec.pdf#page=207 |
| bqp-vs-np | aaronson-2005-npcomplete | Section 4, Quantum Computing | https://arxiv.org/abs/quant-ph/0502072 |
| bqp-vs-np | bennett-1997-strengths | Full paper: BBBV, strengths and weaknesses of quantum computing | https://arxiv.org/abs/quant-ph/9701001 |
| bbbv | aaronson-2018-qclec | Lecture 23.1, The BBBV Theorem | https://www.scottaaronson.com/qclec.pdf#page=189 |
| bbbv | lin-2022-notes | Section 2.4, Lower bound of query complexity | https://arxiv.org/abs/2201.08309 |
| bbbv | bennett-1997-strengths | Full paper: BBBV, strengths and weaknesses of quantum computing | https://arxiv.org/abs/quant-ph/9701001 |
| polynomial-method | dewolf-notes | Section 11.2, The polynomial method | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=102 |
| polynomial-method | childs-notes | Section 21.3, Quantum algorithms and polynomials | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=106 |
| polynomial-method | beals-2001-polynomials | Full paper: quantum lower bounds by polynomials | https://arxiv.org/abs/quant-ph/9802049 |
| adversary-method | spalek-2006-adversary | Certificate complexity barrier for total functions | https://arxiv.org/abs/quant-ph/0409116 |
| adversary-method | hoyer-2006-weights | Full paper: Signed adversary weights | https://arxiv.org/abs/quant-ph/0611054 |
| adversary-method | dewolf-notes | Section 12.1, The generalized adversary bound | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=111 |
| speedup-needs-structure | beals-2001-polynomials | Section 5, Polynomial relation between classical and quantum complexity | https://arxiv.org/abs/quant-ph/9802049 |
| oracle-separations | bernstein-1997-complexity | Section 8.4, Fourier Sampling and the power of QTMs | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=45 |
| oracle-separations | raz-2018-oracle | Appendix A: proof of Corollary 1.5 (oracle separation of BQP and PH) | https://par.nsf.gov/servlets/purl/10121211#page=10 |
| oracle-separations | dewolf-notes | Section 3.3.2, Lower bound (classical algorithms for Simon's problem) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=37 |
| forrelation | aaronson-2018-forrelation | Full paper: Forrelation | https://arxiv.org/abs/1411.5729 |
| forrelation | raz-2018-oracle | Theorem 1.1 and Corollary 1.5: distributional bound and oracle separation | https://par.nsf.gov/servlets/purl/10121211#page=2 |
| model-equivalence | raussendorf-2001-oneway | Full paper: one-way quantum computing | https://arxiv.org/abs/quant-ph/0010033 |
| model-equivalence | childs-2008-universalwalk | Full paper: Universal continuous-time quantum walks | https://arxiv.org/abs/0806.1972 |
| model-equivalence | aharonov-2007-adiabatic | Full paper: adiabatic equals circuit model | https://arxiv.org/abs/quant-ph/0405098 |
| bqp-complete | childs-notes | Sections 27.2 and 27.3, efficient simulation and product formulas | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=141 |
| bqp-complete | wocjan-2006-bqpcomplete | Sections 2.1, 3–4, spectral sampling and estimation | https://arxiv.org/abs/quant-ph/0606179v1 |
| bqp-complete | aharonov-2009-jones | Full paper: Jones polynomial algorithm | https://arxiv.org/abs/quant-ph/0511096 |
| dqc1 | complexity-zoo | DQC1: Deterministic Quantum Computing with 1 Clean Bit | https://complexityzoo.net/Complexity_Zoo:D#dqc1 |
| dqc1 | knill-1998-dqc1 | Full paper: the power of one bit of quantum information | https://arxiv.org/abs/quant-ph/9802037 |
| dqc1 | shor-2008-dqc1 | Full paper: Jones polynomials are DQC1-complete | https://arxiv.org/abs/0707.2831 |
| qma | dewolf-notes | Section 14.1, Quantum Merlin-Arthur (QMA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=127 |
| qma | watrous-2006-qcnotes | Lecture 22: Quantum proofs: QMA | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=6 |
| qma | complexity-zoo | QMA: Quantum MA | https://complexityzoo.net/Complexity_Zoo:Q#qma |
| local-hamiltonian | dewolf-notes | Section 14.3, Local Hamiltonian is QMA-complete | https://arxiv.org/pdf/1907.09415v6#page=130 |
| local-hamiltonian | kempe-2006-local | Full paper: complexity of the local Hamiltonian problem | https://arxiv.org/abs/quant-ph/0406180 |
| local-hamiltonian | gharibian-2022-guided | Full paper: guided local Hamiltonian is BQP-complete | https://arxiv.org/abs/2111.09079 |
| postbqp | aaronson-2005-postselection | Full paper: PostBQP = PP | https://arxiv.org/abs/quant-ph/0412187 |
| postbqp | complexity-zoo | PostBQP: BQP With Postselection | https://complexityzoo.net/Complexity_Zoo:P#postbqp |
| postbqp | bremner-2011-iqp | Full paper: postselection and IQP sampling hardness | https://arxiv.org/abs/1005.1407 |
| supremacy-arguments | aaronson-2013-linear-optics | Exact boson sampling and the polynomial hierarchy | https://arxiv.org/abs/1011.3245 |
| supremacy-arguments | hangleiter-2023-sampling | Full review: computational advantage of quantum random sampling | https://arxiv.org/abs/2206.04079 |
| supremacy-arguments | bouland-2019-rcs | Full paper: complexity of random circuit sampling | https://arxiv.org/abs/1803.04402 |
| proofs-of-quantumness | brakerski-2021-quantumness | Full paper: cryptographic test of quantumness | https://arxiv.org/abs/1804.00640 |
| proofs-of-quantumness | yamakawa-2022-verifiable | Full paper: Random-oracle proof of quantumness | https://arxiv.org/abs/2204.02063 |
| verification | mahadev-2022-verification | Full paper: classical verification of quantum computations | https://arxiv.org/abs/1804.01082 |
| verification | fitzsimons-2012-verifiable | Full paper: Trap-based verification | https://arxiv.org/abs/1203.5217 |
| dequantization | tang-2019-recommendation | Full paper: quantum-inspired recommendation algorithm | https://arxiv.org/abs/1807.04271 |
| dequantization | chia-2022-dequantizing | Full paper: sampling framework for dequantizing QML | https://arxiv.org/abs/1910.06151 |
| dequantization | dewolf-notes | Section 19.4.2, recommendation-system dequantization | https://arxiv.org/pdf/1907.09415v6#page=182 |
| noise-limits | stilckfranca-2021-limitations | Full paper: limits of optimization on noisy devices | https://arxiv.org/abs/2009.05532 |
| noise-limits | aharonov-2022-noisyrcs | Full paper: Classical noisy circuit sampling | https://arxiv.org/abs/2211.03999 |
| noise-limits | chen-2022-nisq | Full paper: NISQ complexity under explicit noise assumptions | https://arxiv.org/abs/2210.07234 |
| no-fast-forwarding | childs-notes | Section 28.1, No fast-forwarding | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=147 |
| no-fast-forwarding | atia-2016-fastforward | Full paper: Fast-forwarding special Hamiltonians | https://arxiv.org/abs/1610.09619 |
| no-fast-forwarding | berry-2007-sparse | Section IV, Linear limit on simulation time | https://arxiv.org/abs/quant-ph/0508139 |
| fine-print | aaronson-2015-fineprint | Full article: Read the Fine Print | https://www.scottaaronson.com/papers/qml.pdf |
| fine-print | hoefler-2023-disentangling | Full article: data loading and speedup limits | https://arxiv.org/abs/2307.00523 |
| fine-print | dalzell-2023-survey | Introduction (end-to-end costs) | https://arxiv.org/abs/2310.03011 |
| proving-advantage | lanes-2025-framework | Section II, Definition of quantum advantage | https://arxiv.org/abs/2506.20658 |
| proving-advantage | hoefler-2023-disentangling | Full article: compare with the best classical method | https://arxiv.org/abs/2307.00523 |
| no-go-theorems | aaronson-2018-qclec | Lecture 6, Mixed States: the No-Communication Theorem | https://www.scottaaronson.com/qclec.pdf#page=46 |
| no-go-theorems | barnum-1996-broadcast | Full paper: no broadcasting of noncommuting mixed states | https://arxiv.org/abs/quant-ph/9511010 |
| no-go-theorems | pati-2000-deleting | Full paper: no-deleting theorem | https://arxiv.org/abs/quant-ph/9911090 |
| hypothesis-testing | tomamichel-2016-finite | Section 7.1, Binary Quantum Hypothesis Testing | https://arxiv.org/pdf/1504.00233v5#page=113 |
| hypothesis-testing | khatri-2020-principles | Section 5.3, Quantum Hypothesis Testing | https://arxiv.org/pdf/2011.04672v3#page=246 |
| hypothesis-testing | audenaert-2007-chernoff | Full paper: quantum Chernoff bound | https://arxiv.org/abs/quant-ph/0610027v1 |
| shannon-entropy | ocw-2008-entropy | Chapter 5, Section 5.6, Information | https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/9921b96adbff86032bdf478cabe5d187_MIT6_050JS08_chapter5.pdf#page=7 |
| shannon-entropy | duchi-2023-information | Section 2.4.2, Theorems 2.4.2 and 2.4.3 (Kraft-McMillan and entropy bound) | https://web.stanford.edu/class/stats311/lecture-notes.pdf#page=36 |
| shannon-entropy | shannon-1948-communication | Sections 9–10, the binary code from cumulative probabilities and the discussion of examples | https://archive.org/download/bstj27-3-379/bstj27-3-379_text.pdf#page=23 |
| von-neumann-entropy | aaronson-2018-qclec | Section 11.2, Von Neumann Entropy | https://www.scottaaronson.com/qclec.pdf#page=77 |
| von-neumann-entropy | preskill-2016-shannon | Section 10.2, Von Neumann Entropy | https://arxiv.org/abs/1604.07450v5 |
| von-neumann-entropy | wilde-qit | Section 11.1, Quantum Entropy | https://arxiv.org/abs/1106.1445v8 |
| entropy-family | watrous-tqi | Section 5.2.1, Definitions of quantum entropic functions | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=273 |
| entropy-family | wilde-qit | Section 11.4.2, Negative Conditional Quantum Entropy | https://arxiv.org/pdf/1106.1445v8#page=330 |
| entropy-family | horodecki-2005-partial | Full paper: negative quantum information | https://arxiv.org/abs/quant-ph/0505062v1 |
| strong-subadditivity | watrous-tqi | Section 5.2.3, Strong subadditivity of von Neumann entropy | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=289 |
| strong-subadditivity | preskill-2016-shannon | Section 10.2.3, Strong subadditivity | https://arxiv.org/abs/1604.07450v5 |
| strong-subadditivity | nielsen-2004-ssa | Full paper: a simple proof of strong subadditivity | https://arxiv.org/abs/quant-ph/0408130v3 |
| data-processing | watrous-tqi | Section 5.2.3, Monotonicity of quantum relative entropy | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=288 |
| data-processing | wilde-qit | Section 11.9.2, Quantum Data Processing | https://arxiv.org/pdf/1106.1445v8#page=351 |
| data-processing | preskill-2016-shannon | Section 10.2.4, Monotonicity of mutual information | https://arxiv.org/pdf/1604.07450v5#page=25 |
| one-shot-entropies | tomamichel-2016-finite | Section 6.1, Min- and Max-Entropy | https://arxiv.org/pdf/1504.00233v5#page=91 |
| one-shot-entropies | tomamichel-2016-finite | Section 6.2, Smooth Entropies | https://arxiv.org/pdf/1504.00233v5#page=97 |
| one-shot-entropies | konig-2009-operational | Full paper: operational meaning of min- and max-entropy | https://arxiv.org/abs/0807.1338v2 |
| entropic-uncertainty | preskill-2016-shannon | Section 10.2.7, Entropic uncertainty relations | https://arxiv.org/pdf/1604.07450v5#page=28 |
| entropic-uncertainty | coles-2017-entropic | Section IV, Uncertainty given a memory system | https://qutech.nl/wp-content/uploads/2017/03/Entropic-uncertainty-relations-and-their-applications-1.pdf#page=21 |
| entropic-uncertainty | berta-2010-memory | Full paper: uncertainty with quantum memory | https://arxiv.org/abs/0909.0950 |
| open-systems | manzano-2020-lindblad | Full paper: a short introduction to the Lindblad master equation | https://arxiv.org/abs/1906.04478 |
| open-systems | lidar-2019-open | Section IX, Derivation of the Lindblad equation from a short time expansion of quantum maps | https://arxiv.org/pdf/1902.00967v2#page=45 |
| holevo-bound | dewolf-notes | Section 15.2, Quantum encodings and their limits (Holevo's theorem) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 |
| holevo-bound | preskill-2016-shannon | Section 10.6.2, Holevo bound | https://arxiv.org/pdf/1604.07450v5#page=47 |
| holevo-bound | watrous-tqi | Section 5.3.3, Holevo's theorem (Theorem 5.49) | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=307 |
| random-access-codes | dewolf-notes | Section 15.2, Random access codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=141 |
| random-access-codes | ambainis-2002-dense | Full paper: dense quantum coding | https://arxiv.org/abs/quant-ph/9804043 |
| random-access-codes | nayak-1999-rac | Full paper: the Nayak bound | https://arxiv.org/abs/quant-ph/9904093v3 |
| schumacher | wilde-qit | Section 18.2, The Quantum Data-Compression Theorem | https://arxiv.org/pdf/1106.1445v8#page=524 |
| schumacher | watrous-tqi | Section 5.3.2, Quantum source coding | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=297 |
| classical-capacity | wilde-qit | Section 20.3, The Classical Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=564 |
| classical-capacity | preskill-2016-shannon | Section 10.6.5, Classical capacity of a quantum channel | https://arxiv.org/pdf/1604.07450v5#page=52 |
| classical-capacity | watrous-tqi | Section 8.1.2, The Holevo-Schumacher-Westmoreland theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=484 |
| quantum-capacity | preskill-2016-shannon | Section 10.7.1, Coherent information and the quantum channel capacity | https://arxiv.org/pdf/1604.07450v5#page=57 |
| quantum-capacity | wilde-qit | Section 24.3, The Quantum Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=661 |
| quantum-capacity | watrous-tqi | Section 8.2.2, The quantum capacity theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=529 |
| ea-capacity | wilde-qit | Section 21.3, Entanglement-Assisted Capacity Theorem | https://arxiv.org/abs/1106.1445v8 |
| ea-capacity | watrous-tqi | Section 8.1.3, The entanglement-assisted classical capacity | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=501 |
| ea-capacity | bennett-2002-ea | Full paper: entanglement-assisted capacity | https://arxiv.org/abs/quant-ph/0106052v2 |
| private-capacity | wilde-qit | Section 23.2, The Private Classical Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=642 |
| private-capacity | devetak-2005-private | Full paper: private classical capacity and quantum capacity | https://arxiv.org/abs/quant-ph/0304127v6 |
| private-capacity | pirandola-2017-limits | Full paper: two-way capacities and the repeaterless QKD bound | https://arxiv.org/abs/1510.08863 |
| superactivation | wilde-qit | Section 24.8.2, Superactivation of Quantum Capacity | https://arxiv.org/abs/1106.1445v8 |
| superactivation | watrous-tqi | Section 8.3.2, Super-activation of quantum channel capacity | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=553 |
| superactivation | smith-2008-superactivation | Full paper: superactivation of zero-capacity channels | https://arxiv.org/abs/0807.4935v2 |
| entanglement-measures | plenio-2005-measures | Full paper: an introduction to entanglement measures | https://arxiv.org/abs/quant-ph/0504163v3 |
| entanglement-measures | horodecki-2009-entanglement | Section XV, Quantifying entanglement | https://arxiv.org/abs/quant-ph/0702225v2 |
| entanglement-measures | preskill-2016-shannon | Section 10.5, Quantifying Mixed-State Entanglement | https://arxiv.org/abs/1604.07450v5 |
| entanglement-distillation | horodecki-2009-entanglement | Section XII, Distillation and bound entanglement | https://arxiv.org/pdf/quant-ph/0702225v2#page=41 |
| entanglement-distillation | watrous-tqi | Section 6.2.2, Distillable entanglement and entanglement cost | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=353 |
| entanglement-distillation | bennett-1996-mixed | Full paper: recurrence purification | https://arxiv.org/abs/quant-ph/9604024 |
| bound-entanglement | horodecki-2009-entanglement | Section XII.G, Bound entanglement: when distillability fails | https://arxiv.org/pdf/quant-ph/0702225v2#page=44 |
| bound-entanglement | watrous-tqi | Section 6.2.3, Bound entanglement and partial transposition | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=360 |
| bound-entanglement | horodecki-1998-bound | Full paper: bound entanglement | https://arxiv.org/abs/quant-ph/9801069v1 |
| tsirelson | aaronson-2018-qclec | Section 14.1.3, Tsirelson's Inequality | https://www.scottaaronson.com/qclec.pdf#page=108 |
| tsirelson | watrous-2025-understanding | CHSH game, Case-by-case analysis (Tsirelson's inequality) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game#case-by-case-analysis |
| tsirelson | brunner-2014-bell | Section V, Information-theoretic perspective on nonlocality (PR boxes) | https://arxiv.org/abs/1303.2849v3 |
| steering | uola-2020-steering | Section I.B, Steering as a formalization of the EPR argument | https://arxiv.org/abs/1903.06663v3 |
| steering | wiseman-2007-steering | Full paper: steering, entanglement and nonlocality | https://arxiv.org/abs/quant-ph/0612147v3 |
| steering | zhang-2024-werner-steering | Section I, Results: exact steering threshold for Werner states under general measurements | https://arxiv.org/abs/2309.09960 |
| self-testing | supic-2020-selftesting | Full paper: self-testing review | https://quantum-journal.org/papers/q-2020-09-30-337/pdf/ |
| self-testing | mayers-2003-selftesting | Full paper: self testing quantum apparatus | https://arxiv.org/abs/quant-ph/0307205v3 |
| discord | modi-2012-discord | Section II.A, Quantum discord | https://www.tomasz.paterek.info/physics/34_discord_review.pdf#page=3 |
| discord | ollivier-2001-discord | Full paper: introducing quantum discord | https://arxiv.org/abs/quant-ph/0105072v3 |
| discord | henderson-2001-correlations | Full paper: classical correlation as a maximum over measurements | https://arxiv.org/abs/quant-ph/0105028 |
| resource-theories | chitambar-2019-resource | Section III, The general structure of quantum resource theories | https://arxiv.org/pdf/1806.06107v3#page=6 |
| resource-theories | nielsen-1999-conversion | Full paper: majorization and LOCC conversion of pure states | https://arxiv.org/abs/quant-ph/9811053 |
| resource-theories | brandao-2015-reversible | Full paper: general structure of quantum resource theories | https://arxiv.org/abs/1502.03149 |
| coherence-resource | streltsov-2017-coherence | Section II, Resource theories of quantum coherence | https://arxiv.org/pdf/1609.02439v3#page=3 |
| coherence-resource | baumgratz-2014-coherence | Full paper: quantifying coherence | https://arxiv.org/abs/1311.0275v3 |
| coherence-resource | winter-2016-coherence | Theorems 6 and 8: distillable coherence and coherence cost | https://arxiv.org/abs/1506.07975v3 |
| magic | dewolf-notes | Section 20.4, T-gates and magic states | https://arxiv.org/pdf/1907.09415v6#page=188 |
| magic | veitch-2014-magic | Full paper: resource theory of stabilizer computation | https://arxiv.org/abs/1307.7171v1 |
| magic | bravyi-2005-magic | Definition 1; Sections V–VII, distillation thresholds and open question | https://arxiv.org/abs/quant-ph/0403025 |
| quantum-thermo | goold-2016-thermo | Section III, Example 3: Landauer's principle | https://arxiv.org/pdf/1505.07835v3#page=16 |
| quantum-thermo | goold-2016-thermo | Section VI, Quantum thermal machines | https://arxiv.org/pdf/1505.07835v3#page=24 |
| quantum-thermo | reeb-2014-landauer | Theorem 3: heat and entropy identity | https://arxiv.org/pdf/1306.4352v3#page=9 |
| process-tomography | nielsen-2021-gst | Section 2.2, State, Process, and Measurement Tomography | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/#page=9 |
| process-tomography | greenbaum-2015-gst | Section 3.2, Quantum process tomography | https://arxiv.org/pdf/1509.02921v1#page=19 |
| process-tomography | poyatos-1997-qpt | Full paper: two-qubit gate process tomography | https://arxiv.org/abs/quant-ph/9611013 |
| gate-set-tomography | nielsen-2021-gst | Full paper: gate set tomography | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/ |
| gate-set-tomography | greenbaum-2015-gst | Section 3.3, Gate set tomography | https://arxiv.org/pdf/1509.02921v1#page=19 |
| gate-set-tomography | blume-kohout-2017-gst | Full paper: GST on a trapped-ion qubit, gauge optimization | https://arxiv.org/abs/1605.07674 |
| randomized-benchmarking | kliesch-2021-certification | Section III.C, Randomized benchmarking | https://arxiv.org/pdf/2010.05925v3#page=39 |
| randomized-benchmarking | magesan-2011-rb | Full paper: scalable and robust randomized benchmarking | https://arxiv.org/abs/1009.3639 |
| randomized-benchmarking | knill-2008-rb | Full paper: randomized benchmarking of quantum gates | https://arxiv.org/abs/0707.0963 |
| certification | flammia-2011-dfe | Full paper: direct fidelity estimation | https://arxiv.org/abs/1104.4695 |
| certification | kliesch-2021-certification | Full paper: theory of quantum system certification (tutorial) | https://arxiv.org/abs/2010.05925v3 |
| certification | eisert-2020-certification | Full paper: quantum certification and benchmarking | https://arxiv.org/abs/1910.06343v2 |
| crypto-basics | aaronson-2018-qclec | Section 8.2, Quantum Key Distribution (the one-time pad) | https://www.scottaaronson.com/qclec.pdf#page=62 |
| crypto-basics | moody-2026-ir8547 | Sections 2.1.2 and 2.1.3, key establishment and symmetric cryptography | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11 |
| crypto-basics | dewolf-notes | Section 18.2, Quantum key distribution (one-time pad versus RSA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| teleportation | watrous-2025-understanding | Quantum teleportation, Protocol | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation#protocol |
| teleportation | dewolf-notes | Section 1.5, Example: quantum teleportation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=22 |
| superdense | watrous-2025-understanding | Superdense coding, Protocol | https://jhwatrous.github.io/UQIC.pdf#page=111 |
| superdense | aaronson-2018-qclec | Section 9.1, Superdense Coding | https://www.scottaaronson.com/qclec.pdf#page=66 |
| superdense | watrous-tqi | Proposition 6.54, dense coding: unitary operators averaging to the completely depolarizing channel | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=376 |
| entanglement-swapping | horodecki-2009-entanglement | Section III.D, Entanglement swapping (one Bell measurement on two pairs) | https://arxiv.org/pdf/quant-ph/0702225v2#page=12 |
| entanglement-swapping | aaronson-2018-qclec | Section 10.1.1: swapping built from three Bell pairs and two teleportations, not one Bell measurement | https://www.scottaaronson.com/qclec.pdf#page=71 |
| remote-state-prep | bennett-2001-rsp | Full paper: remote state preparation | https://arxiv.org/abs/quant-ph/0006044v5 |
| remote-state-prep | lo-2000-rsp | Full paper: classical communication cost of remote state preparation | https://arxiv.org/abs/quant-ph/9912009v2 |
| quantum-one-time-pad | dewolf-notes | Chapter 18, Exercise 5 (quantum one-time pad) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=173 |
| quantum-one-time-pad | mosca-2000-private | Full paper: Two bits per qubit | https://arxiv.org/abs/quant-ph/0003101 |
| quantum-one-time-pad | boykin-2003-encryption | Full paper: optimal encryption of quantum bits | https://arxiv.org/abs/quant-ph/0003059v2 |
| bb84 | aaronson-2018-qclec | Section 8.2, The BB84 Protocol | https://www.scottaaronson.com/qclec.pdf#page=63 |
| bb84 | dewolf-notes | Section 18.2, Quantum key distribution (BB84) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| bb84 | gisin-2002-qkd | Section II.C.1, Principle (the BB84 protocol) | https://arxiv.org/abs/quant-ph/0101098v2 |
| b92 | gisin-2002-qkd | Section II.D.1, the two-state protocol and its weakness under loss (PDF p. 8) | https://arxiv.org/pdf/quant-ph/0101098v2#page=8 |
| b92 | pirandola-2020-advances | Section III.B.3, B92 protocol (PDF p. 11) | https://arxiv.org/pdf/1906.01645v1#page=11 |
| b92 | tamaki-2003-b92 | The security proof and its conditions (PDF p. 1) | https://arxiv.org/pdf/quant-ph/0212162v2#page=1 |
| intercept-resend | gisin-2002-qkd | Section II.C.3, Intercept-resend strategy (PDF p. 6) | https://arxiv.org/pdf/quant-ph/0101098v2#page=6 |
| intercept-resend | aaronson-2018-qclec | Section 8.2, a spy who measures in the wrong basis (PDF p. 64) | https://www.scottaaronson.com/qclec.pdf#page=64 |
| intercept-resend | lydersen-2010-blinding | An attack on real detectors that leaves no errors (PDF p. 1) | https://arxiv.org/pdf/1008.4593v2#page=1 |
| six-state | bruss-1998-sixstate | Full paper: optimal eavesdropping with six states | https://arxiv.org/abs/quant-ph/9805019v2 |
| six-state | gisin-2002-qkd | Section II.D.2, 6-state protocol | https://arxiv.org/pdf/quant-ph/0101098v2#page=9 |
| six-state | gottesman-lo-2003-two-way | Table 1: what error rates are tolerated | https://arxiv.org/pdf/quant-ph/0105121v2#page=4 |
| e91 | gisin-2002-qkd | Section II.D.3, EPR protocol | https://arxiv.org/abs/quant-ph/0101098v2 |
| e91 | pirandola-2020-advances | Section III.D.1, E91 protocol | https://arxiv.org/abs/1906.01645v1 |
| e91 | pironio-2009-diqkd | Section 2, the later proof that does not trust the devices | https://arxiv.org/abs/0903.4460v1 |
| bbm92 | koashi-2003-uncharacterized | Full paper: security with a source you cannot trust | https://arxiv.org/abs/quant-ph/0208155v2 |
| bbm92 | pirandola-2020-advances | Section III.D.2, BBM92 protocol | https://arxiv.org/abs/1906.01645v1 |
| bbm92 | gisin-2002-qkd | Section II.D.3, EPR protocol (BBM92 variant) | https://arxiv.org/abs/quant-ph/0101098v2 |
| info-reconciliation | martinez-mateo-2015-cascade | Full paper: how Cascade works and how well it does | https://arxiv.org/abs/1407.3257v2 |
| info-reconciliation | mueller-2025-reconciliation | Full paper: Cascade and LDPC codes tested on an industrial system | https://arxiv.org/abs/2408.15758v1 |
| info-reconciliation | scarani-2009-qkd | Section III.B.1, Classical information post-processing | https://arxiv.org/abs/0802.4155v3 |
| privacy-amplification | portmann-2022-security | Section V.D, Privacy amplification | https://arxiv.org/abs/2102.00021v2 |
| privacy-amplification | tomamichel-2016-finite | Section 7.3, Randomness Extraction (Leftover Hash Lemma) | https://arxiv.org/abs/1504.00233v5 |
| privacy-amplification | pirandola-2020-advances | Section IX.B.1, Privacy amplification | https://arxiv.org/abs/1906.01645v1 |
| authentication | portmann-2022-security | Section VII.A, Authentication | https://arxiv.org/pdf/2102.00021v2#page=35 |
| authentication | mosca-2012-qkd-ake | Theorem 2, signatures and long-term secrecy | https://arxiv.org/pdf/1206.6150v1#page=10 |
| authentication | ncsc-2025-quantum-networking | What the UK agency says about authentication | https://www.ncsc.gov.uk/paper/quantum-networking-technologies |
| qkd | scarani-2009-qkd | What the protocol needs, before anything is measured | https://arxiv.org/pdf/0802.4155v3#page=10 |
| qkd | lydersen-2010-blinding | Detectors steered with bright light, 2010 | https://arxiv.org/pdf/1008.4593v2#page=1 |
| qkd | anssi-2024-qkd-position | Four European agencies on what limits it, January 2024 | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.pdf?__blob=publicationFile&v=4#page=1 |
| qkd-hacking | etsi-2018-wp27 | Specific examples (side channels and attacks) | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf#page=14 |
| qkd-hacking | xu-2020-realistic | Section IV, Quantum hacking (PDF p. 25) | https://arxiv.org/pdf/1903.09051v3#page=25 |
| qkd-hacking | lydersen-2010-blinding | Detectors of two commercial systems, controlled by light (PDF p. 1) | https://arxiv.org/pdf/1008.4593v2#page=1 |
| decoy-states | lo-2005-decoy | The decoy idea and why it works | https://arxiv.org/pdf/quant-ph/0411004v4#page=2 |
| decoy-states | ma-2005-practical | Section 3.4, vacuum plus weak decoy | https://arxiv.org/pdf/quant-ph/0503005v5#page=12 |
| decoy-states | xu-2020-realistic | Section V.A, Decoy-state method | https://arxiv.org/pdf/1903.09051v3#page=31 |
| mdi-qkd | xu-2020-realistic | Section VI.B, Measurement-device-independent scheme | https://arxiv.org/pdf/1903.09051v3#page=36 |
| mdi-qkd | pirandola-2020-advances | Section IV.G, Measurement device independence (MDI) | https://arxiv.org/pdf/1906.01645v1#page=22 |
| mdi-qkd | lo-2012-mdi | Full paper: measurement-device-independent QKD | https://arxiv.org/pdf/1109.1473v2#page=1 |
| twin-field | pirandola-2020-advances | Section IV.H, Twin-field QKD | https://arxiv.org/pdf/1906.01645v1#page=24 |
| twin-field | lucamarini-2018-twinfield | Full paper: twin-field QKD | https://arxiv.org/pdf/1811.06826v1#page=1 |
| twin-field | liu-2023-twinfield | Full paper: twin-field QKD over 1002 km | https://arxiv.org/pdf/2303.15795v1#page=2 |
| di-qkd | primaatmaja-2023-diqkd | Full paper: security of DI-QKD, a review | https://quantum-journal.org/papers/q-2023-03-02-932/pdf/#page=1 |
| di-qkd | pironio-2009-diqkd | Full paper: the proof against collective attacks | https://arxiv.org/pdf/0903.4460v1#page=1 |
| di-qkd | nadlinger-2022-diqkd | Full paper: experimental DI-QKD (2022) | https://arxiv.org/pdf/2109.14600v2#page=1 |
| cv-qkd | pirandola-2020-advances | Section VII, Continuous-variable QKD | https://arxiv.org/pdf/1906.01645v1#page=37 |
| cv-qkd | scarani-2009-qkd | Section V, Continuous-variable protocols | https://arxiv.org/pdf/0802.4155v3#page=32 |
| cv-qkd | grosshans-2002-cvqkd | Full paper: CV-QKD with coherent states | https://arxiv.org/abs/quant-ph/0109084v2 |
| qkd-security-proofs | portmann-2022-security | How security proofs for key distribution are built | https://arxiv.org/pdf/2102.00021v2#page=23 |
| qkd-security-proofs | shor-2000-simple | The short proof for BB84, and what it assumes | https://arxiv.org/pdf/quant-ph/0003004v2#page=4 |
| qkd-security-proofs | tomamichel-2012-finitekey | The key length formula for a block of limited size | https://arxiv.org/pdf/1103.4130v2#page=5 |
| qkd-standards | etsi-2019-qkd014 | Section 1, Scope (key delivery API) | https://www.etsi.org/deliver/etsi_gs/QKD/001_099/014/01.01.01_60/gs_QKD014v010101p.pdf#page=6 |
| qkd-standards | etsi-2018-wp27 | Role of ETSI and National Agencies | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf#page=20 |
| qkd-standards | itu-2020-y3800 | The network overview, with its 2020 correction | https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-Y.3800-202004-I!Cor1!PDF-E&type=items#page=7 |
| qkd-vs-pqc | pirandola-2020-advances | Section I, Introduction (QKD versus post-quantum crypto) | https://arxiv.org/pdf/1906.01645v1#page=3 |
| qkd-vs-pqc | scarani-2009-qkd | Section VIII.B, QKD versus other solutions | https://arxiv.org/pdf/0802.4155v3#page=43 |
| qkd-vs-pqc | renner-wolf-2023-rebuttal | Two researchers answer the NSA point by point | https://arxiv.org/pdf/2307.15116v1#page=1 |
| conference-key | murta-2020-conference | Section III, the key rate formula | https://arxiv.org/pdf/2003.10186v2#page=5 |
| conference-key | grasselli-2018-finitekey | Section 3, two noise models compared | https://arxiv.org/pdf/1807.04472v4#page=8 |
| conference-key | pickston-2023-network | A test on a small photon network | https://arxiv.org/pdf/2207.01643v2#page=1 |
| secret-sharing | hillery-1999-sharing | Full paper: quantum secret sharing with GHZ states | https://arxiv.org/abs/quant-ph/9806063v2 |
| secret-sharing | cleve-1999-sharing | Full paper: how to share a quantum secret | https://arxiv.org/abs/quant-ph/9901025v1 |
| quantum-money | aaronson-2018-qclec | Sections 7.3 and 8.1, Wiesner's scheme and the attacks on it | https://www.scottaaronson.com/qclec.pdf#page=57 |
| quantum-money | broadbent-2015-beyond | Section 3.1, Conjugate Coding (Wiesner money, public-key money) | https://arxiv.org/abs/1510.06120v2 |
| quantum-money | aaronson-2012-money | Full paper: quantum money from hidden subspaces | https://arxiv.org/abs/1203.4740v3 |
| unclonable-crypto | tomamichel-2013-monogamy | The split-qubit game and its bound | https://arxiv.org/pdf/1210.4359v3#page=8 |
| unclonable-crypto | aaronson-2009-copyprotection | Why copy protection needs limits on the attacker | https://arxiv.org/pdf/1110.5353v1#page=2 |
| unclonable-crypto | zhandry-2019-lightning | Quantum lightning, defined | https://arxiv.org/pdf/1711.02276v3#page=1 |
| bit-commitment | dewolf-notes | Section 18.4, The impossibility of perfect bit commitment | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=171 |
| bit-commitment | broadbent-2015-beyond | Section 4.1, Impossibility of Quantum Bit Commitment | https://arxiv.org/abs/1510.06120v2 |
| bit-commitment | mayers-1997-commitment | Full paper: unconditionally secure bit commitment is impossible | https://arxiv.org/abs/quant-ph/9605044v2 |
| coin-flipping | broadbent-2015-beyond | Section 3.6, Quantum Protocols for Coin Flipping and Cheat-Sensitive Primitives (PDF p. 17) | https://arxiv.org/pdf/1510.06120v2#page=17 |
| coin-flipping | chailloux-2009-coin | Optimal strong coin flipping, from the start (PDF p. 1) | https://arxiv.org/pdf/0904.1511v1#page=1 |
| coin-flipping | aharonov-2016-coin | Weak coin flipping with arbitrarily small bias, from the start (PDF p. 1) | https://arxiv.org/pdf/1402.7166v1#page=1 |
| oblivious-transfer | broadbent-2015-beyond | Section 3.4, Limited-Quantum-Storage Models (PDF p. 14) | https://arxiv.org/pdf/1510.06120v2#page=14 |
| oblivious-transfer | wehner-2008-noisy | The noisy-storage protocol, from the start (PDF p. 1) | https://arxiv.org/pdf/0711.2895v3#page=1 |
| oblivious-transfer | lo-1997-insecurity | Section II, one-sided secure computation and the attack (PDF p. 6) | https://arxiv.org/pdf/quant-ph/9611031v2#page=6 |
| position-verification | broadbent-2015-beyond | Section 4.5, Position-Based Quantum Cryptography | https://arxiv.org/abs/1510.06120v2 |
| position-verification | buhrman-2014-position | Full paper: position-based quantum cryptography | https://arxiv.org/abs/1009.2490v4 |
| digital-signatures | pirandola-2020-advances | Section XV, Quantum Digital Signatures | https://arxiv.org/abs/1906.01645v1 |
| digital-signatures | amiri-2016-signatures | Full paper: secure quantum signatures with insecure channels | https://arxiv.org/abs/1507.02975v2 |
| blind-qc | fitzsimons-2017-private | Sections II and III: security and UBQC, pp. 2–3 and 6–8 | https://arxiv.org/abs/1611.10107v1 |
| blind-qc | broadbent-2015-beyond | Section 3.5, Delegated Quantum Computation | https://arxiv.org/abs/1510.06120v2 |
| blind-qc | broadbent-2009-blind | Protocols 1–3, Theorems 1–3 and Appendix B: universality and blindness | https://arxiv.org/abs/0807.4154v3 |
| fingerprinting | dewolf-notes | Section 16.6, Example 4: Quantum fingerprinting | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=151 |
| fingerprinting | buhrman-2001-fingerprinting | Full paper: quantum fingerprinting | https://arxiv.org/abs/quant-ph/0102001v1 |
| rsa | aaronson-2018-qclec | Section 19.1, RSA Encryption | https://www.scottaaronson.com/qclec.pdf#page=151 |
| rsa | dewolf-notes | Section 18.1, Saving cryptography from Shor | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| rsa | chen-2016-ir8105 | Section 1, Introduction (Table 1, impact of quantum computing) | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=6 |
| q-day | gidney-2021-rsa | Full paper: RSA-2048 with 20 million noisy qubits | https://quantum-journal.org/papers/q-2021-04-15-433/pdf/ |
| q-day | gidney-2025-million | Full paper: RSA-2048 with less than a million noisy qubits | https://arxiv.org/abs/2505.15917v1 |
| q-day | webster-2026-pinnacle | Table VI, qubits needed for each run time | https://arxiv.org/pdf/2602.11457v2#page=18 |
| hndl | moody-2026-ir8547 | Section 3, Migration Considerations (Mosca's theorem, harvest now decrypt later) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=15 |
| hndl | pirandola-2020-advances | Section I, Introduction (Mosca's x + y > z) | https://arxiv.org/abs/1906.01645v1 |
| grover-symmetric | dewolf-notes | Sections 7.1 and 7.2, the search problem and Grover's algorithm | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=65 |
| grover-symmetric | moody-2026-ir8547 | Section 4.1.3, Symmetric Cryptography | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25 |
| grover-symmetric | jaques-2020-grover | Full paper: Grover on AES | https://arxiv.org/abs/1910.01700v1 |
| post-quantum | moody-2026-ir8547 | Section 2, Existing Cryptographic Standards and Quantum Vulnerabilities | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10 |
| post-quantum | alagic-2022-ir8413 | Section 3.2, Underlying Security Problems | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=29 |
| post-quantum | dewolf-notes | Section 18.1, Saving cryptography from Shor | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| lattice-crypto | regev-2009-lwe | Full paper: from lattice problems to learning with errors | https://arxiv.org/abs/2401.03703v1 |
| lattice-crypto | alagic-2022-ir8413 | Section 3.2.3, Lattice-based | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=31 |
| lattice-crypto | aaronson-2018-qclec | Section 21.2.2, Lattice-Based Cryptography | https://www.scottaaronson.com/qclec.pdf#page=173 |
| ml-kem | nist-2024-fips203 | Section 1, Introduction (derived from CRYSTALS-KYBER) | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=10 |
| ml-kem | alagic-2022-ir8413 | Section 4.1.1, CRYSTALS-Kyber | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=36 |
| ml-kem | alagic-2025-sp800227 | Section 2, Overview of Key-Encapsulation Mechanisms | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf#page=12 |
| ml-dsa | nist-2024-fips204 | Section 3.2 to 3.3, assumptions and construction | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=19 |
| ml-dsa | bai-2021-dilithium | Section 6, security (design team) | https://pq-crystals.org/dilithium/data/dilithium-specification-round3-20210208.pdf#page=23 |
| ml-dsa | alagic-2022-ir8413 | Section 4.4.1, CRYSTALS-Dilithium | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=52 |
| fn-dsa | fouque-2020-falcon | Section 2.2, how hash-and-sign works (not a standard) | https://falcon-sign.info/falcon.pdf#page=10 |
| fn-dsa | perlner-2025-fips206 | NIST slides, floating-point challenges | https://csrc.nist.gov/csrc/media/presentations/2025/fips-206-fn-dsa-(falcon)/images-media/fips_206-perlner_2.1.pdf#page=3 |
| fn-dsa | perlner-2026-fndsa-plan | Plan for FIPS 206, 28 September 2026 | https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y |
| hash-signatures | boneh-2023-course | Section 14.1, one-time signatures from a one-way function | https://toc.cryptobook.us/book.pdf#page=600 |
| hash-signatures | nist-2024-fips205 | Section 3, how SLH-DSA stacks trees of one-time keys | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf#page=17 |
| hash-signatures | cooper-2020-sp800208 | Section 1, why stateful schemes need care | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf#page=10 |
| code-crypto | mceliece-1978-public-key | The original paper, three pages | https://tda.jpl.nasa.gov/progress_report2/42-44/44N.PDF#page=1 |
| code-crypto | alagic-2025-ir8545 | Section 3.1, HQC | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf#page=17 |
| code-crypto | bsi-2026-mceliece | What BSI said about Classic McEliece in September 2026 | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Notes_Classic_McEliece.pdf?__blob=publicationFile&v=2#page=1 |
| other-pqc | alagic-2025-ir8545 | Section 3.4, SIKE (the 2022 break) | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf#page=23 |
| other-pqc | alagic-2022-ir8413 | Section 4.5.3, Rainbow | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=60 |
| other-pqc | alagic-2026-ir8610 | Section 2, attacks on the signature candidates and what NIST kept | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8610.pdf#page=12 |
| hybrid-crypto | stebila-2026-rfc9954 | Section 1.2, Motivation for Use of Hybrid Key Exchange | https://www.rfc-editor.org/rfc/rfc9954.html#section-1.2 |
| hybrid-crypto | kwiatkowski-2026-rfc10024 | Section 2, Motivation (X25519MLKEM768) | https://www.rfc-editor.org/rfc/rfc10024.html#section-2 |
| hybrid-crypto | alagic-2025-sp800227 | Section 4.6, Multi-Algorithm KEMs and PQ/T Hybrids | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf#page=34 |
| atomic-clocks | bipm-2019-si | Section 2.3.1, The second | https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf/2d2b50bf-f2b4-9661-f402-5f9d66e4b507?version=7.0&t=1780410776583#page=16 |
| atomic-clocks | ludlow-2015-clocks | Section IV.A, Clock cycles and interrogation schemes | https://arxiv.org/abs/1407.3493v2 |
| atomic-clocks | chou-2010-clocks | Height change of 33 cm and the gravitational shift | https://tf.nist.gov/general/pdf/2447.pdf#page=3 |
| crypto-agility | barker-2025-cswp39 | Section 1, Introduction | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf#page=7 |
| crypto-agility | barker-2025-cswp39 | Section 5, Crypto Agility Strategic Plan for Managing Organizations' Crypto Risks | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf#page=27 |
| pqc-migration | moody-2026-ir8547 | Section 4.1, Table 2 (signature algorithms: deprecated and disallowed) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22 |
| pqc-migration | ncsc-2025-pqc | UK timelines: 2028, 2031, 2035 | https://www.ncsc.gov.uk/guidance/pqc-migration-timelines |
| pqc-migration | nis-cg-2025-pqc-roadmap | EU timeline: 2026, 2030, 2035 | https://ec.europa.eu/newsroom/dae/redirection/document/117507#page=7 |
| crypto-coins | aggarwal-2018-bitcoin | Section III.B, Attacks on signatures | https://arxiv.org/abs/1710.10377v1 |
| crypto-coins | roetteler-2017-ecc | Full paper: quantum resource estimates for elliptic curve discrete logs | https://arxiv.org/abs/1706.06752v3 |
| crypto-coins | babbush-2026-ecc | Section III.A: how public keys are exposed on Bitcoin | https://arxiv.org/abs/2603.28846v2 |
| pqc-in-tls | massimo-2025-rfc9881 | Section 9, what to watch for when running ML-DSA | https://www.rfc-editor.org/rfc/rfc9881.html#section-9 |
| pqc-in-tls | newhouse-2023-sp1800-38 | Preliminary NIST tests of larger certificate chains | https://nccoe.nist.gov/sites/default/files/2023-12/pqc-migration-nist-sp-1800-38c-preliminary-draft.pdf#page=41 |
| pqc-in-tls | tldr-fail-2023-buggy-servers | Why some old servers drop the new first message | https://tldr.fail/#content |
| flying-qubits | gisin-2007-communication | Section III, Quantum key distribution: from entanglement to weak laser pulses (wavelength and encoding) | https://arxiv.org/abs/quant-ph/0703255v1 |
| flying-qubits | gisin-2002-qkd | Section IV.B, Polarization coding | https://arxiv.org/abs/quant-ph/0101098v2 |
| flying-qubits | azuma-2023-repeaters | Section II.E, Photonic encodings | https://arxiv.org/abs/2212.10820v2 |
| fiber-loss | gisin-2002-qkd | Section III.B.1, Singlemode fibers | https://arxiv.org/abs/quant-ph/0101098v2 |
| fiber-loss | gisin-2002-qkd | Section II.F, Optical amplification, quantum nondemolition measurements and optimal quantum cloning | https://arxiv.org/abs/quant-ph/0101098v2 |
| fiber-loss | xiang-2010-noiseless | Introduction, why no amplifier is noise-free | https://arxiv.org/pdf/0907.3638v1#page=1 |
| repeaterless-bound | pirandola-2020-advances | Section XI, Limits of point-to-point QKD | https://arxiv.org/abs/1906.01645v1 |
| repeaterless-bound | pirandola-2017-limits | Full paper: fundamental limits of repeaterless quantum communications | https://arxiv.org/abs/1510.08863v9 |
| repeaterless-bound | pirandola-2017-repeater-chains | Preprint: capacities with repeater stations in a chain | https://arxiv.org/abs/1601.00966v4 |
| hom | bouchard-2020-hom | Full paper: two-photon interference, the Hong-Ou-Mandel effect | https://arxiv.org/abs/2006.09335v1 |
| hom | branczyk-2017-hom | Section 4.3.2, Purity and Visibility | https://arxiv.org/pdf/1711.00080v1#page=13 |
| hom | garcia-escartin-2013-swaphom | Full paper: the SWAP test and the Hong-Ou-Mandel effect | https://arxiv.org/abs/1303.6814v1 |
| bell-measurement | bayerbach-2023-bsm | Full paper: an experiment above the one half limit, with helper photons | https://arxiv.org/abs/2208.02271v1 |
| bell-measurement | ewert-2014-ancillas | Full paper: going past one half with single helper photons | https://arxiv.org/abs/1403.4841v1 |
| bell-measurement | calsamiglia-2001-bell | Full paper: maximum efficiency of a linear-optical Bell-state analyzer | https://arxiv.org/abs/quant-ph/0007058v1 |
| heralded-entanglement | bernien-2013-heralded | Heralded pairs 3 m apart: rates and fidelities | https://arxiv.org/pdf/1212.6136v1#page=5 |
| heralded-entanglement | humphreys-2018-deterministic | Trading fidelity for rate | https://arxiv.org/pdf/1712.07567v2#page=4 |
| heralded-entanglement | stolk-2024-metro | Heralded pairs over city fiber | https://arxiv.org/pdf/2404.03723v1#page=6 |
| entanglement-distribution | lu-2022-micius | Section II.B.2, Entanglement distribution | https://arxiv.org/abs/2208.10236v1 |
| entanglement-distribution | neumann-2022-248km | Full paper: entanglement over 248 km of installed fiber | https://arxiv.org/abs/2203.12417v1 |
| entanglement-distribution | yin-2017-satellite | Full paper: satellite entanglement distribution over 1200 km | https://arxiv.org/abs/1707.01339v1 |
| satellites | lu-2022-micius | Section IX, Satellite-based quantum experiments with Micius (PDF p. 26) | https://arxiv.org/pdf/2208.10236v1#page=26 |
| satellites | liao-2018-relay | A satellite as a trusted relay between China and Austria (PDF p. 2) | https://arxiv.org/pdf/1801.04418v1#page=2 |
| satellites | li-2025-microsatellite | Keys from a small satellite (PDF p. 4) | https://arxiv.org/pdf/2408.10994v1#page=4 |
| trusted-nodes | azuma-2023-repeaters | Section V.H.1, Trusted large-scale repeater networks (PDF p. 45) | https://arxiv.org/pdf/2212.10820v2#page=45 |
| trusted-nodes | salvail-2010-trusted | What a chain of relay stations does and whom it trusts (PDF p. 2) | https://arxiv.org/pdf/0904.4072v1#page=2 |
| trusted-nodes | peev-2009-secoqc | The Vienna network of 2008 (PDF p. 4) | https://iogs.hal.science/hal-00559693v1/document#page=4 |
| quantum-memories | lvovsky-2009-memory | What a quantum memory is and how it is judged | https://arxiv.org/pdf/1002.4659v3#page=1 |
| quantum-memories | heshami-2016-memories | Full paper: quantum memories, applications and advances | https://arxiv.org/abs/1511.04018v2 |
| quantum-memories | wang-2019-qubit-memory | Storing and releasing single-photon qubits | https://arxiv.org/pdf/2004.03123v1#page=1 |
| frequency-conversion | lauk-2020-transduction | Full paper: perspectives on quantum transduction | https://arxiv.org/abs/1910.04821v1 |
| frequency-conversion | krutyanskiy-2019-50km | Full paper: an ion's photon converted and sent over 50 km | https://arxiv.org/abs/1901.06317v1 |
| frequency-conversion | brubaker-2022-transducer | Full paper: a microwave to optical transducer and how to judge it | https://arxiv.org/abs/2112.13429v1 |
| repeaters | azuma-2023-repeaters | The three generations of quantum repeaters | https://arxiv.org/pdf/2212.10820v2#page=17 |
| repeaters | sangouard-2011-ensembles | How long two links take | https://arxiv.org/pdf/0906.2699v2#page=45 |
| repeaters | bhaskar-2020-memory | A memory beats its own memoryless limit | https://arxiv.org/pdf/1909.01323v1#page=3 |
| quantum-internet | wang-2024-rfc9583 | Section 5, General Requirements (six stages of the Quantum Internet) | https://www.rfc-editor.org/rfc/rfc9583.html#section-5 |
| quantum-internet | kimble-2008-internet | Full paper: the quantum internet | https://arxiv.org/abs/0806.4195v1 |
| quantum-internet | azuma-2023-repeaters | Section VI.A.2, Stages of the quantum internet | https://arxiv.org/abs/2212.10820v2 |
| network-stack | kozlowski-2023-rfc9340 | Section 5, Architecture of a Quantum Internet | https://www.rfc-editor.org/rfc/rfc9340.html#section-5 |
| network-stack | dahlberg-2019-linklayer | A proposed stack of layers, drawn and explained | https://arxiv.org/pdf/1903.09778v1#page=2 |
| network-stack | pompili-2022-stack | A link layer run on two diamond nodes | https://arxiv.org/pdf/2111.11332v2#page=8 |
| entanglement-routing | pant-2019-routing | Choosing paths when everyone knows which links worked | https://arxiv.org/pdf/1708.07142v2#page=5 |
| entanglement-routing | shchukin-2021-swapping | Finding the fastest order of swaps in a chain | https://arxiv.org/pdf/2109.00793v1#page=1 |
| entanglement-routing | kozlowski-2023-rfc9340 | Routing and signaling, a thought experiment | https://www.rfc-editor.org/rfc/rfc9340.html#section-7 |
| distributed-qc | wang-2024-rfc9583 | Section 4.3, Distributed Quantum Computing | https://www.rfc-editor.org/rfc/rfc9583.html#section-4.3 |
| distributed-qc | main-2025-distributed | A teleported gate between two ion modules, measured | https://arxiv.org/pdf/2407.00835v1#page=3 |
| distributed-qc | cirac-1999-distributed | When noisy shared pairs are worth it | https://arxiv.org/pdf/quant-ph/9803017v2#page=1 |
| distributed-sensing | proctor-2018-networked | When correlations between sensors help | https://arxiv.org/pdf/1702.04271v1#page=1 |
| distributed-sensing | zhang-2021-distributed | Review: the gain for a combined number | https://arxiv.org/pdf/2010.14744v2#page=4 |
| distributed-sensing | guo-2019-distributed | Four nodes against separate probes | https://arxiv.org/pdf/1905.09408v2#page=4 |
| quantum-telescopes | gottesman-2012-telescopes | The proposal: telescopes linked by entanglement | https://arxiv.org/pdf/1107.2939v2#page=1 |
| quantum-telescopes | khabiboulline-2019-telescopes | The proposal with memories that save pairs | https://arxiv.org/pdf/1809.01659v3#page=1 |
| quantum-telescopes | stas-2026-interferometry | A laboratory test with two diamond memories | https://arxiv.org/pdf/2509.09464v2#page=1 |
| clock-sync | jozsa-2000-clock | The shared-pair protocol and its catch | https://arxiv.org/abs/quant-ph/0004105v3 |
| clock-sync | preskill-2000-clock | Why error correction and purification do not fix it | https://arxiv.org/abs/quant-ph/0010098v1 |
| clock-sync | nichol-2021-clocks | Two entangled ion clocks in a lab (frequency comparison) | https://arxiv.org/abs/2111.10336v1 |
| quantum-sensing | giovannetti-2004-enhanced | Full paper: quantum-enhanced measurements, beating the standard quantum limit | https://arxiv.org/abs/quant-ph/0412078v1 |
| quantum-sensing | degen-2017-sensing | Section II, Definitions (quantum sensing and the three types of quantum sensor) | https://arxiv.org/abs/1611.02427v2 |
| shot-noise-limit | degen-2017-sensing | Section V.A.1, Quantum projection noise | https://arxiv.org/pdf/1611.02427v2#page=15 |
| ramsey | ramsey-1990-lecture | Ramsey's Nobel lecture: The method of successive oscillatory fields | https://www.nobelprize.org/uploads/2018/06/ramsey-lecture.pdf |
| ramsey | degen-2017-sensing | Section IV.C, First example: Ramsey measurement | https://arxiv.org/pdf/1611.02427v2#page=13 |
| ramsey | itano-1993-projection-noise | Section II, the fringe and its noise for one and many atoms | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104953#page=3 |
| shot-noise-limit | itano-1993-projection-noise | Section II.B, the noise of N atoms | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104953#page=4 |
| shot-noise-limit | giovannetti-2004-enhanced | Independent probes and the shot noise limit | https://arxiv.org/pdf/quant-ph/0412078v1#page=3 |
| dynamical-decoupling | degen-2017-sensing | Section VI.C, Multipulse sensing sequences | https://arxiv.org/pdf/1611.02427v2#page=20 |
| dynamical-decoupling | kotler-2011-lockin | Full paper: a lock-in detector made of one ion | https://arxiv.org/abs/1101.4885v1 |
| dynamical-decoupling | barry-2020-nv | Section IV.A, Dynamical decoupling for AC magnetometry | https://arxiv.org/pdf/1903.08176v2#page=22 |
| heisenberg-limit | giovannetti-2006-metrology | Full paper: quantum metrology | https://arxiv.org/abs/quant-ph/0509179v1 |
| heisenberg-limit | huelga-1997-frequency | Full paper: frequency standards with noisy entangled atoms | https://arxiv.org/abs/quant-ph/9707014v1 |
| heisenberg-limit | demkowicz-2012-elusive | Full paper: the elusive Heisenberg limit in quantum-enhanced metrology | https://arxiv.org/abs/1201.3940v2 |
| fisher-information | pezze-2018-metrology | The bound and the quantum Fisher information | https://arxiv.org/pdf/1609.01609v3#page=7 |
| fisher-information | pezze-2018-metrology | When a value shows entanglement | https://arxiv.org/pdf/1609.01609v3#page=11 |
| fisher-information | strobel-2014-fisher | Measuring it with a few hundred atoms | https://arxiv.org/pdf/1507.03782v1#page=3 |
| noise-in-metrology | pezze-2018-metrology | Section VII.A, The influence of noise and decoherence | https://arxiv.org/abs/1609.01609v3 |
| noise-in-metrology | demkowicz-2012-elusive | Full paper: the elusive Heisenberg limit in quantum-enhanced metrology | https://arxiv.org/abs/1201.3940v2 |
| noise-in-metrology | escher-2011-noisy | Full paper: general framework for noisy quantum-enhanced metrology | https://arxiv.org/abs/1201.1693v1 |
| squeezing | kitagawa-1993-squeezed | Full paper: squeezed spin states | https://ir.library.osaka-u.ac.jp/repo/ouka/all/77656/PhysRevA_47_06_005138.pdf |
| squeezing | schnabel-2017-squeezed | Section 5, Quantum noise in laser interferometers | https://arxiv.org/pdf/1611.03986v3#page=57 |
| squeezing | pezze-2018-metrology | Section II.C.5, Metrological spin squeezing | https://arxiv.org/pdf/1609.01609v3#page=13 |
| ligo | tse-2019-squeezing | Squeezed light in the 2019 run | https://authors.library.caltech.edu/records/crg0q-cxa33/files/PhysRevLett.123.231107.pdf#page=2 |
| ligo | ganapathy-2023-squeezing | How the squeeze angle is turned with frequency | https://par.nsf.gov/servlets/purl/10557007#page=6 |
| ligo | jia-2024-sql | Quantum noise below the standard quantum limit | https://arxiv.org/pdf/2404.14569v3#page=4 |
| atom-interferometry | cronin-2009-interferometry | Full paper: optics and interferometry with atoms and molecules | https://arxiv.org/abs/0712.3703v1 |
| atom-interferometry | geiger-2020-inertial | Full paper: high-accuracy inertial measurements with cold-atom sensors | https://arxiv.org/abs/2003.12516v1 |
| gravimeters | stray-2022-gravity | Full paper: a tunnel found with a quantum gradiometer | https://pure-oai.bham.ac.uk/ws/portalfiles/portal/164719780/s41586_021_04315_3.pdf#page=2 |
| gravimeters | freier-2015-gain | Full paper: a mobile quantum gravimeter against classical ones | https://arxiv.org/pdf/1512.05660v1#page=1 |
| gravimeters | geiger-2020-inertial | Gravity gradiometers | https://arxiv.org/pdf/2003.12516v1#page=7 |
| magnetometers | budker-2007-magnetometry | Full paper: optical magnetometry | https://arxiv.org/pdf/physics/0611246v1#page=1 |
| magnetometers | boto-2018-wearable | Full paper: a wearable brain scanner | https://pure-oai.bham.ac.uk/ws/portalfiles/portal/48029002/Complete_submission.pdf#page=4 |
| magnetometers | martinez-perez-2016-nanosquids | SQUID basics | https://arxiv.org/pdf/1609.06182v4#page=2 |
| inertial-navigation | geiger-2020-inertial | Cold-atom gyroscopes and inertial units | https://arxiv.org/pdf/2003.12516v1#page=12 |
| inertial-navigation | templier-2022-triad | Full paper: a hybrid accelerometer triad | https://arxiv.org/pdf/2209.13209v1#page=2 |
| inertial-navigation | geiger-2011-airborne | Full paper: a cold-atom accelerometer in an aircraft | https://arxiv.org/pdf/1109.5905v1#page=1 |
| nv-centers | degen-2017-sensing | Section III.E.2, NV center ensembles | https://arxiv.org/abs/1611.02427v2 |
| nv-centers | barry-2020-nv | Section I.A, NV-diamond magnetometry overview | https://arxiv.org/abs/1903.08176v2 |
| nv-centers | doherty-2013-nv | Full paper: the nitrogen-vacancy colour centre in diamond | https://arxiv.org/abs/1302.3288v1 |
| rydberg-sensors | holloway-2014-probe | How the split gives a field traceable to SI units | https://arxiv.org/pdf/1405.7066v1#page=3 |
| rydberg-sensors | sedlacek-2012-microwave | The first demonstration in a glass cell | https://arxiv.org/pdf/1205.4461v1#page=1 |
| rydberg-sensors | backes-2024-antenna | When a small antenna does better | https://arxiv.org/pdf/2408.14704v1#page=1 |
| quantum-imaging | moreau-2019-imaging | Review: ghost imaging, and the comparison with classical light | https://arxiv.org/pdf/1908.03034v1#page=11 |
| quantum-imaging | lemos-2014-undetected | The experiment with photons that are never detected | https://arxiv.org/pdf/1401.4318v2#page=2 |
| quantum-imaging | brida-2010-subshot | The 2010 experiment with less than shot noise | https://arxiv.org/pdf/1004.1274v1#page=1 |
| quantum-illumination | shapiro-2020-illumination | Full paper: the quantum illumination story | https://arxiv.org/abs/1910.12277v4 |
| quantum-illumination | lloyd-2008-illumination | Full paper: enhanced sensitivity via quantum illumination | https://arxiv.org/abs/0803.2022v2 |
| quantum-illumination | tan-2008-illumination | Full paper: quantum illumination with Gaussian states | https://arxiv.org/abs/0810.0534v1 |
| quantum-standards | bipm-2019-si | Section 2.2, Definition of the SI | https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf/2d2b50bf-f2b4-9661-f402-5f9d66e4b507?version=7.0&t=1780410776583#page=13 |
| quantum-standards | bipm-2026-mep-ampere | Sections 4 and 5, the volt and the ohm | https://www.bipm.org/documents/20126/41489676/SI-App2-ampere-2026.pdf/0987a90e-051b-dd7f-827d-3f7b32751a61?version=2.1&t=1793624332807#page=2 |
| quantum-standards | janssen-2012-graphene | Full paper: the same quantum Hall value in graphene and gallium arsenide | https://arxiv.org/abs/1202.2985v1 |
| qnd-measurement | clerk-2010-noise | Section III, what a measurement disturbs and what QND means | https://arxiv.org/pdf/0810.4729v2#page=9 |
| qnd-measurement | guerlin-2007-collapse | Counting photons without absorbing them | https://arxiv.org/pdf/0707.3880v1#page=1 |
| qnd-measurement | hazra-2025-readout | Why readout fidelity can hide lost qubits | https://arxiv.org/pdf/2407.10934v2#page=1 |
| new-physics-sensing | safronova-2018-newphysics | Section I.C, Search for new physics with precision measurements | https://arxiv.org/abs/1710.01833v3 |
| new-physics-sensing | backes-2021-axions | Full paper; its 1.38 limit was corrected to 1.95 in 2023 | https://arxiv.org/abs/2008.01853v1 |
| new-physics-sensing | bai-2025-haystac | Full paper: the later HAYSTAC runs and their limits | https://arxiv.org/abs/2409.08998v4 |
| randomness-extraction | herrero-2017-qrng | Section X.A, Randomness extractors | https://arxiv.org/abs/1604.03304v2 |
| randomness-extraction | turan-2018-sp80090b | Section 2.2, The Entropy Source Model | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf#page=13 |
| randomness-extraction | ma-2016-qrng | Full paper: quantum random number generation (review) | https://arxiv.org/abs/1510.08957v2 |
| di-randomness | kavuri-2025-curby | Full paper: a public beacon built on a Bell test | https://arxiv.org/abs/2411.05247v1 |
| di-randomness | acin-2016-certified | Full paper: certified randomness in quantum physics | https://arxiv.org/abs/1708.00265v1 |
| di-randomness | pironio-2010-random | Full paper: random numbers certified by Bell's theorem | https://arxiv.org/abs/0911.3427v3 |
| certified-randomness | aaronson-2023-certified | Section 1.1, the protocol and why it can work | https://arxiv.org/pdf/2303.01625v1#page=5 |
| certified-randomness | liu-2025-certified | The protocol run on a trapped-ion computer | https://arxiv.org/pdf/2503.20498v1#page=2 |
| certified-randomness | liu-2025-amplification | Preprint: from weak randomness to strong, on a remote computer | https://arxiv.org/pdf/2511.03686v1#page=1 |
| divincenzo | hagar-2024-quantcomp | Section 4, Realisations | https://plato.stanford.edu/entries/qt-quantcomp/#Real |
| divincenzo | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| divincenzo | divincenzo-2000-physical | Five (plus two) requirements | https://arxiv.org/abs/quant-ph/0002077 |
| t1-t2 | ibm-course-toolsadvantage | Noise and errors: Observing errors and their accumulation | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/noise-and-errors#observing-errors-and-their-accumulation |
| t1-t2 | krantz-2019-guide | Section III.B.2, equations 41–42 and Figure 5 | https://arxiv.org/abs/1904.06560 |
| t1-t2 | ibm-course-utilityscale | Hardware: 3. Qubit properties | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/hardware#3-qubit-properties |
| noise-sources | krantz-2019-guide | Section III.C, Common examples of noise | https://arxiv.org/abs/1904.06560 |
| noise-sources | bruzewicz-2019-ions | Section II.C.2, Anomalous motional heating | https://arxiv.org/abs/1904.04178 |
| noise-sources | sarovar-2020-crosstalk | Section 6.3.1, Distinct experiments for crosstalk detection | https://quantum-journal.org/papers/q-2020-09-11-321/pdf/#page=16 |
| leakage | krantz-2019-guide | Section IV.D.3, The DRAG scheme | https://arxiv.org/abs/1904.06560 |
| leakage | miao-2023-leakage | Full paper: leakage removal in QEC | https://arxiv.org/abs/2211.04728 |
| leakage | mcewen-2021-leakage | Full paper: reset against leakage, tested on a bit-flip code | https://arxiv.org/abs/2102.06131v1 |
| qubit-control | krantz-2019-guide | Section IV.D, Single-qubit gates | https://arxiv.org/abs/1904.06560 |
| qubit-control | bruzewicz-2019-ions | Section III, Trapped ion qubit control | https://arxiv.org/abs/1904.04178 |
| qubit-control | blais-2021-cqed | Section VII.A, Single-qubit control | https://arxiv.org/abs/2005.12667 |
| readout | krantz-2019-guide | Section V, Qubit readout | https://arxiv.org/abs/1904.06560 |
| readout | bruzewicz-2019-ions | Section III.C, State detection | https://arxiv.org/abs/1904.04178 |
| readout | blais-2021-cqed | Section V.C, Dispersive qubit readout | https://arxiv.org/abs/2005.12667 |
| connectivity | linke-2017-architectures | Full paper: ions vs superconducting links | https://arxiv.org/abs/1702.01852 |
| connectivity | bluvstein-2022-transport | Full paper: moving entangled atoms | https://arxiv.org/abs/2112.03923 |
| connectivity | chamberland-2020-heavy | Full paper, heavy hexagon lattice | https://arxiv.org/abs/1907.09528 |
| calibration | kelly-2018-optimus | Full paper: calibration as a graph | https://arxiv.org/abs/1803.03226 |
| calibration | krantz-2019-guide | Section IV.D.3, The DRAG scheme | https://arxiv.org/abs/1904.06560 |
| superconducting | ibm-course-practice | Running quantum circuits: Hardware, IBM quantum processors | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#hardware-ibm-quantum-processors |
| superconducting | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| superconducting | kjaergaard-2020-superconducting | Section 2, The hardware of superconducting qubits | https://arxiv.org/abs/1905.13641 |
| josephson-junction | martinis-2004-junctions | Section 2, the nonlinear Josephson inductance | https://arxiv.org/pdf/cond-mat/0402415v1#page=4 |
| josephson-junction | willsch-2024-harmonics | Full paper: how far a real junction is from sin δ | https://arxiv.org/abs/2302.09192v3 |
| josephson-junction | schirber-2025-nobel | The 2025 Nobel Prize work, in plain words | https://physics.aps.org/articles/pdf/10.1103/Physics.18.170#page=1 |
| transmon | koch-2007-transmon | Section II, how the transmon works | https://arxiv.org/pdf/cond-mat/0703002v2#page=3 |
| transmon | krantz-2019-guide | Section II.A, From quantum harmonic oscillator to the transmon | https://arxiv.org/pdf/1904.06560v5#page=3 |
| transmon | blais-2021-cqed | Section II.D, The transmon artificial atom | https://arxiv.org/pdf/2005.12667v1#page=9 |
| fluxonium | manucharyan-2009-fluxonium | Introduction: why this circuit, first device (preprint v2) | https://arxiv.org/pdf/0906.0831v2#page=1 |
| fluxonium | somoroff-2023-coherence | The millisecond device (preprint v1) | https://arxiv.org/pdf/2103.08578v1#page=1 |
| fluxonium | azar-2026-fluxonium | Table I: eight qubits and their lifetimes (preprint v2) | https://arxiv.org/pdf/2603.23636v2#page=3 |
| circuit-qed | blais-2021-cqed | Section VI, Qubit-resonator coupling regimes (preprint v1) | https://arxiv.org/pdf/2005.12667v1#page=36 |
| circuit-qed | koch-2007-transmon | The transmon in a resonator: dispersive shift (preprint v2) | https://arxiv.org/pdf/cond-mat/0703002v2#page=9 |
| circuit-qed | wallraff-2004-cqed | The two peaks seen at resonance (preprint v1) | https://arxiv.org/pdf/cond-mat/0407325v1#page=6 |
| cryogenics | krinner-2019-cryogenic | Sources of heat and the cooling power of each floor | https://arxiv.org/pdf/1806.07862v1#page=4 |
| cryogenics | dandrea-2019-cryoac | Section 5.2, how dilution cooling works (a PhD thesis) | https://arxiv.org/pdf/1904.03307v1#page=95 |
| cryogenics | kjaergaard-2020-superconducting | Why the chip is kept cold | https://arxiv.org/pdf/1905.13641v3#page=4 |
| control-electronics | krinner-2019-cryogenic | Section 3, the cryogenic setup, with the wiring | https://arxiv.org/pdf/1806.07862v1#page=11 |
| control-electronics | reilly-2019-interface | Section V, challenges at the quantum-classical interface | https://arxiv.org/pdf/1912.05114v1#page=2 |
| control-electronics | underwood-2024-cryocmos | Section 1, Introduction | https://arxiv.org/pdf/2302.11538v1#page=2 |
| trapped-ions | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| trapped-ions | bruzewicz-2019-ions | Section I.A, Trapped ions for quantum computing | https://arxiv.org/abs/1904.04178 |
| trapped-ions | linke-2017-architectures | Full paper: ions vs superconducting links | https://arxiv.org/abs/1702.01852 |
| qccd | kielpinski-2002-qccd | The three-page proposal | https://tf.nist.gov/general/pdf/1566.pdf |
| qccd | pino-2021-qccd | Page 8: the table of move and cooling times | https://arxiv.org/pdf/2003.01293v4#page=8 |
| qccd | moses-2023-racetrack | Page 5: where the time goes on a 32-qubit ring | https://arxiv.org/pdf/2305.03828v2#page=5 |
| neutral-atoms | henriet-2020-neutral | Section 2.1, Operating an atomic qubit register | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=4 |
| neutral-atoms | saffman-2010-rydberg | Section I, Introduction | https://arxiv.org/abs/0909.4777 |
| neutral-atoms | manetsch-2024-tweezer | Abstract, large-scale array and scope of demonstrated control | https://arxiv.org/abs/2403.12021 |
| rydberg | saffman-2010-rydberg | Section III.B, Two-atom blockade gate | https://arxiv.org/pdf/0909.4777v3#page=13 |
| rydberg | henriet-2020-neutral | Section 2.2, Quantum processing with atomic qubits | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=7 |
| atom-arrays | henriet-2020-neutral | Section 2.1.1, Register loading | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=5 |
| atom-arrays | bluvstein-2022-transport | Full paper: moving entangled atoms | https://arxiv.org/abs/2112.03923 |
| atom-arrays | chiu-2025-continuous | Full paper: reloading a large array while it runs | https://arxiv.org/abs/2506.20660 |
| photonic | obrien-2007-optical | Full paper: optical quantum computing | https://arxiv.org/abs/0803.1554 |
| photonic | slussarenko-2019-photonic | Section I.A, Optical quantum computing | https://arxiv.org/abs/1907.06331 |
| photonic | knill-2001-linear | Full paper: optical computing with auxiliary photons, measurement and feedback | https://arxiv.org/abs/quant-ph/0006088 |
| photon-hardware | slussarenko-2019-photonic | Section II, Photon technology | https://arxiv.org/abs/1907.06331 |
| photon-hardware | ding-2025-source | Full paper: a single-photon source and how its efficiency is counted | https://arxiv.org/abs/2311.08347v2 |
| photon-hardware | psiquantum-2025-platform | Full paper: sources, detectors and loss measured on chips | https://arxiv.org/abs/2404.17570v1 |
| linear-optics | kok-2007-loqc | Section II, A new paradigm for optical quantum computing (KLM) | https://arxiv.org/abs/quant-ph/0512071 |
| linear-optics | knill-2001-linear | Full paper: KLM scheme | https://arxiv.org/abs/quant-ph/0006088 |
| linear-optics | obrien-2007-optical | Full paper: optical quantum computing | https://arxiv.org/abs/0803.1554 |
| spin-qubits | harvey-2022-spin | Section III.A, Single-Spin Qubits | https://arxiv.org/abs/2204.04261 |
| spin-qubits | ling-2016-up3 | Section 8.3, Electron Spin | https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin |
| spin-qubits | burkard-2023-spin | Section II, Basics of spin qubits | https://arxiv.org/abs/2112.08863 |
| silicon-fab | george-2024-cmos | Full paper: qubits from a 300 mm line | https://arxiv.org/abs/2410.16583 |
| anyons | nayak-2008-anyons | Section II.A.1, Non-Abelian braiding statistics | https://arxiv.org/pdf/0707.1889v2#page=3 |
| anyons | nayak-2008-anyons | Section IV, Quantum computing with anyons | https://arxiv.org/abs/0707.1889 |
| anyons | kitaev-2003-anyons | Full paper: computing by anyons | https://arxiv.org/abs/quant-ph/9707021 |
| topological | mq-2025-roadmap | Section I: the plan in four device steps | https://arxiv.org/pdf/2502.12252v3#page=1 |
| topological | legg-2025-parity-comment | Page 1: the objections to the 2025 paper | https://arxiv.org/pdf/2503.08944v1#page=1 |
| topological | mq-2025-response | Pages 1-2: the company's point-by-point reply | https://arxiv.org/pdf/2504.13240v1#page=1 |
| cat-qubits | mirrahimi-2014-cat | Full paper: cat qubits | https://arxiv.org/abs/1312.2017 |
| cat-qubits | kjaergaard-2020-superconducting | Section 2.4, Bosonic encoded qubits | https://arxiv.org/abs/1905.13641 |
| cat-qubits | blais-2021-cqed | Section VII.C, Encoding a qubit in an oscillator | https://arxiv.org/abs/2005.12667 |
| annealing | aaronson-2018-notes | Section 26.2, D-Wave quantum annealing | https://www.scottaaronson.com/qclec.pdf#page=231 |
| annealing | preskill-nisq | Section 6.3, Quantum annealing | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=8 |
| annealing | hauke-2020-annealing | Full review: transverse-field annealing and implementations | https://arxiv.org/abs/1903.06559 |
| nmr | vandersypen-2001-shor | Full paper: factoring 15 with NMR | https://arxiv.org/abs/quant-ph/0112176 |
| nmr | jones-2011-nmr | Section 4.2, Pseudo-pure states and entanglement | https://arxiv.org/abs/1011.1382 |
| nmr | braunstein-1999-separability | Full paper: which very noisy states are separable | https://arxiv.org/abs/quant-ph/9811018 |
| modality-compare | kjaergaard-2020-superconducting | Superconducting circuits and their cold stage | https://arxiv.org/pdf/1905.13641v3#page=4 |
| modality-compare | bruzewicz-2019-ions | What trapped ions do well and badly | https://arxiv.org/pdf/1904.04178v1#page=3 |
| modality-compare | henriet-2020-neutral | Building a register of neutral atoms | https://arxiv.org/pdf/2006.12326v2#page=5 |
| quantum-volume | cross-2019-volume | Full paper: quantum volume | https://arxiv.org/abs/1811.12926 |
| quantum-volume | wack-2021-clops | Section III.B, Quantum volume | https://arxiv.org/abs/2110.14108 |
| quantum-volume | baldwin-2022-volume | Section 6, the newer pass rule | https://arxiv.org/pdf/2110.14808v3#page=18 |
| system-metrics | wack-2021-clops | Section III, how the speed score is run | https://arxiv.org/pdf/2110.14108v2#page=4 |
| system-metrics | mckay-2023-layer | Layer fidelity and error per layered gate | https://arxiv.org/pdf/2311.05933v1#page=2 |
| system-metrics | proctor-2024-benchmarking | What benchmarks can and cannot tell | https://arxiv.org/pdf/2407.08828v2#page=3 |
| scaling | bravyi-2022-future | Section III.D, Modularity (preprint v2) | https://arxiv.org/pdf/2209.06841v2#page=10 |
| scaling | hertzberg-2021-lasiq | Frequency spread and chip yield (preprint v4) | https://arxiv.org/pdf/2009.00781v4#page=6 |
| scaling | klimov-2024-snake | Section X, Runtime scalability (preprint v3) | https://arxiv.org/pdf/2308.02321v3#page=7 |
| modularity | monroe-2014-modular | A modular ion machine joined by photons (PDF p. 1) | https://arxiv.org/pdf/1208.0391v2#page=1 |
| modularity | ramette-2024-noisy-links | How noisy a seam between code patches may be (PDF p. 1) | https://arxiv.org/pdf/2302.01296v1#page=1 |
| modularity | bravyi-2022-future | Types of modularity, a plan (PDF p. 10) | https://arxiv.org/pdf/2209.06841v2#page=10 |
| nisq | preskill-nisq | Section 4, The NISQ era unfolds | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=4 |
| nisq | hagar-2024-quantcomp | Section 4, Realisations | https://plato.stanford.edu/entries/qt-quantcomp/#Real |
| nisq | google-2024-threshold | Full paper: below-threshold memory, not a universal protected computer | https://arxiv.org/abs/2408.13687 |
| error-mitigation | ibm-course-useqc | Quantum computing context: Error correction versus error mitigation | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#error-correction-versus-error-mitigation |
| error-mitigation | ibm-course-toolsadvantage | Error mitigation: Overview of error mitigation techniques | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#overview-of-error-mitigation-techniques |
| error-mitigation | cai-2023-mitigation | Section II.A, Concepts and terminology | https://arxiv.org/abs/2210.00921 |
| classical-codes | hamming-1950-codes | Sections 3 and 5, single-error correction and distance | https://archive.org/download/bstj29-2-147/bstj29-2-147_text.pdf#page=4 |
| classical-codes | dewolf-notes | Section 21.2, Classical error-correction | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=195 |
| classical-codes | aaronson-2018-notes | Section 27.1, Classical error correction | https://www.scottaaronson.com/qclec.pdf#page=235 |
| error-correction | aaronson-2018-notes | Section 27.2, Quantum error correction | https://www.scottaaronson.com/qclec.pdf#page=238 |
| error-correction | dewolf-notes | Section 21.4, Quantum error-correcting codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=197 |
| error-correction | gottesman-2009-intro | Section 1, The need for error correction | https://arxiv.org/abs/0904.2557 |
| physical-vs-logical | dewolf-notes | Section 21.4, Quantum error-correcting codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=197 |
| physical-vs-logical | ibm-course-business | Quantum technology: Error correction | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/quantum-technology#error-correction |
| repetition-code | watrous-2025-understanding | Repetition codes: Encoding qubits | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#encoding-qubits |
| repetition-code | watrous-2025-understanding | Modified repetition code for phase-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#modified-repetition-code-for-phase-flip-errors |
| repetition-code | ibm-course-toolsadvantage | Error correction II: 1.2 The three-qubit repetition code | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#12-a-worked-example-the-three-qubit-repetition-code |
| syndrome | watrous-2025-understanding | Repetition code revisited: Syndromes | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#syndromes |
| syndrome | watrous-2025-understanding | Repetition codes: Bit-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors |
| syndrome | gottesman-2009-intro | Section 2.1, The nine-qubit code | https://arxiv.org/abs/0904.2557 |
| code-distance | watrous-2025-understanding | Stabilizer codes: Distance of a stabilizer code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#distance-of-a-stabilizer-code |
| code-distance | gottesman-2009-intro | Section 2.2, General properties of QEC codes | https://arxiv.org/abs/0904.2557 |
| code-distance | watrous-2025-understanding | Stabilizer codes: 5-qubit code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#5-qubit-code |
| error-discretization | watrous-2025-understanding | Discretization of errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/discretization-of-errors |
| error-discretization | knill-1997-qec | Theorem 3.2, necessary and sufficient recovery conditions (Eqs. 19–20) | https://arxiv.org/abs/quant-ph/9604034 |
| error-discretization | gottesman-2009-intro | Section 2.2, General properties of QEC codes | https://arxiv.org/abs/0904.2557 |
| shor-code | watrous-2025-understanding | The 9-qubit Shor code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/shor-code |
| shor-code | aaronson-2018-notes | Section 27.2.1, The Shor 9-qubit code | https://www.scottaaronson.com/qclec.pdf#page=242 |
| steane-code | watrous-2025-understanding | Stabilizer codes: 7-qubit Steane code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#7-qubit-steane-code |
| steane-code | watrous-2025-understanding | CSS codes: The [7,4,3] Hamming code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/quantum-code-constructions/css-codes#example-the-743-hamming-code |
| steane-code | eczoo | Steane code: Description | https://errorcorrectionzoo.org/c/steane#description |
| stabilizers | watrous-2025-understanding | Stabilizer codes: Definition | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#definition-of-stabilizer-codes |
| stabilizers | gottesman-2009-intro | Section 2.3, Stabilizer codes | https://arxiv.org/abs/0904.2557 |
| stabilizers | aaronson-2018-notes | Section 28.2, Stabilizer codes | https://www.scottaaronson.com/qclec.pdf#page=257 |
| five-qubit-code | watrous-2025-understanding | Stabilizer codes: 5-qubit code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#5-qubit-code |
| five-qubit-code | eczoo | Five-qubit perfect code: Description | https://errorcorrectionzoo.org/c/stab_5_1_3#description |
| five-qubit-code | gottesman-2009-intro | Section 3.1, Some other important codes | https://arxiv.org/abs/0904.2557 |
| css-codes | watrous-2025-understanding | CSS codes: Definition | https://arxiv.org/pdf/2507.11536v1#page=443 |
| css-codes | eczoo | Qubit CSS code: Description | https://errorcorrectionzoo.org/c/qubit_css#description |
| css-codes | gottesman-2009-intro | Section 3.1, Some other important codes | https://arxiv.org/abs/0904.2557 |
| subsystem-codes | eczoo | Bacon-Shor code: Description | https://errorcorrectionzoo.org/c/bacon_shor#description |
| subsystem-codes | terhal-2015-qec | Section II.C, Subsystem stabilizer codes | https://arxiv.org/abs/1302.3428 |
| subsystem-codes | bacon-2006-subsystem | Full paper: Bacon-Shor code | https://arxiv.org/abs/quant-ph/0506023 |
| surface-code | watrous-2025-understanding | Other code families: Surface codes | https://arxiv.org/pdf/2507.11536v1#page=465 |
| surface-code | fowler-2012-surface | Sections III and VII, error detection and Figure 4 | https://arxiv.org/abs/1208.0928 |
| surface-code | bravyi-1998-lattice | Full paper: local checks and boundaries | https://arxiv.org/abs/quant-ph/9811052 |
| toric-code | kitaev-2003-anyons | Toric codes, pages 2 to 6 | https://arxiv.org/pdf/quant-ph/9707021v1#page=2 |
| toric-code | dennis-2002-memory | Section III.A, Toric codes | https://arxiv.org/abs/quant-ph/0110143 |
| toric-code | alicki-2009-thermalization | Why heat defeats it, abstract | https://arxiv.org/pdf/0810.4584v1#page=1 |
| repeated-rounds | dennis-2002-memory | Section III.C, Fault-tolerant recovery | https://arxiv.org/abs/quant-ph/0110143 |
| repeated-rounds | fowler-2012-surface | Section V, Single qubit errors | https://arxiv.org/pdf/1208.0928v2#page=7 |
| decoders | higgott-2023-blossom | Fast matching, and what matching does | https://arxiv.org/pdf/2303.15933v2#page=1 |
| decoders | delfosse-2021-unionfind | The union-find algorithm | https://arxiv.org/pdf/1709.06218v3#page=3 |
| decoders | roffe-2020-bposd | The steps of ordered statistics decoding | https://arxiv.org/pdf/2005.07016v2#page=7 |
| real-time-decoding | terhal-2015-qec | The backlog argument | https://arxiv.org/pdf/1302.3428v7#page=23 |
| real-time-decoding | google-2024-threshold | Section V, Real-time decoding | https://arxiv.org/pdf/2408.13687v1#page=5 |
| real-time-decoding | ibm-course-toolsadvantage | Error correction II: 5.1 The decoder as the classical half of QEC | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#51-the-decoder-as-the-classical-half-of-qec |
| threshold | watrous-2025-understanding | Threshold theorem | https://arxiv.org/pdf/2507.11536v1#page=486 |
| threshold | dewolf-notes | Section 21.6, Concatenated codes and the threshold theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=200 |
| threshold | gottesman-2009-intro | Section 5, Fault-tolerant circuits and the threshold theorem | https://arxiv.org/abs/0904.2557 |
| concatenated-codes | dewolf-notes | Section 21.6, Concatenated codes and the threshold theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=200 |
| concatenated-codes | gottesman-2009-intro | Section 5.2, Level reduction | https://arxiv.org/abs/0904.2557 |
| concatenated-codes | eczoo | Concatenated code: Description | https://errorcorrectionzoo.org/c/concatenated#description |
| fault-tolerance | watrous-2025-understanding | Approach to fault tolerance: Fault-tolerant circuit implementations | https://arxiv.org/pdf/2507.11536v1#page=474 |
| fault-tolerance | gottesman-2009-intro | Section 4.2, Definition of fault tolerance | https://arxiv.org/abs/0904.2557 |
| fault-tolerance | chao-2018-flag | Full paper: flag qubits | https://arxiv.org/abs/1705.02329 |
| transversal-gates | watrous-2025-understanding | Controlling error propagation: Transversal gate implementations | https://arxiv.org/pdf/2507.11536v1#page=477 |
| transversal-gates | gottesman-2009-intro | Section 4.3, Transversal gates | https://arxiv.org/abs/0904.2557 |
| transversal-gates | eastin-2009-transversal | Full paper: Eastin-Knill theorem | https://arxiv.org/abs/0811.4262 |
| lattice-surgery | litinski-2019-game | Full paper: A game of surface codes | https://quantum-journal.org/papers/q-2019-03-05-128/pdf/ |
| lattice-surgery | horsman-2012-surgery | Full paper: lattice surgery | https://arxiv.org/abs/1111.4022 |
| lattice-surgery | terhal-2015-qec | Section III.B.3, CNOT gate via lattice surgery | https://arxiv.org/abs/1302.3428 |
| magic-states | watrous-2025-understanding | Controlling error propagation: Magic states | https://arxiv.org/pdf/2507.11536v1#page=481 |
| magic-states | gottesman-2009-intro | Section 4.5, Gate teleportation and universal fault-tolerant quantum computation | https://arxiv.org/pdf/0904.2557v1#page=30 |
| magic-states | bravyi-2005-magic | Full paper: magic state distillation | https://arxiv.org/abs/quant-ph/0403025 |
| color-codes | watrous-2025-understanding | Other code families: Color codes | https://arxiv.org/pdf/2507.11536v1#page=466 |
| color-codes | eczoo | Color code: Description | https://errorcorrectionzoo.org/c/color#description |
| color-codes | bombin-2006-color | Full paper: color codes | https://arxiv.org/abs/quant-ph/0605138 |
| qldpc | panteleev-2022-good | Full paper: asymptotically good qLDPC codes | https://arxiv.org/abs/2111.03654 |
| qldpc | breuckmann-2021-ldpc | Full paper: qLDPC review | https://arxiv.org/abs/2103.06309 |
| qldpc | bravyi-2024-gross | Full paper: the gross code | https://arxiv.org/abs/2308.07915 |
| floquet-codes | hastings-2021-floquet | The honeycomb code, defined | https://arxiv.org/pdf/2107.02194v2#page=2 |
| floquet-codes | hastings-2021-floquet | Why the order of the checks matters | https://arxiv.org/pdf/2107.02194v2#page=5 |
| floquet-codes | gidney-2021-honeycomb | Simulated thresholds beside the surface code | https://arxiv.org/pdf/2108.10457v2#page=1 |
| biased-noise | bonillaataides-2021-xzzx | The XZZX code and biased noise | https://arxiv.org/pdf/2009.07851v3#page=1 |
| biased-noise | guillaud-2019-cat | A repetition code on cat qubits | https://arxiv.org/pdf/1904.09474v4#page=1 |
| biased-noise | darmawan-2021-kerrcat | Thresholds when every gate is noisy | https://arxiv.org/pdf/2104.09539v2#page=9 |
| erasure | wu-2022-erasure | Full paper: erasure conversion | https://arxiv.org/abs/2201.03540 |
| erasure | kubica-2023-erasure | Full paper: erasure qubits | https://arxiv.org/abs/2208.05461 |
| bosonic-codes | michael-2016-binomial | Binomial codes and the losses they correct | https://arxiv.org/pdf/1602.00008v3#page=1 |
| bosonic-codes | gottesman-2001-gkp | The grid code and which shifts it corrects | https://arxiv.org/pdf/quant-ph/0008040v3#page=5 |
| bosonic-codes | sivak-2022-breakeven | A grid code experiment beyond break-even | https://arxiv.org/pdf/2211.09116v1#page=5 |
| correlated-errors | mcewen-2021-cosmic | Full paper: cosmic-ray error bursts | https://arxiv.org/abs/2104.05219 |
| correlated-errors | google-2024-threshold | Section IV, Probing the ultra-low error regime | https://arxiv.org/abs/2408.13687 |
| correlated-errors | kurilovich-2026-bursts | Full paper: bursts after gap engineering | https://arxiv.org/abs/2506.18228 |
| logical-qubits | google-2024-threshold | Section II, A surface code memory below threshold | https://arxiv.org/abs/2408.13687 |
| logical-qubits | bluvstein-2023-logical | Full paper: 48 logical qubits on atoms | https://arxiv.org/abs/2312.03982 |
| logical-qubits | lavasani-2026-color | Abstract: below-threshold color code results, October 2026 preprint | https://arxiv.org/abs/2610.24077 |
| resource-estimation | gidney-2021-rsa | Full paper: RSA-2048 with 20 million qubits | https://quantum-journal.org/papers/q-2021-04-15-433/pdf/ |
| resource-estimation | gidney-2025-million | Full paper: under a million qubits | https://arxiv.org/abs/2505.15917 |
| resource-estimation | beverland-2022-estimation | Table IV, what each task needs | https://arxiv.org/pdf/2211.07629v1#page=18 |
| ftqc-architecture | litinski-2019-game | Section 4: putting the parts together, with numbers | https://arxiv.org/pdf/1808.02892v3#page=16 |
| ftqc-architecture | yoder-2025-gross | Section 1.2: a modular design with qLDPC codes (preprint) | https://arxiv.org/pdf/2506.03094v1#page=5 |
| ftqc-architecture | ibm-course-toolsadvantage | Error correction II: 5.3 Modular architecture | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#53-modular-architecture-connectivity-couplers-and-chip-lineage |
| error-suppression | cywinski-2008-filter | Sections III and IV: Gaussian dephasing and filter functions | https://arxiv.org/abs/0712.2225 |
| error-suppression | krantz-2019-guide | Section III.E.3, Dynamical error suppression | https://arxiv.org/abs/1904.06560 |
| error-suppression | viola-1999-decoupling | Full paper: dynamical decoupling | https://arxiv.org/abs/quant-ph/9809071 |
| zne | li-2017-zne | Full paper: early zero-noise extrapolation | https://arxiv.org/abs/1611.09301 |
| zne | cai-2023-mitigation | Section III.A, Zero-noise extrapolation | https://arxiv.org/pdf/2210.00921v3#page=6 |
| zne | temme-2017-mitigation | Deferred approach to the limit | https://arxiv.org/pdf/1612.02058v3#page=2 |
| pec | endo-2018-practical | Full paper: learned noise and PEC | https://arxiv.org/abs/1712.09271 |
| pec | cai-2023-mitigation | Section III.B, Probabilistic error cancellation | https://arxiv.org/abs/2210.00921 |
| pec | vandenberg-2023-pec | Full paper: PEC with learned noise | https://arxiv.org/abs/2201.09866 |
| readout-mitigation | ibm-course-toolsadvantage | Error mitigation: M3 | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#m3 |
| readout-mitigation | cai-2023-mitigation | Section III.C, Measurement error mitigation | https://arxiv.org/pdf/2210.00921v3#page=9 |
| readout-mitigation | bravyi-2021-mitigation | Section II, Unbiased error mitigation | https://arxiv.org/pdf/2006.14044v2#page=2 |
| twirling | dankert-2009-twirl | Full paper: unitary designs and twirling | https://arxiv.org/abs/quant-ph/0606161 |
| twirling | wallman-2016-twirling | Full paper: randomized compiling | https://arxiv.org/abs/1512.01098 |
| twirling | hashim-2021-rc | Full paper: randomized compiling on a superconducting processor | https://arxiv.org/abs/2010.00215 |
| mitigation-zoo | cai-2023-mitigation | Section III.D, Symmetry constraints | https://arxiv.org/abs/2210.00921 |
| mitigation-zoo | huggins-2021-virtual | Full paper: virtual distillation | https://arxiv.org/abs/2011.07064 |
| mitigation-zoo | czarnik-2021-cdr | Full paper: Clifford data regression | https://quantum-journal.org/papers/q-2021-11-26-592/pdf/ |
| mitigation-limits | takagi-2022-limits | Theorem 3 | https://arxiv.org/pdf/2109.04457v5#page=6 |
| mitigation-limits | quek-2024-limits | Theorem 1 | https://arxiv.org/pdf/2210.11505v3#page=3 |
| mitigation-limits | cai-2023-mitigation | Section II.D, Exponential scaling of the sampling overhead | https://arxiv.org/abs/2210.00921 |
| ft-algorithm-demos | bluvstein-2023-logical | Full paper: algorithms on 48 logical qubits | https://arxiv.org/abs/2312.03982 |
| ft-algorithm-demos | perlin-2026-ft | Abstract: QAOA and HHL on up to 12 logical qubits, near break-even (Phys. Rev. X 2026) | https://arxiv.org/abs/2603.04584 |
| ft-algorithm-demos | he-2025-iceberg | Abstract: QAOA with the Iceberg error-detection code on up to 20 logical qubits | https://arxiv.org/abs/2409.12104 |
| software-stack | ibm-course-practice | Running quantum circuits: Software, Qiskit and IBM Quantum Compute Service | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#software-qiskit-and-ibm-quantum-compute-service |
| software-stack | ibm-course-useqc | Quantum computing context: Quantum computing components | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#quantum-computing-components |
| software-stack | javadiabhari-2024-qiskit | Full paper: Qiskit design and layers | https://arxiv.org/abs/2405.08810 |
| hello-quantum | ibm-course-useqc | Build and run your first quantum program | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/build-and-run-your-first-quantum-program#create-and-run-a-quantum-program-using-qiskit |
| hello-quantum | qiskit-docs | Run your first circuit on hardware | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/hello-world |
| hello-quantum | cirq-docs | Hello Qubit | https://quantumai.google/cirq/start/start |
| qiskit | qiskit-docs | Introduction to primitives | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives |
| qiskit | javadiabhari-2024-qiskit | Figure 1, the software stack | https://arxiv.org/pdf/2405.08810v3#page=2 |
| qiskit | qiskit-docs | Qiskit SDK 2.0 release notes | https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0 |
| cirq | cirq-docs | Circuits and moments | https://quantumai.google/cirq/build/circuits |
| cirq | cirq-docs | Hardware devices | https://quantumai.google/cirq/hardware/devices |
| cirq | qsim-docs | qsim overview | https://quantumai.google/qsim/overview |
| pennylane | pennylane-source-0-45-1 | The parameter-shift option of a QNode | https://github.com/PennyLaneAI/pennylane/blob/v0.45.1/pennylane/workflow/qnode.py#L254 |
| pennylane | pennylane-docs | Gradients and training | https://docs.pennylane.ai/en/stable/introduction/interfaces.html |
| pennylane | bergholm-2018-pennylane | The paper: what PennyLane is for | https://arxiv.org/pdf/1811.04968v4#page=1 |
| qsharp | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| qsharp | svore-2018-qsharp | The paper on the design of Q# | https://arxiv.org/pdf/1803.00652v1#page=1 |
| qsharp | azure-estimator-docs | Introduction to the resource estimator | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation |
| tket | sivarajah-2020-tket | Full paper: tket compiler | https://arxiv.org/abs/2003.10611 |
| tket | tket-docs | User guide: Compilation | https://docs.quantinuum.com/tket/user-guide/manual/manual_compiler.html#compilation |
| sdk-zoo | killoran-2019-strawberry | Section 1, what Strawberry Fields is | https://quantum-journal.org/papers/q-2019-03-11-129/pdf/#page=1 |
| sdk-zoo | dwave-qubo-docs | QUBOs and Ising models | https://docs.dwavequantum.com/en/latest/quantum_research/qubo_ising.html |
| sdk-zoo | smith-2016-quil | The paper that introduces Quil | https://arxiv.org/pdf/1608.03355v2#page=1 |
| quantum-languages | green-2013-quipper | Full paper: Quipper | https://arxiv.org/abs/1304.3390 |
| quantum-languages | bichsel-2020-silq | Sections 1 and 2: why automatic uncomputation | https://files.sri.inf.ethz.ch/website/papers/pldi20-silq.pdf#page=1 |
| quantum-languages | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| cuda-q | cuda-q-docs-0-17 | What is a CUDA-Q kernel? | https://nvidia.github.io/cuda-quantum/0.17.0/using/basics/kernel_intro.html |
| cuda-q | cuda-q-docs-0-17 | Backends | https://nvidia.github.io/cuda-quantum/0.17.0/using/backends/backends.html |
| openqasm | cross-2022-openqasm | Section 3, comparison to OpenQASM 2 (PDF p. 8) | https://arxiv.org/pdf/2104.14722v2#page=8 |
| openqasm | openqasm-31-spec | Gates: applying, defining and the built-in gates | https://openqasm.com/versions/3.1/language/gates.html |
| openqasm | cross-2017-openqasm | Section 3, example programs in OpenQASM 2 (PDF p. 10) | https://arxiv.org/pdf/1707.03429v2#page=10 |
| qir | qdk-docs | Quantum Intermediate Representation | https://learn.microsoft.com/en-us/azure/quantum/concepts-qir |
| qir | mccaskey-2021-mlir | Full paper: MLIR dialect for quantum | https://arxiv.org/abs/2101.11365 |
| qir | qir-spec | Base Profile, at the commit this lesson was read against | https://github.com/qir-alliance/qir-spec/blob/b1dd5bef0c4e0a6b987c86e67291ca9848b2ae7c/specification/profiles/Base_Profile.md |
| braket | aws-braket-ahs | Hello AHS: the neutral-atom simulator | https://docs.aws.amazon.com/braket/latest/developerguide/braket-get-started-hello-ahs.html |
| braket | aws-braket-local | Local simulators | https://docs.aws.amazon.com/braket/latest/developerguide/braket-send-to-local-simulator.html |
| braket | aws-braket-devices | Supported devices | https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html |
| simulators | ibm-course-business | How to become quantum ready: Simulators | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/how-to-become-quantum-ready#simulators |
| simulators | preskill-nisq | Section 4.1, The 50-qubit barrier | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=4 |
| simulators | deraedt-2019-simulator | Full paper: massively parallel simulator | https://arxiv.org/abs/1805.04708 |
| statevector-sim | deraedt-2019-simulator | How the list is updated, gate by gate | https://arxiv.org/pdf/1805.04708v2#page=3 |
| statevector-sim | haner-2017-45qubit | Fusing gates and scheduling them | https://arxiv.org/pdf/1704.01127v2#page=3 |
| statevector-sim | qiskit-aer-simulator | Methods, precision and fusion settings | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html |
| density-matrix-sim | qiskit-docs | Build noise models | https://quantum.cloud.ibm.com/docs/en/qiskit/build-noise-models |
| density-matrix-sim | cirq-docs | Noisy simulation | https://quantumai.google/cirq/simulate/noisy_simulation |
| density-matrix-sim | johansson-2013-qutip | Full paper: QuTiP | https://arxiv.org/abs/1211.6518 |
| stabilizer-sim | gidney-2021-stim | How Stim tracks errors as frames | https://quantum-journal.org/papers/q-2021-07-06-497/pdf/#page=8 |
| stabilizer-sim | aaronson-2004-stabilizer | The tableau method | https://arxiv.org/pdf/quant-ph/0406196v5#page=4 |
| stabilizer-sim | aaronson-2018-notes | Section 28.1, The Gottesman-Knill theorem | https://www.scottaaronson.com/qclec.pdf#page=253 |
| tensor-network-sim | vidal-2003-simulation | Matrix product states and gate costs | https://arxiv.org/pdf/quant-ph/0301063v2#page=2 |
| tensor-network-sim | markov-2008-tensor | Contraction cost and circuit shape | https://arxiv.org/pdf/quant-ph/0511069v7#page=1 |
| tensor-network-sim | tindall-2024-kicked | A network shaped like the chip | https://arxiv.org/pdf/2306.14887v3#page=3 |
| gpu-sim | qsim-docs | Choosing hardware for your qsim simulation | https://quantumai.google/qsim/choose_hw |
| gpu-sim | cuquantum-docs | cuStateVec, the state vector library | https://docs.nvidia.com/cuda/cuquantum/latest/custatevec/index.html |
| gpu-sim | haner-2017-45qubit | How one list is split over many nodes | https://arxiv.org/pdf/1704.01127v2#page=5 |
| open-systems-sim | lambert-2026-qutip5 | Section 3.2.3: solving the Lindblad equation | https://arxiv.org/pdf/2412.04705v2#page=15 |
| open-systems-sim | lambert-2026-qutip5 | Section 3.2.7: random jump runs | https://arxiv.org/pdf/2412.04705v2#page=24 |
| gate-synthesis | giles-2012-exact | Theorem 1, which matrices Clifford+T builds exactly (PDF p. 1) | https://arxiv.org/pdf/1212.0506v3#page=1 |
| gate-synthesis | ross-2014-synthesis | Section 1, approximating a turn about Z with Clifford+T (PDF p. 1) | https://arxiv.org/pdf/1403.2975v3#page=1 |
| gate-synthesis | dawson-2005-solovay | Sections 1 to 3, the Solovay-Kitaev algorithm (PDF p. 1) | https://arxiv.org/pdf/quant-ph/0505030v2#page=1 |
| circuit-optimization | ibm-course-utilityscale | Quantum circuit optimization: 2. Circuit optimization matters | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/quantum-circuit-optimization#2-circuit-optimization-matters |
| circuit-optimization | nam-2018-optimization | Section 4.4, cancelling gates with commutation rules | https://arxiv.org/pdf/1710.07345v2#page=13 |
| circuit-optimization | vandewetering-amy-2023-hard | Theorem 5, counting CNOTs is NP-hard (preprint) | https://arxiv.org/pdf/2310.05958v3#page=3 |
| pulse-control | alexander-2020-pulse | Section II, the pulse programming model | https://arxiv.org/pdf/2004.06755v1#page=2 |
| pulse-control | motzoi-2009-drag | The three-level model, the gate error and DRAG | https://arxiv.org/pdf/0901.0534v3#page=2 |
| pulse-control | ibm-pulse-migration | What replaced pulse access, and what did not | https://quantum.cloud.ibm.com/docs/en/guides/pulse-migration |
| optimal-control | machnes-2011-control | GRAPE and other search methods in one framework | https://arxiv.org/pdf/1011.4874v2#page=2 |
| optimal-control | glaser-2015-control | Roadmap: what optimal control is for | https://arxiv.org/pdf/1508.00442v1#page=4 |
| optimal-control | werninghaus-2021-control | A search run on a real qubit, and what it gained | https://arxiv.org/pdf/2003.05952v1#page=3 |
| circuit-cutting | mitarai-2021-cutting | The six choices that replace a gate | https://arxiv.org/pdf/1909.07534v2#page=3 |
| circuit-cutting | piveteau-2024-knitting | The lowest cost per gate, with and without messages | https://arxiv.org/pdf/2205.00016v2#page=10 |
| circuit-cutting | vazquez-2024-cutting | An experiment across long links | https://arxiv.org/pdf/2402.17833v2#page=3 |
| hybrid-loops | qiskit-docs | Introduction to primitives | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives |
| hybrid-loops | ibm-course-useqc | Your first quantum experiment: Experiment 2, Estimator | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/your-first-quantum-experiment#experiment-2-use-estimator-to-measure-the-energy |
| hybrid-loops | cerezo-2021-vqa | Full paper: variational algorithms review | https://arxiv.org/abs/2012.09265 |
| qubo | lucas-2014-ising | Full paper: Ising formulations | https://arxiv.org/abs/1302.5843 |
| qubo | dwave-embedding-intro | Minor embedding: chains and chain strength | https://docs.dwavequantum.com/en/latest/quantum_research/embedding_intro.html |
| qubo | dwave-models | Models: Ising and QUBO | https://docs.dwavequantum.com/en/latest/concepts/models.html |
| run-on-hardware | ibm-cloud-setup | Setting up an account and a key | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/cloud-setup |
| run-on-hardware | qiskit-docs | Reading the calibration data of a processor | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information |
| run-on-hardware | aws-braket-queue | When a task runs on Amazon Braket | https://docs.aws.amazon.com/braket/latest/developerguide/braket-task-when.html |
| mitigation-tools | larose-2022-mitiq | Full paper: Mitiq | https://quantum-journal.org/papers/q-2022-08-11-774/pdf/ |
| mitigation-tools | mitiq-docs | User guide | https://mitiq.readthedocs.io/en/stable/guide/guide.html |
| mitigation-tools | ibm-estimator-noise | Noise management with the Estimator, resilience levels | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-noise-management#resilience-level |
| qec-tools | pymatching-readme-v2-3 | Decoding Stim circuits | https://github.com/oscarhiggott/PyMatching/blob/v2.3.1/README.md#decoding-stim-circuits |
| qec-tools | gidney-2021-stim | Full paper: Stim | https://quantum-journal.org/papers/q-2021-07-06-497/pdf/ |
| qec-tools | higgott-2022-pymatching | Full paper: PyMatching | https://arxiv.org/abs/2105.13082 |
| resource-estimators | harrigan-2024-qualtran | Qualtran: from building blocks to physical cost models | https://arxiv.org/pdf/2409.04643v1#page=31 |
| resource-estimators | beverland-2022-estimation | The counting formulas | https://arxiv.org/pdf/2211.07629v1#page=29 |
| resource-estimators | microsoft-resource-estimator | What the Microsoft tool asks for and returns | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation |
| benchmark-tools | lubinski-2023-benchmarks | Sec. II: how the QED-C suite works (preprint v3) | https://arxiv.org/pdf/2110.03137v3#page=2 |
| benchmark-tools | tomesh-2022-supermarq | SupermarQ's six circuit features (preprint v3) | https://arxiv.org/pdf/2202.11045v3#page=4 |
| benchmark-tools | nation-2025-benchpress | Introduction: testing quantum software (preprint v2) | https://arxiv.org/pdf/2409.08844v2#page=1 |
| debugging | huang-2019-assertions | Statistical checks on quantum programs | https://arxiv.org/pdf/1905.09721v1#page=3 |
| debugging | zhao-2020-software | A survey of quantum software testing | https://arxiv.org/pdf/2007.07047v2#page=12 |
| hybrid-hpc | alexeev-2024-hpc | Job scheduling, real-time and near-time quantum nodes | https://arxiv.org/pdf/2312.09733v3#page=21 |
| hybrid-hpc | caldwell-2025-nvqlink | Section 1, Introduction | https://arxiv.org/pdf/2510.25213v1#page=2 |
| hybrid-hpc | robledo-moreno-2024-chemistry | Introduction | https://arxiv.org/pdf/2405.05068v3#page=1 |
| history | preskill-2021-forty | Section 1, Feynman and quantum computation (PDF p. 3) | https://arxiv.org/pdf/2106.10522v3#page=3 |
| history | manin-1999-computing | Appendix: the 1980 passage on quantum automata (PDF p. 25) | https://arxiv.org/pdf/quant-ph/9903008v1#page=25 |
| history | larose-2024-history | Section 2.2, the 2019 sampling experiment and its replies (PDF p. 3) | https://arxiv.org/pdf/2412.14703v3#page=3 |
| nobel-prizes | kva-2012-popular | Popular science background, the 2012 prize | https://www.kva.se/app/uploads/2012/10/globalassets-priser-nobel-2012-fysik-popfyen12.pdf#page=1 |
| nobel-prizes | kva-2022-popular | Popular science background, the 2022 prize | https://www.kva.se/app/uploads/2022/11/popfyen22.pdf#page=1 |
| nobel-prizes | kva-2025-popular | Popular science background, the 2025 prize | https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-popular-science-5.pdf#page=1 |
| cloud | devitt-2016-cloud | Section I, Introduction: the first cloud chips (PDF p. 1) | https://arxiv.org/pdf/1605.05709v4#page=1 |
| cloud | aws-braket-queue | When will my quantum task run? | https://docs.aws.amazon.com/braket/latest/developerguide/braket-task-when.html |
| cloud | ibm-fair-share | Fair-share scheduler | https://quantum.cloud.ibm.com/docs/en/guides/fair-share-scheduler |
| advantage | harrow-2017-supremacy | Full paper: quantum supremacy review | https://arxiv.org/abs/1809.07442 |
| advantage | larose-2024-history | Section 2.1, General remarks on quantum advantage | https://arxiv.org/abs/2412.14703 |
| advantage | preskill-2012-crossroads | Full paper: where "supremacy" was coined | https://arxiv.org/abs/1203.5813 |
| sycamore-2019 | larose-2024-history | Section 2.2, The first demonstration of quantum advantage | https://arxiv.org/abs/2412.14703 |
| sycamore-2019 | pednault-2019-sycamore | Full paper: IBM 2.5-day estimate | https://arxiv.org/abs/1910.09534 |
| ustc-advantage | larose-2024-history | Sections 2.3 and 2.4, the light and chip experiments | https://arxiv.org/abs/2412.14703 |
| sycamore-2019 | zhao-2024-leapfrogging | Full paper: a run that reached the chip's score faster | https://arxiv.org/abs/2406.18889 |
| ustc-advantage | gao-2025-zuchongzhi | Full paper: Zuchongzhi 3.0 | https://arxiv.org/abs/2412.11924 |
| ustc-advantage | oh-2024-gbs | Full paper: a classical method that uses photon loss | https://arxiv.org/abs/2306.03709 |
| utility-2023 | kim-2023-utility | Full paper: the 127-qubit experiment | https://www.nature.com/articles/s41586-023-06096-3.pdf |
| utility-2023 | tindall-2024-kicked | Full paper: the first tensor network reply (PDF p. 3) | https://arxiv.org/pdf/2306.14887v3#page=3 |
| utility-2023 | larose-2024-history | Section 2.8, the experiment and the classical replies (PDF p. 14) | https://arxiv.org/pdf/2412.14703v3#page=14 |
| willow-2024 | google-2024-threshold | Full paper: QEC below threshold | https://arxiv.org/abs/2408.13687 |
| willow-2024 | google-2024-willow-spec | Spec sheet, page 1: the two chips and their numbers | https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf#page=1 |
| willow-2024 | google-2024-willow-blog | Whole announcement: both results, in the maker's words | https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/ |
| annealing-claims | king-2025-beyond | Full paper: D-Wave beyond-classical claim | https://arxiv.org/abs/2403.00910 |
| annealing-claims | tindall-2025-dynamics | Full paper: tensor-network reply | https://arxiv.org/abs/2503.05693 |
| annealing-claims | king-2025-comment | Full comment: what D-Wave says the first reply left out | https://arxiv.org/abs/2504.06283v1 |
| verifiable-advantage | liu-2025-certified | Full paper: certified randomness on H2 | https://arxiv.org/abs/2503.20498 |
| verifiable-advantage | abanin-2025-echoes | Full paper: Quantum Echoes (OTOC) | https://arxiv.org/abs/2506.10191 |
| verifiable-advantage | wuttig-2026-otoc | Full preprint: classical replies to three echo experiments | https://arxiv.org/abs/2612.25068v1 |
| classical-pushback | larose-2024-history | Table 1, claims and their strongest challenge (PDF p. 3) | https://arxiv.org/pdf/2412.14703v3#page=3 |
| classical-pushback | pan-2022-sycamore | Abstract and method, the 2019 task sampled classically (PDF p. 1) | https://arxiv.org/pdf/2111.03011v2#page=1 |
| classical-pushback | tindall-2024-kicked | Accuracy and cost on a laptop (PDF p. 3) | https://arxiv.org/pdf/2306.14887v3#page=3 |
| use-cases | hoefler-2023-disentangling | Full paper: hype vs practicality | https://arxiv.org/abs/2307.00523 |
| use-cases | dalzell-2023-survey | Full survey: applications and end-to-end costs | https://arxiv.org/abs/2310.03011 |
| use-cases | babbush-2021-focus | Full paper: beyond quadratic speedups | https://arxiv.org/abs/2011.04149 |
| speedup-check | babbush-2021-focus | Break-even table (Table I) | https://arxiv.org/pdf/2011.04149v2#page=6 |
| speedup-check | hoefler-2023-disentangling | Machine assumed, slow data in and out | https://arxiv.org/pdf/2307.00523v1#page=2 |
| speedup-check | sanders-2020-heuristics | An optimization case worked out | https://arxiv.org/pdf/2007.07391v2#page=1 |
| optimization-logistics | abbas-2024-optimization | Full paper: quantum optimization review | https://arxiv.org/pdf/2312.02279v3#page=1 |
| optimization-logistics | dalzell-2023-survey | Combinatorial optimization: what Grover gives | https://arxiv.org/pdf/2310.03011v2#page=76 |
| optimization-logistics | dalzell-2023-portfolio | A portfolio resource estimate (Table I) | https://arxiv.org/pdf/2211.12489v2#page=4 |
| chemistry-materials | lee-2023-evidence | Is there an exponential advantage? | https://arxiv.org/pdf/2208.02199v3#page=2 |
| chemistry-materials | dalzell-2023-survey | Quantum chemistry: what stands in the way | https://arxiv.org/pdf/2310.03011v2#page=48 |
| chemistry-materials | zhai-2026-femoco | A classical estimate for FeMoco (error bars) | https://arxiv.org/pdf/2601.04621v2#page=11 |
| finance | dalzell-2023-survey | Finance: option pricing, caveats and cost | https://arxiv.org/pdf/2310.03011v2#page=153 |
| finance | chakrabarti-2021-threshold | Full paper: threshold for derivative pricing | https://quantum-journal.org/papers/q-2021-06-01-463/pdf/ |
| finance | herman-2022-survey | Full paper: finance survey | https://arxiv.org/abs/2201.02773v4 |
| quantum-ml | aaronson-2015-fineprint | Full article: the four conditions to check | https://www.scottaaronson.com/papers/qml.pdf |
| quantum-ml | cerezo-2022-qml | Full paper: challenges, training included | https://arxiv.org/abs/2303.09491v1 |
| quantum-ml | dalzell-2023-survey | Machine learning with classical data: caveats | https://arxiv.org/pdf/2310.03011v2#page=158 |
| hype | khattar-2023-factoring | Full comment: a factoring claim tested by running it | https://arxiv.org/abs/2307.09651v2 |
| hype | larose-2024-history | Section 2.1, General remarks on quantum advantage | https://arxiv.org/abs/2412.14703 |
| hype | hoefler-2023-disentangling | Full paper: hype vs practicality | https://arxiv.org/abs/2307.00523 |
| national-programs | nstc-2024-nqi-supplement | US spending, fiscal 2019 to 2025 (PDF p. 6) | https://www.quantum.gov/wp-content/uploads/2024/12/NQI-Annual-Report-FY2025.pdf#page=6 |
| national-programs | uk-2023-quantum-strategy | The UK ten-year strategy | https://www.gov.uk/government/publications/national-quantum-strategy/national-quantum-strategy-accessible-webpage |
| national-programs | us-2018-nqi-act | The US law and what it authorizes | https://www.govinfo.gov/content/pkg/PLAW-115publ368/pdf/PLAW-115publ368.pdf |
| geopolitics | chen-2016-ir8105 | Section 1, Introduction (Table 1, impact on crypto) | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=6 |
| geopolitics | bis-2024-quantum-rule | The US lines for quantum computers, ECCN 4A906 | https://www.govinfo.gov/content/pkg/FR-2024-09-06/pdf/2024-19633.pdf#page=29 |
| geopolitics | bis-2026-quantum-rule | What the December 2026 rule adds | https://www.govinfo.gov/content/pkg/FR-2026-12-15/pdf/2026-25447.pdf#page=1 |
| responsible-quantum | wef-2022-governance | Full text: the 2022 principles | https://www3.weforum.org/docs/WEF_Quantum_Computing_2022.pdf |
| responsible-quantum | oecd-2026-quantum | Full text: the OECD Recommendation | https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0508 |
| responsible-quantum | kop-2023-responsible | Full paper: responsible quantum technology | https://arxiv.org/abs/2303.16671 |
| careers | fox-2020-industry | Full paper: jobs and skills in industry | https://arxiv.org/abs/2006.16444 |
| careers | hughes-2021-needs | Full paper: needs of the quantum industry | https://arxiv.org/abs/2109.03601 |
| careers | greinert-2024-industry | Full paper: European industry interviews, 2023 | https://arxiv.org/abs/2407.21598v1 |
| roadmaps | ibm-2025-ftqc | Full post: IBM's plan to 2029 | https://www.ibm.com/quantum/blog/large-scale-ftqc |
| roadmaps | google-roadmap | Six milestones | https://quantumai.google/roadmap |
| roadmaps | darpa-qbi | Stages and current performers | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative |
| supply-chain | epo-oecd-2025-ecosystem | Section 7, trade in quantum-relevant goods | https://link.epo.org/web/publications/studies/en-mapping-the-global-quantum-ecosystem.pdf#page=103 |
| supply-chain | doe-he3-supply-demand | Where the US supply of helium-3 comes from | https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 |
| supply-chain | ibm-2025-300mm | One maker on its own chip production | https://www.ibm.com/quantum/blog/300mm-fab |
| investment | epo-oecd-2025-ecosystem | Section 4.4, investment in quantum firms | https://link.epo.org/web/publications/studies/en-mapping-the-global-quantum-ecosystem.pdf#page=79 |
| investment | quantinuum-2026-q3 | One company's revenue and net loss for a quarter | https://www.quantinuum.com/press-releases/quantinuum-reports-third-quarter-2026-results-and-raises-full-year-revenue-outlook |
| skills | fox-2020-industry | Full paper: jobs and skills in industry | https://arxiv.org/abs/2006.16444 |
| skills | hughes-2021-needs | Full paper: needs of the quantum industry | https://arxiv.org/abs/2109.03601 |
| skills | mit-ocw-about | Free course material from one university | https://ocw.mit.edu/about/ |

## Known access limits

Links that the link check cannot fetch (#612). Each replay prints every row. Only that exact failure of that exact link does not fail it: another failure of the same link does. Never list a missing page or a wrong title. `Checked` is the day the link was last tried by hand.

| Link | What happens | Reason | Checked |
|---|---|---|---|
| https://www.researchgate.net/profile/Paul-Benioff/publication/226754042_The_computer_as_a_physical_system_A_microscopic_quantum_mechanical_Hamiltonian_model_of_computers_as_represented_by_Turing_machines/links/55c2360708aeb975673e3dce/The-computer-as-a-physical-system-A-microscopic-quantum-mechanical-Hamiltonian-model-of-computers-as-represented-by-Turing-machines.pdf#page=1 | `link does not open (HTTP Error 403: HTTP status failure)` | ResearchGate refuses scripts: 403 on a GitHub runner and by hand with curl. | 2026-12-23 |
| https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/EPSTEIN/Depuis_1964/P_79_255/P_79_255.pdf#page=2 | `link does not open (HTTP Error 403: HTTP status failure)` | The IHES archive refuses scripts: 403 on a GitHub runner and by hand with curl. | 2026-12-23 |
| https://community.ams.org/journals/proc/1955-006-02/S0002-9939-1955-0069403-4/S0002-9939-1955-0069403-4.pdf#page=2 | `link does not open (HTTP Error 403: HTTP status failure)` | The AMS site refuses scripts: 403 on a GitHub runner and by hand with curl. | 2026-12-23 |
| https://core.ac.uk/download/pdf/82789302.pdf#page=2 | `link does not open (HTTP Error 403: HTTP status failure)` | CORE refuses scripts: 403 on a GitHub runner and by hand with curl. | 2026-12-23 |
| https://quantummechanics.ucsd.edu/ph130a/130_notes/130_notes.html | `link does not open (<urlopen error could not establish verified HTTPS connection (certificate check failed: unable to get local issuer certificate)>)` | Incomplete certificate chain: the server sends only its own certificate. curl on macOS opens the page (200). | 2026-12-23 |
| https://quantummechanics.ucsd.edu/ph130a/130_notes/node279.html | `link does not open (<urlopen error could not establish verified HTTPS connection (certificate check failed: unable to get local issuer certificate)>)` | Incomplete certificate chain: the server sends only its own certificate. curl on macOS opens the page (200). | 2026-12-23 |
| https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf#page=4 | `link does not open (<urlopen error could not establish verified HTTPS connection (certificate check failed: unable to get local issuer certificate)>)` | Incomplete certificate chain: the issuer of the server certificate is not sent. curl on macOS opens the file (200). | 2026-12-23 |
| https://www.physik.uni-leipzig.de/~uhlmann/PDF/Uh76a.pdf#page=1 | `link does not open (<urlopen error could not establish verified HTTPS connection (TimeoutError)>)` | The host did not answer a GitHub runner or curl by hand, also not its home page. The file was not opened on this date. | 2026-12-23 |
| https://www.isical.ac.in/~rcbose/internship/lectures2016/rt08deutschjozsa.pdf#page=3 | `link does not open (<urlopen error could not establish verified HTTPS connection (TimeoutError)>)` | The host does not answer GitHub runners. The file opens by hand with curl (200). | 2026-12-23 |

## Gaps

Historical curator notes from November 2026, not a live issue list or proof of current access. Consult the current picks and #9 for live verification. Stops recorded with no pick: `network-milestones`, `atomic-clocks`, `quantum-standards`, `cuda-q`, `braket`, `who-builds`, `roadmaps`, `investment`, `national-programs`, `supply-chain`.

### Math, foundations, circuits

No stop is left empty. Weak spots:

- `multi-controlled`, `pauli-rotations`: only one section of a research paper. No free source at Intermediate level found.
- `topological-model`: Nayak et al. and the Freedman–Larsen–Wang research proof; no introductory pick.
- `single-qubit-unitary`: current picks include OpenQASM 2, OpenQASM 3 and its official specification; the original one-pick gap is obsolete.
- `decomposition`: current Barenco pick names Section 8, two-level decomposition; the old missing-pick note is obsolete.
- One pick only: `mach-zehnder`, `quantum-zeno`, `ghz-paradox`, `no-signaling`, `fredkin`, `zx-calculus`.

### Algorithms, theory

- Thin (1 pick only): `analog-simulation`, `adapt-vqe`, `imaginary-time`, `tda`, `simon-attacks`, `speedup-needs-structure`. Most have a stronger open access paper under "Could not verify".
- Level: these Intermediate stops have no pick at undergraduate level, only graduate notes, reviews or papers: `quantum-counting`, `amplitude-estimation`, `minimum-finding`, `graph-queries`, `analog-simulation`, `fermion-mapping`, `state-prep`, `parameter-shift`, `xeb`.

### Information, protocols, networks

- `network-milestones` (Beginner): `-`. No free beginner or undergraduate source covers DARPA 2003, Delft 2021 and Boston 2024. Closest: Azuma et al. 2023 review, Section V.H (graduate, ends before 2024). The research papers (pompili-2021-multinode, knaut-2024-memory) are not allowed on a Beginner stop.
- `atomic-clocks` (Beginner): `-`. The BIPM SI Brochure is blocked (see below). Only graduate picks exist: Ludlow et al. 2015, Section VII.A (arXiv:1407.3493v2, page 59) and Degen et al. 2017, Section III.D (page 6).
- `quantum-standards`: `-`. BIPM is blocked; von Klitzing 1980 and Josephson 1962 are not free.
- One pick only: `conference-key`, `quantum-imaging`.
- Scope facts the picks do not back: Jinan-1 12,900 km key (2025) in `satellites`; the 2019 and 2023 dates in `ligo`; flight trials 2024 to 2025 in `inertial-navigation`; NCSC and EU dates in `pqc-migration`; agency positions in `qkd-vs-pqc` (the picks give the QKD side); ITU-T Y.3800 and ISO/IEC 23837 in `qkd-standards`; HAWK withdrawal (July 2026) in `other-pqc`; draft FIPS 206 in `fn-dsa` (no draft found on csrc.nist.gov); the 2026 Pinnacle preprint in `q-day`; the Cloudflare traffic share in `hybrid-crypto`; NIST's CURBy beacon in `di-randomness`.
- Closed on 24 December 2026, after the line above was written: agency positions in `qkd-vs-pqc` now have picks for both sides.

### Hardware, error correction, software, industry

No free, exact, reachable source (Picks row is `-`):

- `cuda-q`: only the NVIDIA docs fit, and that host is blocked.
- `braket`: only the AWS docs fit, and that host is blocked.
- `who-builds`, `roadmaps`, `investment`: only company pages, consulting reports or blocked government pages (DARPA, GAO, National Academies).
- `national-programs`: the laws and strategies sit on blocked government hosts (congress.gov, govinfo.gov, gov.uk, OECD, EU).
- `supply-chain`: no free official report found on a reachable host.

Partial or weak cover:

- `geopolitics`: NIST IR 8105 covers the crypto risk only. The export rule (Federal Register 2024-19633) and OECD pages are blocked.
- `topological`: picks explain the Majorana route; no free source found for Majorana 1 (2025) or the 2026 critique.
- `ft-algorithm-demos`: built from Bluvstein 2023, He et al. 2025 and Perlin et al. 2026 (Phys. Rev. X 16, 041048; arXiv 2603.04584).
- `cryogenics`, `spin-qubits`, `sdk-zoo`: no pick at Beginner level. Picks are a research paper (Krinner), a graduate review (Burkard) and software papers (Killoran, Smith).
- One pick only: `silicon-fab`, `tket`, `open-systems-sim`, `optimal-control`, `nobel-prizes`, `geopolitics`. (The current ft-algorithm-demos row has three picks.)
- `nobel-prizes` now has three picks, from the academy's own texts; the line above is out of date for it.
- `open-systems-sim` now has three picks; the "One pick only" line above is out of date for it.
- Many papers have an open journal copy on nature.com, journals.aps.org, iopscience, pnas.org or springeropen, all blocked here. Those picks link the arXiv PDF instead (for example Linke, Bonilla Ataides, Wu, Kubica, Breuckmann, Babbush, Nation, Takagi, Lee, Fox, Tindall, Krinner).

## Could not verify

Historical November 2026 attempted sources, not current access verdicts. Some now have accessible equivalents in the current registry. Do not assume availability or unavailability from this list; check the actual URL and body in scope. The [original curator list](https://github.com/alinademi/quantum-algos/blob/d88bd2a824250565870addf944d621617d5c5bc7/docs/references.md#L2359-L2503) is preserved.

### Math, foundations, circuits

| stop | key | Would use | Why |
|---|---|---|---|
| double-slit, interference | feynman-1965-flp3 | https://www.feynmanlectures.caltech.edu/III_01.html | Site blocks scripts (Cloudflare) |
| topological-model | preskill-ph219 | http://theory.caltech.edu/~preskill/ph219/ (curriculum cites ch. 9) | Host does not resolve |
| vector-spaces, inner-product, spectral-theorem, svd-polar | axler-2024-ladr | https://linear.axler.net/LADR4e.pdf | linear.axler.net and link.springer.com blocked |
| zx-calculus | coecke-2011-interacting | https://iopscience.iop.org/article/10.1088/1367-2630/13/4/043016 | iopscience.iop.org blocked |
| circuit-languages | cross-2022-openqasm | https://dl.acm.org/doi/10.1145/3505636 | dl.acm.org returns 403 |
| qudits | wang-2020-qudits | https://www.frontiersin.org/articles/10.3389/fphy.2020.589504/full | frontiersin.org blocked |

### Algorithms, theory

These journal URLs were inaccessible to the curator. A lawful free arXiv copy is allowed if its identity, version and exact location support the claim. URLs below are historical alternatives, not current reader picks.

| stop | Source | URL | Why |
|---|---|---|---|
| speedup-types | Montanaro 2016, Quantum algorithms: an overview (npj QI) | https://www.nature.com/articles/npjqi201523 | nature.com refused by proxy |
| backtracking | Montanaro 2018, Quantum-walk speedup of backtracking algorithms (Theory of Computing) | https://theoryofcomputing.org/articles/v014a015 | host refused by proxy |
| backtracking | Montanaro 2020, Quantum speedup of branch-and-bound algorithms (PRR) | https://link.aps.org/doi/10.1103/PhysRevResearch.2.013056 | APS blocks scripts (Cloudflare) |
| spatial-search | Aaronson and Ambainis 2005, Quantum search of spatial regions (Theory of Computing) | https://theoryofcomputing.org/articles/v001a004 | host refused by proxy |
| nand-tree | Farhi, Goldstone and Gutmann 2008, Hamiltonian NAND tree (Theory of Computing) | https://theoryofcomputing.org/articles/v004a008 | host refused by proxy |
| qsp, qsvt | Martyn et al. 2021, A grand unification of quantum algorithms (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.040203 | APS blocks scripts |
| trotter | Childs et al. 2021, Theory of Trotter error (PRX) | https://link.aps.org/doi/10.1103/PhysRevX.11.011020 | APS blocks scripts |
| early-ft-qpe | Lin and Tong 2022 (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.3.010318 | APS blocks scripts |
| early-ft-qpe | Ding and Lin 2023, Even shorter circuit for phase estimation (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.4.020331 | APS blocks scripts |
| femoco | Lee et al. 2021, tensor hypercontraction (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.030305 | APS blocks scripts |
| lattice-gauge | Bauer et al. 2023, Quantum simulation for high energy physics (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.4.027001 | APS blocks scripts |
| linear-solvers | Costa et al. 2022, discrete adiabatic linear solver (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.3.040303 | APS blocks scripts |
| differential-equations | Babbush et al. 2023, coupled classical oscillators (PRX) | https://link.aps.org/doi/10.1103/PhysRevX.13.041041 | APS blocks scripts |
| qaoa-variants | Hadfield et al. 2019, Quantum alternating operator ansatz (Algorithms) | https://www.mdpi.com/1999-4893/12/2/34 | host refused by proxy |
| quantum-generative | benedetti-2019-generative | Methods, generative modeling and circuit training | https://arxiv.org/abs/1801.07686 |
| boson-sampling | Aaronson and Arkhipov 2013 (Theory of Computing) | https://theoryofcomputing.org/articles/v009a004 | host refused by proxy |
| boson-sampling | Brod et al. 2019, boson sampling review (Advanced Photonics, CC BY) | https://www.spiedigitallibrary.org/journals/advanced-photonics/volume-1/issue-03/034001/Photonic-implementation-of-boson-sampling-a-review/10.1117/1.AP.1.3.034001.full | host refused by proxy |
| regev-factoring | Pilatte 2026 (Forum of Mathematics, Pi, CC BY) | https://www.cambridge.org/core/product/identifier/S2050508625100231/type/journal_article | cambridge.org blocks scripts |
| speedup-needs-structure | Aaronson and Ambainis 2014, The need for structure (Theory of Computing) | https://theoryofcomputing.org/articles/v010a006 | host refused by proxy |
| oracle-separations, forrelation | Raz and Tal, Oracle separation of BQP and PH (free copy on ECCC) | - | eccc.weizmann.ac.il refused by proxy; report reachable through web search; sandbox proxy refused |
| proofs-of-quantumness | Yamakawa and Zhandry 2024, Verifiable quantum advantage without structure (JACM, CC BY) | https://dl.acm.org/doi/10.1145/3658665 | dl.acm.org blocks scripts |
| verification | Gheorghiu, Kapourniotis and Kashefi 2019, verification overview (Theory Comput. Syst., CC BY) | http://link.springer.com/10.1007/s00224-018-9872-3 | Springer refused by proxy |
| noise-limits | Chen et al. 2023, The complexity of NISQ (Nature Communications) | https://www.nature.com/articles/s41467-023-41217-6 | nature.com refused by proxy |
| noise-limits | Aharonov et al. 2023, classical algorithm for noisy RCS (STOC, CC BY) | https://dl.acm.org/doi/10.1145/3564246.3585234 | dl.acm.org blocks scripts |
| no-fast-forwarding | Atia and Aharonov 2017 (Nature Communications) | https://www.nature.com/articles/s41467-017-01637-7 | nature.com refused by proxy |
| fine-print | Babbush et al. 2021, Focus beyond quadratic speedups (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.010103 | APS blocks scripts |
| proving-advantage | Babbush et al. 2026, Grand challenge of quantum applications (PRX Quantum) | https://link.aps.org/doi/10.1103/6r9l-lynr | APS blocks scripts |
| proving-advantage | Huang et al. 2026, Vast world of quantum advantage (PRX) | https://link.aps.org/doi/10.1103/tn89-g1xz | APS blocks scripts |

### Information, protocols, networks

Blocked hosts. Where an open journal copy exists but its host is blocked, the Picks use the arXiv copy.

| stop | source | URL I would use | block |
|---|---|---|---|
| certification, randomized-benchmarking | kliesch-2021-certification, helsen-2022-rb (PRX Quantum, open access) | https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.010201 | journals.aps.org: 403 |
| ligo | ganapathy-2023-squeezing (PRX, open access) | https://journals.aps.org/prx/abstract/10.1103/PhysRevX.13.041021 | journals.aps.org: 403 |
| magic | veitch-2014-magic (New J. Phys., open access) | https://iopscience.iop.org/article/10.1088/1367-2630/16/1/013009 | iopscience.iop.org: 403 |
| qkd-standards | langer-2009-standardization (New J. Phys., open access) | https://iopscience.iop.org/article/10.1088/1367-2630/11/5/055051 | iopscience.iop.org: 403 |
| blind-qc, repeaterless-bound, noise-in-metrology, entanglement-routing, network-stack, randomness-extraction, gravimeters | fitzsimons-2017-private, pirandola-2017-limits, takeoka-2014-tradeoff, demkowicz-2012-elusive, pant-2019-routing, pompili-2022-stack, ma-2016-qrng, stray-2022-gravity (npj QI, Nat. Commun., Nature) | https://www.nature.com/articles/ncomms15043 (and the same pattern for the others) | www.nature.com: proxy refused |
| open-systems | manzano-2020-lindblad (AIP Advances, open access) | DOI 10.1063/1.5115323 on pubs.aip.org | pubs.aip.org: proxy refused |
| crypto-coins | aggarwal-2018-bitcoin (Ledger, open access) | DOI 10.5195/ledger.2018.127 on ledger.pitt.edu | ledger.pitt.edu: proxy refused |
| rydberg-sensors | fancher-2021-rydberg (IEEE TQE, open access) | DOI 10.1109/TQE.2021.3065227 on ieeexplore.ieee.org | ieeexplore.ieee.org: 418 |
| atomic-clocks, quantum-standards | bipm-2019-si (SI Brochure) | https://www.bipm.org/en/publications/si-brochure | www.bipm.org: proxy refused |
| shannon-entropy | mackay-2003-itila | http://www.inference.org.uk/mackay/itila/book.html | host does not resolve |
| hndl, lattice-crypto | Mosca 2015 and Peikert 2015 on IACR ePrint | https://eprint.iacr.org/ (paper numbers not checked) | eprint.iacr.org: proxy refused |
| qkd-vs-pqc, pqc-migration | NCSC, NSA, BSI and ANSSI position papers; EU PQC roadmap | not checked | ncsc.gov.uk, nsa.gov, bsi.bund.de, cyber.gouv.fr, digital-strategy.ec.europa.eu: proxy refused |
| qkd-vs-pqc | NSA, statement on QKD (for this lesson, this row replaces the row for two lessons above) | read only as renner-wolf-2023-rebuttal reports it; the NSA page was not read | nsa.gov and media.defense.gov: HTTP 403 (24 December 2026) |

### Hardware, error correction, software, industry

| stop | URL I would use | why |
|---|---|---|
| nobel-prizes | https://www.nobelprize.org/prizes/physics/2025/popular-information/ | nobelprize.org blocked |
| nobel-prizes | https://www.nobelprize.org/prizes/physics/2012/popular-information/ | nobelprize.org blocked |
| josephson-junction | https://www.nobelprize.org/prizes/physics/2025/popular-information/ | nobelprize.org blocked |
| control-electronics | https://www.nature.com/articles/npjqi201511 | nature.com blocked (Reilly, open access) |
| trapped-ions, superconducting, neutral-atoms, spin-qubits, photonic, cryogenics | https://nap.nationalacademies.org/read/25196/chapter/7 | National Academies host blocked; would be the Beginner pick |
| cuda-q | https://nvidia.github.io/cuda-quantum/latest/ | host blocked |
| braket | https://docs.aws.amazon.com/braket/latest/developerguide/what-is-braket.html | host blocked |
| sdk-zoo | https://docs.dwavequantum.com/ | host blocked |
| openqasm | https://openqasm.com/ | host blocked |
| qir | https://github.com/qir-alliance/qir-spec | github.com blocked |
| open-systems-sim | https://qutip.org/ | host blocked |
| mitigation-tools | https://mitiq.readthedocs.io/ | host blocked |
| roadmaps | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative | darpa.mil blocked |
| national-programs | https://www.gov.uk/government/publications/national-quantum-strategy | gov.uk blocked |
| national-programs | https://www.govinfo.gov/content/pkg/PLAW-115publ368/pdf/PLAW-115publ368.pdf | govinfo.gov blocked |
| geopolitics | https://www.federalregister.gov/documents/2024/09/06/2024-19633 | federalregister.gov blocked |
