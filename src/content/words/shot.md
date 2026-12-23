---
slug: shot
title: "Shot"
definition: "One run of a circuit, from preparing the state to measuring it, giving one record of results."
lessons: [shots, measurement]
sources:
  - key: ibm-course-useqc
    part: "Build and run your first quantum program: shots"
    link: https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/build-and-run-your-first-quantum-program#a-brief-side-quest-use-the-composer
  - key: illowsky-2023-stats
    part: "Section 4.3, Binomial Distribution"
    link: https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution
---

## Notation and assumptions

Many shots of one circuit give counts. If the shots are independent and a result has the same probability $p$ each time, its count $K$ in $N$ shots is binomial. The estimate $K/N$ has standard deviation $\sqrt{p(1-p)/N}$.

## Example

With $p=0.5$: 100 shots give a standard deviation of 0.05, and 400 shots give 0.025.

## Common mistake

Counts are not the probabilities: 100 shots of a fair qubit need not give 50 and 50. More shots do not remove a systematic error, and a drifting device breaks the binomial model.
