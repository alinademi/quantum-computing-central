# femoco: follow-up for one claim (#635)

[Issue #635](https://github.com/alinademi/quantum-algos/issues/635). Writer evidence for one changed claim. Audited 2026-12-24 at commit 9c717c106a983b5b0ad4c3f3e8710aca0f696481. Line numbers refer to `src/content/stops/femoco.mdx` at that commit. This is not a whole-lesson audit: the other claims keep their audit in [batch 10](../batch-10.md), which also noted this result.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| femoco-635-01 | Classical estimate for the 76-orbital, 113-electron model; cautious error bar about ±1.3 kcal/mol; DMRG and coupled cluster extrapolated; no formal theory; model, not the cofactor in its protein (32) | Report of computation | SOURCE-VERIFIED | Zhai p.2 (model), p.9 to p.11 (extrapolations, "no formal theory", ±1.25 and ±1.29 kcal/mol for two spin states) | the authors also give a tighter ±0.31 kcal/mol; the page uses the cautious one |
| femoco-635-02 | 1 kcal/mol is the usual chemical-accuracy target (32) | Definition | SOURCE-VERIFIED | Zhai p.2 | none |
| femoco-635-03 | It does not show whether quantum computers help with other molecules or quantities (32) | Scope | PROVEN | the result is one energy of one model | none |
| femoco-635-04 | Appeared in Science Advances, October 2026; figures from the arXiv version of June 2026 (32) | Bibliographic | SOURCE-VERIFIED | Crossref record of 10.1126/sciadv.aeg7106 (23 October 2026); arXiv stamp 22 June 2026 | only the journal record and abstract were seen |

## Other sentences checked, unchanged

- Kid level: "Classical calculations have also improved." Still true; no change needed.
- Student level: says nothing about classical methods.
- Engineer level: "Classical chemistry methods can exploit approximate structure; this is a resource comparison, not evidence of demonstrated advantage." and "Resource estimates alone do not establish quantum advantage." Both stay true.
- Curriculum line of `femoco`: "distinguish classical chemistry progress and model assumptions". No change needed. The line of `chemistry-materials` is changed with that lesson (#242).
- Lab, its numbers and the Guess: not touched.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | Pages read |
|---|---|---|---|---|---|
| zhai-2026-femoco | https://arxiv.org/pdf/2601.04621v2 | 23596681 | `5ce200f36aa0edff51bef4fee9f43e0600e72dbfcfcb31278b5f663ee697563a` | arXiv title and authors on p.1; Crossref: same six authors, abstract in the same words but for two phrases, title "Classical quantum chemical solution ..." | 1, 2, 9-12 |

**Not checked:** the journal text; the supporting material; the other claims of this lesson, which were not reopened; screen readers (#587).

## Changed claims, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#635](https://github.com/alinademi/quantum-computing-central/issues/635).

Every changed claim read in full, its figures checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: full browser suite, screen reader (#587).
