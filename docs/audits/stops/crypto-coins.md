# crypto-coins: lesson build (#250)

[Issue #250](https://github.com/alinademi/quantum-algos/issues/250). Writer evidence for a new lesson. Audited 2026-12-24 at commit ce3b20f012abb4bb069e0ad5564515e3c0b69778. Line numbers refer to `src/content/stops/crypto-coins.mdx` at that commit.

**Scope:** which public keys on Bitcoin and Ethereum can be read, what a future quantum computer could do with them, and proposed fixes. **Needs:** rsa, hash-signatures. discrete-log owns the algorithm, q-day the machine estimates over time, pqc-migration official dates. No wallet advice, no price.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cc-01 | Shor could turn a public key into a private key; visible keys first; no such computer today; mining not the weak part; myth (2-6) | Report | SOURCE-VERIFIED | Babbush et al. p.6, p.20; Aggarwal et al. p.1; ethereum.org | none |
| cc-02 | Public lock picture (kid) | Picture | PEDAGOGICAL | Babbush et al. p.12 | break said |
| cc-03 | Elliptic curve signatures; address often only a hash; at rest and on spend | Report | SOURCE-VERIFIED | Babbush et al. p.6, p.12 | preprint marked |
| cc-04 | Reused P2PKH address leaves coins exposed at rest (worked example) | Example | SOURCE-VERIFIED | Babbush et al. p.12 | none |
| cc-05 | P2PK and Taproot show a key; an Ethereum account shows it after its first transaction | Report | SOURCE-VERIFIED | Babbush et al. p.12-13; ethereum.org | none |
| cc-06 | Mining: relatively resistant for ten years (2017); a generous quantum miner more than 100 times slower than one mining machine | Report | SOURCE-VERIFIED | Aggarwal et al. p.1; Babbush et al. p.20 | none |
| cc-07 | Under 500,000 physical qubits; no such machine | Estimate report | SOURCE-VERIFIED | Babbush et al. p.1, p.4 | preprint, authors from Google and elsewhere |
| cc-08 | About 9 minutes (1450 qubits, 70 million Toffolis) or 12 (1200, 90 million), half precomputed, error 1e-3, reaction 10 us, round 1 us; block about 10 minutes; win chance a little under 41% with no congestion | Estimate report | SOURCE-VERIFIED | Babbush et al. p.1, p.8, p.9, p.15; Fig. 6 caption p.16 | every assumption in the same paragraph |
| cc-09 | About 6.9 (also 6.7) million bitcoin behind readable keys, 2.3 million of it unspent from for five years; exposed is not stolen or lost | Data report | SOURCE-VERIFIED | Babbush et al. p.14 (Fig. 5), p.19 (Fig. 7), p.37 (Fig. 13) | their count, dated April 2026; two totals said |
| cc-10 | BIP 360: Draft, P2MR, long exposure only | Proposal report | SOURCE-VERIFIED | BIP 360 preamble and Abstract, read 2026-12-24 | status dated |
| cc-11 | Ethereum plan: opt-in signatures, validators, base layer target first half of 2027, no confirmed dates | Plan report | SOURCE-VERIFIED | ethereum.org page read 2026-12-24 | only what the page says; a target is not a promise |
| cc-12 | Lab table and guess | Lookup | SOURCE-VERIFIED | Babbush et al. p.12-13; BIP 360; ethereum.org; table test | says visible yes or no, never safe |

## Proofs

None. This lesson reports sources. The lab is a lookup table tested against a hand table.

## Source errors and errata

Babbush et al. gives two totals for bitcoin behind readable keys: about 6.9 million (Fig. 5 caption, p.14) and about 6.7 million (Fig. 7 caption, p.19). The page gives both. No erratum was searched for. Aggarwal et al. also give an optimistic 2017 date for a breaking machine; the page leaves it out.

## Registry changes

Added bip-360-p2mr and ethereum-org-2026-quantum, and babbush-2026-ecc as third reading pick.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| babbush-2026-ecc | https://arxiv.org/pdf/2603.28846v2 | 1964648 | `1f59d951d24f360bb5fd89a25b22f28825519c65e17428f5ab204e7c2106ae99` | 1, 4-6, 8-9, 12-16, 19-20, 37-38 |
| aggarwal-2018-bitcoin | https://arxiv.org/pdf/1710.10377v1 | 2682147 | `ea47fcdff2f06fa7e51f6288c09e90128e1b8c38665533b1d763da07b40e6e53` | 1-2, 8 |
| bip-360-p2mr | https://raw.githubusercontent.com/bitcoin/bips/master/bip-0360.mediawiki | 36425 | `d67c5ad1dc88b6c7f8b7034850679b5e468e61d6925bba20422a361ce080ba36` | preamble, Abstract, exposure section |
| ethereum-org-2026-quantum | https://ethereum.org/roadmap/security/quantum-resistance/ | 367880 | `af27295d3bd1c7444aedaef4608460a6859b674bd1f80408d42611b5108b739c` | whole page |

**Not checked:** the preprint's circuits (not published) and its zero-knowledge proof; its chain data and counts; journal version of Aggarwal; other blockchains; screen readers (#587). The status of BIP 360 and the Ethereum plan will age.

**Join:** none needed. `q-day`, `discrete-log`, `hash-signatures` and `pqc-migration` are on main and linked.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#250](https://github.com/alinademi/quantum-algos/issues/250).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
