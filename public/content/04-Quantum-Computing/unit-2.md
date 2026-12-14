# UNIT 2 — Quantum Gates

**6 Marks Questions**

## Q14. [6 Marks]

### Question

Define the Pauli-X gate and write its matrix representation. State how it acts on the computational basis states |0⟩ and |1⟩, and explain why it is called the quantum NOT gate.

### Answer

The **Pauli-X gate** is a single-qubit unitary gate that interchanges the computational basis states.

Matrix representation:

$$
X=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

Action on basis states:

$$
X|0\rangle=
\begin{bmatrix}0&1\\1&0\end{bmatrix}
\begin{bmatrix}1\\0\end{bmatrix}
=\begin{bmatrix}0\\1\end{bmatrix}=|1\rangle
$$

$$
X|1\rangle=|0\rangle
$$

For an arbitrary qubit,

$$
X(\alpha|0\rangle+\beta|1\rangle)
=\beta|0\rangle+\alpha|1\rangle
$$

Circuit symbol:

![Pauli-X circuit](assets/q14.svg)

The gate is called the **quantum NOT gate** because it reverses the logical values of computational basis states, similar to the classical NOT operation.

It is reversible because $X^2=I$.

**Reference:** Introduction to Quantum Gates, slides 2–6.

---

## Q15. [6 Marks]

### Question

Describe quantum measurement in a multi-qubit system, explaining the concepts of measurement basis, projective measurement, and how the quantum state collapses after measurement.

### Answer

An $n$-qubit quantum state is represented as

$$
|\psi\rangle=\sum_{x=0}^{2^n-1}c_x|x\rangle
$$

where $\sum_x|c_x|^2=1$.

**1. Measurement basis:** A set of orthonormal states in which measurement is performed. For two qubits, the computational basis is

$$
\{|00\rangle,|01\rangle,|10\rangle,|11\rangle\}
$$

**2. Projective measurement:** Measurement is described by projectors $P_m$, satisfying

$$
P_m^2=P_m,\qquad\sum_mP_m=I
$$

The probability of outcome $m$ is

$$
p_m=\langle\psi|P_m|\psi\rangle
$$

**3. State collapse:** After obtaining outcome $m$,

$$
|\psi_m\rangle=\frac{P_m|\psi\rangle}{\sqrt{p_m}}
$$

**Example:**

$$
|\Phi^+\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

Measuring the first qubit:

- Outcome 0: Probability $1/2$, joint state becomes $|00\rangle$.
- Outcome 1: Probability $1/2$, joint state becomes $|11\rangle$.

Measurement of an entangled subsystem determines the corresponding conditional state of the other subsystem.

**Reference:** Quantum Measurement Presentation, slides 7–12, 18.

---

## Q16. [6 Marks]

### Question

Starting with |0⟩, apply the following sequence of gates: H → S → H. Calculate the resulting state and identify which standard quantum state this sequence produces.

### Answer

Given:

$$
H=\frac1{\sqrt2}
\begin{bmatrix}1&1\\1&-1\end{bmatrix},
\qquad
S=\begin{bmatrix}1&0\\0&i\end{bmatrix}
$$

**Step 1: Apply H**

$$
|\psi_1\rangle=H|0\rangle
=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

**Step 2: Apply S**

$$
|\psi_2\rangle=S|\psi_1\rangle
=\frac{|0\rangle+i|1\rangle}{\sqrt2}
$$

**Step 3: Apply H**

$$
|\psi_3\rangle
=\frac1{\sqrt2}(H|0\rangle+iH|1\rangle)
$$

$$
=\frac12[(|0\rangle+|1\rangle)
+i(|0\rangle-|1\rangle)]
$$

$$
=\boxed{\frac{1+i}{2}|0\rangle+
\frac{1-i}{2}|1\rangle}
$$

Removing global phase,

$$
|\psi_3\rangle=
e^{i\pi/4}\frac{|0\rangle-i|1\rangle}{\sqrt2}
$$

