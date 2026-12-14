# UNIT 1 — Introduction to Quantum Computing and Linear Algebra Revisits

**4 Marks Questions**

## Q1. [4 Marks]

### Question

Solve the given problem. |ψ⟩ = -4/5 i|0⟩ + 3/5 |1⟩ Is |ψ⟩ a valid qubit? Justify.

### Answer

A qubit is valid if it satisfies the normalization condition:

$$
|\alpha|^2+|\beta|^2=1
$$

Given:

$$
|\psi\rangle=-\frac{4i}{5}|0\rangle+\frac35|1\rangle
$$

$$
\alpha=-\frac{4i}{5},\quad\beta=\frac35
$$

Substituting,

$$
|\alpha|^2+|\beta|^2
=\frac{16}{25}+\frac9{25}
=\frac{25}{25}=1
$$

The normalization condition is satisfied.

**Therefore, the given state is a valid qubit.**

**Reference:** GQuantum Vectors, slide 1.

---

**6 Marks Questions**

## Q2. [6 Marks]

### Question

Compare real vector spaces and complex vector spaces in the context of quantum computing. Explain why the complex inner product ⟨ψ | φ⟩ requires conjugation of the first argument, whereas inner products in real vector spaces do not.

### Answer

| Property | Real vector space | Complex vector space |
|---|---|---|
| Scalars | Real numbers | Complex numbers |
| Representation | $\mathbb R^n$ | $\mathbb C^n$ |
| Inner product | $u^Tv$ | $u^\dagger v$ |
| Symmetry | Symmetric | Conjugate symmetric |
| Phase | Limited to real coefficients | General complex phase |
| Application | Classical mathematical models | Quantum state representation |

For complex vectors,

$$
\langle\psi|\phi\rangle
=\sum_i\psi_i^*\phi_i
$$

Complex conjugation ensures:

- **Non-negative norm:** $\langle\psi|\psi\rangle=\sum_i|\psi_i|^2\geq0$.
- **Conjugate symmetry:** $\langle\psi|\phi\rangle=\langle\phi|\psi\rangle^*$.
- Physically meaningful measurement probabilities.

For example, if $v=i$, without conjugation $i^2=-1$. With conjugation,

$$
v^*v=(-i)i=1
$$

Real numbers are unchanged by conjugation; hence explicit conjugation is unnecessary in real vector spaces.

**Reference:** GReal Quantum, slides 2–3; GDirac Notations, slides 6–7.

---

## Q3. [6 Marks]

### Question

Describe the Dirac bra–ket notation used in quantum mechanics. Explain the meaning of bras, kets, and the inner product, and illustrate how this notation helps simplify quantum mechanical expressions.

### Answer

**Dirac notation** is a mathematical notation used to represent quantum states, their dual vectors and operations in Hilbert space.

**1. Ket:** Represents a quantum state as a column vector.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
=\begin{bmatrix}\alpha\\\beta\end{bmatrix}
$$

**2. Bra:** Complex conjugate transpose of the ket.

$$
\langle\psi|=(|\psi\rangle)^\dagger
=\begin{bmatrix}\alpha^*&\beta^*\end{bmatrix}
$$

**3. Inner product:** Measures the overlap between two quantum states.

For $|\phi\rangle=\gamma|0\rangle+\delta|1\rangle$,

$$
\langle\psi|\phi\rangle
=\alpha^*\gamma+\beta^*\delta
$$

**4. Outer product:** Produces an operator.

$$
|0\rangle\langle0|=
\begin{bmatrix}1&0\\0&0\end{bmatrix}
$$

Important expressions simplified by Dirac notation:

- Normalization: $\langle\psi|\psi\rangle=1$.
- Orthogonality: $\langle0|1\rangle=0$.
- Measurement probability: $P(i)=|\langle i|\psi\rangle|^2$.
- Expectation value: $\langle A\rangle=\langle\psi|A|\psi\rangle$.

**Reference:** GDirac Notations, slides 4–7.

---

## Q4. [6 Marks]

### Question

State the Born rule for quantum measurement and explain how measurement probabilities are calculated from the amplitudes of a quantum state. Include the mathematical formula in your explanation.

### Answer

