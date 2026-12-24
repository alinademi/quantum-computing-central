# qkd-vs-pqc: lesson build (#300)

[Issue #300](https://github.com/alinademi/quantum-computing-central/issues/300). Writer evidence for a new lesson. Written 2026-12-24 for commit 0613504601d735d90796d027623ca60763e51abf. Line numbers refer to `src/content/stops/qkd-vs-pqc.mdx` at that commit.

**Scope:** what agencies say about QKD and post-quantum cryptography, why, and the counter-arguments. **Needs:** qkd, post-quantum. The lesson reports positions with their dates and gives no verdict or advice. The NSA position is **not read at the source**: it appears only as Renner and Wolf report it.

## Claim ledger

Sources: A = anssi-2024-qkd-position, N = ncsc-2025-quantum-networking, R = renner-wolf-2023-rebuttal v1, S = alagic-2025-sp800227. Page numbers are PDF pages.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | agencies of France, Germany, the Netherlands and Sweden, 26 January 2024: QKD for niche cases only, not yet mature in security (3, 32) | source | SOURCE-VERIFIED | A p. 1; date on the BSI publication page | - |
| C2 | their priorities: post-quantum cryptography and/or symmetric keys; conclusion: PQC with symmetric keys or classical public-key methods; research should go on (46) | source | SOURCE-VERIFIED | A pp. 1 and 5 | the two wordings differ, both given |
| C3 | their scope sentence; no limit to government or sensitive data is stated (46) | source | SOURCE-VERIFIED | A p. 1; the whole paper (7 pages) read | - |
| C4 | their reasons: special hardware and cost, trusted nodes over distance, authentication, immature standards, proofs and evaluation (3, 20, 34, 46) | source | SOURCE-VERIFIED | A pp. 3 to 5 | - |
| C5 | UK center, 5 August 2025, page changed 10 April 2026: no support for government or military use; other sectors not QKD alone; PQC the primary answer; QKD with shared keys in some controlled settings (32, 48) | source | SOURCE-VERIFIED | N, "Quantum Key Distribution"; `datePublished` 2025-08-05 and `dateModified` 2026-04-10 in the page data | the page does not say what changed |
| C6 | QKD cannot check who is on the other end (34) | source | SOURCE-VERIFIED | N; A p. 4; R p. 3 | - |
| C7 | the NSA does not recommend QKD until five challenges are overcome; read by the authors on 26 July 2023 (36, 50) | second-hand report | SOURCE-VERIFIED for the report only | R pp. 1 and 12 | nsa.gov and media.defense.gov returned 403; the statement itself was not read |
| C8 | replies: authentication is needed by all cryptography; a later break of a computational signature does not reveal the key; PQC rests on unproven problems; SIKE was broken in 2022 (22, 36, 52) | source | SOURCE-VERIFIED | R pp. 3 to 5; the key claim also follows from P2 | - |
| C9 | accepted: costly hardware, trusted relays today, weak implementation security today; repeaters expected and not yet realized; limits due to early hardware; both combined is the most secure choice today, in their view (22, 36, 52) | source | SOURCE-VERIFIED | R pp. 2, 5, 6, 7, 9 | attributed; the lesson does not endorse it |
| C9a | the four ratings in their table: QKD protocol good, implementation bad today; PQC protocol bad now and later, implementation reasonably good (52) | source | SOURCE-VERIFIED | R p. 5, Table 2 | the table rates how well each kind of security is understood, and the lesson says so |
| C9b | the cases are about the key; a message is only as safe as the encryption using it; safety against unlimited computing power also needs one-time pad encryption (40) | source | SOURCE-VERIFIED | A p. 2 | - |
| C10 | PQC is software on problems believed hard for quantum computers; QKD sends quantum states over a special link (18, 30) | definition | SOURCE-VERIFIED | A pp. 2 and 3; the post-quantum and qkd lessons | - |
| C11 | the table of who gets the key, and the worked example (38, 40, lab, guess) | math on stated definitions | PROVEN | P1 to P4, tests 1, 2 and 5 | says nothing about how likely a failure is |
| C12 | a sound combiner keeps the result secret while either input is secret; NIST states that aim for two key exchange methods and says the combiner matters against active attackers (54) | definition and source | SOURCE-VERIFIED | S p. 39 | NIST writes about two KEMs, not about QKD |
| C13 | myth: these papers do not say QKD does not work (5, 6) | source | SOURCE-VERIFIED | A p. 2 ("at least in theory" secure against unbounded attackers); N ("offers provable security", given a model) | - |

## The table and its reasons

Definitions (line 54). Alice and Bob are far apart. **QKD:** two links that meet at one trusted node; the node shares a key with each side and passes the key on. **Post-quantum:** a key exchange from Alice to Bob; the node only forwards its messages. All ordinary messages are authenticated, and the spy records all of them. **Combined:** both keys go into a sound combiner. Failures, one at a time, each staying in its own part: **later**, the hard math problem (of the exchange and of any signature) is solved after the run; **device**, a QKD device leaks the QKD key outside the proof's model; **node**, the spy controls the trusted node.

| | nothing | later | device | node |
|---|---|---|---|---|
| QKD | No | No | Yes | Yes |
| Post-quantum | No | Yes | No | No |
| Both | No | No | No | No |

## Proofs

**P1 (nothing).** QKD: the proof's premises hold, so the spy has no useful information on the key. Post-quantum: the problem is not solved, so by assumption the recorded messages do not give the key. Both: she has neither input.

**P2 (later).** QKD: the key is made from the measurement results and the public messages of the run. A signing key only decides, during the run, which messages are accepted; it is not an input to the key. During the run the signature was unbroken, so the messages were authentic and the proof's premises held. That proof does not limit the spy's computing power (A p. 2; R p. 4). Learning the signing key later changes neither her quantum probes nor her record, so she learns nothing new about the key. Post-quantum: "solved" means she can now compute the decapsulation key from the recorded public key, and then the key from the recorded ciphertext. Both: she gets the post-quantum input only; a sound combiner keeps the result secret.

**P3 (device).** QKD: by definition she has the key. That real devices have failed this way is reported in A p. 2. Post-quantum: no QKD device is used. Both: she may have the QKD input, not the post-quantum one.

**P4 (node).** QKD: the node holds the key that passes through it (R p. 6: the nodes store secret classical information and must be trusted). Post-quantum: the node sees only public keys and ciphertexts; to put its own in their place it would have to forge a signature during the run, which is not among this failure's powers. Both: she has the QKD input, not the post-quantum one.

**Two at once (line 40).** With "later" and "node" she computes the post-quantum input from her record and holds the QKD input from the node. With both inputs she computes the combined key as Alice does (test 2).

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Added source `renner-wolf-2023-rebuttal` and one Learn more link to it. The two existing qkd-vs-pqc links now open at their sections (review p. 3, scarani-2009 p. 43; both sections read). The lines in docs/references.md that this lesson shares with other lessons are left as they are. A new "Could not verify" row names only the NSA statement for qkd-vs-pqc, and a new "Gaps" line says the agency positions now have picks for both sides. Curriculum sources: the 2025 UK page replaces the 2020 white paper, and Renner and Wolf are added.

The lesson links `/learn/hybrid-crypto/`, built under #288.

## Source manifest

| File | Bytes | SHA-256 |
|---|---|---|
| A, BSI PDF `Quantum_Positionspapier.pdf?v=4` | 475650 | 628a2b0552cdb7175ef8e40e2239044643e4a247677f17f48842c50b94d927c3 |
| N, ncsc.gov.uk page | 236793 | f5d17356a65cd24183510c0a35268dcdf547863f67425201d6b07df77694014c |
| R, arXiv 2307.15116v1 | 657143 | 69b31e9b547a31684805227d87d1709e0fbd2e125638bd705bf7aaa8be214fce |
| S, NIST SP 800-227 | 902987 | 41e427a461c1ae0ceed2a68dc29507400983d1d495c35631306d0f4803ca4614 |

Not checked: the NSA statement at its source, live link replay, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#300](https://github.com/alinademi/quantum-computing-central/issues/300).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
