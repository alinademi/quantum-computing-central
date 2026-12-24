# quantum-internet: lesson build (#130)

[Issue #130](https://github.com/alinademi/quantum-algos/issues/130). Writer evidence for a new lesson. Audited 2026-12-24 at commit 187be4914d15a268569a40c09e0ea3c0f328749e. Line numbers refer to `src/content/stops/quantum-internet.mdx` at that commit. Sim `src/lib/sims/quantum-internet.ts`, tests `quantum-internet.test.ts`.

**Scope:** six stages from trusted-repeater networks to quantum computing networks, and what each unlocks. **Needs:** teleportation (built).

**Model:** a stage is read from five yes or no abilities of the end users, in order, on top of keys made hop by hop. A higher stage includes the lower ones, so the unbroken run of abilities sets the stage. No hardware, rate, distance or noise.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qi-01 | Six stages, in this order and with these names, sorted by what end users can do (3, 26-33, 41) | Classification | SOURCE-VERIFIED | Wehner et al. pp. 4-6; RFC 9583 Section 5; Azuma et al. pp. 49-50 | Attributed, dated 2018 |
| qi-02 | A higher stage keeps what lower ones do; a network reaches a stage only if all end users have the ability (3, 41) | Definition | SOURCE-VERIFIED | Wehner et al. Table 1 note and p. 6 | none |
| qi-03 | Stage 1: stations learn the key, no qubit goes end to end (6, 16, 28) | Definition | SOURCE-VERIFIED and PROVEN | Wehner et al. p. 4: keys "provided that all intermediary nodes are trusted", no end to end transmission of qubits; P1 | none |
| qi-04 | Stage 2: send a qubit to any user; keys without trusted stations; lost signals may be discarded, not the same as sending an unknown qubit (29, 43) | Definition | SOURCE-VERIFIED | Wehner et al. pp. 4 and 5 | none |
| qi-05 | Stage 3: entanglement between any two users, certain or signaled, no memory; device-independent keys (30, 43, 45) | Definition | SOURCE-VERIFIED | Wehner et al. p. 5 and Table 1 | none |
| qi-06 | Stage 4: memory and any local operation, unknown qubits can be transferred (31, 43) | Definition | SOURCE-VERIFIED | Wehner et al. p. 6 and Table 1 | none |
| qi-07 | Stages 5 and 6: few fault-tolerant logical qubits that can still be simulated, then more than can be (32, 33, 43) | Definition | SOURCE-VERIFIED | Wehner et al. Table 1 | none |
| qi-08 | Examples per stage; a task may move lower later (45, lab) | Reported | SOURCE-VERIFIED | Wehner et al. Table 1, pp. 4-6; Azuma et al. p. 50 | "Examples in the 2018 paper" |
| qi-09 | XOR relay: Bob gets Alice's hop key, the station knows it, an outsider learns nothing when hop keys are random and secret (35) | Exact | PROVEN | P1; tests run all 256 key pairs | Condition stated |
| qi-10 | In 2018, only first-stage networks in cities outside the lab; a satellite had joined two end points (47) | Dated state | SOURCE-VERIFIED | Wehner et al. p. 4 | Attributed and dated |
| qi-11 | Satellite pairs to two ground stations 1203 km apart (47) | Experiment | SOURCE-VERIFIED | Yin et al. p. 1 | none |
| qi-12 | 2024: two diamond qubits 10 km apart entangled through 25 km of installed fiber with heralding (49) | Experiment | SOURCE-VERIFIED | Stolk et al. p. 1 | none |
| qi-13 | 2024: two atomic memories 12.5 km apart entangled in a three-node testbed in Hefei, over city fiber (49) | Experiment | SOURCE-VERIFIED | Liu et al. p. 1; deployed fiber in Methods, PDF p. 20 | none |
| qi-14 | Those two papers report experiments, not a network end users can sign up for (49) | Reading of the sources | SOURCE-VERIFIED | Stolk et al. (a link between two nodes); Liu et al. (a testbed) | Said of these two papers only |
| qi-17 | A November 2026 preprint reports keys from entangled photons with no trusted station and receivers in three different Slovak cities (47) | Preprint claim | SOURCE-VERIFIED (that they report it) | Borges et al. abstract, Section 2 and acknowledgments (institutions hosting the nodes) | Not peer reviewed. The authors say their key processing can exceed the finite-key bound; the page makes no security claim for it |
| qi-18 | 2020: keys for all 28 pairs of eight users from one entangled source, no trusted station; receivers in one laboratory, four links looped through installed city fiber, the others spools or short fibers; post-selected, so stage 2 (47) | Experiment | SOURCE-VERIFIED | Joshi et al. PDF pp. 1-4; Wehner et al. p. 4 for the stage | "It was a trial" |
| qi-15 | Picture limit (20) | Model | PROVEN | P1 uses XOR, not boxes | none |
| qi-16 | Lab: five switches, stage, trust and examples, "Classical demo" (53-55) | Model output | PROVEN | Tests run all 32 settings | none |

## Proofs

**P1. XOR relay.** The station holds hop keys k1 (with Alice) and k2 (with Bob) and announces a = k1 XOR k2. Bob computes a XOR k2 = k1. The station knows k1 and k2, so it knows k1. Let k2 be uniform, secret and independent of k1. For each value of a and each k1 there is exactly one k2 with k1 XOR k2 = a, so P(a given k1) = 2^-n for every k1. The announcement therefore says nothing about k1.

## Search for newer results

Done on 2026-12-24, for work from January 2025 to December 2026.

**Searched.**
- arXiv API, submission dates 2025-01-01 to 2026-12-31, the newest 40 results of each query: entanglement with deployed fiber; entanglement with metropolitan network; heralded entanglement with kilometers, metropolitan or deployed; entanglement distribution with users and network; quantum memory with entanglement, field, deployed or urban and km; quantum network with end users, operational, commercial or open access; satellite entanglement distribution with ground and experiment; teleportation with metropolitan or deployed; device-independent key distribution with km or deployed.
- Crossref, journal articles from 2025: "quantum internet stage network demonstration" and "entanglement distribution deployed metropolitan network users".
- Web search for announced networks and entanglement services.

**Found, and used.** A preprint of November 2026 on a Slovak national network segment (Borges et al., arXiv:2611.17265v1): in the lesson, qi-17. Its introduction names earlier networks without trusted nodes, among them an eight-user city network (Joshi et al., Science Advances 6, eaba0959, 2020). That 2020 work is before the search window and is the change since 2018 that the lesson tells first, qi-18.

**Found, not used, because they do not change what the lesson says.**
- Heralded entanglement between two memories 14.5 km apart over city fiber in Hefei, with a Bell violation (arXiv:2508.17940v2; Nature Photonics 2026). Same kind of result as the two 2024 experiments.
- Entanglement swapping over installed fiber in New York City (arXiv:2602.15653v2) and atom to photon entanglement over 24 km of installed fiber (arXiv:2607.08513v1). Experiments.
- Device-independent key distribution over spooled fiber in a laboratory (arXiv:2602.09596v1), and a memory to memory result over 420 km that uses coiled fiber (arXiv:2504.05660v1).
- A company page for a commercial network in Chattanooga (https://quantum.epb.com/about-our-network/) that offers companies access to entangled photons. It claims no stage of the list and is not a paper.

**What the search cannot rule out.** It read titles of the newest results, then abstracts of the closest ones, not every paper. Work outside arXiv and Crossref, in other languages, or not announced in public can be missing. So can private or government networks. No search can show that no network above stage 1 is in use anywhere, and the lesson does not say that.

## Reported theorems

No theorem is used. The stages are a classification.

## Source errors and errata

Crossref showed no correction on 2026-12-24 for Wehner et al., Yin et al., Stolk et al. or Liu et al. Liu et al. was read in arXiv v1, whose title differs from the Nature title. Joshi et al. was read in arXiv v4; Crossref shows no correction for the Science Advances article. Not checked: whether the published texts of Yin, Stolk and Liu differ from the arXiv versions cited.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| wehner-2018-vision | no reader link | Publisher layout, copy from the authors' institute site | 639102 bytes | `74e5fd9345fb9a3b06d08076506f0088a2bdd8e47bf1d2c25db1d7d08e64ba73` | Title and authors | pp. 4-6 |
| wang-2024-rfc9583 | https://www.rfc-editor.org/rfc/rfc9583.html | RFC 9583, Informational | 200, 162072 | `20c3f88238bfb284df09ee64f99bdc669eb32f3b9892a95217737f677c246f2c` | Title page | Section 5 |
| azuma-2023-repeaters | https://arxiv.org/pdf/2212.10820v2 | arXiv v2 | 200, 14420039 | `c2cb2bd70519786b3eba25502e54e0874a3fba2ed969285fa5370d302ca09fcf` | Title and authors | PDF pp. 49-50 |
| yin-2017-satellite | https://arxiv.org/pdf/1707.01339v1 | arXiv v1 | 200, 1410199 | `9aec57ed86d6e900d6c5568ad3a9c1a36406235e37415bc241aef7a0032e9d18` | Title and authors | PDF p. 1 |
| stolk-2024-metro | https://arxiv.org/pdf/2404.03723v1 | arXiv v1 | 200, 6357228 | `70dc79cfc6027ceed8c2690ee8ee91fd277fd39d554be1272774d2cab35385f6` | Title and authors | PDF p. 1 |
| joshi-2020-network | https://arxiv.org/pdf/1907.08229v4 | arXiv v4 | 200, 5943574 | `027a95c31e6e12595122742d9af3c3b0f05ff85032d88f0049bc5242a91b3ffa` | Title and authors | PDF pp. 1-4 |
| borges-2026-network | https://arxiv.org/pdf/2611.17265v1 | arXiv v1 | 200, 11207996 | `7f017b7ffb2da701255ff7a5dfcacafc588a1369fb8da428dd45c2c61ce89077` | Title and authors | PDF pp. 1, 8, 10 |
| liu-2024-metro | https://arxiv.org/pdf/2309.00221v1 | arXiv v1 | 200, 9704773 | `9340020cf8a8e1581814c01de1108df7743ea705ccd9278055b8360797ef7981` | Title and authors | PDF pp. 1 and 20 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#130](https://github.com/alinademi/quantum-algos/issues/130).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 28): "trust every station" now links `/learn/trusted-nodes/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
