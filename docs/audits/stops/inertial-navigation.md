# inertial-navigation: lesson build (#220)

[Issue #220](https://github.com/alinademi/quantum-algos/issues/220). Writer evidence for a new lesson. Audited 2026-12-24 at commit f75c080ddd4ad95b8e6cf8f4141ea4687880d1dc. Line numbers refer to `src/content/stops/inertial-navigation.mdx` at that commit. Model `src/lib/sims/inertial-navigation.ts`, tests `inertial-navigation.test.ts`.

**Scope:** cold-atom accelerometers and gyroscopes for navigation without GPS. **Needs:** atom-interferometry (built, linked); it owns the phase, vibration, dead time and hybrid figures. The curriculum line is changed in this commit: it said "first flight trials in 2024 and 2025", but a cold-atom accelerometer had flown by 2011, and the 2025 trials of cold-atom inertial hardware found were at sea.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| in-01 | Inertial navigation adds up acceleration and turns, so sensor errors become position errors (3, 16, 26) | Principle | PROVEN | P1 | none |
| in-02 | Steadier sensors slow the drift and do not remove it; a constant gyroscope bias keeps adding (3, 5-6, 18) | Consequence of the model | PROVEN | P2 | said of the simple model |
| in-03 | 7.7 millionths of g: about 14 m at 10 minutes flat, 13 m on a round Earth (30) | Calculation | PROVEN | P1, tests | size taken from a static test, used as an example |
| in-04 | Sensitivity, stability, accuracy (32) | Definition | PROVEN | definitions, used consistently below | none |
| in-05 | Model, assumptions and both equations; period 84.4 minutes; early bt²/2 and gΩt³/6 (40-50) | Formula | PROVEN | P1; radius from the NASA fact sheet | assumptions in the visible text |
| in-06 | Gyroscope stability limit 10⁻⁹ to 10⁻¹⁰ rad/s; first uses expected where steadiness matters and it is quiet (52) | Review's statement | SOURCE-VERIFIED | Geiger review p.12 | marked as a 2020 review |
| in-07 | Hybrid triad, standing still: 6 × 10⁻⁸ g after 24 h, 50-fold over classical, accuracy 7.7 µg; no position measured (52) | Report of experiment | SOURCE-VERIFIED | Templier p.2, p.4 | said to be no navigation test |
| in-08 | 2011: cold-atom accelerometer aboard a parabolic-flight aircraft, resolution over 300 times below the plane's fluctuations, mechanical accelerometers beside it (56) | Report of experiment | SOURCE-VERIFIED | Geiger and others 2011 p.1, p.2 | not a navigation test |
| in-09 | 9 May 2024 flight with an optical clock and core parts of a quantum inertial sensor (57) | Government statement | SOURCE-VERIFIED | UKRI, 13 May 2024 | marked; no position error |
| in-10 | 2024 flights, AOSense quantum inertial unit, magnetic system and star tracker, four hours without GPS (58) | Company claim | SOURCE-VERIFIED | Boeing, 11 March 2025 | marked; its "can lead to" error figure is left out |
| in-11 | Sea trials: Imperial with the Royal Navy in the Arctic; Strathclyde and CPI TMD cold-atom accelerometer (59) | University statement | SOURCE-VERIFIED | Imperial and Strathclyde, 18 December 2025 | marked; no position error |
| in-12 | Q-CTRL: map matching with a quantum magnetometer; February 2025; 515 m against 19 km after 365 km with airspeed only; the 22 m figure used a GPS-derived velocity (61) | Company preprint | SOURCE-VERIFIED | Q-CTRL p.3, p.5, p.7 | kept apart from inertial sensing; the GPS-fed figure is said to be so |
| in-13 | Lab rows and the guess (65-67) | Calculation | PROVEN | P1, tests | guess is for minutes, said |

## Proofs

**P1.** One level axis. Let x be the position error and φ the tilt of the system's idea of level against the truth. A tilt lets gravity into the accelerometer reading, so ẍ = b + gφ. The system turns its idea of level to follow its own computed position on a round Earth of radius R, so φ̇ = Ω − ẋ/R. Small errors, no rotation of the Earth, constant b and Ω.
With Ω = 0: ẍ = b − (g/R)x, with x(0) = ẋ(0) = 0. So x = (b/ω²)(1 − cos ωt), ω = √(g/R). Period 2π/ω = 84.4 min for g = 9.81 m/s², R = 6,371 km. Largest value 2b/ω².
With b = 0: differentiate once, so d³x/dt³ = gΩ − ω²ẋ. Then v = ẋ has v̈ + ω²v = gΩ with v(0) = v̇(0) = 0, so v = ΩR(1 − cos ωt) and x = ΩR(t − sin(ωt)/ω).
Series for small ωt give bt²/2 and gΩt³/6. The tests step these equations numerically and compare.

**P2.** A steadier sensor means smaller b and Ω. Both closed forms are proportional to them, so the error is smaller and not zero. The gyroscope term has mean rate ΩR, so it grows without limit for any Ω that is not zero.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages. The Royal Navy's page about the Arctic trial answered 403 and was not retried; the Imperial College statement is used.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| geiger-2020-inertial | arXiv v1 | 4112755 | `902a0e1c631c38d716ccad72fb7a5e9406c406bfbf52358b1e29f898a2a153ca` | arXiv stamp | 12 |
| templier-2022-triad | arXiv v1 | 5354913 | `0447193002065fa9e9bd0f57285e85acf447fbbafb960a0c8b310159a9844baf` | arXiv stamp | 1, 2, 4, 10 |
| geiger-2011-airborne | arXiv v1 | 1440213 | `12b386aae17cd510566d84a3e33d48235828c5ca7b444eee5c7c7ef9bce5f378` | arXiv stamp | 1, 2 |
| muradoglu-2025-magnav | arXiv v1 | 3676642 | `1e63667287e4a9a8447da1f8c3942945be48ec9f3ba92a758806001f8bd7d669` | arXiv stamp, title | 1-3, 5-7 |
| ukri-2024-flight | read 2026-12-24 | 78520 | `5201c345a0b4e9ae510cb941f8a3543c9bd5ca375dae7cfc79df4f4f5bcec6b5` | page title and date | HTML |
| boeing-2025-flight | read 2026-12-24 | 263324 | `1b52e0f2a88ee56044463b2d7658ed5c8bb8740a38edf9cb897ff429ba526c08` | page title and date | HTML |
| imperial-2025-arctic | read 2026-12-24 | 51890 | `5cfb97e4d78c5f18d2b6af5b6c18852df4a043ea57e9f1c436e20ce666108b7b` | page title and date | HTML |
| strathclyde-2025-harlequin | read 2026-12-24 | 44585 | `0b68e166621b7b259c4e6e727dddc4c7dab8f3497e938f268b84cfb1b9bf40c0` | page title and date | HTML |
| nasa-earth-factsheet | read 2026-12-24 | 5490 | `1b06e3ec31249d063d40d1b38837fac89ddcd2f4b25268b38e8a6d5f413e70ef` | page title | HTML |

**Not checked:** journal versions of the arXiv papers; errata; a complete list of trials (two web searches, not a systematic one); the US Space Force's 2025 orbital test of a quantum inertial sensor, which the page does not mention; screen readers (#587).

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#220](https://github.com/alinademi/quantum-algos/issues/220).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Notation only (48): the third derivative is written d³x/dt³ in place of three dots, which rendered beside the letter. Same equation; status as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
