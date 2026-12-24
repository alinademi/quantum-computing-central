# variational: claim records for changed claims

The lesson's audit of record is [batch 11](../batch-11.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

Ticket #640. One figure changed in `src/content/stops/variational.mdx` (24). Independent review passed on 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6: the `Review:` line on [#640](https://github.com/alinademi/quantum-computing-central/issues/640). No new source and no new reader link.

| ID | Claim (line) | Status | Proof |
|---|---|---|---|
| variational-r01 | "From θ = 1 radian with learning rate 0.5, one update gives about 1.421 radians, lowering the energy from about 0.540 to 0.149." (24) | PROVEN | E(θ) = cos θ, so E′(θ) = −sin θ. One step is θ₁ = 1 − 0.5·E′(1) = 1 + 0.5 sin 1 = 1.420735…. E(1) = cos 1 = 0.540302… and E(θ₁) = cos θ₁ = 0.149498…, which rounds to 0.149. The line said 0.150 before. |
