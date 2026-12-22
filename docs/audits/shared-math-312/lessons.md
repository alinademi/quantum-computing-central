# Math toolkit: lesson-to-lesson consistency (issue #312, writer C, was #317)

Base commit: `e5d80996d4a77c173f0e30fba26c7c1809a6563d`. Audit only. No lesson, code or checker changed.

## Result

- 106 link rows: 104 OK, 2 MISSING, 0 MISMATCH.
- New findings: 3 at P2 (F1, F2, F4), 2 at P3 (F3, F5). No two lessons were found to define the same thing in ways that clash.
- Check: `python3.12 -B docs/audits/shared-math-312/lessons_check.py` (output in `lessons-check.txt`).

## Counts

- 40 Math toolkit lessons, all built: binary, powers-and-logs, probability, stochastic-matrices, trigonometry, complex-numbers, euler-formula, roots-of-unity, vectors, vector-spaces, dirac-notation, inner-product, outer-product, matrices, linear-maps, conjugate-transpose, eigen, unitary-matrices, hermitian-matrices, projectors, spectral-theorem, matrix-functions, commutators, trace, tensor-product, positive-matrices, svd-polar, matrix-norms, spherical-coordinates, su2, modular-arithmetic, groups, gf2, continued-fractions, discrete-fourier, big-o, derivatives, calculus-odes, numerical-optimization, statistics.
- 60 required links (the Needs column) into those 40 lessons: 59 from math lessons, 1 from Foundations (`bloch` to `su2`). This matches the ticket.
- 46 more required links go from math lessons to built lessons elsewhere. The ticket's 60 does not count them. They are rows 61 to 106.

## Method and limits

- Read: all levels, description, answer, myth and lab text of both ends of every link (40 math lessons and 37 others). Lab strings were pulled from sims and tool components by script.
- Regex search was a second pass only. The convention table lists the first matching line per lesson, so a use worded another way can be missed.
- Not covered: whether each claim is true (the batch audits do that), links that do not touch a math lesson, `Deeper` links, glossary pages, browser rendering.

## Findings

### F1, P2, [#604](https://github.com/alinademi/quantum-computing-central/issues/604): the Hermitian lesson needs the inner product, and nothing in its Needs chain teaches it

- Later side: `hermitian-matrices.mdx`:18 `in the sense of the inner product`; :38 `with the standard complex inner product`; :63 `eigenvectors $(i,1)^T$ and $(i,-1)^T$ with inner product 0`. No line says to conjugate the first vector. No link to the inner product lesson.
- Earlier side: Needs are `conjugate-transpose` and `eigen`. Their whole chain (matrices, vectors, complex numbers) never defines it. `conjugate-transpose.mdx`:36 only writes `$\langle u|Av\rangle=\langle A^\dagger u|v\rangle$`.
- Counterexample: for (i,1) and (i,-1), without conjugation i·i + 1·(-1) = -2. With it, (-i)·i + 1·(-1) = 0. The lab's Guess offers -2 as a choice.
- Against it: the learning line "Linear algebra for qubits" puts `inner-product` first, so a reader on that line has it.
- Fix: in `hermitian-matrices.mdx` student level add: "The [inner product](/learn/inner-product/) of columns u and v conjugates u first: $\langle u|v\rangle=\sum_j\overline{u_j}v_j$. Columns are orthogonal when it is 0." Add `inner-product` to its Needs in `docs/curriculum.md` (no cycle).

### F2, P2, [#605](https://github.com/alinademi/quantum-computing-central/issues/605): the differential equations lesson uses matrices that its Needs chain never teaches

- Later side: `calculus-odes.mdx`:32 `Hermitian energy matrix H`, `orthonormal eigenbasis of H`, `$|0\rangle$`; :46 the matrix series. No link to matrices, kets, eigenvectors or Hermitian matrices.
- Earlier side: Needs are `derivatives` and `complex-numbers` (chain: powers and logs, bits). None has a matrix. The lesson is on no learning line, so no order covers it either.
- Example: a reader who did exactly the Needs cannot compute H|ψ⟩ for H = X.
- Fix: add `hermitian-matrices` and `dirac-notation` to its Needs (no cycle), and link matrices, kets, eigenvectors and Hermitian matrices at :32.

### F3, P3, [#607](https://github.com/alinademi/quantum-computing-central/issues/607): single words not glossed on the path

- `positive-matrices.mdx`:30 and :48 use trace (:20 does say "diagonal entries adding to one").
- `conjugate-transpose.mdx`:36 writes an inner product with no link.
- `commutators.mdx`:37 "orthonormal" (the line order covers it).
- `su2.mdx`:75 "trace zero".
- Fix: a few words or a link at each.

### F4, P2, [#606](https://github.com/alinademi/quantum-computing-central/issues/606): "character" is never defined for the abelian hidden subgroup lesson

- Later side: `abelian-hsp.mdx`:3 `(the characters equal to one on the subgroup)`; :25 `frequencies whose characters equal 1 on H`; :31 `\{\chi:\chi(h)=1`.
- Earlier side: Needs are `simon`, `discrete-log`, `groups`. `groups` has no characters. Further down the chain, `discrete-log.mdx`:31 (`character sum`) and `bernstein-vazirani.mdx`:31 (`binary characters`) use the word without defining it.
- Effect: the answer line turns on a word the reader never saw defined. :31 does not say χ must respect the group operation.
- Against it: :31 shows the cyclic formula e^(2πihy/N), so an engineer reader can infer it.
- Fix at :25: "A character is a rule χ that gives each group element a complex number of size 1, with χ(a+b)=χ(a)χ(b). On Z_12 they are χ_y(h)=e^(2πiyh/12). χ_y is 1 on all of {0,3,6,9} exactly for y = 0, 4, 8."

