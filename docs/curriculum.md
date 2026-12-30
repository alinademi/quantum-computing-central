# Curriculum

The site is built from this file: topics, lessons and paths. A lesson with "-" as its scope is coming later.

## Math toolkit (`math`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| binary | Bits and binary | - | - | Beginner | - | Count in base 2, read bit strings, and use XOR and the dot product mod 2. | Qiskit TB 1.2 |
| powers-and-logs | Powers and logs | binary | - | Beginner | - | See why n bits give 2^n patterns, and use log base 2 to undo that. | Qiskit TB 1.5; Khan Academy, Logarithms |
| probability | Probability | - | - | Beginner | - | Use outcomes, odds that sum to 1, independence, conditional odds, averages and spread. | N&C App. 1; Watrous U1 Single systems |
| trigonometry | Angles and trig | - | - | Beginner | - | Use radians, the unit circle, sine, cosine and half-angle forms. | Khan Academy, Trigonometry |
| complex-numbers | Complex numbers | - | - | Beginner | - | Add, multiply and conjugate complex numbers and find their size (modulus). | MS Katas complex_arithmetic; Khan Academy, Complex numbers |
| euler-formula | Polar form and Euler's formula | complex-numbers, trigonometry | - | Intermediate | - | Write a complex number as size and angle, r e^{iθ}, and see why multiplying adds angles. | MS Katas complex_arithmetic |
| roots-of-unity | Roots of unity | euler-formula | - | Intermediate | - | - | - |
| vectors | Vectors | - | - | Beginner | - | Write a list of numbers as a column, add and scale vectors, and find their length. | MS Katas linear_algebra; MIT 18.06 |
| vector-spaces | Vector spaces and bases | vectors, complex-numbers | - | Intermediate | - | - | - |
| dirac-notation | Bra-ket notation | vectors, complex-numbers | - | Beginner | - | Read and write kets like \|0⟩, \|+⟩ and \|ψ⟩, and bras as their conjugate rows in an orthonormal basis. | N&C 2.1; Qiskit TB App. Linear algebra |
| inner-product | Inner product | dirac-notation, vector-spaces | - | Intermediate | - | - | - |
| outer-product | Outer product and completeness | inner-product, matrices | - | Intermediate | - | - | - |
| matrices | Matrices | vectors | - | Beginner | - | Multiply a matrix by a vector and by another matrix, and use identity, transpose and inverse. | MS Katas linear_algebra; MIT 18.06 |
| conjugate-transpose | Conjugate transpose (dagger) | matrices, complex-numbers | - | Intermediate | - | - | - |
| eigen | Eigenvalues and eigenvectors | matrices, complex-numbers | - | Intermediate | - | - | - |
| unitary-matrices | Unitary matrices | conjugate-transpose, inner-product | - | Intermediate | - | - | - |
| hermitian-matrices | Hermitian matrices | conjugate-transpose, eigen, inner-product | - | Intermediate | - | - | - |
| projectors | Projectors | outer-product, hermitian-matrices | - | Intermediate | - | - | - |
| spectral-theorem | Spectral decomposition | eigen, unitary-matrices, projectors | - | Intermediate | - | - | - |
| matrix-functions | Functions of matrices | spectral-theorem, euler-formula | - | Intermediate | - | - | - |
| commutators | Commutators | matrices, eigen | - | Intermediate | - | - | - |
| trace | Trace | matrices | - | Intermediate | - | - | - |
| tensor-product | Tensor product | vectors, matrices, dirac-notation | - | Intermediate | - | - | - |
| modular-arithmetic | Modular arithmetic and gcd | - | - | Intermediate | - | - | - |
| groups | Groups | matrices, modular-arithmetic | - | Intermediate | - | - | - |
| gf2 | Linear algebra mod 2 | binary, matrices | - | Intermediate | - | - | - |
| continued-fractions | Continued fractions | modular-arithmetic | - | Intermediate | - | - | - |
| discrete-fourier | Discrete Fourier transform | roots-of-unity, unitary-matrices | - | Intermediate | - | - | - |
| big-o | Big-O and cost | powers-and-logs | - | Beginner | - | - | - |
| statistics | Statistics for experiments | probability | - | Intermediate | - | - | - |