Therefore, the resulting state is physically equivalent to

$$
\boxed{|-i\rangle=\frac{|0\rangle-i|1\rangle}{\sqrt2}}
$$

It is the negative-Y eigenstate on the Bloch sphere.

**Reference:** Introduction to Quantum Gates, slides 13–17; Introduction to Quantum Computing, slide 17.

---

## Q17. [6 Marks]

### Question

Illustrate how fidelity is used to measure closeness between two quantum states.

### Answer

**Quantum fidelity** measures the similarity between two quantum states.

Using the squared-fidelity convention, for pure states $|\psi\rangle$ and $|\phi\rangle$,

$$
\boxed{F(\psi,\phi)=|\langle\psi|\phi\rangle|^2}
$$

Its range is $0\leq F\leq1$.

| Fidelity | Interpretation |
|---|---|
| $F=1$ | Physically identical states |
| $F=0$ | Orthogonal states |
| $0<F<1$ | Partial overlap |

**Example:**

$$
|\psi\rangle=|0\rangle,\qquad
|\phi\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

$$
\langle\psi|\phi\rangle=\frac1{\sqrt2}
$$

$$
F=\left|\frac1{\sqrt2}\right|^2
=\boxed{0.5}
$$

For a pure target state and mixed output $\rho$,

$$
F=\langle\psi|\rho|\psi\rangle
$$

Fidelity is used to evaluate quantum gate performance, state preparation, teleportation and error correction.

**Reference:** Quantum Communication, concluding fidelity expression.

---

**7 Marks Questions**

## Q18. [7 Marks]

### Question

Analyze how quantum noise, such as decoherence or bit-flip errors, affects the correctness of quantum computations and explain the fundamental idea behind quantum error correction codes used to mitigate these effects.

### Answer

**Quantum noise** is an unwanted disturbance that alters quantum states during storage, computation or transmission.

**Effects of quantum noise:**

- **Decoherence:** Environmental interactions destroy relative-phase coherence and reduce interference.
- **Bit-flip error:** Changes $|0\rangle\leftrightarrow|1\rangle$.
- **Phase-flip error:** Changes the relative sign of amplitudes.
- Errors accumulate across gates, reducing output fidelity and success probability.

**Quantum error correction (QEC):**

QEC protects logical quantum information by encoding it across multiple physical qubits and detecting errors through syndrome measurements.

Example: Three-qubit bit-flip code.

$$
\alpha|0\rangle+\beta|1\rangle
\longrightarrow
\alpha|000\rangle+\beta|111\rangle
$$

If the second qubit experiences a bit flip,

$$
|\psi_{\text{error}}\rangle
=\alpha|010\rangle+\beta|101\rangle
$$

Parity measurements identify the erroneous qubit without determining $\alpha$ or $\beta$.

| Error | Syndrome |
|---|---|
| No error | 00 |
| First qubit | 10 |
| Second qubit | 11 |
| Third qubit | 01 |

Applying $X$ to the second qubit restores the encoded state.

The three-qubit bit-flip code corrects a single bit flip. More advanced codes, such as the Shor code, also correct phase errors.

**Reference:** Quantum Measurement Presentation, slide 17; supplementary QEC theory, IBM Quantum Learning. <!-- Original citation IDs: turn377475search0, turn377475search24 -->

---

## Q19. [7 Marks]

### Question

Apply four successive T gates to an arbitrary qubit state |ψ⟩ = α|0⟩ + β|1⟩. Show mathematically that T⁴ = Z and verify your result with the explicit calculation.

### Answer

The T gate introduces a phase shift of $\pi/4$ to the $|1\rangle$ component.

$$
T=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}
$$

Given:

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

Applying successive T gates,

$$
T|\psi\rangle=\alpha|0\rangle+
e^{i\pi/4}\beta|1\rangle
$$

