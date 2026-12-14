# UNIT 4 — Quantum Communication

**6 Marks Questions**

## Q36. [6 Marks]

### Question

Define quantum entanglement for a two-qubit system and write the mathematical expression for any one Bell state as an example of a maximally entangled state.

### Answer

**Quantum entanglement** is a phenomenon in which the joint quantum state of two or more particles cannot be expressed as a product of their individual states.

For an entangled pure state,

$$
|\psi_{AB}\rangle\neq|\psi_A\rangle\otimes|\psi_B\rangle
$$

An example of a maximally entangled state is the Bell state:

$$
\boxed{|\Phi^+\rangle=
\frac{|00\rangle+|11\rangle}{\sqrt2}}
$$

Measurement of the first qubit gives:

- 0 with probability $1/2$, leaving the joint state as $|00\rangle$.
- 1 with probability $1/2$, leaving the joint state as $|11\rangle$.

**Properties:**

- The individual qubit states cannot independently describe the complete system.
- Measurement outcomes exhibit perfect correlation in the computational basis.
- Each individual qubit is maximally mixed.
- Entanglement does not permit faster-than-light communication.

Entanglement is fundamental to quantum teleportation and quantum communication.

**Reference:** Quantum Communication, sections 2.1 and 3.1–3.2.

---

## Q37. [6 Marks]

### Question

Consider the Bell state Consider the Bell state |Φ+⟩= (1/√2) (|00⟩+ |11⟩). Explain how this state can be used to perform quantum teleportation of an arbitrary single-qubit state from Alice to Bob, assuming Alice performs a Bell measurement and sends classical bits to Bob.

### Answer

Let Alice's unknown state be

$$
|\psi\rangle_1=\alpha|0\rangle+\beta|1\rangle
$$

Alice and Bob share

$$
|\Phi^+\rangle_{23}=
\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

Alice holds qubits 1 and 2, while Bob holds qubit 3.

The combined state is

$$
|\Psi\rangle_{123}=|\psi\rangle_1
\otimes|\Phi^+\rangle_{23}
$$

Alice performs a Bell measurement on her two qubits and sends the corresponding two classical bits to Bob.

| Bell outcome | Classical bits | Bob's state | Correction |
|---|---|---|---|
| $\Phi^+$ | 00 | $\vert{}\psi\rangle$ | $I$ |
| $\Phi^-$ | 10 | $Z\vert{}\psi\rangle$ | $Z$ |
| $\Psi^+$ | 01 | $X\vert{}\psi\rangle$ | $X$ |
| $\Psi^-$ | 11 | $XZ\vert{}\psi\rangle$ | $ZX$ |

Bob applies the appropriate correction and obtains

$$
\boxed{|\psi\rangle_B=\alpha|0\rangle+\beta|1\rangle}
$$

The original state at Alice's side is destroyed during measurement. Teleportation therefore respects the no-cloning theorem.

**Reference:** Quantum Communication, sections 1.2–1.4.

---

## Q38. [6 Marks]

### Question

Consider a scenario where a noisy classical channel is used alongside a perfect entangled pair in quantum teleportation. Explain how errors in the classical channel could impact the fidelity of the teleported quantum state at Bob’s side.

### Answer

Quantum teleportation requires two classical bits to communicate Alice's measurement result. Bob uses these bits to select the correct recovery operation.

| Received bits | Correction |
|---|---|
| 00 | $I$ |
| 01 | $X$ |
| 10 | $Z$ |
| 11 | $ZX$ |

If classical communication introduces a bit error, Bob may apply an incorrect Pauli operation, even when the shared Bell pair is perfect.

**Example:**

Suppose Alice sends 00, but Bob receives 01.

Bob incorrectly applies $X$.

For an input state $|\psi\rangle=|0\rangle$,

$$
|\psi_{\text{out}}\rangle=X|0\rangle=|1\rangle
$$

Teleportation fidelity becomes