## Foundations (`foundations`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| probabilistic-bits | Bits and coins | probability, binary | - | Beginner | - | Describe a random bit with a probability vector, the classical picture that a qubit extends. | Watrous U1 Single systems |
| double-slit | Double slit | - | - | Beginner | - | Watch single particles land one dot at a time and build stripes that vanish when the path is recorded. | FLP III ch. 1; Tonomura et al. 1989 (Am. J. Phys. 57, 117), an electron biprism; Bach et al. 2013 (New J. Phys. 15, 033018), real slits |
| qubit | Qubit | - | - | Beginner | - | Meet the qubit as a two-level system with states \|0⟩ and \|1⟩, and compare it with a bit. | N&C 1.2; Watrous U1 Single systems; MS Katas qubit |
| superposition | Superposition | qubit | - | Beginner | - | Write a state as a\|0⟩ + b\|1⟩ with amplitudes that can be negative or complex, which is not a mix. | N&C 1.2; Qiskit TB 1.3; de Wolf 1.2 |
| measurement | Measurement | superposition, probability | - | Beginner | - | Get one outcome with odds \|amplitude\|² (Born rule), and see the state jump to that outcome. | N&C 2.2.3; de Wolf 1.2; MS Katas single_qubit_measurements |
| quantum-random | Quantum coin flips | measurement, superposition | - | Beginner | - | Describe ideal Born-rule random bits from measuring \|+⟩, and compare them with pseudo-random numbers. | MS Katas random_numbers; Herrero-Collantes and Garcia-Escartin 2017 (RMP 89, 015004) |
| polarization | Photon polarization | qubit | - | Beginner | - | Use polarizing filters to see measurement in a basis, including the three-filter surprise. | FLP III 11-4; Berkeley CS191 notes |
| stern-gerlach | Stern-Gerlach | qubit | - | Beginner | - | Send atoms through magnets to see spin give only two results, and later results depend on earlier ones. | S&N 1.1; FLP III ch. 5 to 6 |
| bloch | Bloch sphere | superposition | - | Beginner | - | Draw any one-qubit pure state as a point on a sphere with two angles. | N&C 1.2; Qiskit TB 1.3; Aaronson Lec 7 |
| phase | Phase | bloch | - | Beginner | - | Tell global phase (no effect) from relative phase (changes results in other bases). | N&C 2.2.7; Qiskit TB 1.4 |
| interference | Interference | phase | - | Beginner | - | See amplitudes add or cancel, so two ways to reach an outcome can wipe it out. | FLP III ch. 1; de Wolf 1.2 |
| bases | Measuring in other bases | measurement, bloch | - | Beginner | - | Measure in the X, Y or any basis, and see that results depend on the basis you pick. | N&C 1.3.3; MS Katas single_qubit_measurements |
| mach-zehnder | Mach-Zehnder interferometer | interference | - | Intermediate | - | Send photons through coherent matched balanced beam splitters at a tuned phase, then mark the path and compare the probabilities. | Schumacher and Westmoreland ch. 2; Wikipedia "Mach-Zehnder interferometer" |
| bomb-tester | Elitzur-Vaidman bomb tester | mach-zehnder, measurement, interference | - | Intermediate | - | Find a working bomb without setting it off: an interaction-free measurement. | Elitzur and Vaidman 1993 (Found. Phys. 23, 987); Aaronson Lec 4; Kwiat et al. 1995 (PRL 74, 4763); Elitzur and Vaidman, Found. Phys. 23, 987 (1993); Kwiat et al., PRL 74, 4763 (1995) |
| quantum-zeno | Quantum Zeno effect | measurement, bloch | - | Intermediate | - | Freeze a slowly turning qubit by measuring it often. | Misra and Sudarshan 1977 (J. Math. Phys. 18, 756); Itano et al. 1990 (PRA 41, 2295); Aaronson Lec 4 |
| multi-qubit | Many qubits | superposition | - | Beginner | - | Write full pure-state vectors of n qubits with 2^n amplitudes, and learn the bit order (endianness) rules. | Watrous U1 Multiple systems and Qiskit ordering, U3 Density matrices; Aaronson §5.3, Lecture 28 |
| entanglement | Entanglement | measurement, multi-qubit | - | Beginner | - | Find states that cannot be split into one state per qubit, and see their linked results. | N&C 2.2.8; Watrous U1 Multiple systems; Qiskit TB 2.2 |
| epr | EPR paradox | entanglement | - | Intermediate | - | Follow the 1935 argument that quantum theory is incomplete, and the idea of hidden variables. | Einstein, Podolsky, Rosen 1935 (Phys. Rev. 47, 777); SEP "The Einstein-Podolsky-Rosen Argument" |
| bell-test | Bell test (CHSH) | entanglement, epr, probability | - | Intermediate | - | Play the CHSH game: with independent uniform questions unrelated to their plan, local classical players win at most 75% in expectation, and ideal entangled players can reach about 85.4% (Tsirelson bound). | N&C 2.6; Watrous U1 Entanglement in action; MS Katas CHSHGame |
| ghz-w | GHZ and W states | entanglement | - | Intermediate | - | - | - |
| ghz-paradox | GHZ game | bell-test, ghz-w | - | Intermediate | - | - | - |
| contextuality | Contextuality and the magic square | bell-test, observables | - | Advanced | - | - | - |
| no-signaling | No faster-than-light messages | entanglement, mixed-states | - | Intermediate | - | - | - |
| no-cloning | No-cloning | multi-qubit, measurement | - | Beginner | - | Prove that one deterministic machine cannot perfectly clone arbitrary unknown pure states, and see what that rules out. | Wootters and Zurek 1982, original paper; Duan and Guo 1998, Theorem 1; Watrous, No-cloning theorem |
| postulates | Postulates of quantum mechanics | measurement, multi-qubit, unitary-matrices, inner-product, tensor-product | - | Intermediate | - | - | - |
| observables | Observables | postulates, hermitian-matrices | - | Intermediate | - | - | - |
| expectation-values | Expectation values | observables, probability | - | Intermediate | - | - | - |
| uncertainty | Uncertainty principle | observables, commutators, expectation-values | - | Intermediate | - | - | - |
| time-evolution | Time evolution and Hamiltonians | postulates, matrix-functions | - | Intermediate | - | - | - |
| pictures | Schrödinger and Heisenberg pictures | time-evolution, observables | - | Advanced | - | - | - |
| mixed-states | Mixed states | measurement, entanglement | - | Intermediate | - | - | - |
| density-matrix | Density matrices | mixed-states, outer-product, trace | - | Intermediate | - | - | - |
| noise-channels | Common noise channels | density-matrix, bloch, decoherence, pauli | - | Intermediate | - | - | - |
| decoherence | Decoherence | phase, mixed-states, entanglement | - | Intermediate | - | - | - |
| measurement-problem | The measurement problem | measurement, decoherence | - | Intermediate | - | - | - |
| interpretations | Interpretations | measurement-problem, bell-test | - | Intermediate | - | - | - |
| partial-trace | Partial trace | density-matrix, tensor-product, mixed-states, entanglement | - | Advanced | - | - | - |
| schmidt | Schmidt decomposition | partial-trace | - | Advanced | - | - | - |
| purification | Purification | schmidt | - | Advanced | - | - | - |
| entanglement-entropy | Entanglement entropy | schmidt, powers-and-logs | - | Advanced | - | - | - |
| separability | Testing for entanglement | density-matrix, partial-trace, mixed-states | - | Advanced | - | - | - |
| monogamy | Monogamy of entanglement | bell-test, schmidt, entanglement-measures | - | Advanced | - | - | - |
| locc | Entanglement as a resource (LOCC) | schmidt, entanglement-entropy, teleportation, partial-trace | - | Advanced | - | - | - |
| channels | Quantum channels | partial-trace, mixed-states | - | Advanced | - | - | - |
| channel-representations | Stinespring and Choi | channels, purification, schmidt | - | Advanced | - | - | - |
| distance-measures | Trace distance and fidelity | density-matrix, purification, mixed-states | - | Advanced | - | - | - |
| tomography | State tomography | density-matrix, bases, expectation-values, shots, distance-measures, measurement, mixed-states, pauli | - | Advanced | - | - | - |