The **Born rule** states that the probability of obtaining a measurement outcome equals the squared magnitude of its corresponding probability amplitude.

For a normalized state,

$$
|\psi\rangle=\sum_i c_i|i\rangle
$$

the probability of obtaining outcome $i$ is

$$
\boxed{P(i)=|\langle i|\psi\rangle|^2=|c_i|^2}
$$

For a single qubit,

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

$$
P(0)=|\alpha|^2,\qquad P(1)=|\beta|^2
$$

where $P(0)+P(1)=1$.

**Example:**

$$
|\psi\rangle=\frac{\sqrt3}{2}|0\rangle+\frac12|1\rangle
$$

$$
P(0)=\frac34=75\%
$$

$$
P(1)=\frac14=25\%
$$

After computational-basis measurement, the qubit collapses to the observed basis state.

**Reference:** Quantum Measurement Presentation, slides 4, 8–10.

---

## Q5. [6 Marks]

### Question

Describe the concept of superposition in quantum computing with reference to the Bloch sphere representation.

### Answer

**Superposition** is the property of a quantum system to exist in a coherent linear combination of basis states.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

where

$$
|\alpha|^2+|\beta|^2=1
$$

On the Bloch sphere, a pure qubit state is represented as

$$
|\psi\rangle=
\cos\frac{\theta}{2}|0\rangle+
e^{i\phi}\sin\frac{\theta}{2}|1\rangle
$$

- $\theta$: Polar angle, ranging from $0$ to $\pi$.
- $\phi$: Azimuthal angle, representing relative phase.
- North pole: $|0\rangle$.
- South pole: $|1\rangle$.
- Equator: Equal-magnitude superposition states.

![Bloch sphere representation of a superposition state](assets/q5.svg)

*Bloch sphere representation of a superposition state*

For example,

$$
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

lies on the equator and gives equal measurement probabilities of 50%.

Superposition enables quantum interference and is fundamental to quantum algorithms.

**Reference:** Introduction to Quantum Computing, slides 14–18.

---

## Q6. [6 Marks]

### Question

Discuss the concepts of Superposition and Entanglement with mathematical equations.

### Answer

**1. Superposition**

A quantum system can exist in a coherent linear combination of basis states.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

$$
|\alpha|^2+|\beta|^2=1
$$

Example:

$$
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

Measurement gives either 0 or 1 with probability $1/2$.

**2. Entanglement**

Entanglement occurs when a combined quantum state cannot be expressed as a tensor product of individual subsystem states.

$$
|\psi_{AB}\rangle\neq|\psi_A\rangle\otimes|\psi_B\rangle
$$

Example — Bell state:

$$
|\Phi^+\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

Measuring the first qubit gives:

- 0 with probability $1/2$, leaving the second qubit in $|0\rangle$.
- 1 with probability $1/2$, leaving the second qubit in $|1\rangle$.

| Superposition | Entanglement |
|---|---|
| Can occur in a single qubit | Requires multiple subsystems |
| Combination of basis states | Non-separable joint state |
| Enables interference | Enables quantum correlations |
| Used in quantum algorithms | Used in teleportation and quantum communication |

**Reference:** Introduction to Quantum Computing, slides 18–21.

---

## Q7. [6 Marks]

### Question

Explain qubit and show the qubit representation in a Bloch Sphere.

### Answer

A **qubit** is the fundamental unit of quantum information. Unlike a classical bit, it can exist in a superposition of $|0\rangle$ and $|1\rangle$.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

where $\alpha,\beta\in\mathbb C$ and

$$
|\alpha|^2+|\beta|^2=1
$$

The Bloch sphere represents a pure qubit as a point on a unit sphere.

$$
|\psi\rangle=\cos\frac{\theta}{2}|0\rangle+
e^{i\phi}\sin\frac{\theta}{2}|1\rangle
$$

![Bloch sphere](assets/q7.svg)

- North pole represents $|0\rangle$.
- South pole represents $|1\rangle$.
- Equator represents equal-magnitude superpositions.
- $\theta$ determines measurement probabilities.
- $\phi$ determines the relative phase.

$$
P(0)=\cos^2\frac{\theta}{2},\quad
P(1)=\sin^2\frac{\theta}{2}
$$

**Reference:** Introduction to Quantum Computing, slides 10, 14–17.