$$
F=|\langle\psi|\psi_{\text{out}}\rangle|^2
$$

$$
F=|\langle0|1\rangle|^2=\boxed{0}
$$

Without errors, $F=1$.

The actual fidelity reduction depends on the original state and the incorrect operation.

Classical error correction, retransmission and reliable communication can reduce such errors.

**Reference:** Quantum Communication, sections 1.2–1.4; supplementary fidelity analysis for noisy classical communication.

---

## Q39. [6 Marks]

### Question

Consider two different communication tasks: (i) sending classical bits, and (ii) teleporting a qubit state. Explain how you would use a classical channel alone for task (I) and how you would combine a quantum entangled channel with a classical channel for task (II), highlighting the practical differences in implementation.

### Answer

**i. Sending classical bits**

- Encode information as binary digits.
- Transmit the bits using electrical, optical or radio signals.
- Bob receives and decodes the signals.
- Classical error correction can recover corrupted bits.

![Classical transmission](assets/q39a.svg)

**ii. Teleporting a quantum state**

- Alice and Bob share an entangled Bell pair.
- Alice performs a Bell measurement on the unknown qubit and her entangled qubit.
- She sends two classical bits to Bob.
- Bob applies the corresponding quantum correction to reconstruct the original state.

![Quantum teleportation](assets/q39b.svg)

| Classical transmission | Quantum teleportation |
|---|---|
| Transfers definite bits | Transfers an arbitrary quantum state |
| Classical channel sufficient | Entanglement and classical channel required |
| Information can be copied | Unknown state cannot be cloned |
| Classical hardware | Qubit preparation, measurement and correction hardware |

Teleportation transfers quantum information without physically sending the original qubit.

**Reference:** Quantum Communication, sections 4.1 and 4.4.

---

## Q40. [6 Marks]

### Question

Discuss the fundamental differences between classical and quantum communication channels with respect to security, capacity, and the types of tasks they enable, using examples involving Bell states, entanglement-based communication, and quantum teleportation to support your analysis.

### Answer

| Aspect | Classical channel | Quantum channel |
|---|---|---|
| Information carrier | Classical bits | Qubits |
| Copying | Possible | Arbitrary unknown states cannot be cloned |
| Security | Conventional encryption and authentication | Enables disturbance-based eavesdropping detection in QKD |
| Noise | Signal corruption | Decoherence and quantum errors |
| Capacity | Bits per channel use | Qubits or classical bits per channel use, depending on the capacity definition |
| Tasks | Data, voice and video transmission | Quantum-state transfer, entanglement distribution and QKD |

**Classical channel capacity:**

$$
C=\max_{p(x)}I(X;Y)
$$

For an ideal bandwidth-limited AWGN channel,

$$
C=B\log_2(1+\mathrm{SNR})
$$

**Quantum channel capacity** specifies the reliable quantum-information transmission rate.

A noiseless single-qubit channel can transmit one qubit per use.

**Entanglement-based example:**

$$
|\Phi^+\rangle=
\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

Shared Bell states enable quantum teleportation using one entangled pair and two classical bits.

Superdense coding enables transmission of two classical bits using one transmitted qubit and a previously shared Bell pair.

Quantum channels enable tasks unavailable through classical channels alone.

**Reference:** Quantum Communication, sections 4.1–4.5. The unqualified noiseless-capacity statement in the supplied comparison table has been corrected.

---

## Q41. [6 Marks]

### Question

Illustrate quantum teleportation with a labeled diagram showing the entangled pair, Bell measurement, and corrections.

### Answer

Quantum teleportation transfers an unknown quantum state from Alice to Bob using shared entanglement and two classical bits.

![Quantum teleportation protocol](assets/q41.svg)

*Quantum teleportation protocol*

**Working:**