## Gates and circuits (`circuits`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| classical-gates | Classical logic gates | binary | - | Beginner | - | - | - |
| gates | What a quantum gate is | superposition | - | Beginner | - | Describe ideal closed-system quantum gates as reversible unitary matrices. | Watrous, unitary operations; de Wolf §1.4 |
| pauli | Pauli gates | bloch, gates | - | Beginner | - | Use X, Y and Z as half turns on the Bloch sphere (up to global phase); X is the quantum NOT. | Watrous, unitary operations; de Wolf §1.4 |
| hadamard | Hadamard | superposition, measurement, bloch, gates | - | Beginner | - | Use H to turn \|0⟩ into \|+⟩ and back, exchanging the Z and X bases. | Watrous, unitary operations; de Wolf §1.4 |
| phase-gates | Phase gates | phase | - | Beginner | - | Use Z, S, T and P(φ) to change relative phase without changing computational-basis probabilities. | Watrous, phase operations; de Wolf §1.4 |
| rotations | Rotation gates | pauli | - | Intermediate | - | Turn the Bloch vector by any angle about the x, y or z axis with RX, RY and RZ. | Cross et al. 2022, §4.1; Aaronson |
| single-qubit-unitary | Any one-qubit gate | rotations, phase-gates, unitary-matrices | - | Intermediate | - | - | - |
| shots | Shots and counts | measurement, probability | - | Beginner | - | Read the histogram of independent identical circuit runs; standard error scales as 1/√shots for fixed non-deterministic odds, not each realized error. | Illowsky and Dean §4.3; Hoeffding 1963 |
| cnot | CNOT | multi-qubit, pauli | - | Beginner | - | Coherently flip a target conditional on the control; suitable product states become entangled. | Watrous, controlled-unitary operations; de Wolf §1.4 |
| circuits | Reading a circuit | hadamard, cnot | - | Beginner | - | Read wires, gates and meters left to right, and match a small circuit to its matrix. | N&C 1.3.4, 4.6; Watrous U1 Quantum circuits |
| bell-states | Bell states | cnot, hadamard, entanglement | - | Beginner | - | Make the four Bell states with H and CNOT, and measure in the Bell basis by running it backwards. | N&C 1.3.6; Qiskit TB 2.2 |
| controlled-gates | Controlled gates | cnot, phase-gates, rotations | - | Intermediate | - | Build controlled-U gates such as CZ, CY and controlled phase, also controlled on 0, from CNOTs and one-qubit gates. | N&C 4.3; Barenco et al. 1995; Qiskit TB 2.4 |
| toffoli | Toffoli and SWAP | cnot | - | Intermediate | - | Swap two qubits with three CNOTs, and use Toffoli (CCNOT) as a reversible AND. | N&C 1.3.4, 4.3; Shi 2003; Aharonov 2003 |
| fredkin | Fredkin (controlled SWAP) | toffoli | - | Intermediate | - | - | - |
| two-qubit-gates | Two-qubit gate families | controlled-gates, toffoli | - | Intermediate | - | - | - |
| circuit-identities | Circuit identities | circuits, controlled-gates | - | Intermediate | - | Use rules like HXH = Z, a CNOT flipped by Hadamards, and CZ symmetry to simplify circuits. | N&C Ex. 4.13, 4.20; Qiskit TB 2.4 |
| phase-kickback | Phase kickback | hadamard, phase-gates, cnot | - | Beginner | - | - | - |
| mid-circuit | Mid-circuit measurement and feed-forward | circuits, measurement | - | Intermediate | - | - | - |
| deferred-measurement | Deferred measurement | mid-circuit, controlled-gates | - | Intermediate | - | - | - |
| parity-measurement | Parity measurements | cnot | - | Intermediate | - | - | - |
| hadamard-test | Hadamard test | controlled-gates, phase-kickback, expectation-values | - | Intermediate | - | - | - |
| swap-test | SWAP test | fredkin, hadamard, inner-product, toffoli, measurement | - | Intermediate | - | - | - |
| reversible | Reversible computing | classical-gates, toffoli | - | Intermediate | - | - | - |
| oracles | Oracles | circuits | - | Beginner | - | - | - |
| ancillas | Ancilla qubits | circuits | - | Intermediate | - | - | - |
| uncomputation | Uncomputation | reversible, ancillas, interference | - | Intermediate | - | - | - |
| quantum-arithmetic | Quantum arithmetic | uncomputation, toffoli, oracles | - | Advanced | - | - | - |
| universal | Universal gate sets | hadamard, phase-gates, rotations, cnot | - | Intermediate | - | See that arbitrary one-qubit gates plus CNOT synthesize finite-qubit unitaries up to global phase; a suitable fixed set approximates them arbitrarily closely. | N&C 4.5; Qiskit TB 2.5; Aaronson Lec 16 |
| pauli-strings | Pauli strings | pauli, tensor-product, commutators | - | Intermediate | - | - | - |
| clifford-group | Clifford gates | pauli-strings, hadamard, phase-gates, cnot, pauli | - | Intermediate | - | - | - |
| clifford-t | Clifford+T | clifford-group, universal | - | Intermediate | - | - | - |
| circuit-cost | Depth, width and gate count | circuits, big-o | - | Intermediate | - | - | - |
| native-gates | Native gates | universal, two-qubit-gates, cnot, qubit-control | - | Intermediate | - | - | - |
| transpilation | Compiling and transpiling | native-gates, circuit-identities, universal, circuits | - | Intermediate | - | - | - |
| classical-simulation | Simulating circuits classically | circuits, multi-qubit, powers-and-logs, tensor-product, entanglement | - | Intermediate | - | - | - |
| decomposition | Breaking down any gate | universal, single-qubit-unitary | - | Advanced | - | - | - |
| two-qubit-synthesis | Two-qubit synthesis (KAK) | decomposition, two-qubit-gates | - | Advanced | - | - | - |
| qubit-routing | Qubit mapping and routing | transpilation, circuit-cost, toffoli | - | Advanced | - | - | - |
| stabilizer-states | Stabilizer states | clifford-group, eigen, stabilizers | - | Advanced | - | - | - |
| gottesman-knill | Gottesman-Knill theorem | stabilizer-states, classical-simulation, gf2, universal | - | Advanced | - | - | - |
| solovay-kitaev | Solovay-Kitaev theorem | clifford-t | - | Advanced | - | - | - |
| gate-teleportation | Gate teleportation | clifford-group, teleportation, universal | - | Advanced | - | - | - |
| qtm | Quantum Turing machines | universal, big-o | - | Advanced | - | - | - |
| mbqc | Measurement-based computing | stabilizer-states, mid-circuit, entanglement, measurement, cnot | - | Advanced | - | - | - |
| adiabatic | Adiabatic quantum computing | time-evolution, universal, annealing, simulation | - | Intermediate | - | - | - |
| topological-model | Topological quantum computing | universal, groups | - | Advanced | - | - | - |
| cv-model | Continuous-variable computing | universal, uncertainty, photonic | - | Advanced | - | - | - |