---

## Q8. [6 Marks]

### Question

Justify the following statements is valid or not: i) Is the state |ψ⟩ = 1/√2 |0⟩ + 1/√2 |1⟩ a valid qubit? ii) Is |ψ⟩ = 3/5 |0⟩ + 4/5 |1⟩ valid?

### Answer

A valid qubit must satisfy

$$
|\alpha|^2+|\beta|^2=1
$$

**i)**

$$
|\psi\rangle=\frac1{\sqrt2}|0\rangle+
\frac1{\sqrt2}|1\rangle
$$

$$
\left|\frac1{\sqrt2}\right|^2+
\left|\frac1{\sqrt2}\right|^2
=\frac12+\frac12=1
$$

Therefore, **it is a valid qubit** and represents the $|+\rangle$ state.

**ii)**

$$
|\psi\rangle=\frac35|0\rangle+\frac45|1\rangle
$$

$$
\left|\frac35\right|^2+\left|\frac45\right|^2
=\frac9{25}+\frac{16}{25}=1
$$

Therefore, **it is also a valid qubit**.

Both states satisfy the normalization condition.

**Reference:** GQuantum Vectors, slide 1.

---

## Q9. [6 Marks]

### Question

Compare and contrast classical and quantum computing in terms of information representation, computation, and problem-solving capabilities.

### Answer

| Feature | Classical computing | Quantum computing |
|---|---|---|
| Information unit | Bit | Qubit |
| Representation | 0 or 1 | Superposition of 0 and 1 |
| Computation | Boolean logic | Unitary quantum operations |
| Gates | AND, OR, NOT | H, X, Z, CNOT |
| State of $n$ units | One of $2^n$ bit strings | Superposition of $2^n$ basis states |
| Measurement | Can read bits without changing their logical value | Generally probabilistic and state-altering |
| Reversibility | Many gates are irreversible | Unitary gates are reversible |
| Error correction | Classical redundancy | Quantum encoding and syndrome measurement |
| Problem-solving | Efficient general-purpose computation | Speed-up for certain structured problems |
| Applications | Databases, software, graphics | Factorization, quantum simulation, unstructured search |

Quantum computing exploits **superposition, interference and entanglement**, but does not accelerate every computational problem.

**Reference:** Introduction to Quantum Computing, slides 22–23.

---

**7 Marks Questions**

## Q10. [7 Marks]

### Question

What is a qubit? Explain the distinction between a bit and a qubit.

### Answer

A **qubit (quantum bit)** is the fundamental unit of quantum information represented by a normalized vector in a two-dimensional complex Hilbert space.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

$$
|0\rangle=\begin{bmatrix}1\\0\end{bmatrix},
\qquad
|1\rangle=\begin{bmatrix}0\\1\end{bmatrix}
$$

where

$$
|\alpha|^2+|\beta|^2=1
$$

**Difference between bit and qubit:**

| Property | Bit | Qubit |
|---|---|---|
| Possible state | 0 or 1 | $\alpha\vert{}0\rangle+\beta\vert{}1\rangle$ |
| Physical representation | Voltage or transistor state | Photon, ion or superconducting circuit |
| Superposition | Not possible | Possible |
| Entanglement | Not possible | Possible |
| Measurement | Reads definite value | Probabilistic outcome |
| Copying | Can be copied | Unknown states cannot be perfectly cloned |
| Operations | Classical logic gates | Unitary quantum gates |
| Error correction | Redundancy-based | Quantum error-correcting codes |

Example:

A classical bit stores either 0 or 1, whereas a qubit can be prepared as

$$
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

giving equal probabilities of measuring 0 or 1.

**Reference:** Introduction to Quantum Computing, slides 10, 18, 23.

---

## Q11. [7 Marks]

### Question

Explain the representation of a qubit by Bloch sphere.

### Answer

The **Bloch sphere** is a three-dimensional geometric representation of a single-qubit state.

A general pure qubit is

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

Ignoring physically irrelevant global phase, it can be expressed as

$$
\boxed{|\psi\rangle=\cos\frac{\theta}{2}|0\rangle+
e^{i\phi}\sin\frac{\theta}{2}|1\rangle}
$$

