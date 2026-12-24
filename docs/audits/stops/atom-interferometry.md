# atom-interferometry: lesson build (#189)

[Issue #189](https://github.com/alinademi/quantum-algos/issues/189). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3a470a4270455c2510d1bf6650ad17f789f7acba. Line numbers refer to `src/content/stops/atom-interferometry.mdx` at that commit. Sim `src/lib/sims/atom-interferometry.ts`, tests `atom-interferometry.test.ts`.

**Scope:** split an atom's wave and rejoin it to measure gravity, rotation and acceleration. **Needs:** interference, quantum-sensing (built).

**Model:** size of the phase k a T^2 with k = 4 pi / 780 nm and g = 9.81 m/s^2; pulses much shorter than T, constant acceleration, no rotation.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ai-01 | Light pulses split, turn back and join an atom's wave (2, 3, 16, 26-30, 52) | Method | SOURCE-VERIFIED | Geiger p. 2 | none |
| ai-02 | One atom in superposition, one answer per atom, many atoms counted (20, 32) | Postulate; method | SOURCE-VERIFIED | Geiger p. 2: two output ports counted | none |
| ai-03 | Phase = phi1 - 2 phi2 + phi3; steady acceleration gives size k a T^2; start point and speed drop out (3, 34-38, 54-58) | Derivation | PROVEN; SOURCE-VERIFIED | Proof 1; Geiger Eq. 1, p. 2 | short pulses, no rotation, non-relativistic |
| ai-04 | Share of atoms in the other state is (1 - cos Phi)/2 for ideal pulses; swings with the cosine (32, 52) | Derivation | PROVEN | Proof 2; Geiger p. 2 gives P0 + C/2 cos Phi | the sign of the cosine term depends on which state is counted |
| ai-05 | Sign: a of the atom seen from the device gives +, a of the device gives - (60) | Convention | PROVEN | Proof 1; Geiger Eq. 2 | lab gives the size only |
| ai-06 | Rotation adds size 2 k v Omega T^2 for right angles; vector form -k.(a + 2 Omega x v) T^2 (42, 62) | Derivation, first order | PROVEN | Proof 3 | first order in Omega T |
| ai-07 | Cronin Eq. 52 writes both terms with the same sign (three gratings); Geiger Eq. 2 prints opposite signs (62) | What the sources print | SOURCE-VERIFIED | Cronin p. 52; Geiger p. 2 | **Geiger's relative sign differs from Proof 3 under Geiger's own definitions**; said on the page |
| ai-08 | Earth's rotation 7.2e-5 rad/s; about 23 rad at 1 m/s and T = 0.1 s (62) | Number; calculation | SOURCE-VERIFIED; PROVEN | Cronin p. 53; 2 x 1.611e7 x 1 x 7.2e-5 x 0.01 = 23.2 | right angles assumed |
| ai-09 | k = 4 pi / 780 nm = 1.61e7 per m; 1,580,000 rad and about 252,000 turns at T = 0.1 s (40) | Calculation | PROVEN; SOURCE-VERIFIED (780 nm) | Two photons of 2 pi / lambda each; Geiger p. 3; tests | g = 9.81 is a chosen round value |
| ai-10 | The cosine fixes the phase only within a turn (40) | Mathematics | PROVEN | cos has period 2 pi and is even | none |
| ai-11 | Vibration leaves 10 to 100 mrad per shot with good isolation (44) | Experiment, review | SOURCE-VERIFIED | Geiger p. 7 | none |
| ai-12 | Dropped from rest, an atom falls about 4.9 m in 1 s (44) | Mechanics | PROVEN | g t^2 / 2; no air | launched atoms fall less far |
| ai-13 | Swept laser frequency: total size (k g - alpha) T^2, zero for every T at alpha = k g (64) | Derivation; method | PROVEN; SOURCE-VERIFIED | Proof 4; Geiger p. 6 | none |
| ai-14 | First three-pulse Raman interferometer: Kasevich and Chu 1991, sodium (66) | History | SOURCE-VERIFIED (as told by the review) | Geiger p. 5 | the 1991 paper was not read |
| ai-15 | Cesium fountain gravimeter: 20e-8 m/s^2 at 1.3 s, 3.2e-8 m/s^2 (68) | Experiment, as reported | SOURCE-VERIFIED (that the review reports it) | Geiger p. 5; its refs 48, 49 are 1999 and 2001 | Peters' papers not read |
| ai-16 | 2022 gravimeter-gradiometer: 750 nm/s^2 per root time, 5 nm/s^2 at 10,000 s, urban laboratory (69) | Experiment, as reported | SOURCE-VERIFIED (that the authors report it) | Janvier pp. 1, 4 | arXiv v1 read, not the journal version |
| ai-17 | 2000 atom beam gyroscope 6e-10 rad/s per root Hz (70) | Experiment, as reported | SOURCE-VERIFIED (that the review reports it) | Cronin Table II p. 52; p. 26 says beam | original not read |
| ai-18 | SYRTE cesium gyroscope 2000-2008: 2.4e-7 rad/s per root time, 1e-8 at 4,000 s, 2T = 80 ms (71) | Experiment, as reported | SOURCE-VERIFIED (that the review reports it) | Geiger p. 10 | originals not read |
| ai-19 | 2026 preprint dual gyroscope: 1.3e-8 rad/s per root Hz, 1.9e-10 rad/s at 4,500 s (72) | Experiment, preprint | SOURCE-VERIFIED (that the authors report it) | Gu p. 1; rubidium-87, p. 2 | preprint, not established |
| ai-20 | Dead time between shots; classical accelerometer can fill gaps; 1.08 s cycle with 2T = 240 ms (6, 74) | Method; experiment | SOURCE-VERIFIED | Geiger pp. 13, 14; Janvier p. 2 | none |
| ai-21 | Myth: a cold-atom gravimeter is not continuous (5, 6) | Statement | SOURCE-VERIFIED | As ai-20 | beam instruments are not cold-atom gravimeters |
| ai-22 | Kid picture and its break (16-20) | Picture | PROVEN | Plain form of ai-01 to ai-03 | none |
| ai-23 | Lab rows, Guess, badge, not-shown list (78-81) | Model output | PROVEN | atom-interferometry.test.ts against values typed apart from the sim | none |

## Proofs

**1. The acceleration phase.** Take instantaneous pulses, a uniform acceleration and non-relativistic motion. In the frame that falls with the atom the atom is free, and the apparatus moves: let z(t) be the position of the falling frame's origin measured from the apparatus along k. A pulse at time t acting on a path at position x imprints +k (x + z(t)) when it excites and -k (x + z(t)) when it de-excites. Let u = hbar k / m. Path A is excited at t = 0 (x = 0), moves at u until T, is de-excited at x = uT, then rests. Path B rests until T, is excited at x = 0, moves at u until 2T and is de-excited at x = uT. Laser terms: A = k z(0) - k (uT + z(T)); B = k z(T) - k (uT + z(2T)). Each path spends a time T at momentum hbar k in the excited state and a time T at rest in the ground state, so the free evolution phases are equal. Hence A - B = k [z(0) - 2 z(T) + z(2T)]. With z = z0 + v t + a t^2 / 2 this is k a T^2.

**2. The share counted.** A resonant pulse of area theta with laser phase p is, on (g, e), the matrix with diagonal cos(theta/2), upper right -i e^(-ip) sin(theta/2), lower left -i e^(ip) sin(theta/2). Apply pi/2 (p1), pi (p2), pi/2 (p3) to g. The amplitude of g at the end is -(e^(i(p1 - p2)) + e^(i(p2 - p3))) / 2, with squared size (1 + cos(p1 - 2 p2 + p3)) / 2. So the other state holds (1 - cos Phi) / 2.

**3. Rotation.** Let the apparatus turn at constant Omega about its third axis, the laser line be its second axis, and a free atom move along the first axis of the inertial frame at speed v. In apparatus coordinates its second coordinate is y(t) = -v t sin(Omega t). Then y(0) - 2 y(T) + y(2T) = 2 v T (sin Omega T - sin 2 Omega T) = -2 v Omega T^2 + terms of order v Omega^3 T^4. So the size is 2 k v Omega T^2. The recoil velocity lies along k, and k . (Omega x k) = 0, so it adds nothing at this order. In general the apparent acceleration of a free atom seen from an apparatus with acceleration a and rotation Omega is, to first order, -a - 2 Omega x v, and Proof 1 gives Phi = -k . (a + 2 Omega x v) T^2. Cross terms between a and Omega are higher order.

**4. The sweep.** A laser frequency changing at a steady rate adds beta(t) = -alpha t^2 / 2 to the laser phase (choice of sign: it cancels gravity). beta(0) - 2 beta(T) + beta(2T) = -alpha T^2, so the total is (k g - alpha) T^2.

## What goes out of date

Every performance figure. They are dated and given as reported, with no claim that any is the best.

## Search for results after 2020

On 24 December 2026: two web searches and arXiv listing queries for atom gravimeters and atom interferometer gyroscopes, 2021 onwards. The page uses two of the results. A 2022 arXiv upload of a portable gravimeter (arXiv:2203.10696) was left out because its record names a 2020 journal. Absence of a better figure here is not proof that none exists.

## Source errors and errata

- Geiger and others, Eq. 2: the relative sign of the acceleration and rotation terms differs from Proof 3 under the definitions printed under the equation. Errata search: not run.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| geiger-2020-inertial | https://arxiv.org/pdf/2003.12516v1 | arXiv v1 | 4112755 | `902a0e1c631c38d716ccad72fb7a5e9406c406bfbf52358b1e29f898a2a153ca` | Title and authors in the body; arXiv record names AVS Quantum Sci. 2, 024702 | PDF pp. 2, 3, 5, 6, 7, 10, 13, 14 |
| cronin-2009-interferometry | https://arxiv.org/pdf/0712.3703v1 | arXiv v1 | 10751838 | `fc5da20be4fbf21077fc0c62c4ce3eeb691f5b80d4225c36cd0c30beef3e2f68` | Authors in the body; arXiv record names Rev. Mod. Phys. 81, 1051 | PDF pp. 26, 52, 53 |
| janvier-2022-gravimeter | https://arxiv.org/pdf/2201.03345v1 | arXiv v1 | 1831964 | `a7f840be506ded8b00b929717d05f436d4b2d98750ac934c96a0b00abbcd4582` | Authors in the body; Crossref record of DOI 10.1103/PhysRevA.105.022801 | PDF pp. 1, 2, 4 |
| gu-2026-gyroscope | https://arxiv.org/pdf/2605.29929v2 | arXiv v2, 29 May 2026 | 1312486 | `7cdfded8f675d1a09ac4fc10ccf3fabf27322b89d23b5841c36c0d86177691ad` | Authors in the body; no journal record on arXiv | PDF pp. 1, 2 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#189](https://github.com/alinademi/quantum-algos/issues/189).