## Algorithms (`algorithms`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| deutsch | Deutsch | oracles, phase-kickback, interference | - | Beginner | - | - | - |
| deutsch-jozsa | Deutsch-Jozsa | deutsch | - | Beginner | - | - | - |
| bernstein-vazirani | Bernstein-Vazirani | deutsch-jozsa | - | Beginner | - | - | - |
| simon | Simon | bernstein-vazirani, gf2 | - | Intermediate | - | - | - |
| hidden-shift | Hidden shift | bernstein-vazirani, qft | - | Advanced | - | - | - |
| qft | Quantum Fourier transform | hadamard, phase-gates, cnot, interference, discrete-fourier, controlled-gates | - | Intermediate | - | - | - |
| phase-estimation | Quantum phase estimation | qft, phase-kickback | - | Intermediate | - | - | - |
| iterative-qpe | Kitaev and iterative phase estimation | phase-estimation | - | Advanced | - | - | - |
| order-finding | Order finding | phase-estimation, continued-fractions, modular-arithmetic | - | Intermediate | - | - | - |
| shor | Shor | order-finding | - | Intermediate | - | - | - |
| discrete-log | Discrete logarithm | shor | - | Intermediate | - | - | - |
| abelian-hsp | Abelian hidden subgroup problem | simon, discrete-log, groups | - | Advanced | - | - | - |
| non-abelian-hsp | Non-abelian hidden subgroup problem | abelian-hsp | - | Advanced | - | - | - |
| kuperberg | Kuperberg's dihedral sieve | non-abelian-hsp | - | Advanced | - | - | - |
| pell-number-fields | Pell's equation and number fields | abelian-hsp | - | Advanced | - | - | - |
| regev-factoring | Regev's factoring | shor | - | Advanced | - | - | - |
| grover | Grover | oracles, phase-kickback, interference | - | Beginner | - | - | - |
| amplitude-amplification | Amplitude amplification | grover | - | Intermediate | - | - | - |
| quantum-counting | Quantum counting | grover, phase-estimation | - | Intermediate | - | - | - |
| amplitude-estimation | Amplitude estimation | amplitude-amplification, phase-estimation | - | Intermediate | - | - | - |
| minimum-finding | Minimum finding | grover | - | Intermediate | - | - | - |
| collision-finding | Collision finding | grover | - | Intermediate | - | - | - |
| backtracking | Backtracking and tree search | quantum-walks, phase-estimation | - | Advanced | - | - | - |
| quantum-walks | Quantum walks | interference, circuits | - | Intermediate | - | - | - |
| ctqw | Continuous-time quantum walks | quantum-walks, simulation | - | Intermediate | - | - | - |
| spatial-search | Spatial search | ctqw, grover | - | Advanced | - | - | - |
| glued-trees | Glued trees | ctqw | - | Advanced | - | - | - |
| szegedy-walk | Szegedy walks and walk search | quantum-walks, phase-estimation | - | Advanced | - | - | - |
| element-distinctness | Element distinctness | szegedy-walk, collision-finding | - | Advanced | - | - | - |
| triangle-finding | Triangle finding | element-distinctness | - | Advanced | - | - | - |
| nand-tree | Formula evaluation (NAND trees) | ctqw | - | Advanced | - | - | - |
| graph-queries | Graph problems by query | minimum-finding | - | Intermediate | - | - | - |
| simulation | Simulating physics | rotations, circuits, time-evolution | - | Intermediate | - | - | - |
| analog-simulation | Analog quantum simulators | simulation, neutral-atoms | - | Intermediate | - | - | - |
| trotter | Product formulas (Trotter-Suzuki) | simulation | - | Intermediate | - | - | - |
| qdrift | Randomized simulation (qDRIFT) | trotter | - | Advanced | - | - | - |
| lcu | Linear combination of unitaries | simulation, amplitude-amplification | - | Advanced | - | - | - |
| block-encoding | Block encoding | lcu | - | Advanced | - | - | - |
| qsp | Quantum signal processing | rotations, phase-kickback | - | Advanced | - | - | - |
| qubitization | Qubitization | block-encoding, qsp | - | Advanced | - | - | - |
| qsvt | Quantum singular value transformation | qubitization | - | Advanced | - | - | - |
| fermion-mapping | Fermion-to-qubit mappings | pauli, multi-qubit | - | Intermediate | - | - | - |
| electronic-structure | Molecular ground-state energy | fermion-mapping, phase-estimation, simulation | - | Advanced | - | - | - |
| ground-state-prep | Ground-state preparation | phase-estimation, adiabatic-optimization | - | Advanced | - | - | - |
| early-ft-qpe | Early fault-tolerant phase estimation | iterative-qpe | - | Advanced | - | - | - |
| femoco | Resource estimates for chemistry (FeMoco) | electronic-structure, logical-qubits | - | Advanced | - | - | - |
| condensed-matter | Spin and Hubbard models | trotter, fermion-mapping | - | Advanced | - | - | - |
| lattice-gauge | Particle physics and lattice gauge theory | trotter | - | Advanced | - | - | - |
| gibbs-sampling | Thermal state preparation | simulation, phase-estimation, mixed-states | - | Advanced | - | - | - |
| hamiltonian-learning | Hamiltonian learning | simulation, measurement | - | Advanced | - | - | - |
| hhl | HHL (linear systems) | phase-estimation, simulation | - | Advanced | - | - | - |
| linear-solvers | Modern linear solvers | hhl, qsvt | - | Advanced | - | - | - |
| differential-equations | Differential equations | hhl, simulation | - | Advanced | - | - | - |
| gradient-estimation | Gradient estimation | qft, phase-kickback | - | Advanced | - | - | - |
| adiabatic-optimization | Adiabatic optimization | simulation, adiabatic | - | Intermediate | - | - | - |
| qaoa | QAOA | variational | - | Intermediate | - | - | - |
| qaoa-variants | QAOA variants | qaoa | - | Advanced | - | - | - |
| dqi | Decoded quantum interferometry | qft, classical-codes | - | Advanced | - | - | - |
| sdp-solvers | LP and SDP solvers | gibbs-sampling, amplitude-estimation | - | Advanced | - | - | - |
| variational | Variational circuits | rotations, circuits | - | Intermediate | - | - | - |
| ansatz | Ansatz design | variational | - | Intermediate | - | - | - |
| parameter-shift | Parameter-shift gradients | variational | - | Intermediate | - | - | - |
| vqe | VQE | variational, expectation-values | - | Intermediate | - | - | - |
| adapt-vqe | ADAPT-VQE | vqe, ansatz | - | Advanced | - | - | - |
| vqd | Excited states (VQD, SSVQE) | vqe | - | Advanced | - | - | - |
| imaginary-time | Imaginary-time evolution | vqe, trotter | - | Advanced | - | - | - |
| subspace-methods | Quantum subspace methods | vqe | - | Advanced | - | - | - |
| barren-plateaus | Barren plateaus | variational, parameter-shift | - | Advanced | - | - | - |
| data-encoding | Data encoding and feature maps | rotations, state-prep | - | Intermediate | - | - | - |
| quantum-kernels | Quantum kernel methods | data-encoding, swap-test | - | Advanced | - | - | - |
| qnn | Quantum neural networks | variational, data-encoding, parameter-shift | - | Advanced | - | - | - |
| quantum-generative | Quantum generative models | variational, measurement | - | Advanced | - | - | - |
| qpca | Quantum PCA | phase-estimation, mixed-states | - | Advanced | - | - | - |
| recommendation | Quantum recommendation systems | qram, phase-estimation | - | Advanced | - | - | - |
| tda | Topological data analysis | phase-estimation | - | Advanced | - | - | - |
| classical-shadows | Classical shadows | measurement, mixed-states, tomography | - | Advanced | - | - | - |
| quantum-data-advantage | Learning from quantum data | classical-shadows, entanglement | - | Advanced | - | - | - |
| mc-speedup | Monte Carlo speedup | amplitude-estimation | - | Advanced | - | - | - |
| option-pricing | Option pricing and risk | mc-speedup, state-prep | - | Advanced | - | - | - |
| markov-speedup | Faster Markov chains | szegedy-walk | - | Advanced | - | - | - |
| rcs | Random circuit sampling | circuits, nisq, advantage | - | Intermediate | - | - | - |
| xeb | Cross-entropy benchmarking | rcs, circuits | - | Intermediate | - | - | - |
| boson-sampling | Boson sampling | interference, photonic, advantage | - | Intermediate | - | - | - |
| gbs | Gaussian boson sampling | boson-sampling | - | Advanced | - | - | - |
| iqp | IQP circuits | hadamard, phase-gates | - | Advanced | - | - | - |
| otoc-echoes | Quantum echoes (OTOC) | rcs, simulation | - | Advanced | - | - | - |
| simon-attacks | Period-finding attacks on symmetric crypto | simon, grover-symmetric | - | Advanced | - | - | - |
| state-prep | State preparation | rotations, cnot | - | Intermediate | - | - | - |
| qram | QRAM and data loading | state-prep, oracles | - | Advanced | - | - | - |
| jones-polynomial | Jones polynomial | hadamard-test | - | Advanced | - | - | - |

## Complexity and theory (`theory`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| complexity-basics | Complexity classes 101 | big-o | - | Beginner | - | - | - |
| speedup-types | Kinds of speedup | complexity-basics | - | Beginner | - | - | - |
| extended-church-turing | Extended Church-Turing thesis | complexity-basics, multi-qubit | - | Beginner | - | - | - |
| limits | What quantum computers cannot do | speedup-types, measurement | - | Beginner | - | - | - |
| query-model | Query complexity | oracles, complexity-basics | - | Intermediate | - | - | - |
| bqp | BQP | complexity-basics, universal, measurement | - | Intermediate | - | - | - |
| bqp-vs-np | BQP and NP | bqp, grover | - | Intermediate | - | - | - |
| bbbv | Search lower bound (BBBV) | query-model, grover | - | Intermediate | - | - | - |
| polynomial-method | Polynomial method | bbbv | - | Advanced | - | - | - |
| adversary-method | Adversary method | bbbv | - | Advanced | - | - | - |
| speedup-needs-structure | Speedups need structure | polynomial-method, simon | - | Advanced | - | - | - |
| oracle-separations | Oracle separations | query-model, simon, bqp | - | Advanced | - | - | - |
| forrelation | Forrelation | oracle-separations, bernstein-vazirani | - | Advanced | - | - | - |
| model-equivalence | Models of quantum computing | bqp, adiabatic-optimization, quantum-walks | - | Intermediate | - | - | - |
| bqp-complete | BQP-complete problems | bqp, simulation | - | Advanced | - | - | - |
| dqc1 | One clean qubit (DQC1) | bqp-complete, mixed-states, hadamard-test | - | Advanced | - | - | - |
| qma | QMA | bqp | - | Advanced | - | - | - |
| local-hamiltonian | Local Hamiltonian problem | qma, simulation | - | Advanced | - | - | - |
| postbqp | PostBQP and sampling hardness | bqp, measurement | - | Advanced | - | - | - |
| supremacy-arguments | Why sampling is hard classically | postbqp, rcs, boson-sampling, extended-church-turing | - | Advanced | - | - | - |
| proofs-of-quantumness | Proofs of quantumness | supremacy-arguments, shor | - | Advanced | - | - | - |
| verification | Verifying quantum computations | proofs-of-quantumness, qma, blind-qc | - | Advanced | - | - | - |
| dequantization | Dequantization | recommendation, classical-simulation | - | Advanced | - | - | - |
| noise-limits | Limits of noisy computers | threshold, classical-simulation, nisq | - | Advanced | - | - | - |
| no-fast-forwarding | No fast-forwarding | simulation, bbbv | - | Advanced | - | - | - |
| fine-print | Reading the fine print | state-prep, speedup-types | - | Intermediate | - | - | - |
| proving-advantage | How to prove a useful advantage | advantage | - | Intermediate | - | - | - |