where $0\leq\theta\leq\pi$ and $0\leq\phi<2\pi$.

Its Cartesian coordinates are

$$
x=\sin\theta\cos\phi
$$

$$
y=\sin\theta\sin\phi,\qquad z=\cos\theta
$$

![Bloch sphere](assets/q11.svg)

| State | $\theta$ | $\phi$ | Position |
|---|---:|---:|---|
| $\vert{}0\rangle$ | 0 | — | North pole |
| $\vert{}1\rangle$ | $\pi$ | — | South pole |
| $\vert{}+\rangle$ | $\pi/2$ | 0 | +X axis |
| $\vert{}-\rangle$ | $\pi/2$ | $\pi$ | −X axis |
| $\vert{}+i\rangle$ | $\pi/2$ | $\pi/2$ | +Y axis |
| $\vert{}-i\rangle$ | $\pi/2$ | $3\pi/2$ | −Y axis |

Pure states lie on the sphere's surface, while mixed states lie inside. Single-qubit unitary gates can be visualized as rotations of the Bloch sphere.

**Reference:** Introduction to Quantum Computing, slides 14–17; supplementary Bloch-vector coordinates.

---

## Q12. [7 Marks]

### Question

What is a qubit? Explain how a Bloch sphere is used for the representation of qubits.

### Answer

A **qubit** is the basic unit of quantum information that can exist in a normalized superposition of two computational basis states.

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

$$
|\alpha|^2+|\beta|^2=1
$$

A Bloch sphere represents the pure state using two angles:

$$
|\psi\rangle=
\cos\frac{\theta}{2}|0\rangle+
e^{i\phi}\sin\frac{\theta}{2}|1\rangle
$$

![Bloch sphere](assets/q12.svg)

**Features:**

- North pole: $|0\rangle$, where $\theta=0$.
- South pole: $|1\rangle$, where $\theta=\pi$.
- Equator: Equal-magnitude superpositions.
- Polar angle $\theta$: Determines relative magnitudes.
- Azimuthal angle $\phi$: Determines relative phase.

Measurement probabilities are

$$
P(0)=\cos^2\frac{\theta}{2},\quad
P(1)=\sin^2\frac{\theta}{2}
$$

Example: The Hadamard gate transforms the north-pole state into an equatorial state:

$$
H|0\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

Thus, the Bloch sphere helps visualize quantum states and gate operations.

**Reference:** Introduction to Quantum Computing, slides 10, 14–18.

---

**8 Marks Questions**

## Q13. [8 Marks]

### Question

Given the quantum state ∣𝜓⟩= (3/5) ∣0⟩+ (4𝑖/5) ∣1⟩: i. Verify that the state is properly normalized. ii. Calculate the probabilities of measuring the outcomes ∣0⟩ and ∣1⟩. iii. Express the state ∣𝜓⟩in column-vector (matrix) form.

### Answer

Given:

$$
|\psi\rangle=\frac35|0\rangle+\frac{4i}{5}|1\rangle
$$

**i. Normalization**

$$
|\alpha|^2+|\beta|^2
=\left|\frac35\right|^2+
\left|\frac{4i}{5}\right|^2
$$

$$
=\frac9{25}+\frac{16}{25}=1
$$

Hence, **the state is properly normalized**.

**ii. Measurement probabilities**

Using the Born rule,

$$
P(0)=|\alpha|^2=\frac9{25}=\boxed{36\%}
$$

$$
P(1)=|\beta|^2=\frac{16}{25}=\boxed{64\%}
$$

Verification:

$$
P(0)+P(1)=0.36+0.64=1
$$

**iii. Column-vector representation**

$$
|0\rangle=\begin{bmatrix}1\\0\end{bmatrix},
\quad
|1\rangle=\begin{bmatrix}0\\1\end{bmatrix}
$$

$$
|\psi\rangle=
\frac35\begin{bmatrix}1\\0\end{bmatrix}
+\frac{4i}{5}\begin{bmatrix}0\\1\end{bmatrix}
$$

$$
\boxed{|\psi\rangle=
\begin{bmatrix}
3/5\\4i/5
\end{bmatrix}}
$$

**Reference:** GQuantum Vectors, slide 1; Quantum Measurement Presentation, slide 8.

---