$$
T^2|\psi\rangle=\alpha|0\rangle+i\beta|1\rangle
$$

$$
T^3|\psi\rangle=\alpha|0\rangle+
e^{3i\pi/4}\beta|1\rangle
$$

$$
T^4|\psi\rangle=\alpha|0\rangle+
e^{i\pi}\beta|1\rangle
$$

Since $e^{i\pi}=-1$,

$$
T^4|\psi\rangle=\alpha|0\rangle-\beta|1\rangle
$$

Matrix verification:

$$
T^4=
\begin{bmatrix}1&0\\0&e^{i\pi}\end{bmatrix}
=\begin{bmatrix}1&0\\0&-1\end{bmatrix}
$$

This is the Pauli-Z matrix.

$$
\boxed{T^4=Z}
$$

**Reference:** Introduction to Quantum Gates, slides 1 and 7; supplementary standard T-gate matrix and derivation.

---

**8 Marks Questions**

## Q20. [8 Marks]

### Question

Define quantum noise and quantum error correction, and explain why distinguishing quantum states—especially non-orthogonal states—is fundamentally more difficult in quantum systems than in classical systems.

### Answer

**Quantum noise:** Unwanted disturbances that modify quantum information through environmental interaction, imperfect gates or measurement errors.

Common noise includes bit flips, phase flips, decoherence and depolarization.

**Quantum error correction:** A technique that encodes logical qubits into multiple physical qubits to detect and correct errors without directly measuring the logical information.

Example:

$$
\alpha|0\rangle+\beta|1\rangle
\rightarrow\alpha|000\rangle+\beta|111\rangle
$$

Error syndromes identify suitable correction operations.

**Distinguishing quantum states:**

Classical states 0 and 1 can ideally be distinguished perfectly without changing their values.

Orthogonal quantum states can also be perfectly distinguished:

$$
\langle0|1\rangle=0
$$

However, consider the non-orthogonal states

$$
|0\rangle,\qquad
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

Their overlap is

$$
\langle0|+\rangle=\frac1{\sqrt2}\neq0
$$

Computational-basis measurement gives:

| Input | $P(0)$ | $P(1)$ |
|---|---:|---:|
| $\vert{}0\rangle$ | 1 | 0 |
| $\vert{}+\rangle$ | 1/2 | 1/2 |

Outcome 0 cannot uniquely identify the original state.

Fundamental difficulties are:

- Measurement can alter the state.
- Non-orthogonal states cannot be perfectly distinguished with certainty from a single copy.
- Unknown states cannot be perfectly cloned for repeated testing.
- Quantum amplitudes cannot be directly obtained from a single measurement.

These limitations are fundamental consequences of quantum mechanics.

**Reference:** Quantum Measurement Presentation, slides 7–9, 17–19; supplementary IBM Quantum Learning, quantum-state discrimination and QEC. <!-- Original citation IDs: turn180569search3, turn377475search0, turn377475search1 -->

---

## Q21. [8 Marks]

### Question

Explain the Pauli gates in detail, comparing their characteristics. Include their matrix representations, input–output behavior, and one significant application for each gate.

### Answer

The **Pauli gates** are single-qubit unitary and Hermitian operations corresponding to rotations of $\pi$ about the X, Y and Z axes of the Bloch sphere, up to global phase.

**1. Pauli-X gate — Bit flip**

$$
X=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

$$
X|0\rangle=|1\rangle,\quad X|1\rangle=|0\rangle
$$

$$
X|\psi\rangle=\beta|0\rangle+\alpha|1\rangle
$$

Application: Quantum NOT operation and bit-flip error correction.

**2. Pauli-Y gate — Bit and phase transformation**

$$
Y=\begin{bmatrix}0&-i\\i&0\end{bmatrix}
$$

$$
Y|0\rangle=i|1\rangle,\quad
Y|1\rangle=-i|0\rangle
$$

$$
Y|\psi\rangle=-i\beta|0\rangle+i\alpha|1\rangle
$$