## Quantum information (`information`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| shannon-entropy | Shannon entropy: what a bit measures | probability, powers-and-logs | - | Beginner | - | - | - |
| von-neumann-entropy | Von Neumann entropy | shannon-entropy, mixed-states | - | Intermediate | - | - | - |
| entropy-family | Relative, conditional and mutual information | von-neumann-entropy, partial-trace | - | Advanced | - | - | - |
| data-processing | Data processing inequality | entropy-family, channels | - | Advanced | - | - | - |
| open-systems | Open systems and the Lindblad equation | channels, decoherence | - | Advanced | - | - | - |
| holevo-bound | Holevo bound | von-neumann-entropy | - | Advanced | - | - | - |
| quantum-capacity | Quantum capacity | entropy-family, channels | - | Advanced | - | - | - |
| entanglement-measures | Entanglement measures | schmidt, von-neumann-entropy, separability | - | Advanced | - | - | - |
| entanglement-distillation | Entanglement distillation | locc, distance-measures | - | Advanced | - | - | - |
| bound-entanglement | Bound entanglement | separability, entanglement-distillation | - | Advanced | - | - | - |
| tsirelson | Tsirelson bound and PR boxes | bell-test | - | Intermediate | - | - | - |
| steering | EPR steering | bell-test, separability | - | Advanced | - | - | - |
| self-testing | Self-testing | tsirelson | - | Advanced | - | - | - |
| resource-theories | Resource theories | locc, entanglement-measures | - | Advanced | - | - | - |
| process-tomography | Process tomography | tomography, channels | - | Advanced | - | - | - |
| gate-set-tomography | Gate set tomography | process-tomography | - | Advanced | - | - | - |
| randomized-benchmarking | Randomized benchmarking | noise-channels, clifford-group | - | Intermediate | - | - | - |
| certification | Certifying quantum devices | distance-measures, tomography | - | Advanced | - | - | - |

## Protocols and crypto (`protocols`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| crypto-basics | Crypto basics: keys, one-time pad, public keys | - | - | Beginner | - | What a key is, why the one-time pad is perfect but hard to share, and how public-key crypto solved sharing. | Shannon, BSTJ 28 (1949); Katz and Lindell, "Intro to Modern Cryptography" |
| teleportation | Teleportation | bell-states, measurement | - | Beginner | - | - | - |
| superdense | Superdense coding | bell-states | - | Beginner | - | - | - |
| entanglement-swapping | Entanglement swapping | teleportation | - | Intermediate | - | - | - |
| bb84 | BB84 | hadamard, measurement, no-cloning, crypto-basics, bases | - | Beginner | - | Grow a shared secret key with qubits in two bases, so any spy leaves errors. | Bennett and Brassard, Proc. IEEE ICCSSP (1984); Scarani et al., RMP 81, 1301 (2009) |
| intercept-resend | Catching a spy: error rate (QBER) | bb84 | - | Beginner | - | A naive measure-and-resend spy causes about 25% errors in the sifted key; error rate is the alarm. | Bennett and Brassard (1984); Gisin et al., RMP 74, 145 (2002) |
| e91 | E91 | bell-states, bell-test, bb84 | - | Intermediate | - | Key from shared Bell pairs, with a CHSH test to check for a spy. | Ekert, PRL 67, 661 (1991) |
| bbm92 | BBM92: entangled BB84 | e91 | - | Intermediate | - | BB84 run on Bell pairs; used in recent deployed entanglement links. | Bennett, Brassard, Mermin, PRL 68, 557 (1992) |
| info-reconciliation | Information reconciliation | intercept-resend | - | Intermediate | - | Fix the errors between two raw keys over a public channel (Cascade, LDPC codes) while leaking little. | Brassard and Salvail, Eurocrypt 1993; Pirandola et al., Adv. Opt. Photon. 12, 1012 (2020) |
| privacy-amplification | Privacy amplification | info-reconciliation | - | Intermediate | - | Shrink the key with hashing so the spy's partial knowledge drops to almost nothing. | Bennett, Brassard, Crepeau, Maurer, IEEE TIT 41, 1915 (1995); Renner, PhD thesis (2005) |
| authentication | Why QKD still needs authentication | crypto-basics, bb84 | - | Intermediate | - | QKD needs an authenticated classical channel, so it needs a short pre-shared key or classical signatures. | Wegman and Carter, JCSS 22 (1981); Portmann and Renner, RMP 94, 025008 (2022); Mosca, Stebila and Ustaoglu, arXiv:1206.6150 (2012); NCSC, Quantum networking technologies (2025) |
| qkd | QKD in practice | bb84, privacy-amplification | - | Intermediate | - | Real systems: weak laser pulses, detectors, key rate versus distance, and the full key pipeline. | Gisin et al., RMP 74, 145 (2002); Scarani et al., RMP 81 (2009); Pirandola et al. (2020) |
| qkd-hacking | Quantum hacking and side channels | qkd | - | Intermediate | - | - | - |
| decoy-states | Decoy states | qkd-hacking | - | Intermediate | - | - | - |
| mdi-qkd | Measurement-device-independent QKD | decoy-states, entanglement-swapping | - | Advanced | - | - | - |
| twin-field | Twin-field QKD | mdi-qkd, repeaterless-bound, interference | - | Advanced | - | - | - |
| di-qkd | Device-independent QKD | e91, qkd-hacking, self-testing | - | Advanced | - | - | - |
| cv-qkd | Continuous-variable QKD | qkd, noise-channels | - | Advanced | - | - | - |
| qkd-security-proofs | QKD security proofs | privacy-amplification | - | Advanced | - | - | - |
| qkd-standards | QKD standards and certification | qkd | - | Intermediate | - | - | - |
| qkd-vs-pqc | QKD or PQC? What agencies say | qkd, post-quantum | - | Intermediate | - | - | - |
| quantum-money | Quantum money | no-cloning, bb84 | - | Intermediate | - | - | - |
| bit-commitment | Bit commitment and why it fails | schmidt, crypto-basics | - | Advanced | - | - | - |
| coin-flipping | Quantum coin flipping | bit-commitment | - | Advanced | - | - | - |
| oblivious-transfer | Oblivious transfer and noisy storage | bit-commitment | - | Advanced | - | - | - |
| position-verification | Position-based quantum crypto | teleportation, no-cloning | - | Advanced | - | - | - |
| digital-signatures | Quantum digital signatures | no-cloning | - | Advanced | - | - | - |
| blind-qc | Blind (delegated) quantum computing | teleportation, universal, mbqc | - | Advanced | - | - | - |
| rsa | Why RSA and ECC are at risk | shor, crypto-basics | - | Intermediate | - | - | - |
| q-day | Q-Day: how big a machine breaks RSA? | rsa, logical-qubits, shor | - | Intermediate | - | - | - |
| hndl | Harvest now, decrypt later | - | - | Beginner | - | - | - |
| grover-symmetric | Grover and symmetric crypto | grover, crypto-basics | - | Intermediate | - | - | - |
| post-quantum | Post-quantum crypto | rsa | - | Intermediate | - | - | - |
| lattice-crypto | Lattice crypto | post-quantum | - | Intermediate | - | - | - |
| ml-kem | ML-KEM (FIPS 203) | lattice-crypto | - | Intermediate | - | - | - |
| ml-dsa | ML-DSA (FIPS 204) | lattice-crypto | - | Intermediate | - | - | - |
| hash-signatures | Hash-based signatures | post-quantum | - | Intermediate | - | - | - |
| code-crypto | Code-based crypto (McEliece, HQC) | post-quantum | - | Intermediate | - | - | - |
| hybrid-crypto | Hybrid key exchange | ml-kem | - | Intermediate | - | - | - |
| crypto-agility | Crypto agility and inventory | crypto-basics | - | Beginner | - | - | - |
| pqc-migration | Migration timelines | hndl, crypto-agility, post-quantum | - | Intermediate | - | - | - |
| pqc-in-tls | Post-quantum crypto in practice | hybrid-crypto, ml-kem, ml-dsa | - | Intermediate | - | - | - |