1. Alice and Bob share the Bell state $(|00\rangle+|11\rangle)/\sqrt2$.
2. Alice performs a Bell measurement on her unknown qubit and her half of the Bell pair.
3. She sends two classical bits to Bob.
4. Bob performs the required correction.

| Classical bits | Bob's correction |
|---|---|
| 00 | $I$ |
| 01 | $X$ |
| 10 | $Z$ |
| 11 | $ZX$ |

Bob recovers the original state:

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

**Reference:** Quantum Communication, sections 1.2 and 3.3–3.4.

---

**8 Marks Questions**

## Q42. [8 Marks]

### Question

Describe the sequence of steps involved in a standard quantum teleportation protocol between two parties, Alice and Bob, assuming that they initially share a pair of entangled qubits.

### Answer

**Step 1: Prepare the unknown state**

$$
|\psi\rangle_1=\alpha|0\rangle+\beta|1\rangle
$$

**Step 2: Share an entangled pair**

$$
|\Phi^+\rangle_{23}=
\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

Alice holds qubits 1 and 2. Bob holds qubit 3.

**Step 3: Construct the combined state**

$$
|\Psi_0\rangle=
\frac1{\sqrt2}
(\alpha|000\rangle+\alpha|011\rangle
+\beta|100\rangle+\beta|111\rangle)
$$

**Step 4: Apply CNOT**

Alice applies CNOT with qubit 1 as control and qubit 2 as target.

$$
|\Psi_1\rangle=
\frac1{\sqrt2}
(\alpha|000\rangle+\alpha|011\rangle
+\beta|110\rangle+\beta|101\rangle)
$$

**Step 5: Apply Hadamard**

Alice applies H to qubit 1.

$$
\begin{aligned}
|\Psi_2\rangle=\frac12[&
|00\rangle(\alpha|0\rangle+\beta|1\rangle)\\
+&|01\rangle(\alpha|1\rangle+\beta|0\rangle)\\
+&|10\rangle(\alpha|0\rangle-\beta|1\rangle)\\
+&|11\rangle(\alpha|1\rangle-\beta|0\rangle)]
\end{aligned}
$$

**Step 6: Measurement and communication**

Alice measures her two qubits and sends the result to Bob using two classical bits.

**Step 7: Correction**

| Result | Bob's state | Correction |
|---|---|---|
| 00 | $\vert{}\psi\rangle$ | $I$ |
| 01 | $X\vert{}\psi\rangle$ | $X$ |
| 10 | $Z\vert{}\psi\rangle$ | $Z$ |
| 11 | $XZ\vert{}\psi\rangle$ | $ZX$ |

After correction,

$$
\boxed{|\psi\rangle_B=\alpha|0\rangle+\beta|1\rangle}
$$

The original state is destroyed at Alice's side, and no faster-than-light communication occurs.

**Reference:** Quantum Communication, sections 1.2–1.4 and 3.3.

---

## Q43. [8 Marks]

### Question

Assume Alice wants to teleport the state |𝜓⟩= 𝛼|0⟩+ 𝛽|1⟩ to Bob using one shared Bell pair and two bits of classical communication. Describe how Bob reconstructs ∣ψ⟩ based on the classical information received from Alice.

### Answer

Alice's state is

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

The shared Bell pair is

$$
|\Phi^+\rangle=
\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

The combined three-qubit state can be expressed in the Bell basis:

$$
\begin{aligned}
|\Psi\rangle=\frac12[&
|\Phi^+\rangle|\psi\rangle\\
+&|\Phi^-\rangle Z|\psi\rangle\\
+&|\Psi^+\rangle X|\psi\rangle\\
+&|\Psi^-\rangle XZ|\psi\rangle]
\end{aligned}
$$

Alice performs a Bell measurement and communicates two bits $m_1m_2$ to Bob.

Bob's conditional state is

$$
|\psi_B\rangle=X^{m_2}Z^{m_1}|\psi\rangle
$$

He applies the correction

$$
\boxed{U=Z^{m_1}X^{m_2}}
$$

