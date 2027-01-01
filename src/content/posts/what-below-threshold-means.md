---
title: What does below threshold mean in error correction?
description: It means the parts of the machine are good enough that a bigger code makes fewer mistakes. A Google team showed this on one stored qubit in 2024.
date: 2026-12-15
author: Quantum Computing Central
---

Qubits make mistakes. Error correction spreads the information of one qubit over many qubits and keeps checking them. Adding more qubits brings more checks, and it also brings more places where something can go wrong.

Below threshold means the parts are good enough that the checks win. A bigger code then keeps the information better than a smaller one. Above threshold, adding qubits makes the stored information worse.

## One stored qubit on a real chip

In 2024 a Google team [reported an experiment](https://arxiv.org/abs/2408.13687v1) on a chip made of superconducting circuits. They stored one qubit of information with a method called the surface code.

Two words help here. The qubits on the chip are called physical qubits. The one protected qubit that they carry together is called the logical qubit.

The size of the code is given by a number called the distance. A larger distance uses more physical qubits. The team tried distances 3, 5 and 7. About every 1.1 millionths of a second, the chip ran one round of checks, which is about 900,000 rounds a second.

| Distance | Physical qubits in the code | Chance of a logical error in one round |
|---|---|---|
| 3 | 17 | 0.650% |
| 5 | 49 | 0.303% |
| 7 | 97 | 0.143% |

The largest run used 101 qubits, because four extra ones helped with cleanup. The results of the checks were read afterwards by a neural network, a kind of program that learns from examples. The error numbers for distances 3 and 5 are averages over several places on the chip.

Read the last column from top to bottom. Each step up in distance cuts the error to a bit less than half. The paper's fitted number for this is 2.14, give or take 0.02, and it is written with the Greek letter Λ (lambda). A Λ above 1 means below threshold. A Λ under 1 means a bigger code does worse.

## What 0.143% in one round adds up to

A chance of 0.143% sounds tiny, but the rounds keep coming. Run 250 of them, which takes about a quarter of a thousandth of a second, and the chance that the stored bit has flipped is about 26%.

Even so, this was a real gain. The logical qubit kept its information about 2.4 times as long as the best single physical qubit on the same chip. This is called passing break-even.

## The wrong side of the threshold, on a real chip

A team at the University of Science and Technology of China [published a similar test](https://physics.aps.org/featured-article-pdf/10.1103/rqkg-dw31) in December 2025. They had a specific problem. Their qubits sometimes slipped out of the two states 0 and 1 into a higher one, and then stayed there and spoiled later checks. This is called leakage.

They built a way to push leaked qubits back using microwave pulses. With it, going from distance 3 to 5 to 7 lowered the error per round from 1.532% to 1.012% to 0.783%. Their Λ was 1.40.

Without that cleanup, their Λ was under 1. The larger codes did worse than the smaller ones on the same chip. This shows that a surface code does not get better just because it is bigger.

## How far there is to go

The Google paper says many uses need error rates below 1 in 10 billion. The 0.143% above is about 1 in 700.

A little arithmetic shows how far. Each step of 2 in distance divides the error by 2.14. From distance 7 to distance 27 is ten such steps. If each one keeps dividing by 2.14, the ten together divide the error by about 2,000. That brings 0.143% to a bit under 1 in a million.

The authors project the same: a distance-27 logical qubit, using 1,457 physical qubits, to reach about 1 in a million. This is a forecast from the measured trend, and nobody has built it. All those qubits buy just one logical qubit.

Improving the parts helps even more. Λ depends on how far the physical error rate sits under the threshold. The same paper estimates that halving the error of every part would make a distance-27 logical qubit about 10,000 times better.

## What has changed since 2024

The error per round has come down. In July 2026 a Google team published a distance-7 result of 0.0772% in the journal Nature, a bit over half of the 2024 figure ([free preprint](https://arxiv.org/abs/2511.08493v4)). They let a learning program tune the chip's control settings and used a newer method to read the check results.

These two numbers do not make a clean before and after, because the tuning and the reading method both changed. The preprint also [gives no Λ for that run](https://arxiv.org/pdf/2511.08493v4#page=18), because the tuning was done only at distance 7 and this could make the number look too good.

A different kind of machine has gone much lower. In an [October 2026 preprint](https://arxiv.org/abs/2610.24077), a team at the company Quantinuum used trapped ions and another code, the color code. They report about 0.0005% per round at distance 7, with a Λ of about 12. Only 3 errors showed up in 29,000 runs of 20 rounds each, so the true rate could be somewhat lower or almost twice as high. The checks were read after the runs, as in 2024. The machine and the code both differ from Google's, so you cannot put the two numbers side by side.

The basic finding of 2024 stands, and the China result shows that another group can get below threshold with a surface code.

## What below threshold does not show

The numbers above come from storing a qubit and reading it back. A useful computer also has to run operations on many logical qubits without losing this protection, and the memory tests here did not do that.

The results of the checks also have to be worked through fast enough. The 0.143% figure came from working through the data after the run. The 2024 team did keep up while the chip was running, but only up to distance 5, on a smaller chip.

Rare events are another problem. In a test with a simpler code that catches only one kind of error, the Google team saw the errors stop falling at about 1 in 10 billion. Bursts of errors hit about once an hour, and the team did not yet know why.

Theory says that once errors are below a threshold, long computations [become possible in principle](https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=200). The threshold depends on the code and on the kind of noise, so it is not one fixed number for all machines. The experiments show the first steps of that promise on real hardware.

If you wonder why a qubit cannot be protected in the easy way, by making spare copies of it, read the [No-cloning](/learn/no-cloning/) lesson next.
