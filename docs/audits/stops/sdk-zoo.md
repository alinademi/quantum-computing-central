# sdk-zoo: lesson build (#272)

[Issue #272](https://github.com/alinademi/quantum-computing-central/issues/272). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/sdk-zoo.mdx` at commit 1af2f6db2f5b63ba1e02235d1d6846359f837ff5. Sim `src/lib/sims/sdk-zoo.ts`, tests `sdk-zoo.test.ts`.

**Scope:** pyQuil, Ocean, Strawberry Fields, Qrisp, Classiq and others, and how to pick by goal and hardware. **Needs:** hello-quantum (built).

**Model:** Lab: a filter over facts read from each project's own pages. It ranks nothing.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sz-01 | No kit is best for everything: choose by what you want to write and where it must run (3, 16) | Advice | SOURCE-VERIFIED | The kits take different kinds of program (rows below); no ranking is made | none |
| sz-02 | Kits overlap and change often (18) | Description | SOURCE-VERIFIED | Release dates below; the Ocean rows | none |
| sz-03 | Kits take different kinds of program (5, 6) | Description | SOURCE-VERIFIED | Ocean and Strawberry Fields rows | none |
| sz-04 | pyQuil writes Quil programs for a simulator or Rigetti computers; 4.24.0, 23 December 2026 (26) | Description | SOURCE-VERIFIED | pyQuil docs front page; Quil paper pp. 1, 10; PyPI | none |
| sz-05 | Qrisp is a high-level framework; 0.9.10, 17 October 2026 (27) | Description | SOURCE-VERIFIED | Qrisp README; PyPI | none |
| sz-06 | Classiq Qmod describes algorithms at a high level; 1.41.0, 22 December 2026 (28) | Description | SOURCE-VERIFIED | Qmod reference; PyPI | none |
| sz-07 | Ocean takes optimization problems for annealers, and its dwave-gate package builds gate circuits; 9.7.0, 18 December 2026 (29) | Description | SOURCE-VERIFIED | QUBO and Ising page; gate-model page; PyPI (requires dwave-gate==0.7.3) | none |
| sz-08 | Strawberry Fields is for circuits of light; 0.23.0, 1 June 2022; repository archived 16 January 2026, read-only (30, 32) | Description | SOURCE-VERIFIED | Killoran et al. p. 1; PyPI; repository page | none |
| sz-09 | Four questions to choose by (40, 41, 42, 43) | Advice | SOURCE-VERIFIED | Method, not a fact claim | none |
| sz-10 | The five kits were not installed or run (45) | Statement | SOURCE-VERIFIED | Nothing installed | none |
| sz-11 | Lab rows, Guess, badge and not-shown list (49, 50) | Model output | SOURCE-VERIFIED | The rows above; test checks each version and date against the page | none |

## Proofs

No theorem is claimed on this page.

## The run

No listing: nothing on this page was run.

## What goes out of date

All versions and dates, what each kit takes, the state of the repositories.

## Source errors and errata

- None found in the parts used.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`; arXiv PDF by pinned version. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| pypi-release-data | https://pypi.org/pypi/pyquil/json | 413133 | `5cc038ae6165f3c6c0cd2f90b0e40b7fe46c74f0dd0ce13f07d772e3fee67f3e` | version and date |
| pypi-release-data | https://pypi.org/pypi/qrisp/json | 116497 | `b5293571d091a92a8774b44d1de322943b361bc6ccfe985fa6c6c1ac35f7cee7` | version and date |
| pypi-release-data | https://pypi.org/pypi/classiq/json | 233278 | `8c297c135e104e866fe1acf0868590d83396d5f0c2d62ab5d6b5888452f0e3a5` | version and date |
| pypi-release-data | https://pypi.org/pypi/dwave-ocean-sdk/json | 129804 | `fc8932e4dbf4ff91e0165fbf9261fa047f13138d6502a2ede4e26f6b82ed01dc` | version, date, requires dwave-gate |
| pypi-release-data | https://pypi.org/pypi/StrawberryFields/json | 48287 | `6b38df168a07d424d1e803aeb89f9733acd82710728cb2bd5b66c5d8d9d305eb` | version and date |
| pyquil-docs | https://pyquil-docs.rigetti.com/en/stable/ | 34383 | `2bfc62615c5841fafdf7340f3b06188f595899b73c4be0cbb2f9415f968819d0` | simulator and Rigetti computers |
| qrisp-readme | https://raw.githubusercontent.com/eclipse-qrisp/Qrisp/main/README.md | 6410 | `ae5659e6e86c1e0a0008b50cc15bf72afa387dae43fd001357874f3a08d54164` | About |
| classiq-qmod-docs | https://docs.classiq.io/qmod-reference | 126901 | `02f7eb99d0e21ae177dcb30b866e30279ad4246a22dd996635e55758d76a5c45` | high level |
| dwave-qubo-docs | https://docs.dwavequantum.com/en/latest/quantum_research/qubo_ising.html | 42738 | `80ae96cf65cace0c5719198e0fb6a843c3e9557ebe8c47d3a614bffd6ec508d4` | QUBO and Ising |
| dwave-ocean-docs | https://docs.dwavequantum.com/en/latest/quantum_research/gate_model_intro.html | 21921 | `f03ceda99d74580442a5c833e909be43d6d8119006a356a4eb0a84462246af01` | dwave-gate circuits |
| dwave-ocean-docs | https://docs.dwavequantum.com/en/latest/quantum_research/index_about_gm.html | 25043 | `419f3bd32c7a3de7657cd037b03f8242489f662a5bea1339b433dc33caeaa3a2` | gate-model example |
| dwave-ocean-docs | https://docs.dwavequantum.com/en/latest/ocean/index.html | 24607 | `2985531429d2bf5fb4029a905b35dedc77f0d46748a22f46936c882e4a8e3778` | what Ocean is |
| strawberryfields-repository | https://github.com/XanaduAI/strawberryfields | 281133 | `bff25f5306e67b064a4816cce000749f0e290f3bd3de16e3d584859dbb02d257` | archive notice |
| killoran-2019-strawberry | https://quantum-journal.org/papers/q-2019-03-11-129/pdf/ | 604737 | `2a1ac37dd1c06e134bc95ab7377f22246d3925f08d834ec683c4b65cb8dcb7a7` | p. 1 |
| smith-2016-quil | https://arxiv.org/pdf/1608.03355v2 | 742692 | `7c4c83af7426e521bbc1b795bb1d13f9fcd306e9e932312d042bea2efb344e25` | pp. 1, 10 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#272](https://github.com/alinademi/quantum-computing-central/issues/272).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