## Networks and sensing (`networks`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| flying-qubits | Photons as flying qubits | qubit, photonic | - | Beginner | - | - | - |
| fiber-loss | Loss: why light fades | flying-qubits, no-cloning | - | Beginner | - | - | - |
| repeaterless-bound | The repeaterless bound | fiber-loss | - | Intermediate | - | - | - |
| entanglement-distribution | Entanglement distribution | bell-states, fiber-loss | - | Intermediate | - | - | - |
| satellites | Quantum satellites | entanglement-distribution, qkd | - | Intermediate | - | - | - |
| trusted-nodes | Trusted-node QKD networks | qkd | - | Intermediate | - | - | - |
| quantum-memories | Quantum memories | flying-qubits, decoherence | - | Intermediate | - | - | - |
| repeaters | Quantum repeaters | entanglement-swapping, entanglement-distillation, quantum-memories, repeaterless-bound | - | Advanced | - | - | - |
| quantum-internet | Stages of the quantum internet | teleportation | - | Beginner | - | - | - |
| network-stack | Quantum network stack | quantum-internet | - | Advanced | - | - | - |
| distributed-qc | Distributed quantum computing | gate-teleportation | - | Advanced | - | - | - |
| quantum-sensing | What is quantum sensing | superposition, measurement | - | Beginner | - | - | - |
| shot-noise-limit | Standard quantum limit (shot noise) | measurement, quantum-sensing | - | Beginner | - | - | - |
| ramsey | Ramsey interferometry | phase, interference, quantum-sensing | - | Intermediate | - | - | - |
| heisenberg-limit | Heisenberg limit | shot-noise-limit, ghz-paradox | - | Intermediate | - | - | - |
| squeezing | Squeezed light and spin squeezing | shot-noise-limit | - | Intermediate | - | - | - |
| ligo | Squeezing in LIGO | squeezing | - | Intermediate | - | - | - |
| atomic-clocks | Atomic clocks | - | - | Beginner | - | - | - |
| atom-interferometry | Atom interferometry | interference, quantum-sensing | - | Intermediate | - | - | - |
| gravimeters | Quantum gravimeters and gradiometers | atom-interferometry | - | Intermediate | - | - | - |
| magnetometers | Quantum magnetometers | ramsey | - | Intermediate | - | - | - |
| nv-centers | NV centers in diamond | magnetometers, spin-qubits | - | Intermediate | - | - | - |
| randomness-extraction | Extracting and testing randomness | quantum-random, shannon-entropy | - | Intermediate | - | - | - |
| di-randomness | Device-independent randomness | quantum-random, bell-test, randomness-extraction | - | Advanced | - | - | - |
| certified-randomness | Certified randomness from a quantum computer | di-randomness, advantage | - | Advanced | - | - | - |

## Hardware and machines (`hardware`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| divincenzo | What makes a good qubit | qubit, measurement | - | Beginner | - | - | - |
| t1-t2 | Coherence times T1 and T2 | decoherence, bloch | - | Intermediate | - | - | - |
| noise-sources | Where noise comes from | t1-t2 | - | Intermediate | - | - | - |
| leakage | Leakage | noise-sources, transmon | - | Advanced | - | - | - |
| qubit-control | Driving a qubit | rotations, t1-t2 | - | Intermediate | - | - | - |
| readout | Reading out qubits | measurement, qubit-control | - | Intermediate | - | - | - |
| calibration | Calibration and drift | qubit-control, t1-t2 | - | Intermediate | - | - | - |
| superconducting | Superconducting qubits | qubit | - | Beginner | - | - | - |
| josephson-junction | Josephson junction | superconducting | - | Intermediate | - | - | - |
| transmon | Transmon | josephson-junction | - | Intermediate | - | - | - |
| circuit-qed | Circuit QED | transmon, readout | - | Advanced | - | - | - |
| cryogenics | Dilution refrigerators | superconducting | - | Beginner | - | - | - |
| control-electronics | Control electronics and wiring | qubit-control, cryogenics | - | Intermediate | - | - | - |
| trapped-ions | Trapped ions | qubit | - | Beginner | - | - | - |
| neutral-atoms | Neutral atoms | qubit | - | Beginner | - | - | - |
| photonic | Photonic qubits | qubit | - | Beginner | - | - | - |
| spin-qubits | Spin qubits | qubit | - | Beginner | - | - | - |
| anyons | Anyons and braiding | entanglement, phase | - | Advanced | - | - | - |
| topological | Topological qubits and Majoranas | anyons, superconducting, topological-model | - | Advanced | - | - | - |
| cat-qubits | Cat and bosonic qubits | circuit-qed | - | Advanced | - | - | - |
| annealing | Quantum annealing | qubit | - | Beginner | - | - | - |
| nmr | NMR quantum computing | qubit-control | - | Intermediate | - | - | - |
| modality-compare | Comparing qubit types | superconducting, trapped-ions, neutral-atoms, photonic, spin-qubits | - | Beginner | - | - | - |
| quantum-volume | Quantum volume | randomized-benchmarking | - | Intermediate | - | - | - |
| system-metrics | Speed and scale metrics | quantum-volume | - | Advanced | - | - | - |
| nisq | NISQ era | circuits, qubit | - | Beginner | - | - | - |

## Error correction and fault tolerance (`qec`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| error-mitigation | Error mitigation | nisq, decoherence, noise-channels | - | Intermediate | - | - | - |
| classical-codes | Classical error correction | - | - | Beginner | - | - | - |
| error-correction | Error correction: the big idea | cnot, no-cloning, classical-codes | - | Beginner | - | - | - |
| physical-vs-logical | Physical vs logical qubits | error-correction | - | Beginner | - | - | - |
| repetition-code | Repetition codes | error-correction, hadamard | - | Beginner | - | - | - |
| syndrome | Syndrome measurement | repetition-code, measurement | - | Beginner | - | - | - |
| code-distance | Code distance and [[n,k,d]] | repetition-code | - | Intermediate | - | - | - |
| shor-code | Shor code | repetition-code | - | Intermediate | - | - | - |
| steane-code | Steane code | shor-code, classical-codes | - | Intermediate | - | - | - |
| stabilizers | Stabilizer formalism | clifford-group, syndrome, shor-code | - | Intermediate | - | - | - |
| five-qubit-code | Five-qubit code | stabilizers | - | Advanced | - | - | - |
| css-codes | CSS codes | stabilizers, steane-code | - | Advanced | - | - | - |
| surface-code | Surface code | syndrome, code-distance | - | Intermediate | - | - | - |
| toric-code | Toric code | surface-code, stabilizers, anyons | - | Advanced | - | - | - |
| repeated-rounds | Repeated rounds and detectors | surface-code, readout | - | Advanced | - | - | - |
| decoders | Decoders | repeated-rounds | - | Advanced | - | - | - |
| real-time-decoding | Real-time decoding | decoders, control-electronics | - | Advanced | - | - | - |
| threshold | Threshold | surface-code, code-distance, error-correction, bqp | - | Intermediate | - | - | - |
| fault-tolerance | Fault-tolerant circuits | stabilizers, syndrome | - | Advanced | - | - | - |
| transversal-gates | Transversal gates and Eastin-Knill | fault-tolerance, css-codes | - | Advanced | - | - | - |
| lattice-surgery | Lattice surgery | surface-code | - | Advanced | - | - | - |
| magic-states | Magic states and distillation | transversal-gates, universal | - | Advanced | - | - | - |
| color-codes | Color codes | surface-code, transversal-gates | - | Advanced | - | - | - |
| qldpc | qLDPC codes | css-codes | - | Advanced | - | - | - |
| floquet-codes | Floquet codes | stabilizers, repeated-rounds | - | Advanced | - | - | - |
| biased-noise | Biased noise and tailored codes | surface-code, cat-qubits | - | Advanced | - | - | - |
| erasure | Erasure qubits | code-distance, leakage | - | Advanced | - | - | - |
| bosonic-codes | Bosonic codes | cat-qubits, stabilizers | - | Advanced | - | - | - |
| correlated-errors | Correlated errors and cosmic rays | noise-sources, threshold | - | Advanced | - | - | - |
| logical-qubits | Logical qubits in practice | surface-code, threshold | - | Intermediate | - | - | - |
| resource-estimation | Resource estimation | magic-states, lattice-surgery, shor | - | Advanced | - | - | - |
| ftqc-architecture | Fault-tolerant architecture | lattice-surgery, magic-states, real-time-decoding | - | Advanced | - | - | - |
| error-suppression | Error suppression | t1-t2, qubit-control | - | Intermediate | - | - | - |
| zne | Zero-noise extrapolation | error-mitigation | - | Intermediate | - | - | - |
| pec | Probabilistic error cancellation | error-mitigation, noise-channels | - | Advanced | - | - | - |
| readout-mitigation | Readout error mitigation | readout, error-mitigation | - | Intermediate | - | - | - |
| twirling | Pauli twirling and randomized compiling | pauli, noise-channels | - | Advanced | - | - | - |
| mitigation-zoo | More mitigation methods | error-mitigation | - | Advanced | - | - | - |
| mitigation-limits | Limits of mitigation | pec, zne | - | Advanced | - | - | - |
| ft-algorithm-demos | Fault-tolerant algorithm demos | logical-qubits, qaoa | - | Advanced | - | - | - |