Application: Y-axis state rotations and Pauli-error correction.

**3. Pauli-Z gate — Phase flip**

$$
Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}
$$

$$
Z|0\rangle=|0\rangle,\quad
Z|1\rangle=-|1\rangle
$$

$$
Z|\psi\rangle=\alpha|0\rangle-\beta|1\rangle
$$

Application: Phase-flip correction and phase-marking operations.

| Gate | Rotation axis | Principal effect |
|---|---|---|
| X | X-axis | Bit flip |
| Y | Y-axis | Bit and phase flip, up to global phase |
| Z | Z-axis | Phase flip |

All three satisfy

$$
X^2=Y^2=Z^2=I
$$

Hence, each is its own inverse.

**Reference:** Introduction to Quantum Gates, slides 2–12.

---

## Q22. [8 Marks]

### Question

Explain the Partial and Full measurement with examples.

### Answer

In a multi-qubit system, measurement can be performed on all qubits or only a selected subset.

Consider

$$
|\psi\rangle=\frac12
(|00\rangle+|01\rangle+|10\rangle+|11\rangle)
$$

**1. Full measurement**

All qubits are measured in the selected basis.

Each computational-basis outcome has probability

$$
P(00)=P(01)=P(10)=P(11)=\frac14
$$

If outcome 01 is obtained, the complete state collapses to $|01\rangle$.

Projector:

$$
P_{01}=|01\rangle\langle01|
$$

**2. Partial measurement**

Only selected qubits are measured.

If only the first qubit is measured,

$$
P(0)=P(00)+P(01)=\frac12
$$

For outcome 0, the normalized state becomes

$$
|\psi_0\rangle=
\frac{|00\rangle+|01\rangle}{\sqrt2}
$$

$$
=|0\rangle\otimes|+\rangle
$$

The second qubit retains its superposition.

Projector:

$$
P_0=|0\rangle\langle0|\otimes I
$$

| Full measurement | Partial measurement |
|---|---|
| Measures all qubits | Measures selected qubits |
| Produces a complete classical bit string | Produces selected classical bits |
| Computational-basis state becomes definite | Unmeasured qubits may retain coherence |
| Used for final output | Used in teleportation and syndrome detection |

For entangled states, partial measurement can also change the conditional state of the unmeasured qubits.

**Reference:** Quantum Measurement Presentation, slides 11–12, 18.

---

**10 Marks Questions**

## Q23. [10 Marks]

### Question

Describe the fundamental principle of measurement in quantum mechanics.

### Answer

Quantum measurement is the process of extracting classical information from a quantum system. Its outcome is generally probabilistic and can change the quantum state.

**1. Quantum state**

$$
|\psi\rangle=\sum_i c_i|i\rangle,
\qquad \sum_i|c_i|^2=1
$$

The coefficients $c_i$ are probability amplitudes.

**2. Observable**

A measurable physical quantity is represented by a Hermitian operator:

$$
A=\sum_m a_mP_m
$$

where $a_m$ are possible measurement values and $P_m$ are the corresponding projectors.

**3. Measurement basis**

Measurement outcomes depend on the chosen basis, such as:

- Computational basis: $|0\rangle,|1\rangle$.
- Hadamard basis: $|+\rangle,|-\rangle$.

**4. Born rule**

$$
P(m)=\langle\psi|P_m|\psi\rangle
$$

For a non-degenerate basis state,

$$
P(i)=|\langle i|\psi\rangle|^2
$$

**5. State collapse**

After observing outcome $m$,

$$
|\psi_m\rangle=
\frac{P_m|\psi\rangle}{\sqrt{P(m)}}
$$

The post-measurement state lies in the corresponding eigenspace.

**6. Example**

$$
|\psi\rangle=\frac{\sqrt3}{2}|0\rangle+\frac12|1\rangle
$$

$$
P(0)=\frac34,\qquad P(1)=\frac14
$$

