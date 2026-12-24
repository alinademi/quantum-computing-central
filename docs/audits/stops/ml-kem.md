# ml-kem: lesson build (#249)

[Issue #249](https://github.com/alinademi/quantum-algos/issues/249). Writer evidence for a new lesson. Audited 2026-12-24 at commit 4c1bcc2cb04aa60e375ad40d72d80caacf168233. Line numbers refer to `src/content/stops/ml-kem.mdx` at that commit.

**Scope:** NIST's post-quantum key exchange standard: what it does, its sizes, what a changed ciphertext does and what it leaves out. **Needs:** lattice-crypto, which owns the noisy equations. hybrid-crypto, pqc-in-tls (not built) and pqc-migration own combining, deployment and dates.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| mk-01 | Same 32-byte key over an open line; FIPS 203, 13 August 2024, from CRYSTALS-Kyber; believed secure, not proved; myth (2-6) | Report | SOURCE-VERIFIED | FIPS 203 p.1, p.10, p.22, p.25; SP 800-227 p.25 | none |
| mk-02 | Open padlock picture (kid) | Picture | PEDAGOGICAL | FIPS 203 p.22 | break said, including no sender identity |
| mk-03 | Three steps: two keys, encapsulation gives shared key and ciphertext, decapsulation gives the key (student) | Definition | SOURCE-VERIFIED | FIPS 203 p.22 | none |
| mk-04 | ML-KEM-768: 1184 + 1088 = 2272 bytes for a 32-byte key | Calculation from table | SOURCE-VERIFIED | FIPS 203 p.48 Table 3 | none |
| mk-05 | Most uses need authentication as well | Requirement | SOURCE-VERIFIED | SP 800-227 p.25 | none |
| mk-06 | Rests on the presumed hardness of Module-LWE | Assumption | SOURCE-VERIFIED | FIPS 203 p.22 | linked to lattice-crypto |
| mk-07 | Three parameter sets: categories 1, 3, 5 and sizes; 768 the recommended default | Table and recommendation | SOURCE-VERIFIED | FIPS 203 p.23, p.48; IR 8547 p.24 | recommendation said as NIST's |
| mk-08 | K-PKE not for use alone; key and randomness hashed from message and key hash; re-encrypt, compare, implicit rejection; length checks | Algorithm | SOURCE-VERIFIED | FIPS 203 p.23, p.42-43 (Algorithm 18), p.46 | none |
| mk-09 | Failure chance about 2^-165 (2^-164.8) for ML-KEM-768, under a heuristic about the hash functions | Theorem report | SOURCE-VERIFIED | FIPS 203 p.24 Table 1 | assumption said |
| mk-10 | Believed secure also against quantum computers and against altered ciphertexts; following the standard does not guarantee security | Report | SOURCE-VERIFIED | FIPS 203 p.10, p.24; SP 800-227 p.18 | believed, not proved |
| mk-11 | Toy lab rows and guess: no failure untouched; every one-number change is rejected and gives a different key | Calculation about the toy only | PROVEN | exhaustive tests: 16 messages, 12 places, 22 amounts | no security, said on the page |

## Proofs

**Toy.** Errors in the four public rows are 1, 0, -1, 1, so a sum of any rows lies in -1 to 2, under 23/4: no decryption failure (also tested for all 16 messages). Rejection: checked exhaustively, not proved in general. A first label for the row-picking hash let two messages have ciphertexts one number apart, so a single change could turn one valid ciphertext into another; the label was then picked to avoid this (comment in the code). This says nothing about ML-KEM.

## Source errors and errata

NIST's errata spreadsheet for FIPS 203 (read 2026-12-24) lists two potential updates, dated 2025-03-31 (a sentence missing in Appendix A) and 2025-10-17 (a wrong letter in a comment of Algorithm 15). Neither changes an algorithm or a page used here. No errata search for SP 800-227 or IR 8547.

## Registry changes

None. The three reading picks were already there.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| nist-2024-fips203 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf | 1252341 | `fe1f12f32a7e44ec9fdebbf400cda843a40b506dee676725234dc6f7923b6cac` | 1, 10, 22-25, 42-43, 46, 48 |
| alagic-2025-sp800227 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf | 902987 | `41e427a461c1ae0ceed2a68dc29507400983d1d495c35631306d0f4803ca4614` | 18, 25 |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | 24 |
| FIPS 203 errata sheet | https://csrc.nist.gov/files/pubs/fips/203/final/docs/fips-203-potential-updates.xlsx | 23849 | `edf899c89762449f43d7713883caeefc2e4ae9ae98d5a76b339547db22cb3ac7` | all |

**Not checked:** the algorithms line by line against an implementation; the failure-rate scripts; side channels; screen readers (#587). The FIPS and IR files were fetched earlier the same day or before for other tickets; hashes are of the files read.

**Join:** none needed. hybrid-crypto, pqc-in-tls and ml-dsa are not built, so the page does not link them.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#249](https://github.com/alinademi/quantum-algos/issues/249).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