## Software and tools (`software`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| software-stack | The quantum software stack | circuits | - | Beginner | - | - | - |
| hello-quantum | Your first quantum program | bell-states, software-stack | - | Beginner | - | - | - |
| qiskit | Qiskit | hello-quantum | - | Intermediate | - | - | - |
| openqasm | OpenQASM | circuits | - | Intermediate | - | - | - |
| qir | QIR and compiler IRs | openqasm, transpilation | - | Advanced | - | - | - |
| simulators | Classical simulators | multi-qubit | - | Beginner | - | - | - |
| statevector-sim | Statevector simulation | simulators | - | Intermediate | - | - | - |
| density-matrix-sim | Noisy simulation | statevector-sim, noise-channels | - | Intermediate | - | - | - |
| stabilizer-sim | Stabilizer simulation | clifford-group, simulators | - | Intermediate | - | - | - |
| tensor-network-sim | Tensor network simulation | simulators, entanglement | - | Advanced | - | - | - |
| gpu-sim | GPU and HPC simulation | statevector-sim | - | Intermediate | - | - | - |
| gate-synthesis | Gate synthesis | universal, rotations, decomposition, two-qubit-synthesis | - | Advanced | - | - | - |
| circuit-optimization | Circuit optimization | transpilation | - | Intermediate | - | - | - |
| pulse-control | Pulse-level control | qubit-control, transpilation | - | Advanced | - | - | - |
| hybrid-loops | Hybrid loops and primitives | variational, shots | - | Intermediate | - | - | - |
| run-on-hardware | Running on real hardware | hello-quantum, cloud | - | Beginner | - | - | - |
| benchmark-tools | Benchmark suites | quantum-volume, transpilation | - | Intermediate | - | - | - |

## Industry and business (`industry`)

| id | Stop | Needs | Deeper | Level | Kind | Scope | Sources |
|---|---|---|---|---|---|---|---|
| history | A short history | qubit | - | Beginner | - | - | - |
| nobel-prizes | Nobel prizes behind the field | history | - | Beginner | - | - | - |
| who-builds | Who builds quantum computers | modality-compare | - | Beginner | - | - | - |
| cloud | Real hardware in the cloud | circuits | - | Beginner | - | - | - |
| roadmaps | Roadmaps | logical-qubits | - | Intermediate | - | - | - |
| advantage | Quantum advantage | nisq | - | Beginner | - | - | - |
| sycamore-2019 | Google 2019 and the pushback | rcs | - | Intermediate | - | - | - |
| ustc-advantage | China's Jiuzhang and Zuchongzhi | boson-sampling, rcs | - | Intermediate | - | - | - |
| utility-2023 | IBM utility test and replies | advantage, error-mitigation | - | Advanced | - | - | - |
| willow-2024 | Google Willow 2024 | threshold, rcs | - | Intermediate | - | - | - |
| annealing-claims | Annealing advantage claims | annealing, advantage | - | Advanced | - | - | - |
| verifiable-advantage | Checkable advantage | rcs, advantage | - | Advanced | - | - | - |
| classical-pushback | Classical computers strike back | tensor-network-sim, sycamore-2019 | - | Advanced | - | - | - |
| use-cases | Where it may help | advantage | - | Beginner | - | - | - |
| speedup-check | Is the speedup big enough? | use-cases, grover, shor | - | Intermediate | - | - | - |
| chemistry-materials | Chemistry and materials | use-cases, phase-estimation, vqe | - | Intermediate | - | - | - |
| optimization-logistics | Optimization and logistics | use-cases, qaoa, annealing | - | Intermediate | - | - | - |
| finance | Finance | use-cases, amplitude-estimation | - | Intermediate | - | - | - |
| quantum-ml | Quantum machine learning | use-cases, variational | - | Intermediate | - | - | - |
| hype | Hype or real? | advantage, use-cases | - | Beginner | - | - | - |
| investment | Money and markets | who-builds | - | Beginner | - | - | - |
| national-programs | National programs | history | - | Beginner | - | - | - |
| geopolitics | Race, security and export rules | national-programs, rsa | - | Intermediate | - | - | - |
| supply-chain | Supply chain | cryogenics, who-builds | - | Intermediate | - | - | - |
| responsible-quantum | Responsible quantum | hype, geopolitics | - | Intermediate | - | - | - |
| careers | Careers in quantum | use-cases | - | Beginner | - | - | - |
| skills | Skills to learn | careers | - | Beginner | - | - | - |

## Lines

