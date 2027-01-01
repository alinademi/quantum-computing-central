---
title: Does a quantum computer try every answer at once?
description: It can give every answer a share of its state, but one measurement shows only one of them. Here is what it does instead, with numbers you can check.
date: 2027-01-01
author: Quantum Computing Central
---

Not in the way people picture it. A quantum computer can start with every possible answer in its state, so that part of the story is true. When you look, though, you get one answer, picked by chance. If one answer among a thousand is right and you look straight away, your chance of seeing it is one in a thousand. A blind guess does just as well.

The useful work happens before you look. A program has to move the chance away from the wrong answers and onto the right one. How far it can do that depends on the problem.

## A door with ten switches

Picture a locked door with ten switches beside it. Each switch is up or down, which makes 1,024 ways to set them. Exactly one setting opens the door, and you have no hint which one.

A person tries one setting, then another, and never repeats one. On average that takes about 512 tries.

To give this job to a quantum computer, the door has to be written as a program that runs inside the machine. The program takes a setting and answers yes or no. A real door with real switches cannot be tried this way.

Now take ten qubits, one for each switch, all set to 0. A qubit is the quantum version of a bit. Apply a [Hadamard gate](/learn/hadamard/) to each one. All 1,024 settings now have the same [amplitude](/learn/superposition/). An amplitude is a number attached to a possible result. In this post every amplitude is a plain number, positive or negative. Multiply it by itself and you get the chance of seeing that result.

Here each amplitude is 1/32, and 1/32 times 1/32 is 1/1,024.

Run the door program once on this state. The state now holds a yes or a no for all 1,024 settings. Then you [measure](/learn/measurement/). You see one setting with its answer, picked at random, and it is almost always a no. The other 1,023 answers are gone. Ronald de Wolf's course notes make this point for any calculation run this way ([section 2.3](https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=28)).

## What the program does instead

Amplitudes can be negative, and chances cannot. A positive part and a negative part can add up to zero. This is called [interference](/learn/interference/).

You can follow it by hand with two switches. There are four settings: 00, 01, 10 and 11, where 1 means up. Say the door opens on 10.

Start with the same amplitude, 0.5, on all four. Each chance is 0.5 times 0.5, which is 25%.

Next, the door program flips the sign of the amplitude wherever its answer is yes. Only 10 changes, to −0.5. All four chances are still 25%, because a number times itself comes out positive either way.

The last step uses the average of the four numbers. Add 0.5, 0.5, −0.5 and 0.5, then divide by four. You get 0.25. Now move each number to the other side of that average, the same distance away. The number 0.5 sits 0.25 above the average, so it lands 0.25 below, on 0. The number −0.5 sits 0.75 below, so it lands 0.75 above, on 1.

| Step | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| Start | 0.5 | 0.5 | 0.5 | 0.5 |
| Flip the sign of the yes | 0.5 | 0.5 | −0.5 | 0.5 |
| Move across the average | 0 | 0 | 1 | 0 |

Measure now and you get 10 every time. Nobody had to tell the machine in advance which setting was right. Its yes put a minus sign in one place, and the averaging step turned that minus sign into a large chance.

This method is Grover's search algorithm.

## The same method with ten switches

With 1,024 settings, one round of flipping and averaging is not enough. You repeat the round, and each round runs the door program once. This table assumes an ideal machine that makes no mistakes.

| Rounds | Chance of seeing the right setting |
|---|---|
| 0 | about 0.1% |
| 1 | about 0.9% |
| 12 | about 50% |
| 25 | about 99.9% |
| 50 | about 0.02% |

Twenty-five runs of the door program replace about 512 tries by hand, which is a large saving. With twenty switches there are about a million settings, and the count is about 800 rounds against about 520,000 tries.

Look at the last row. Fifty rounds do much worse than twenty-five, because the amplitude goes past its highest point and starts coming back down. You have to stop at the right time. You can work out that time here because you know that exactly one setting opens the door.

## Could a better program need fewer runs?

Not for this job. Suppose all you can do is hand settings to the door program and use its answers. Then the proven limits are tight. With a single run, no quantum method does better than about 1 chance in 114, and with 12 runs none does better than about 1 in 2. No method can be sure of the right setting with fewer than 25 runs ([Dohotaru and Høyer, Theorem 9](https://arxiv.org/pdf/0810.3647v1#page=6)).

So the number of runs grows like the square root of the number of settings. The square root of a million is a thousand, which is still a lot of runs. The proof treats the door program as a sealed box. It does not cover a method that opens the box and uses what is inside.

## When a quantum computer does much better

Large gains come from problems with a pattern inside them. Factoring is the famous case: finding which two numbers multiply to give a third.

Take 21. Start at 1, keep doubling, and each time keep only the remainder after dividing by 21. You get 1, 2, 4, 8, 16, 11, and then 1 again. The list repeats every six steps. Half of six is three, and 2 × 2 × 2 is 8. One less than 8 is 7, and one more is 9. The number 7 divides 21, and 9 shares the factor 3 with it. So 21 is 7 times 3.

For the numbers with hundreds of digits that are used in keys, no known method lets an ordinary computer find the length of that repeat in reasonable time. [Shor's algorithm](https://arxiv.org/pdf/quant-ph/9508027v2#page=15) finds it with a quantum computer, by making most of the useless results cancel, so that a measurement points toward the length. It never tries possible factors one by one.

Running this on the keys used today needs a far larger machine than anyone has built. For a 2,048-bit RSA key, a [2025 preprint](https://arxiv.org/abs/2505.15917) estimates under a million qubits running for under a week. A [2026 preprint](https://arxiv.org/abs/2602.11457v2) from a company gives under 100,000 qubits running for about a month, on a design that also links qubits that are not neighbors.

## What to ask when you read this claim

A square-root saving sounds useful, but a quantum computer is slow at each step once it has to correct its own errors. A [2021 estimate](https://arxiv.org/abs/2011.04149) concluded that savings of this size are unlikely to beat ordinary computers on the first error-corrected machines, unless error correction gets much cheaper.

When a news story says a quantum computer tries all the answers together, ask how it gets the right one out. Then ask how long the best ordinary method takes for the same job.

To watch amplitudes cancel with your own hands, open the [Interference](/learn/interference/) lesson and turn the phase in its lab.
