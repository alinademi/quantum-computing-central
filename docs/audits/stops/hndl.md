# hndl: lesson build (#129)

[Issue #129](https://github.com/alinademi/quantum-computing-central/issues/129). Writer evidence for a new lesson. Audited 2026-12-24 at commit 95e24cf130c34d9cbeb198e6d5d2a485453672bd. Line numbers refer to `src/content/stops/hndl.mdx` at that commit. Sim `src/lib/sims/hndl.ts`, tests `hndl.test.ts`.

**Scope:** harvest now, decrypt later, and Mosca's rule x + y > z. **Needs:** none.

**Model:** time counted in years from today; data sent at time t must stay secret until t + x (x above 0); the old key exchange is used until t = y; from t = z a machine opens a recording as soon as it has both. The arrival year z is an input, not a forecast.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hndl-01 | Recorded encrypted data could be opened later by a large quantum computer that breaks its key exchange (3, 16, 28) | Threat, model condition | SOURCE-VERIFIED | NIST IR 8547, PDF pp. 8 and 15; RFC 9846 sections 4.3.8 and 7.1; Shor (see `rsa`) | Always worded "could", with the recording condition |
| hndl-02 | Mosca's rule: worry if x + y > z (3, 20, 30, 50) | Rule | SOURCE-VERIFIED | Pirandola et al., section I, PDF p. 3; NIST IR 8547, PDF p. 15 ("Mosca's theorem") | Mosca's 2018 article was not read; it is named through these two |
| hndl-03 | A recording could be opened exactly when max(t, z) < t + x; the stretch from today is max(0, min(y, x + y − z)), earlier max(0, x − z), together max(0, x + y − z) (50) | Theorem in the model | PROVEN | P1; tests count quarter-year midpoints for x 1 to 20, y 0 to 20, z 0 to 30 | Needs x > 0 (at x = 0 the formula is wrong), so the lab starts x at 1 |
| hndl-04 | Worked examples and the Guess: years 2 to 5 for (10, 5, 12); all 5 years and the last 13 for (25, 5, 12) (32) | Arithmetic | PROVEN | P1; tests "lesson examples" and "Guess" | none |
| hndl-05 | Forward secrecy protects against a long-term key stolen later, not against solving the session's own exchange (6, 44) | Protocol | SOURCE-VERIFIED | RFC 9846 appendix F.1 (definition), sections 4.3.8 and 7.1 (shares and key schedule) | none |
| hndl-06 | TLS 1.2 RSA key transport: one private key would open every recorded session that used it (46) | Protocol | SOURCE-VERIFIED | RFC 5246 section 7.4.7.1 | none |
| hndl-07 | A TLS 1.3 resumption without a new key exchange gets its keys from the earlier session and falls with it (46) | Protocol | SOURCE-VERIFIED | RFC 9846 sections 2.2 and 7.1 | none |
| hndl-08 | For many keys on one curve part of the quantum work can be shared (46) | Estimate, preprint | SOURCE-VERIFIED | Litinski v1, PDF p. 9 and Figure 9 | The page says it is an estimate |
| hndl-09 | Post-quantum algorithms such as ML-KEM are believed, not proved, secure against a quantum computer (48) | Assumption | SOURCE-VERIFIED | NIST IR 8547, glossary "post-quantum algorithm", PDF p. 33; ML-KEM listed on PDF p. 24 | none |
| hndl-10 | Grover saves only a square root on generic key search (48) | Theorem | SOURCE-VERIFIED | Audited `grover-symmetric` lesson | none |
| hndl-11 | NCSC: complete migration to post-quantum cryptography by 2035, guidance of 20 March 2025 (36) | Dated fact | SOURCE-VERIFIED | NCSC page, "By 2035" | none |
| hndl-12 | A login checked today is not put at risk by a later machine; a long-trusted signature could be forged (34) | Consequence | PROVEN | A check that already happened cannot be changed by a later computation; a signature checked later rests on the key staying unbroken at that time | NIST IR 8547, PDF p. 16, says the same for authentication |
| hndl-13 | Lab rows, "Classical demo", not-shown list (54-56) | Model output | PROVEN | Tests sweep the lab's ranges | none |
| hndl-14 | With Encrypted Client Hello the client's share can be inside the encrypted inner hello; with a curve ECH key, one more discrete logarithm on the server's published ECH key shows it (42) | Protocol | SOURCE-VERIFIED for the protocol; PROVEN for the consequence | RFC 9849 sections 3.2, 5, 5.1, 6.1.1 and 10.10.5; RFC 9180 section 4.1; P2 | none |

## Proofs

**P1.** Data sent at time t has to stay secret until t + x. The machine has both the recording and the ability to open it at max(t, z). So it opens the data while still secret exactly when max(t, z) < t + x. Because x > 0, t < t + x always holds, so the condition is z < t + x, that is, t > z − x. Among t from 0 to y this is the interval from max(0, z − x) to y, of length max(0, y − max(0, z − x)) = max(0, min(y, x + y − z)). Among t < 0 it is the interval from z − x to 0, of length max(0, x − z) when z ≥ 0. If x > z the sum is y + (x − z); otherwise the earlier part is 0 and the later part is max(0, x + y − z), since x − z ≤ 0 makes x + y − z ≤ y. So the total is max(0, x + y − z), which is above 0 exactly when x + y > z.

**P2.** An ECH offer carries, unencrypted, the value `enc`, and the server's ECH public key is published. With a DH-based KEM, both are public group elements, and the decryption key follows from a discrete logarithm of the ECH public key. So an attacker who can take discrete logarithms opens the inner hello, reads the client's share and then takes one discrete logarithm of a share, as before. The server's ECH key is static, so one solution covers every recorded hello sealed to it.

## Source errors and errata

- RFC 8446 is obsoleted by RFC 9846, so the lesson cites RFC 9846.
- The RFC Editor errata pages, read 2026-12-24, list no report on RFC 5246 section 7.4.7.1 or on RFC 9846 sections 2.2, 4.3.8 or 7.1. RFC 9846 appendix F.1 has one reported editorial erratum (capitals in "main secret"), which does not change the cited meaning.
- RFC 9849 has no errata report. RFC 9180 has reports, none on section 4.1 (errata pages read 2026-12-24).
- The NIST page for IR 8547 lists no erratum. Pirandola, Litinski and the NCSC page had no errata search beyond one query that covered Litinski. These are not full errata checks.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, no cookies, logged out, all HTTP 200. Bodies kept outside Git; licenses not checked, so nothing is redistributed. PDF and text read with `pdftotext`.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | Title page | PDF pp. 8, 15, 16, 24, 33 |
| pirandola-2020-advances | https://arxiv.org/pdf/1906.01645v1 | arXiv v1 | 3523508 | `ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014` | Title and authors | PDF p. 3 |
| rescorla-2026-tls13 | https://www.rfc-editor.org/rfc/rfc9846.html | RFC 9846 | 610709 | `e2500fd8c735e614128efd3817da426382bc26b97d7056f031c6453d13a67fe3` | Title and number | sections 2.2, 4.3.8, 4.3.9, 7.1, F.1 |
| dierks-2008-tls12 | https://www.rfc-editor.org/rfc/rfc5246.html | RFC 5246 | 268261 | `a6102891f08ad01933fdce6891c0045432b699c917db12903cfa694372b5e86a` | Title and number | section 7.4.7.1 |
| litinski-2023-ecc | https://arxiv.org/pdf/2306.08585v1 | arXiv v1 | 3307283 | `70446cad6e017d88815f61b76c7932d42f7a4d012b1c5caa5cc8639dc7b4f6e1` | Title and author, arXiv stamp v1 | PDF p. 9 |
| ncsc-2025-pqc | https://www.ncsc.gov.uk/guidance/pqc-migration-timelines | published 20 March 2025 | 264421 | `fd7f17ab714297cd4df0190768300b58a287f4d253dfbd76d1af03c8bb928157` | Page title | "By 2035" |
| rescorla-2026-ech | https://www.rfc-editor.org/rfc/rfc9849.html | RFC 9849, March 2026 | 240027 | `a597be69034f85883b7c56dec35a805a2bd5b603d8275da89d0bdb99052e052c` | Title and number | sections 3.2, 5, 5.1, 6.1.1, 10.10.5 |
| barnes-2022-hpke | https://www.rfc-editor.org/rfc/rfc9180.html | RFC 9180 | 351470 | `2eb1e3854c68dd6f7a8a1b0684eb5f0cce355a618d21d5eb108a4679dd792297` | Title and number | section 4.1 |

## Independent review, 2026-12-24, revision 1f13c7ce81fc050a02075af9ccc865362651db43

PASS. The review is the `Review:` line for this revision on [#129](https://github.com/alinademi/quantum-computing-central/issues/129).