The state collapses to $|0\rangle$ or $|1\rangle$, according to the observed result.

**7. Measurement circuit**

![Measurement circuit](assets/q23.svg)

The Hadamard gate creates an equal superposition, giving 50% probability for each result.

**8. Important properties**

- Measurement probabilities sum to one.
- Ideal repeated projective measurement in the same basis gives the same outcome.
- Measurement is generally irreversible.
- It converts quantum information into observable classical results.

**Reference:** Quantum Measurement Presentation, slides 1–12, 18–25.

---

## Q24. [10 Marks]

### Question

Identify the common types of quantum errors that occur in qubit systems, and explain bit-flip, phase-flip, and depolarizing noise with suitable examples.

### Answer

Quantum errors are unintended changes to quantum states caused by environmental interaction, imperfect control or hardware limitations.

Common errors include bit flips, phase flips, combined bit-phase errors, depolarization, amplitude damping, dephasing and measurement errors.

**1. Bit-flip error**

The Pauli-X operator interchanges basis states.

$$
X=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

$$
\alpha|0\rangle+\beta|1\rangle
\rightarrow\beta|0\rangle+\alpha|1\rangle
$$

Example: $|0\rangle\rightarrow|1\rangle$.

With error probability $p$,

$$
\mathcal E_X(\rho)=(1-p)\rho+pX\rho X
$$

**2. Phase-flip error**

The Pauli-Z operator reverses the relative phase of the $|1\rangle$ component.

$$
Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}
$$

Example:

$$
|+\rangle\xrightarrow{Z}
|-\rangle=\frac{|0\rangle-|1\rangle}{\sqrt2}
$$

It affects interference even though computational-basis probabilities remain unchanged.

$$
\mathcal E_Z(\rho)=(1-p)\rho+pZ\rho Z
$$

**3. Depolarizing noise**

Depolarizing noise randomly introduces Pauli-X, Y or Z errors.

Using $p$ as the total Pauli-error probability,

$$
\mathcal E(\rho)=(1-p)\rho+
\frac p3(X\rho X+Y\rho Y+Z\rho Z)
$$

For $\rho=|0\rangle\langle0|$,

$$
\mathcal E(\rho)=
\begin{bmatrix}
1-\frac{2p}{3}&0\\
0&\frac{2p}{3}
\end{bmatrix}
$$

Thus, the output becomes increasingly mixed as depolarization increases toward complete mixing.

| Error | Operator | Effect |
|---|---|---|
| Bit flip | X | Interchanges basis states |
| Phase flip | Z | Changes relative phase |
| Bit-phase flip | Y | Combined transformation |
| Depolarization | Random Pauli errors | Degrades state information |
| Amplitude damping | Non-unitary channel | Energy relaxation |

Quantum error correction uses encoded logical states, error syndromes and correction operations to mitigate such errors.

**Reference:** Quantum Communication, section 4.2; Introduction to Quantum Gates, slides 2–12; supplementary IBM Quantum Learning, quantum noise and channels. <!-- Original citation IDs: turn377475search2, turn180569search2 -->

---

## Q25. [10 Marks]

### Question

Explain why conventional classical error-correction techniques cannot be directly applied to quantum systems. Discuss the unique challenges posed by the no-cloning theorem and measurement collapse.

### Answer

Classical error correction relies on copying information and comparing redundant bits. These operations cannot be directly applied to arbitrary quantum states.

**1. Classical repetition code**

A classical bit can be encoded as

$$
0\rightarrow000,\qquad1\rightarrow111
$$

If 010 is received, majority voting restores 000.

**2. No-cloning theorem**

An arbitrary unknown quantum state cannot be perfectly copied.

The transformation

$$
|\psi\rangle|0\rangle
\rightarrow|\psi\rangle|\psi\rangle
$$

cannot be implemented universally.

Therefore, classical redundancy through independent copies is unavailable.

