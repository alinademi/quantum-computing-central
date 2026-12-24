# pqc-in-tls: lesson build (#302)

[Issue #302](https://github.com/alinademi/quantum-computing-central/issues/302). Writer evidence for a new lesson. Written 2026-12-24 for commit ed2e8fcbc6c4552e2da9ad4379e9d7659c180b6e. Line numbers refer to `src/content/stops/pqc-in-tls.mdx` at that commit.

**Scope:** real deployment of post-quantum methods: TLS, certificates, hybrid key exchange, bigger keys and signatures, side channels, compatibility and migration testing. **Needs:** hybrid-crypto, ml-kem, ml-dsa. How the methods work and how a hybrid joins keys are linked, not repeated.

## Claim ledger

Sources: K = kwiatkowski-2026-rfc10024, E = turner-2009-rfc5480, J = jones-2015-rfc7518, F = nist-2024-fips204, T = rescorla-2026-tls13 (RFC 9846), Q = iyengar-2021-rfc9000, W = chu-2013-rfc6928, C = massimo-2025-rfc9881, D = hollebeek-2026-tls-mldsa, L = laurie-2013-rfc6962, M = benjamin-2026-mtc, N = newhouse-2023-sp1800-38 (volume 1800-38C), B = tldr-fail-2023-buggy-servers, S = bernstein-2024-kyberslash. PDF page numbers.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | X25519MLKEM768: client share 1216 bytes, server share 1120; X25519 32 each way (30) | source | SOURCE-VERIFIED | K sections 4.1 and 4.2 | - |
| C2 | ECDSA P-256 public key 65 bytes, signature 64; TLS and certificates use DER, usually a few bytes longer (34, 37) | source | SOURCE-VERIFIED | E section 2.2 (uncompressed point, 1 + 32 + 32); J section 3.4 (64 octets); T section 4.3.3 (DER) | 64 is the raw form, used in every count here |
| C3 | ML-DSA-44 public key 1312, signature 2420; 65 and 87 sizes in the lab (35) | source | SOURCE-VERIFIED | F p. 26, Table 2 | - |
| C4 | certificates in between, one handshake signature, log signatures (39, 57) | source | SOURCE-VERIFIED | T section 4.5; L section 3; M introduction: policies often require two or more | - |
| C5 | worked example 11,004 and 1442 (41) | math | PROVEN | P1, tests 1 and 2 | a lower bound |
| C6 | before the address check a server sends at most three times what it received; a client pads to at least 1200 bytes (43, 53) | source and math | SOURCE-VERIFIED, PROVEN | Q sections 8.1 and 14.1; P2 | - |
| C7 | preliminary NIST tests, about 60 ms round trip, bloated RSA chains: 10 KB and 18 KB added one round trip, 22 KB two (43) | source | SOURCE-VERIFIED | N pp. 40 and 41 | preliminary draft; chains are PEM text; the tests used X25519 with Kyber-512 |
| C8 | a larger first message no longer fits one packet; some faulty servers reject it; test by sending half, waiting, sending the rest (5, 6, 45, 61) | source | SOURCE-VERIFIED | B, "What is the bug?" and the question on classical cryptography | - |
| C9 | TCP: 10 segments, at most 14,600 bytes, experimental, April 2013 (55) | source | SOURCE-VERIFIED | W section 1 | a proposal widely used as a starting value; "common" is not measured here |
| C10 | ML-DSA certificates in RFC 9881; TLS use in draft revision 06 of 11 September 2026, RFC Editor queue on 24 December 2026; Merkle tree certificates a draft of 2 December 2026 (57) | source | SOURCE-VERIFIED | C section 1; D and its datatracker page; M and its datatracker page | dated |
| C11 | KyberSlash: divisions whose timing leaked secrets in various Kyber libraries (59) | source | SOURCE-VERIFIED | S introduction, version 2024.06.24 | says nothing about today's versions |
| C12 | ML-DSA: great care against side channels; key recovery shown from one leaking step over many signatures; masking costs speed (59) | source | SOURCE-VERIFIED | C section 9 | - |
| C13 | the hybrid groups text encourages resistant implementations, especially against remote attackers (59) | source | SOURCE-VERIFIED | K section 6 | - |
| C14 | NIST's draft describes interoperability testing outside production (61) | source | SOURCE-VERIFIED | N p. 2 | - |
| C15 | recorded traffic can be opened later, a signature only needs to hold at connection time; key exchange has moved first (63) | source | SOURCE-VERIFIED | B, "What about authentication?" | "that is one reason", not the only one |
| C16 | the advice to measure, keep a way back and widen the rollout (61) | advice | ENGINEERING ADVICE | none claimed | ordinary release practice |

## Proofs

**P1 (count).** The lab adds, for one certificate type: (1 + certificates in between) × (public key + signature), one handshake signature, the chosen log signatures, and the server's key share. Each term is a value the server's first flight must carry: the certificates, the CertificateVerify signature and the key share (T sections 4.5 and 4.3.8). Names, dates, extensions, framing and headers are left out, so the real flight is longer. With ECDSA the raw 64 bytes are used; DER is in practice longer, and the left-out fields are far larger than any shortening DER could give. ML-DSA-44, one in between, no log signatures, hybrid: 2 × (1312 + 2420) + 2420 + 1120 = 11,004. ECDSA: 2 × (65 + 64) + 64 + 1120 = 1442.

**P2 (QUIC).** The limit is 3 × the bytes received (Q 8.1). One datagram of 1200 bytes gives 3600. A key share of 1216 bytes is larger than 1200, so a client using 1200-byte datagrams needs a second one, and both received give 7200. The lab says this is the case of 1200-byte datagrams. A client that sends more gets a larger limit.

**P3 (what the lab may say).** The count is a lower bound. If it is over a limit, the real flight is over it. If it is not over, nothing follows, and the lab says "Not shown".

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Added sources for RFC 9000, RFC 6928, RFC 5480, RFC 7518, RFC 6962, the two IETF drafts, tldr.fail and KyberSlash. The three earlier Learn more links of this stop are replaced by RFC 9881 section 9, SP 1800-38C p. 41 and tldr.fail. The curriculum's "Source to verify" is replaced by named documents.

## Source manifest

| File | Bytes | SHA-256 |
|---|---|---|
| N, sp 1800-38C preliminary draft, PDF | 1639180 | 5347428656bbf9f024699c0c2303fde1893988c26ac51ffbcef6e3afb2a8b425 |
| F, FIPS 204 PDF | 3291746 | 57239b9f84c03227eda3ca0991204dc7764c79af9ce2e6824eda774918d46b6b |
| Q, RFC 9000 text | 403442 | f88aae47f8b18e102024916e975e919201d8dde689cba79b01079eaedd402e22 |
| T, RFC 9846 text | 339413 | b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17 |
| C, RFC 9881 text | 229857 | 20ae3b519bc69e32989fa6e625ab8746453eddf457e20ddbfd79d841a44237a2 |
| K, RFC 10024 text | 21016 | 5efcfacef53549ec4ff57450dfec28085b34cf3f34d829c541c0ddbe19230dfe |
| W, RFC 6928 text | 56523 | 375392b72f6800dbe6a945def04cfbace0875dc8f2835d8dbc8a73f6089bca52 |
| E, RFC 5480 text | 36209 | 593bf29fd0da2ff8b903c3ebf1c9d189a770039159e2ba46a0c3b91355037f26 |
| J, RFC 7518 text | 155905 | 9a9ae524b09ea700ad3f189bac115df95ba69af84b26ffdbe3cdfb8d2152b1fc |
| L, RFC 6962 text | 55048 | 08fdf31c10b9f20872a65c027a9fe8cee27280f930120784241a57de744752af |
| D, draft revision 06 text | 11899 | cf00e9992ce8a927325119045e28345197b402bfa996efa0db204204f70e870b |
| M, draft text | 207872 | b6bc68809c00c0ce406c5face72ec1739049a97b6401fe13abe5d081965b09c1 |
| B, tldr.fail page | 15513 | 413c974d697cb799b883b7dc5f3a4471d3d2028aca64c8af6e9118fae3fc16a7 |
| S, KyberSlash page | 4059 | af12e20c9c5c387226763901418fc746573e0ff2939a828e229381de58b4af99 |

Not checked: live link replay, the full browser suite, screen readers (#587). No handshake was run or measured.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#302](https://github.com/alinademi/quantum-computing-central/issues/302).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