| Line | Stops in order |
|---|---|
| Math warm-up | binary, powers-and-logs, probability, trigonometry, complex-numbers, euler-formula, vectors, matrices, dirac-notation |
| Linear algebra for qubits | vector-spaces, inner-product, outer-product, conjugate-transpose, eigen, unitary-matrices, hermitian-matrices, projectors, spectral-theorem, matrix-functions, commutators, trace, tensor-product |
| Math for algorithms | big-o, gf2, modular-arithmetic, groups, roots-of-unity, discrete-fourier, continued-fractions |
| First steps | probabilistic-bits, qubit, superposition, measurement, quantum-random, bloch, phase, interference, bases, multi-qubit, entanglement |
| Famous experiments | double-slit, polarization, stern-gerlach, mach-zehnder, bomb-tester, quantum-zeno |
| Rules of the game | postulates, observables, expectation-values, uncertainty, time-evolution, pictures |
| Spooky action | entanglement, epr, bell-test, ghz-w, ghz-paradox, contextuality, no-signaling, no-cloning |
| Real-world states | mixed-states, density-matrix, decoherence, noise-channels, partial-trace, channels, distance-measures, tomography |
| Entanglement theory | partial-trace, schmidt, purification, entanglement-entropy, separability, entanglement-measures, monogamy, locc, entanglement-distillation, bound-entanglement, resource-theories |
| Circuit builder | gates, pauli, hadamard, phase-gates, rotations, cnot, circuits, shots, bell-states, controlled-gates, toffoli, circuit-identities, universal |
| Circuit tricks | phase-kickback, parity-measurement, hadamard-test, swap-test, mid-circuit, deferred-measurement |
| Classical inside quantum | classical-gates, toffoli, reversible, fredkin, ancillas, uncomputation, oracles, quantum-arithmetic |
| Clifford and beyond | pauli-strings, clifford-group, stabilizer-states, gottesman-knill, clifford-t, solovay-kitaev, gate-teleportation |
| From circuit to chip | single-qubit-unitary, decomposition, two-qubit-gates, two-qubit-synthesis, native-gates, circuit-cost, transpilation, qubit-routing |
| Other ways to compute | qtm, mbqc, adiabatic, topological-model, cv-model |
| Context | measurement-problem, interpretations |
| Oracle problems | oracles, phase-kickback, deutsch, deutsch-jozsa, bernstein-vazirani, simon, hidden-shift |
| Road to Shor | simon, qft, phase-estimation, quantum-arithmetic, modular-arithmetic, continued-fractions, order-finding, shor, discrete-log, rsa, q-day, hndl, post-quantum |
| Hidden structure | simon, shor, discrete-log, abelian-hsp, non-abelian-hsp, kuperberg, pell-number-fields, regev-factoring |
| Search | oracles, phase-kickback, grover, amplitude-amplification, quantum-counting, amplitude-estimation, minimum-finding, collision-finding, graph-queries, bbbv |
| Walks | quantum-walks, ctqw, spatial-search, glued-trees, nand-tree, szegedy-walk, element-distinctness, triangle-finding, markov-speedup |
| Simulate nature | simulation, analog-simulation, trotter, qdrift, lcu, block-encoding, qsp, qubitization, qsvt, no-fast-forwarding |
| Chemistry and materials | fermion-mapping, vqe, electronic-structure, ground-state-prep, iterative-qpe, early-ft-qpe, femoco, condensed-matter, lattice-gauge, gibbs-sampling |
| Linear algebra | state-prep, qram, block-encoding, hhl, linear-solvers, differential-equations, fine-print, dequantization |
| Near term | nisq, variational, ansatz, parameter-shift, vqe, vqd, adapt-vqe, subspace-methods, imaginary-time, qaoa, qaoa-variants, barren-plateaus, error-mitigation |
| Quantum ML | data-encoding, swap-test, quantum-kernels, qnn, quantum-generative, qpca, recommendation, dequantization, tda, classical-shadows, quantum-data-advantage, hamiltonian-learning |
| Optimization | adiabatic-optimization, qaoa, minimum-finding, backtracking, gradient-estimation, sdp-solvers, dqi |
| Money and Monte Carlo | amplitude-estimation, mc-speedup, option-pricing, markov-speedup |
| Codebreaking | grover-symmetric, collision-finding, shor, discrete-log, simon-attacks, regev-factoring, rsa, q-day, post-quantum |
| Proving advantage | complexity-basics, extended-church-turing, bqp, rcs, xeb, boson-sampling, gbs, iqp, postbqp, supremacy-arguments, otoc-echoes, proofs-of-quantumness, verification |
| Limits | speedup-types, limits, bbbv, bqp-vs-np, speedup-needs-structure, no-fast-forwarding, fine-print, dequantization, noise-limits |
| Query complexity | query-model, bbbv, polynomial-method, adversary-method, oracle-separations, forrelation |
| Complexity classes | complexity-basics, bqp, bqp-vs-np, qma, local-hamiltonian, bqp-complete, hadamard-test, jones-polynomial, dqc1, postbqp, classical-simulation, gottesman-knill, model-equivalence, threshold |
| Quantum communication | entanglement, bell-states, teleportation, superdense, entanglement-swapping, gate-teleportation |
| Secret keys | crypto-basics, no-cloning, bb84, intercept-resend, info-reconciliation, privacy-amplification, authentication, qkd, bell-test, e91, bbm92 |
| QKD frontier | qkd, qkd-hacking, decoy-states, mdi-qkd, twin-field, di-qkd, cv-qkd, qkd-security-proofs, qkd-standards, qkd-vs-pqc |
| Quantum-safe migration | crypto-basics, rsa, hndl, grover-symmetric, post-quantum, lattice-crypto, ml-kem, ml-dsa, hash-signatures, code-crypto, hybrid-crypto, pqc-in-tls, crypto-agility, pqc-migration |
| Crypto beyond keys | quantum-money, bit-commitment, coin-flipping, oblivious-transfer, position-verification, digital-signatures, blind-qc, verification |
| Measuring information | shannon-entropy, von-neumann-entropy, distance-measures, holevo-bound, entropy-family, data-processing |
| Noise and channels | mixed-states, partial-trace, channels, noise-channels, channel-representations, open-systems, quantum-capacity |
| Beyond Bell | bell-test, tsirelson, ghz-paradox, steering, contextuality, self-testing |
| Checking a quantum computer | tomography, process-tomography, randomized-benchmarking, gate-set-tomography, classical-shadows, certification |
| Build a quantum internet | flying-qubits, fiber-loss, repeaterless-bound, entanglement-distribution, satellites, trusted-nodes, quantum-memories, entanglement-swapping, entanglement-distillation, repeaters, quantum-internet, network-stack, distributed-qc |
| Quantum sensors | quantum-sensing, ramsey, shot-noise-limit, heisenberg-limit, squeezing, ligo, atomic-clocks, atom-interferometry, gravimeters, magnetometers, nv-centers |
| True randomness | quantum-random, randomness-extraction, di-randomness, certified-randomness |
| Build a machine | divincenzo, decoherence, t1-t2, superconducting, cryogenics, trapped-ions, neutral-atoms, photonic, spin-qubits, annealing, modality-compare, nisq |
| Inside a chip | superconducting, josephson-junction, transmon, cryogenics, qubit-control, readout, circuit-qed, calibration, control-electronics |
| Odd qubits | cat-qubits, nv-centers, anyons, topological, cv-model, mbqc, nmr, analog-simulation |
| Noise | decoherence, t1-t2, noise-channels, noise-sources, leakage, correlated-errors |
| Grading a machine | distance-measures, randomized-benchmarking, tomography, xeb, quantum-volume, system-metrics, benchmark-tools |
| First codes | classical-codes, error-correction, repetition-code, syndrome, shor-code, steane-code, physical-vs-logical |
| Stabilizer codes | clifford-group, stabilizers, code-distance, css-codes, five-qubit-code, surface-code, toric-code |
| Road to fault tolerance | repeated-rounds, decoders, real-time-decoding, threshold, logical-qubits, fault-tolerance, transversal-gates, lattice-surgery, magic-states, resource-estimation, ftqc-architecture |
| New codes | color-codes, qldpc, floquet-codes, biased-noise, erasure, bosonic-codes |
| Mitigate, not correct | error-suppression, error-mitigation, readout-mitigation, zne, pec, twirling, mitigation-zoo, mitigation-limits |
| First program | software-stack, hello-quantum, shots, qiskit, run-on-hardware, hybrid-loops |
| Inside the compiler | openqasm, transpilation, gate-synthesis, qubit-routing, circuit-optimization, pulse-control, qir |
| Simulate it | simulators, statevector-sim, density-matrix-sim, stabilizer-sim, tensor-network-sim, gpu-sim |
| The advantage story | advantage, rcs, boson-sampling, sycamore-2019, ustc-advantage, utility-2023, willow-2024, annealing-claims, verifiable-advantage, classical-pushback |
| Quantum at work | history, who-builds, cloud, use-cases, speedup-check, chemistry-materials, optimization-logistics, finance, quantum-ml, hype, roadmaps, investment, careers, skills |
| Quantum and the world | national-programs, geopolitics, supply-chain, responsible-quantum, nobel-prizes |
| Road to advantage | advantage, resource-estimation, statistics, proving-advantage, ft-algorithm-demos |

Off-line stops: -.

## Words (A to Z)

Most stop titles are also words. Stops that are not words: rsa, cloud, use-cases, hype, roadmaps, careers.

Extra words, each gets a page:

amplitude, ancilla, basis, Born rule, classical bit, Clifford gates, coherence time, collapse, controlled gate, density matrix, eigenstate, error rate, expectation value, fidelity, gate, Hamiltonian, Hilbert space, ket (bra-ket notation), observable, physical qubit, quantum register, shot, syndrome, tensor product, threshold, unitary.