### F5, P3, [#607](https://github.com/alinademi/quantum-computing-central/issues/607): Solovay-Kitaev "matrix distance" links to a lesson without that distance

- `solovay-kitaev.mdx`:26 `Its [matrix distance](/learn/matrix-norms/)`. The lab's distance is the phase-aligned Frobenius one (:34). `matrix-norms` teaches operator and trace norms only.
- Example: identity against RZ(30°): Frobenius 0.36918, operator norm 0.26105 (ratio √2).
- Nothing shown is wrong: the lab caption says Frobenius and :34 gives the √d relation.
- Fix: at :26 name it a Frobenius error and say what that is, instead of the link alone.

## Known findings from the Foundations seam audit

`docs/audits/seams-foundations.md` (issue #319) listed four. All are closed and the text at this commit is fixed: #396 (`multi-qubit.mdx`:3 says pure-state vector), #392 (`qudits.mdx`:18 says pure quantum state), #388 (`purification.mdx`:18 sets the chances first, then the basis), #395 (`distance-measures.mdx`:30 says on the Bloch sphere).

## Links

Line numbers are in `src/content/stops/<id>.mdx`, with `<id>` from the from and to columns.

### Into the 40 math lessons (60)

| # | from | to | carried over | from side | to side | result | note |
|---|---|---|---|---|---|---|---|
| 1 | binary | powers-and-logs | n bits give 2^n patterns | 24: `A bit is a digit, either 0 or 1.` | 24: `If each of the n positions is available freely, the number of strings is $2^n$: multiply by two for each new bit.` | OK |  |
| 2 | probability | stochastic-matrices | probabilities are nonnegative and sum to 1 | 28: `Let a probability assign each outcome a real number between zero and one, with the sum of those numbers equal to one.` | 37: `Both columns sum to 1, but the rows sum to 5/4 and 3/4.` | OK |  |
| 3 | matrices | stochastic-matrices | matrix times column; rightmost acts first | 26: `Multiplying a matrix by a vector means multiplying the entries of each row with the corresponding entries of the input column and` | 28: `A random operation uses a [matrix](/learn/matrices/) M where $M_{ij}$ is the chance of output i given input j.` | OK |  |
| 4 | complex-numbers | euler-formula | modulus and argument of z | 34: `The modulus is the distance from the origin:` | 28: `Every nonzero complex number $z=x+iy$ (with real $x,y$) has a positive modulus $r=\sqrt{x^2+y^2}$ and an angle $\theta$ in` | OK |  |
| 5 | trigonometry | euler-formula | cos and sin in radians | 26: `The angle in radians is signed arc length on this circle, counting complete turns too.` | 28: `modulus $r=\sqrt{x^2+y^2}$ and an angle $\theta$ in radians, called its argument.` | OK |  |
| 6 | euler-formula | roots-of-unity | e^{i theta} on the unit circle | 31: `z=r(\cos\theta+i\sin\theta)=re^{i\theta}.` | 29: `\omega=e^{2\pi i/N},\qquad z_k=\omega^k=e^{2\pi i k/N},\quad k=0,\ldots,N-1.` | OK |  |
| 7 | vectors | vector-spaces | add and scale columns | 28: `Multiply each entry by the same scalar: $2v=(6,8)^T$.` | 26: `is a collection of vectors with a zero vector, in which addition and scaling follow the usual vector rules and stay in the` | OK |  |
| 8 | complex-numbers | vector-spaces | complex scalars | 26: `A complex number $z=x+iy$ has real numbers $x,y$ as its real and imaginary parts, with $i^2=-1$.` | 26: `In this lesson all spaces and weights are over the complex numbers.` | OK |  |
| 9 | vectors | dirac-notation | a ket is a column | 26: `A coordinate vector over the real or complex numbers is a list of a fixed finite number of entries, usually written as a column.` | 24: `A ket is a column vector over the complex numbers, written with a vertical bar and angle bracket.` | OK |  |
| 10 | complex-numbers | dirac-notation | the bra uses complex conjugates | 34: `The conjugate (written $\bar z$) is the mirror image, $3-4i$.` | 24: `the same entries with each imaginary part negated (complex conjugation).` | OK |  |
| 11 | dirac-notation | inner-product | bra times ket | 28: `If $\|v\rangle=(1,i)^T$, the bra is $\langle v\|=(1,-i)$, not the ordinary transpose $(1,i)$.` | 26: `Written as a bra times a ket, it is $\langle u\|v\rangle$.` | OK |  |
| 12 | vector-spaces | inner-product | vectors in a complex space | 26: `In this lesson all spaces and weights are over the complex numbers.` | 32: `Equal size occurs exactly when the vectors are linearly dependent, including if either is zero.` | OK |  |
| 13 | inner-product | outer-product | inner product is a number; reversed order is a matrix | 26: `The usual complex inner product takes two columns of the same finite length, flips the sign of the imaginary part of each entry of` | 26: `The inner product $\langle b\|x\rangle$ gives a number.` | OK |  |
| 14 | matrices | outer-product | matrix applied to a vector | 26: `Multiplying a matrix by a vector means multiplying the entries of each row with the corresponding entries of the input column and` | 26: `Reverse the order of a ket and bra to get an outer product $\|a\rangle\langle b\|$: a column times a row gives a matrix.` | OK |  |
| 15 | vectors | matrices | a matrix acts on a column of entries | 26: `A coordinate vector over the real or complex numbers is a list of a fixed finite number of entries, usually written as a column.` | 26: `Multiplying a matrix by a vector means multiplying the entries of each row with the corresponding entries of the input column and` | OK |  |
| 16 | matrices | linear-maps | columns and composition order | 30: `If $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, then $AB$ means apply $B$ first and $A$ second.` | 28: `The jth column tells you where the jth input basis vector goes, using output-basis coordinates.` | OK |  |
| 17 | vector-spaces | linear-maps | linearity and bases | 30: `A basis is an independent list whose span is the whole space: its weights for every vector in that space are unique.` | 26: `A map T between [vector spaces](/learn/vector-spaces/) is linear when it preserves vector addition and scalar multiplication:` | OK |  |
| 18 | matrices | conjugate-transpose | matrix product and shapes | 28: `The matrix needs as many columns as the vector has entries.` | 28: `Their original product is the one-entry matrix $AB=(5i)$.` | OK | engineer text writes an inner product: F3 |
| 19 | complex-numbers | conjugate-transpose | conjugate of each entry | 34: `The conjugate (written $\bar z$) is the mirror image, $3-4i$.` | 26: `For a matrix A with real or complex entries, the dagger A† takes the transpose and conjugates each entry.` | OK |  |
| 20 | matrices | eigen | matrix acting on a vector | 26: `Multiplying a matrix by a vector means multiplying the entries of each row with the corresponding entries of the input column and` | 26: `is a nonzero vector that, when multiplied by a square matrix A, becomes a scalar multiple of itself: $Av=\lambda v$.` | OK |  |
| 21 | complex-numbers | eigen | complex roots | 26: `A complex number $z=x+iy$ has real numbers $x,y$ as its real and imaginary parts, with $i^2=-1$.` | 26: `We work with complex numbers, so both the vector and λ may be complex, even when A has real entries.` | OK |  |
| 22 | conjugate-transpose | unitary-matrices | dagger | 28: `Then $A^\dagger=(-i,2)^T$ and $B^\dagger=(3,-i)$.` | 28: `Its conjugate transpose $U^\dagger$ swaps rows with columns and conjugates every entry.` | OK |  |
| 23 | inner-product | unitary-matrices | preserved inner product and norm | 28: `Divide each vector by $\sqrt{2}$ to get an orthonormal basis of the space $\mathbb C^2$: the two vectors have length one, are` | 37: `Apply $U$ to $(3,4)^T$ to get $(3,4i)^T$: both have length $5$.` | OK |  |
| 24 | conjugate-transpose | hermitian-matrices | H = H dagger | 28: `Then $A^\dagger=(-i,2)^T$ and $B^\dagger=(3,-i)$.` | 26: `matrix H of complex numbers is Hermitian when taking its [dagger](/learn/conjugate-transpose/) leaves it unchanged:` | MISSING | F1: the eigenvalue proof needs the inner product; neither page defines it |
| 25 | eigen | hermitian-matrices | eigenvalue and nonzero eigenvector | 26: `by a square matrix A, becomes a scalar multiple of itself: $Av=\lambda v$.` | 28: `Its eigenvectors $(1,1)^T$ and $(1,-1)^T$ have the real eigenvalues 3 and 1.` | OK | "orthogonal" rests on the inner product: F1 |
| 26 | outer-product | projectors | ket-bra from a unit vector | 26: `Reverse the order of a ket and bra to get an outer product $\|a\rangle\langle b\|$: a column times a row gives a matrix.` | 59: `P=\frac{\|v\rangle\langle v\|}{\langle v\|v\rangle},\qquad` | OK |  |
| 27 | hermitian-matrices | projectors | Hermitian: equal to its dagger | 26: `[dagger](/learn/conjugate-transpose/) leaves it unchanged: $H=H^\dagger$.` | 28: `An orthogonal projector is a square complex matrix $P$ with $P^2=P$ and $P^\dagger=P$.` | OK |  |
| 28 | eigen | spectral-theorem | eigenvalues and eigenvectors | 26: `An eigenvector is a nonzero vector that, when multiplied by a square matrix A, becomes a scalar multiple of itself: $Av=\lambda` | 24: `Project a vector onto each eigenspace, multiply each part by its eigenvalue, then add the pieces.` | OK |  |
| 29 | unitary-matrices | spectral-theorem | unitary: dagger is inverse | 28: `The matrix is unitary exactly when $U^\dagger U=I$, where $I$ leaves every vector unchanged.` | 26: `Put those vectors in the columns of a unitary matrix and it changes to the basis where $X$ is diagonal.` | OK |  |
| 30 | projectors | spectral-theorem | projectors onto eigenspaces | 28: `An orthogonal projector is a square complex matrix $P$ with $P^2=P$ and $P^\dagger=P$.` | 24: `If an eigenvalue repeats, use one projector onto its entire eigenspace.` | OK |  |
| 31 | spectral-theorem | matrix-functions | A = sum of lambda P, apply f to lambda | 39: `A=\sum_\lambda \lambda P_\lambda,\qquad` | 26: `Its spectral decomposition is $A=\sum_\lambda \lambda P_\lambda$, where $P_\lambda$ projects onto the whole eigenspace for each` | OK |  |
| 32 | euler-formula | matrix-functions | e^{-i theta} phases | 31: `z=r(\cos\theta+i\sin\theta)=re^{i\theta}.` | 31: `e^{i\theta X}=e^{i\theta}P_++e^{-i\theta}P_-=\cos\theta\,I+i\sin\theta\,X.` | OK |  |
| 33 | matrices | commutators | product order AB | 26: `corresponding entries of the input column and adding those products.` | 26: `The [matrix](/learn/matrices/) product AB applies B first, then A.` | OK |  |
| 34 | eigen | commutators | shared eigenvectors | 26: `An eigenvector is a nonzero vector that, when multiplied by a square matrix A, becomes a scalar multiple of itself: $Av=\lambda` | 37: `Two Hermitian matrices of equal size have a common orthonormal basis of [eigenvectors](/learn/eigen/) exactly when they commute.` | OK | "orthonormal" not defined in this chain: F3 |
| 35 | matrices | trace | diagonal entries and products | 26: `A matrix is a rectangular table of real or complex numbers.` | 26: `For a square [matrix](/learn/matrices/), the trace adds every entry on the main diagonal (from the top left).` | OK |  |
| 36 | vectors | tensor-product | column entries | 26: `A coordinate vector over the real or complex numbers is a list of a fixed finite number of entries, usually written as a column.` | 26: `the tensor product $u\otimes v$ multiplies each entry of u by the whole of v, then stacks the` | OK |  |
| 37 | matrices | tensor-product | matrices acting on columns | 26: `A matrix is a rectangular table of real or complex numbers.` | 26: `the tensor product $u\otimes v$ multiplies each entry of u by the whole of v, then stacks the` | OK |  |
| 38 | dirac-notation | tensor-product | kets and basis labels | 26: `The standard single-qubit basis columns are $\|0\rangle=(1,0)^T$ and $\|1\rangle=(0,1)^T$.` | 33: `With [ket labels](/learn/dirac-notation/), $\|0\rangle\otimes\|1\rangle=\|01\rangle$, not $\|10\rangle$.` | OK |  |
| 39 | hermitian-matrices | positive-matrices | Hermitian, real eigenvalues | 26: `Its diagonal entries must be real, and entries on opposite sides of the diagonal must be complex conjugates.` | 26: `A positive semidefinite (PSD) matrix is a finite square complex Hermitian matrix with only nonnegative eigenvalues.` | OK | page also uses trace: F3 |
| 40 | spectral-theorem | svd-polar | orthonormal eigenbasis of a normal or Hermitian matrix | 34: `are equivalent: $AA^\dagger=A^\dagger A$ (normality), an orthonormal basis of eigenvectors, and a factorization $A=UDU^\dagger$` | 26: `singular values are the square roots of the eigenvalues of $A^\dagger A$, keeping the appropriate number of values for the` | OK |  |
| 41 | positive-matrices | svd-polar | A dagger A is positive; square root | 36: `Av\in[0,\infty)$ for every $v\in\mathbb C^n$, or $A=B^\dagger B$ for some $B\in\mathbb C^{n\times n}$ (Watrous, Section` | 26: `The singular values are the square roots of the eigenvalues of $A^\dagger A$, keeping the appropriate number of values for the` | OK |  |
| 42 | svd-polar | matrix-norms | singular values | 26: `matrix $A$ with complex (including real) entries, the singular value decomposition (SVD) writes $A=U\Sigma V^\dagger$.` | 26: `For a finite real or complex matrix, its singular values are the nonnegative stretch factors in its singular value decomposition.` | OK |  |
| 43 | trace | matrix-norms | trace of a matrix | 26: `For a square [matrix](/learn/matrices/), the trace adds every entry on the main diagonal (from the top left).` | 40: `\\|A\\|_1=\operatorname{tr}\sqrt{A^\dagger A}=\sum_j s_j .` | OK |  |
| 44 | trigonometry | spherical-coordinates | sin and cos, radians | 26: `The angle in radians is signed arc length on this circle, counting complete turns too.` | 26: `Use radians for the formulas.` | OK |  |
| 45 | unitary-matrices | su2 | unitary; determinant and global phase | 28: `The matrix is unitary exactly when $U^\dagger U=I$, where $I$ leaves every vector unchanged.` | 26: `The group $U(2)$ consists of the complex $2\times2$ unitary matrices, with multiplication.` | OK | page also says "trace zero": F3 |
| 46 | matrix-functions | su2 | exponential of a Pauli combination | 31: `e^{i\theta X}=e^{i\theta}P_++e^{-i\theta}P_-=\cos\theta\,I+i\sin\theta\,X.` | 71: `V(\hat n,\alpha)=e^{-i\alpha\hat n\cdot\sigma/2}` | OK |  |
| 47 | bloch | su2 | Bloch vector and half angle | 56: `The half angles make the geometry work.` | 26: `This extra phase has no effect on the Bloch vector.` | OK |  |
| 48 | matrices | groups | matrix multiplication is associative | 30: `If $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, then $AB$ means apply $B$ first and $A$ second.` | 63: `The group operation is ordinary matrix multiplication, with the right factor acting first on columns.` | OK |  |
| 49 | modular-arithmetic | groups | residues mod N, inverses when gcd is 1 | 60: `Conversely, Bézout's identity gives integers $s,t$ with $sa+tN=1$ when $\gcd(a,N)=1$, so $s$ is an inverse of $a$ modulo $N$.` | 49: `Inverses of units follow from Bézout's identity, as in [modular arithmetic](/learn/modular-arithmetic/).` | OK |  |
| 50 | binary | gf2 | XOR | 26: `XOR is bit-by-bit addition without a carry.` | 26: `The [bits and binary](/learn/binary/) lesson introduced XOR.` | OK |  |
| 51 | matrices | gf2 | A x = b with rows and columns | 26: `It has rows across and columns down.` | 44: `For $A\in\mathbb F_2^{m\times n}$ and $b\in\mathbb F_2^m$, with positive integer dimensions, solve $Ax=b$ for $x\in\mathbb F_2^n$.` | OK |  |
| 52 | modular-arithmetic | continued-fractions | integers, gcd, remainders | 28: `The greatest common divisor, $\gcd(a,b)$, is the largest positive integer dividing both integers, unless both are zero (we use` | 32: `If the remainder $x-a_0$ is zero, stop.` | OK |  |
| 53 | roots-of-unity | discrete-fourier | sum of roots is zero unless trivial | 34: `The sum is $1+i-1-i=0$.` | 31: `y_k=\frac1{\sqrt N}\sum_{j=0}^{N-1}x_j e^{2\pi i jk/N},\qquad k=0,\ldots,N-1.` | OK |  |
| 54 | unitary-matrices | discrete-fourier | the transform is unitary | 28: `The matrix is unitary exactly when $U^\dagger U=I$, where $I$ leaves every vector unchanged.` | 50: `This holds for every input, not just unit vectors: the normalized DFT is unitary.` | OK |  |
| 55 | powers-and-logs | big-o | powers, exponentials, logs | 24: `If each of the n positions is available freely, the number of strings is $2^n$: multiply by two for each new bit.` | 28: `For 2ⁿ the count instead squares.` | OK |  |
| 56 | powers-and-logs | derivatives | powers | 26: `The base-two logarithm $\log_2 x$ is the power to which you raise two to obtain $x$, for positive real $x$.` | 34: `For $f(x)=x^2$, the numerator is $2xh+h^2$, so the quotient is $2x+h$.` | OK |  |
| 57 | derivatives | calculus-odes | derivative as rate of change | 26: `For a real function f on an open interval, its derivative at x is` | 28: `An ordinary differential equation (ODE) connects a function of one variable, such as time t, to its rates of change.` | OK | link fine; page also needs matrices: F2 |
| 58 | complex-numbers | calculus-odes | complex scalars and phases | 26: `A complex number $z=x+iy$ has real numbers $x,y$ as its real and imaginary parts, with $i^2=-1$.` | 30: `The rule $y'=ky$ with a fixed real or complex k (and a complex-valued y if k or y₀ is complex) and $y(0)=y_0$ has the unique` | OK | link fine; page also needs matrices: F2 |
| 59 | derivatives | numerical-optimization | derivative and gradient | 36: `The gradient lists these partial derivatives.` | 26: `To minimize a differentiable real-valued cost D(x), gradient descent uses its slope $D'(x)$ and a positive step size η:` | OK |  |
| 60 | probability | statistics | mean and variance | 32: `The variance is the weighted average of squared distances from the mean, here $(1+0+0+1)/4=1/2$.` | 26: `With $n$ shots and $k$ successes, the sample mean or observed proportion is $\hat p=k/n$.` | OK |  |

### From math lessons to other built lessons (46)

| # | from | to | carried over | from side | to side | result | note |
|---|---|---|---|---|---|---|---|
| 61 | probability | probabilistic-bits | odds that sum to 1 | 28: `Let a probability assign each outcome a real number between zero and one, with the sum of those numbers equal to one.` | 29: `Its probability vector lists them, the chance of 0 first: a fair coin is $(0.5, 0.5)$, and a bit that gives 0 three times in four` | OK |  |
| 62 | binary | probabilistic-bits | bit strings | 24: `A bit is a digit, either 0 or 1.` | 29: `A bit is 0 or 1.` | OK |  |
| 63 | probability | measurement | outcome probabilities | 28: `Let a probability assign each outcome a real number between zero and one, with the sum of those numbers equal to one.` | 26: `The chance of each is \|amplitude\|², the amplitude's size times itself.` | OK |  |
| 64 | probability | bell-test | averages of outcomes | 32: `Its expected value (mean) is the weighted average, here $(0+1+1+2)/4=1$.` | 30: `So a plan wins at most 75%, and mixing plans only averages them.` | OK | mixing plans = weighted average |
| 65 | inner-product | state-discrimination | overlap of two states | 26: `The usual complex inner product takes two columns of the same finite length, flips the sign of the imaginary part of each entry of` | 30: `Applying the same unitary gate to both cannot make them easier to tell apart: it keeps the overlap c = \|⟨ψ₀\|ψ₁⟩\| the same.` | OK | overlap c = modulus of the inner product |
| 66 | unitary-matrices | postulates | closed evolution is unitary | 28: `The matrix is unitary exactly when $U^\dagger U=I$, where $I$ leaves every vector unchanged.` | 29: `Between measurements, a closed system changes by a unitary step, like a gate: it keeps the total at 1 for every state,` | OK |  |
| 67 | inner-product | postulates | unit vectors, amplitudes as inner products | 28: `Divide each vector by $\sqrt{2}$ to get an orthonormal basis of the space $\mathbb C^2$: the two vectors have length one, are` | 39: `system's state space $V$, a complex vector space with an inner product: $\langle\psi\|\psi\rangle = 1$.` | OK |  |
| 68 | tensor-product | postulates | combined systems | 26: `the tensor product $u\otimes v$ multiplies each entry of u by the whole of v, then stacks the` | 42: `4. **Joining.** Systems $A$ and $B$ join in $V_A \otimes V_B$.` | OK |  |
| 69 | hermitian-matrices | observables | real eigenvalues, orthogonal eigenvectors | 26: `Its diagonal entries must be real, and entries on opposite sides of the diagonal must be complex conjugates.` | 27: `An observable is a quantity you can measure, written as a Hermitian matrix $A$, one equal to its own conjugate transpose.` | OK |  |
| 70 | probability | expectation-values | weighted average and spread | 32: `Its expected value (mean) is the weighted average, here $(0+1+1+2)/4=1$.` | 26: `The expectation value ⟨Z⟩ is the average result: each result times its chance, added up.` | OK |  |
| 71 | commutators | uncertainty | [A,B] | 26: `For square matrices A and B of the same size, define $[A,B]=AB-BA$ and $\{A,B\}=AB+BA$.` | 30: `\tfrac{1}{2}\,\|\langle AB - BA\rangle\|.$ For Z and X, the [commutator](/learn/commutators/) ZX − XZ is 2iY, so $\Delta Z \times` | OK |  |
| 72 | matrix-functions | time-evolution | e^{-iHt} | 28: `Its exponential for a real angle $\theta$ in radians is` | 44: `For an $H$ that does not change in time, $\|\psi(t)\rangle = U(t)\|\psi(0)\rangle$ with $U(t) = e^{-iHt/\hbar}$.` | OK |  |
| 73 | outer-product | density-matrix | ket-bra of a state | 26: `Reverse the order of a ket and bra to get an outer product $\|a\rangle\langle b\|$: a column times a row gives a matrix.` | 38: `A normalized pure state gives the rank-one projector $\rho = \|\psi\rangle\langle\psi\|$, and a global phase drops out.` | OK |  |
| 74 | trace | density-matrix | trace one; tr(rho A) | 26: `For a square [matrix](/learn/matrices/), the trace adds every entry on the main diagonal (from the top left).` | 38: `dimensions, a density matrix is a matrix $\rho$ with $\operatorname{tr}\,\rho = 1$ and $\rho \ge 0$: Hermitian with no` | OK |  |
| 75 | positive-matrices | density-matrix | positive semidefinite | 26: `A positive semidefinite (PSD) matrix is a finite square complex Hermitian matrix with only nonnegative eigenvalues.` | 32: `No ρ gives a negative chance in any measurement.` | OK |  |
| 76 | vector-spaces | qudits | d-dimensional complex space | 30: `Every basis in a given finite-dimensional space has the same number of vectors, its dimension.` | 30: `A qubit has two levels, 0 and 1.` | OK |  |
| 77 | tensor-product | partial-trace | product space and factor order | 26: `the tensor product $u\otimes v$ multiplies each entry of u by the whole of v, then stacks the` | 43: `\operatorname{tr}_B(M \otimes N) = \operatorname{tr}(N)\, M.` | OK |  |
| 78 | svd-polar | schmidt | SVD of the coefficient matrix | 26: `entries, the singular value decomposition (SVD) writes $A=U\Sigma V^\dagger$.` | 38: `A singular value decomposition (the [SVD](/learn/svd-polar/)) $M = \sum_i \lambda_i\,u_i v_i^\dagger$, with $\lambda_i > 0$ and` | OK |  |
| 79 | powers-and-logs | entanglement-entropy | log base 2 | 26: `The base-two logarithm $\log_2 x$ is the power to which you raise two to obtain $x$, for positive real $x$.` | 30: `Entropy scores odds: add p × log2(1/p) over the odds, in bits.` | OK |  |
| 80 | positive-matrices | povm | effects are positive and sum to I | 30: `Every quantum measurement effect $E$ must be PSD and fit within the identity: $I-E$ must also be PSD so the remaining effects can` | 29: `The parts must be positive, so no chance is negative, and add up to the identity, so the chances add up to 100%.` | OK |  |
| 81 | projectors | povm | projective measurement | 28: `An orthogonal projector is a square complex matrix $P$ with $P^2=P$ and $P^\dagger=P$.` | 29: `A standard (projective) [measurement](/learn/measurement/) of a qubit has at most two nonzero outcomes, like 0 and 1, for` | OK |  |
| 82 | matrix-norms | distance-measures | half the trace norm | 26: `The trace norm adds all its singular values.` | 28: `The trace distance T is the biggest gap in the chance of one result that any way of measuring can make: 0 for the same state, 1` | OK |  |
| 83 | binary | classical-gates | bits and XOR | 26: `XOR is bit-by-bit addition without a carry.` | 24: `A [bit](/learn/binary/) is 0 or 1.` | OK |  |
| 84 | unitary-matrices | single-qubit-unitary | 2x2 unitary and global phase | 28: `The matrix is unitary exactly when $U^\dagger U=I$, where $I$ leaves every vector unchanged.` | 24: `Every one-qubit [unitary matrix](/learn/unitary-matrices/) can be written as a global phase times three` | OK |  |
| 85 | probability | shots | frequencies and spread | 32: `The variance is the weighted average of squared distances from the mean, here $(1+0+0+1)/4=1/2$.` | 24: `If a qubit has predicted probability p of giving 1, N independent shots give a count K of ones.` | OK |  |
| 86 | inner-product | swap-test | squared size of the inner product | 28: `The vectors are orthogonal, meaning their inner product is zero.` | 22: `If their [inner product](/learn/inner-product/) is zero, both helper outcomes occur with equal probability.` | OK |  |
| 87 | tensor-product | pauli-strings | tensor factor order | 51: `This orders the first factor as the slow index.` | 22: `XZI means X on the first, Z on the second, and identity on the third.` | OK |  |
| 88 | commutators | pauli-strings | commute or anticommute | 26: `If the first is zero, the matrices commute; if the second is zero, they anticommute.` | 22: `Each gives a minus sign because those local matrices anticommute.` | OK |  |
| 89 | matrix-functions | pauli-rotations | exponential of an involution | 31: `e^{i\theta X}=e^{i\theta}P_++e^{-i\theta}P_-=\cos\theta\,I+i\sin\theta\,X.` | 28: `Since $P^2=I$, $e^{-i\theta P}=\cos\theta I-i\sin\theta P$.` | OK | R_P(2θ) = e^(-iθP), same half-angle rule |
| 90 | big-o | circuit-cost | upper bounds on counted resources | 30: `A cost is polynomially bounded if it has a Big-O upper bound that is a fixed power of n.` | 22: `These measures help describe how a resource grows with input size ([asymptotic cost](/learn/big-o/)); real hardware time requires` | OK |  |
| 91 | powers-and-logs | classical-simulation | 2^n grows exponentially | 24: `If each of the n positions is available freely, the number of strings is $2^n$: multiply by two for each new bit.` | 23: `A dense state vector for n [qubits](/learn/multi-qubit/) stores 2ⁿ complex amplitudes.` | OK |  |
| 92 | tensor-product | classical-simulation | state of dimension 2^n | 26: `the tensor product $u\otimes v$ multiplies each entry of u by the whole of v, then stacks the` | 23: `A dense state vector for n [qubits](/learn/multi-qubit/) stores 2ⁿ complex amplitudes.` | OK |  |
| 93 | eigen | stabilizer-states | eigenvalue +1 | 26: `The scalar λ is its eigenvalue.` | 28: `With n independent generators it has size $2^n$ and defines a one-dimensional common +1 eigenspace.` | OK |  |
| 94 | gf2 | gottesman-knill | binary elimination | 36: `If elimination creates an all-zero coefficient row with right side 1, there is no solution.` | 34: `The lab uses binary elimination with sign tracking to test group membership before a single selected measurement.` | OK | elimination is taught in gf2 and used by name |
| 95 | matrix-norms | solovay-kitaev | operator-norm error | 26: `The operator norm is the largest such number, the maximum length of the output when the input vector has length one.` | 26: `Its [matrix distance](/learn/matrix-norms/) measures the error of the whole operation, not one input.` | OK | theorem in operator norm matches; lab uses Frobenius: F5 |
| 96 | big-o | qtm | polynomial overhead | 30: `A cost is polynomially bounded if it has a Big-O upper bound that is a fixed power of n.` | 23: `For uniform, polynomial-time computation with efficiently approximable gate and transition entries and bounded error the overhead` | OK |  |
| 97 | groups | topological-model | group of operations | 26: `A group is a set of elements with an operation for combining them.` | 22: `Ising braids alone preserve the signed Pauli group in the fixed-parity model (some encodings can leak) and need an extra resource` | OK |  |
| 98 | gf2 | simon | linear equations mod 2 | 38: `Simon uses linear equations to narrow down a hidden string; stabilizer table updates use XOR for the bit parts of Pauli operators,` | 25: `Each measurement is one equation in [binary arithmetic](/learn/gf2/).` | OK |  |
| 99 | discrete-fourier | qft | same sign and 1/sqrt N | 31: `y_k=\frac1{\sqrt N}\sum_{j=0}^{N-1}x_j e^{2\pi i jk/N},\qquad k=0,\ldots,N-1.` | 31: `Use $F_N\|x\rangle=N^{-1/2}\sum_{y=0}^{N-1}e^{2\pi ixy/N}\|y\rangle$.` | OK |  |
| 100 | continued-fractions | order-finding | convergents recover the denominator | 34: `Every finite prefix, read as a fraction, is called a convergent.` | 31: `reduced phase fraction occurs among the continued-fraction convergents.` | OK |  |
| 101 | modular-arithmetic | order-finding | order of a mod N, gcd 1 | 28: `The greatest common divisor, $\gcd(a,b)$, is the largest positive integer dividing both integers, unless both are zero (we use` | 23: `For an integer modulus N≥2 and an integer a coprime to N, multiply by a modulo N starting at 1.` | OK |  |
| 102 | groups | abelian-hsp | abelian group and subgroup | 43: `If also $a\circ b=b\circ a$ for all pairs, the group is called abelian.` | 23: `An abelian group is a set of reversible moves that commute.` | MISSING | F4: "character" is used and never defined |
| 103 | stochastic-matrices | szegedy-walk | transition matrix: columns here, rows there | 55: `A row-stochastic matrix has nonnegative entries with row sums 1, but this convention needs row vectors instead:` | 23: `state for each starting vertex, with square roots of its row probabilities as edge amplitudes.` | OK | column here, row there. Both pages say so (stochastic-matrices:55, szegedy-walk:31); lab chain is symmetric |
| 104 | big-o | complexity-basics | polynomial and Big-O | 30: `A cost is polynomially bounded if it has a Big-O upper bound that is a fixed power of n.` | 31: `A complexity class collects problems with a shared resource bound, such as polynomial [time or space](/learn/big-o/).` | OK |  |
| 105 | probability | shannon-entropy | probability distribution | 28: `Let a probability assign each outcome a real number between zero and one, with the sum of those numbers equal to one.` | 26: `The surprise of one result x depends on its [probability](/learn/probability/) p(x).` | OK |  |
| 106 | powers-and-logs | shannon-entropy | log base 2 | 26: `The base-two logarithm $\log_2 x$ is the power to which you raise two to obtain $x$, for positive real $x$.` | 26: `Use the [base-two log](/learn/powers-and-logs/): for p(x) > 0 the surprise, also called self-information, is` | OK |  |

## Conventions

Checked against the table in `docs/science-rules.md`.

| convention | lessons that state or use it (first line found) | agree? |
|---|---|---|
| Ket is a column, bra is the conjugate-transpose row | dirac-notation:3, inner-product:26, outer-product:26, conjugate-transpose:36, unitary-matrices:54, hermitian-matrices:43, projectors:53, svd-polar:47, groups:45, discrete-fourier:66, calculus-odes:49, bloch:54, measurement:37, bell-test:50, state-discrimination:30, postulates:39, observables:45, expectation-values:2, uncertainty:3, time-evolution:44, density-matrix:3, qudits:44, partial-trace:46, schmidt:44, entanglement-entropy:42, povm:49, distance-measures:32, swap-test:28, stabilizer-states:28, szegedy-walk:31 | agree |
| Inner product conjugate-linear in the first argument | binary:34, inner-product:2, outer-product:6, conjugate-transpose:36, unitary-matrices:2, hermitian-matrices:6, projectors:22, svd-polar:47, discrete-fourier:66, measurement:37, postulates:39, observables:45, expectation-values:40, uncertainty:44, time-evolution:50, povm:51, swap-test:22, szegedy-walk:31 | agree; used but not defined on hermitian-matrices and conjugate-transpose: F1, F3 |
| Dagger = conjugate transpose | dirac-notation:38, outer-product:43, linear-maps:64, conjugate-transpose:3, unitary-matrices:2, hermitian-matrices:3, projectors:3, spectral-theorem:3, matrix-functions:42, commutators:37, trace:52, positive-matrices:30, svd-polar:3, matrix-norms:40, su2:51, discrete-fourier:61, postulates:40, observables:27, density-matrix:44, qudits:50, schmidt:38, entanglement-entropy:58, povm:51, pauli-rotations:22, circuit-cost:28, stabilizer-states:28, solovay-kitaev:26 | agree |
| First tensor factor slow; q0 leftmost | binary:32, tensor-product:18, pauli-strings:22, qft:31 | agree |
| Rightmost matrix acts first | stochastic-matrices:39, matrices:30, commutators:26, groups:63, single-qubit-unitary:34 | agree |
| Stochastic matrices: columns sum to 1 | stochastic-matrices:37, szegedy-walk:23 | szegedy-walk uses row-stochastic and says so |
| Logs: base 2 for bits, ln natural, base ten named | powers-and-logs:2, discrete-fourier:81, expectation-values:56, qudits:62, schmidt:48, entanglement-entropy:44, shots:38, solovay-kitaev:24, simon:33, shannon-entropy:3 | agree; a base is left out only inside asymptotic bounds |
| i^2 = -1 | complex-numbers:6, euler-formula:18, vector-spaces:28, inner-product:28, outer-product:28, groups:32 | agree |
| Residues a mod N in 0..N-1 | binary:34, modular-arithmetic:2, groups:47, continued-fractions:59, qudits:52, classical-gates:32, order-finding:23 | agree (modular-arithmetic defines it, others use it) |
| XOR is bitwise addition mod 2 | binary:2, gf2:2, bell-test:40, uncertainty:50, classical-gates:6, simon:2, abelian-hsp:35 | agree |
| Approximate values marked; tolerance stated in words | powers-and-logs:38, bell-test:32, expectation-values:34, qudits:34, partial-trace:62, povm:53, distance-measures:30, pauli-rotations:32, solovay-kitaev:32, shannon-entropy:72 | agree |
| Angles in radians unless marked | trigonometry:2, euler-formula:3, roots-of-unity:32, matrix-functions:20, spherical-coordinates:26, su2:28, pauli-rotations:28 | agree |
| Phases e^(2πiφ): φ in turns | roots-of-unity:29, discrete-fourier:31, qudits:52, qft:31, order-finding:31, abelian-hsp:31 | agree |
| Fourier: plus sign forward, factor 1/sqrt N | discrete-fourier:28, qudits:34, qft:31, abelian-hsp:31 | agree (discrete-fourier, qft, qudits) |
| Rotations R_P(θ) = e^(-iθP/2) | matrix-functions:68, state-discrimination:54, expectation-values:28, partial-trace:56, schmidt:28, single-qubit-unitary:24, pauli-rotations:22, topological-model:28 | agree |
| Born rule: chance = squared modulus of amplitude | stochastic-matrices:20, complex-numbers:63, inner-product:67, positive-matrices:36, discrete-fourier:20, probabilistic-bits:57, measurement:3, postulates:2, observables:3, time-evolution:6, qudits:3, povm:31, swap-test:22 | agree |
| Fidelity squared | distance-measures:2, swap-test:28 | agree (distance-measures states F = (tr ...)^2; swap-test names Uhlmann fidelity, no formula) |
| Trace distance = half the trace norm | matrix-norms:30, state-discrimination:54, distance-measures:2 | agree |
| Units: ħ = 1 stated, or ħ kept | matrix-functions:3, calculus-odes:3, observables:53, uncertainty:56, time-evolution:2 | agree; each page says which |
| Big-O is an upper bound; Θ means tight | discrete-fourier:81, big-o:3, classical-simulation:29, stabilizer-states:28, solovay-kitaev:32, qtm:29, simon:33, qft:31, order-finding:33, abelian-hsp:31, szegedy-walk:25 | agree; Θ appears only on simon:33, which is not a big-o dependent |
| Pauli Y = [[0,-i],[i,0]], XY = iZ | commutators:35, su2:59, groups:6 | agree |
| PSD includes Hermitian | positive-matrices:2, svd-polar:47, matrix-norms:43, qudits:44, povm:3 | agree |
| Global phase has no physical effect (unconditional) | vectors:48, dirac-notation:3, matrix-norms:53, spherical-coordinates:69, su2:3, bloch:34, measurement:48, state-discrimination:54, postulates:39, expectation-values:46, time-evolution:6, density-matrix:38, qudits:50, single-qubit-unitary:3, swap-test:22, pauli-strings:16, pauli-rotations:22, stabilizer-states:3, solovay-kitaev:24, topological-model:22 | agree |