| Bits | State before correction | Operation | Final state |
|---|---|---|---|
| 00 | $\alpha\vert{}0\rangle+\beta\vert{}1\rangle$ | $I$ | $\vert{}\psi\rangle$ |
| 01 | $\alpha\vert{}1\rangle+\beta\vert{}0\rangle$ | $X$ | $\vert{}\psi\rangle$ |
| 10 | $\alpha\vert{}0\rangle-\beta\vert{}1\rangle$ | $Z$ | $\vert{}\psi\rangle$ |
| 11 | $\alpha\vert{}1\rangle-\beta\vert{}0\rangle$ | $ZX$ | $\vert{}\psi\rangle$ |

Verification:

$$
\begin{aligned}
U|\psi_B\rangle
&=Z^{m_1}X^{m_2}X^{m_2}Z^{m_1}|\psi\rangle\\
&=|\psi\rangle
\end{aligned}
$$

Hence, Bob reconstructs the unknown state without needing to know $\alpha$ or $\beta$.

For perfect entanglement, measurements and communication, the fidelity is

$$
\boxed{F=1}
$$

**Reference:** Quantum Communication, sections 1.3–1.4 and 3.4.

---

**10 Marks Questions**

## Q44. [10 Marks]

### Question

Describe how Bell states can be generated using Hadamard and CNOT gates, and illustrate the process with a suitable quantum circuit diagram.

### Answer

**Bell states** are four maximally entangled two-qubit states forming an orthonormal basis.

$$
|\Phi^\pm\rangle=
\frac{|00\rangle\pm|11\rangle}{\sqrt2}
$$

$$
|\Psi^\pm\rangle=
\frac{|01\rangle\pm|10\rangle}{\sqrt2}
$$

They can be generated by applying a Hadamard gate to the first qubit, followed by CNOT with the first qubit as control.

**Quantum circuit:**

![Bell-state generation using H and CNOT gates](assets/q44.svg)

*Bell-state generation using H and CNOT gates*

**Step 1: Initialize two qubits**

$$
|\psi_0\rangle=|00\rangle
$$

**Step 2: Apply Hadamard to the first qubit**

$$
H|0\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

$$
|\psi_1\rangle=(H\otimes I)|00\rangle
$$

$$
=\frac{|00\rangle+|10\rangle}{\sqrt2}
$$

**Step 3: Apply CNOT**

$$
CNOT|00\rangle=|00\rangle
$$

$$
CNOT|10\rangle=|11\rangle
$$

Therefore,

$$
|\psi_2\rangle=
\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

$$
\boxed{|\psi_2\rangle=|\Phi^+\rangle}
$$

**Generation of all four Bell states**

The same circuit generates different Bell states depending on its computational-basis input.

| Initial state | After H on first qubit | After CNOT | Bell state |
|---|---|---|---|
| 00 | $(\vert{}00\rangle+\vert{}10\rangle)/\sqrt2$ | $(\vert{}00\rangle+\vert{}11\rangle)/\sqrt2$ | $\Phi^+$ |
| 01 | $(\vert{}01\rangle+\vert{}11\rangle)/\sqrt2$ | $(\vert{}01\rangle+\vert{}10\rangle)/\sqrt2$ | $\Psi^+$ |
| 10 | $(\vert{}00\rangle-\vert{}10\rangle)/\sqrt2$ | $(\vert{}00\rangle-\vert{}11\rangle)/\sqrt2$ | $\Phi^-$ |
| 11 | $(\vert{}01\rangle-\vert{}11\rangle)/\sqrt2$ | $(\vert{}01\rangle-\vert{}10\rangle)/\sqrt2$ | $\Psi^-$ |

**Applications:** Quantum teleportation, superdense coding, entanglement-based QKD and quantum networks.

**Reference:** Quantum Communication, sections 3.1–3.4; gate-by-gate generation independently derived.

---