**3. Measurement collapse**

For

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

direct computational-basis measurement produces either $|0\rangle$ or $|1\rangle$, generally destroying the original superposition.

Thus, directly checking the encoded information can corrupt it.

**4. Quantum phase errors**

Classical bits primarily suffer bit-value errors. Qubits also suffer relative-phase errors.

$$
|+\rangle\xrightarrow{Z}|-\rangle
$$

Both states have identical computational-basis probabilities, so classical bit checking cannot detect this phase error.

**5. Quantum error-correction approach**

A logical qubit is encoded across multiple physical qubits:

$$
\alpha|0\rangle+\beta|1\rangle
\rightarrow\alpha|000\rangle+\beta|111\rangle
$$

This is an encoding, not three independent copies.

The procedure is:

1. Encode the logical qubit.
2. Measure error syndromes using ancillas.
3. Identify the error without revealing logical amplitudes.
4. Apply the appropriate correction.
5. Recover the encoded state.

| Classical correction | Quantum correction |
|---|---|
| Copies bits | Encodes logical qubits |
| Direct bit comparison | Indirect syndrome measurements |
| Handles bit errors | Handles bit and phase errors |
| Reading can preserve information | Direct measurement may destroy coherence |

Examples of quantum codes include the three-qubit repetition code, Shor's nine-qubit code and surface codes.

**Reference:** GQuantum Comm Notes, no-cloning section; Quantum Measurement Presentation, slides 4, 9; supplementary IBM Quantum Learning, error correction. <!-- Original citation IDs: turn377475search0, turn377475search18 -->

---

## Q26. [10 Marks]

### Question

Describe the function and matrix form of the following quantum gates: Pauli-X, Pauli-Y, Pauli-Z, Hadamard, Phase shift, and CNOT.

### Answer

**1. Pauli-X gate**

Performs a bit flip.

$$
X=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

$$
|0\rangle\rightarrow|1\rangle,\quad
|1\rangle\rightarrow|0\rangle
$$

**2. Pauli-Y gate**

Performs a combined bit and phase transformation.

$$
Y=\begin{bmatrix}0&-i\\i&0\end{bmatrix}
$$

$$
|0\rangle\rightarrow i|1\rangle,\quad
|1\rangle\rightarrow-i|0\rangle
$$

**3. Pauli-Z gate**

Changes the relative phase.

$$
Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}
$$

$$
|0\rangle\rightarrow|0\rangle,\quad
|1\rangle\rightarrow-|1\rangle
$$

**4. Hadamard gate**

Creates superpositions and changes between the computational and Hadamard bases.

$$
H=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}
$$

$$
H|0\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

$$
H|1\rangle=\frac{|0\rangle-|1\rangle}{\sqrt2}
$$

**5. Phase-shift gate**

Introduces a relative phase $\phi$.

$$
P(\phi)=\begin{bmatrix}1&0\\0&e^{i\phi}\end{bmatrix}
$$

$$
|0\rangle\rightarrow|0\rangle,\quad
|1\rangle\rightarrow e^{i\phi}|1\rangle
$$

Special cases:

$$
S=P(\pi/2),\qquad T=P(\pi/4)
$$

**6. Controlled-NOT (CNOT) gate**

A two-qubit gate that flips the target qubit when the control qubit is 1.

$$
CNOT=\begin{bmatrix}
1&0&0&0\\
0&1&0&0\\
0&0&0&1\\
0&0&1&0
\end{bmatrix}
$$

| Input | Output |
|---|---|
| 00 | 00 |
| 01 | 01 |
| 10 | 11 |
| 11 | 10 |

![CNOT circuit](assets/q26.svg)

CNOT is commonly used with a Hadamard gate to generate entanglement.

All these gates are unitary and satisfy $U^\dagger U=I$.

**Reference:** Introduction to Quantum Gates, slides 2–17; Quantum Communication, section 3.3; supplementary standard phase-shift representation.

---
