---
title: Why learn quantum computing now?
description: Encryption is being replaced today and error correction has started to work. The large machines are not here yet, so there is time to learn the basics properly.
date: 2026-11-22
author: Quantum Computing Central
---

Because two changes that touch ordinary work are already under way. Websites and government systems are replacing part of their encryption, and labs have shown error correction that gets better as it grows. The large machine that all this points to is still not built.

That leaves time to learn the basics without rushing. Knowing them also helps you tell a real result from an excited headline.

## A record that has to stay secret

Take a medical record sent in 2027 that must stay private for 15 years, until 2042. Someone between the sender and the receiver can copy the scrambled data today and simply keep it.

Suppose the two sides agreed on their key the older way, and suppose a large quantum computer exists in 2035. The person with the copy can then open the record seven years before it stops being sensitive. Nobody knows whether such a machine will exist by then. The choice of how to send the record still has to be made now. A message that stops mattering next week is in a different position, because anyone who opens it years later finds nothing of use.

To protect records like this one, the US standards institute NIST published new methods in 2024, and a [plan for retiring the old ones](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) in 2026. The plan allows no use of RSA or elliptic curve methods under NIST standards after 2035. The post on [what the new standards change](/blog/what-the-nist-post-quantum-standards-change/) goes through them.

## How far the machines have come

A qubit is the quantum version of a bit, and real ones make mistakes often. Error correction uses many of them to protect one.

In 2024 a [Google experiment](https://arxiv.org/abs/2408.13687v1) protected one qubit using 101 qubits on a chip. Making the protecting code bigger made the protected qubit better, which theory had predicted many years before. The post on [what below threshold means](/blog/what-below-threshold-means/) explains it with the numbers.

Now compare that with a hard job. One [estimate from 2025](https://arxiv.org/abs/2505.15917), a preprint, says that breaking a 2,048-bit RSA key takes under a million qubits running for under a week. It assumes each basic operation fails about 1 time in 1,000. The experiment above used about one ten-thousandth of that number of qubits.

The target also moves. In 2019 the same author had co-written an estimate of 20 million qubits for the same job. Better methods cut the qubit count about twentyfold in six years, without any new hardware. The newer recipe does run longer, since the old one needed only eight hours. A [2026 preprint](https://arxiv.org/abs/2602.11457v2) from a company goes lower still, to under 100,000 qubits running for about a month. Its design also links qubits that are not neighbors. Nobody knows when such a machine will exist. Both the machines and the recipes are changing.

## What you actually learn

Most of the subject rests on a few rules about numbers called amplitudes. Every possible result has one. To get the chance of a result, you multiply the size of its amplitude by itself.

Say a qubit has amplitude 0.96 for the result 0 and −0.28 for the result 1. Then 0 comes up about 92% of the time, and 1 about 8% of the time. The two add to 100%, as the chances of all results must. The minus sign vanished in that step. It comes back later, because amplitudes with opposite signs can cancel each other before you look, and ordinary chances can never do that.

Much of what a quantum computer does well is arranging that cancelling. The post on [whether it tries every answer at once](/blog/does-a-quantum-computer-try-every-answer/) works a small search by hand, with nothing harder than an average.

For the start you need to multiply, to take a square root now and then, and to know what a chance is. Later you meet [vectors](/learn/vectors/), which are lists of numbers you can draw as arrows, and [matrices](/learn/matrices/), which are tables that change those lists. [Complex numbers](/learn/complex-numbers/) come in too. Each of these has its own lesson here, so you can pick it up when you need it.

You do not have to know physics to begin. It helps later if you want to understand how the hardware is built.

## What learning it will not give you

It will not promise you a job. Nobody can say how many quantum jobs there will be, or when.

Do not expect a faster computer for everyday work either. The large speedups known so far are for special kinds of problem. Finding the factors of the large numbers behind RSA is the best known one.

Learning it does give you a way to judge claims. When someone says that a machine with so many qubits has done something amazing, you can ask what the qubits were used for, how often they failed, and what an ordinary computer does with the same task.

## Who gains from starting now

If you look after software or data, the encryption change is already your business. You can learn which of your systems rely on the older methods without knowing any quantum theory. The theory tells you why those methods are at risk.

If you are a student, the same mathematics of vectors and chances is used in many other subjects, so the time is not wasted if your plans change.

## Where to start

Our [First steps](/learn/probabilistic-bits/) path has 11 short lessons, and each one has a small lab that runs in your browser. It begins with ordinary coins and chances, and it ends with two qubits that are entangled.

Open the first one, Bits and coins, guess what the lab will show before you press anything, and see how often you are surprised.
