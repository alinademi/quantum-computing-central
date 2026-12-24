# quantum-languages: lesson build (#228)

[Issue #228](https://github.com/alinademi/quantum-computing-central/issues/228). Writer evidence for a new lesson. Audited 2026-12-24 at commit eb6b006e914b7548badcfb256a0a5f4fa15b4f95. Line numbers refer to `src/content/stops/quantum-languages.mdx` at that commit.

**Scope:** beyond Python libraries: Q#, Silq, Quipper, Guppy; types, uncomputation and safety. **Needs:** software-stack. Reading gate lines stays with circuit-languages, how uncomputing works with uncomputation, reversible gates with reversible. No program listings.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ql-01 | A language can undo temporary work and reject some mistakes; the four differ; myth | Report | SOURCE-VERIFIED | the sources below | no ranking |
| ql-02 | Borrowed bowl (kid) | Picture | PEDAGOGICAL | P1 | break said: dropping a linked helper can change the answer; reading d at once in 0/1 gives the same odds, a later step such as H shows the difference |
| ql-03 | Q#: within/apply undoes its first part | Report | SOURCE-VERIFIED | conjugations page (updated 19 March 2025) | none |
| ql-04 | Q#: a qubit must be in 0 at release; the compiler does not check; a simulator can at run time; a processor cannot | Report | SOURCE-VERIFIED | quantum memory management page (updated 19 March 2025) | the overview page says only that failure to reset is a runtime error; the language guide is used. Neither page says a measured qubit may be released |
| ql-05 | Quipper: embedded in Haskell; with_computed_fun reverses steps; the programmer, not the compiler, asserts 0 (2013) | Report | SOURCE-VERIFIED | Green et al. pp.4, 5, 8 | dated on the page |
| ql-06 | Silq: the authors say it uncomputes by itself and its types reject programs where that is unsafe (2020) | Report of the authors claim | SOURCE-VERIFIED | Bichsel et al. pp.1-2 | said as the authors claim |
| ql-07 | Guppy 1.3.0: no use after measure or discard, no qubit twice in a gate, no silent drop, checked before running | Report | SOURCE-VERIFIED | Ownership and Linear Types page | embedded in Python per the Guppy front page |
| ql-08 | Dirty helper: final chance 1/2 instead of 1 | Theorem | PROVEN | P1; tests | none |
| ql-09 | Use counting needs only the text; whether a helper is 0 depends on the state; Q# needs a costly symbolic evaluation; Haskell lacks linear types; linear types alone leave undoing to the programmer | Argument and report | PROVEN; SOURCE-VERIFIED | P2; memory page; Green et al. p.4; Bichsel et al. pp.1, 3 | attributed |
| ql-10 | Lab, two toy rules, guess | Calculation | PROVEN | P1, P2; tests | said to be our own rules; `notShown` said |

## Proofs

**P1.** From |00>, H on d and CNOT d to h give (|00> + |11>)/sqrt 2. A second CNOT gives |+>|0>, and H|+> = |0>, so d reads 0 with chance 1. Without it, h is 1 with chance 1/2, and tracing out h leaves d in (|0><0| + |1><1|)/2 = I/2. H (I/2) H = I/2, so d reads 0 with chance 1/2.

**P2.** The two step lists 'helper undone' and 'copy left' use each qubit in ways a use counter accepts, and differ only in whether the helper is 0 at release. So counting uses cannot separate them.

## Source errors and errata

None found in the parts read. No erratum was searched for. The Quipper and Silq papers are old; what they say of their languages is dated on the page.

## Registry changes

Added bichsel-2020-silq (DOI checked at Crossref) and guppy-docs. New reading pick for Silq (third of three). Q# pages sit under the registered qdk-docs.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| green-2013-quipper | https://arxiv.org/pdf/1304.3390v1 | 375364 | `c1c0e26b29f27f9e64f2300e94b5bfef966abac8d3a9ed9f6e9d26ab2b8c774b` | 4, 5, 8 |
| bichsel-2020-silq | https://files.sri.inf.ethz.ch/website/papers/pldi20-silq.pdf | 1390505 | `0c88ab98aac69a18307a98aafa305aff56a08f21dc861cd17a410b0535fcf32b` | 1-3 |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/quantummemorymanagement | 53688 | `6b553542b85788fd6d56286f62ff6915cffe0edb86c21cd68dcd079adce3d7b3` | release requirement |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/conjugations | 49209 | `95adcd59e2480ae0520dbc4c28eae0393f7734920a53529ac12f54d6dfac1d88` | conjugations |
| guppy-docs | https://docs.quantinuum.com/guppy/language_guide/ownership.html | 308130 | `6865d5b49a483c83fc7cebebf5b5c98d438991814a3b0e8449ed9e41946f4b5f` | ownership rules |

**Not checked:** no program was run in any of the four languages; newer versions of the Quipper or Silq tools; screen readers (#587).

**Join:** circuit-languages or uncomputation could link `/learn/quantum-languages/` in a later link batch.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#228](https://github.com/alinademi/quantum-computing-central/issues/228).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
