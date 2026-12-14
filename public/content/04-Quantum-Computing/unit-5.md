# UNIT 5 — Quantum Cryptography

**6 Marks Questions**

## Q45. [6 Marks]

### Question

Discuss the statement “Quantum Key Distribution offers unconditional security in theory, but its practical security depends on implementation” by analyzing the gap between ideal QKD models and real-world issues such as device imperfections, side-channel attacks, and channel losses.

### Answer

**Quantum Key Distribution (QKD)** enables two parties to establish a shared secret key using quantum-mechanical principles.

**Theoretical security:**

- Unknown quantum states cannot be perfectly cloned.
- Measuring incompatible quantum states introduces disturbance.
- Quantum Bit Error Rate (QBER) helps estimate possible information leakage.
- Security does not require assumptions about an attacker's computational power when the security-proof conditions are satisfied.

**Practical limitations:**

| Limitation | Effect |
|---|---|
| Device imperfections | Incorrect state preparation and measurement |
| Side-channel attacks | Leakage through unintended physical behavior |
| Multi-photon emissions | May expose additional information about encoded bits |
| Channel losses | Reduced detection rate, key rate and communication distance |
| Environmental noise | Increased QBER |
| Weak authentication | Vulnerability to man-in-the-middle attacks |

**Countermeasures:**

- Device testing and calibration.
- Decoy-state techniques.
- Authenticated classical communication.
- Error correction and privacy amplification.
- Security proofs accounting for realistic equipment.

Thus, theoretical security applies under specified assumptions, while practical security depends on how accurately the implementation satisfies those assumptions.

**Reference:** GQuantum Comm Notes, security and eavesdropping sections; supplementary ETSI QKD implementation-security resources. <!-- Original citation IDs: turn412547view2, turn180569search38, turn180569search40 -->

---

## Q46. [6 Marks]

### Question

Explain the no-cloning theorem and describe why it restricts copying unknown quantum states.

### Answer

The **no-cloning theorem** states that an arbitrary unknown quantum state cannot be copied perfectly by a universal physical operation.

Assume a unitary cloning operation $U$ exists such that

$$
U(|\psi\rangle|0\rangle)=|\psi\rangle|\psi\rangle
$$

and

$$
U(|\phi\rangle|0\rangle)=|\phi\rangle|\phi\rangle
$$

Since unitary operations preserve inner products,

$$
\langle\psi|\phi\rangle
=(\langle\psi|\phi\rangle)^2
$$

Let $s=\langle\psi|\phi\rangle$.

$$
s=s^2
$$

$$
s(s-1)=0
$$

Therefore,

$$
s=0\quad\text{or}\quad s=1
$$

Perfect cloning is possible for a known orthogonal set or identical states, but not arbitrary unknown non-orthogonal states.

**Implications:**

- Quantum information cannot be backed up through ordinary copying.
- Eavesdroppers cannot perfectly copy arbitrary QKD states.
- Quantum teleportation transfers rather than duplicates information.

**Reference:** GQuantum Comm Notes, No-Cloning and Implications sections; supplementary mathematical proof. <!-- Original citation ID: turn412547view1 -->

---

**8 Marks Questions**

## Q47. [8 Marks]

### Question

State and explain the no-cloning theorem in quantum mechanics, and describe the physical intuition behind why an arbitrary unknown quantum state cannot be perfectly copied.

### Answer

The **no-cloning theorem** states that no universal quantum operation can create a perfect independent copy of an arbitrary unknown quantum state while preserving the original.

**Mathematical proof using linearity:**

Assume a cloning operation $U$ copies computational-basis states:

$$
U|00\rangle=|00\rangle
$$

$$
U|10\rangle=|11\rangle
$$

Consider an arbitrary state

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle
$$

Applying the assumed cloning operation,

$$
\begin{aligned}
U(|\psi\rangle|0\rangle)
&=U(\alpha|00\rangle+\beta|10\rangle)\\
&=\alpha|00\rangle+\beta|11\rangle
\end{aligned}
$$

However, two perfect copies would require

$$
|\psi\rangle|\psi\rangle=
(\alpha|0\rangle+\beta|1\rangle)
\otimes(\alpha|0\rangle+\beta|1\rangle)
$$

Expanding,

$$
=\alpha^2|00\rangle+\alpha\beta|01\rangle
+\alpha\beta|10\rangle+\beta^2|11\rangle
$$

These two expressions are generally unequal.

$$
\boxed{U(|\psi\rangle|0\rangle)
\neq|\psi\rangle|\psi\rangle}
$$

Therefore, universal perfect cloning is impossible.

**Physical intuition:**

- An unknown state contains both magnitude and relative-phase information.
- A single measurement cannot reveal all its amplitudes.
- Measurement may disturb the original state.
- Quantum operations are linear, whereas producing an arbitrary perfect duplicate would require a nonlinear transformation of amplitudes.

**Significance:** The theorem supports QKD security, constrains quantum error correction and ensures teleportation does not duplicate quantum information.

**Reference:** GQuantum Comm Notes, No-Cloning section; supplementary IBM Quantum Learning, Limitations on Quantum Information. <!-- Original citation ID: turn377475search1 -->

---

**10 Marks Questions**

## Q48. [10 Marks]

### Question

Explain the working principle of the BB84 Quantum Key Distribution protocol, describing how Alice encodes bits in different bases and how Bob’s measurement choices lead to the generation of a raw key.

### Answer

**BB84** is a quantum key distribution protocol proposed by Charles Bennett and Gilles Brassard in 1984. It establishes a shared secret key using non-orthogonal quantum states.

#### 1. Encoding bases

Alice randomly selects one of two bases to encode each classical bit.

| Basis | Bit 0 | Bit 1 |
|---|---|---|
| Rectilinear (Z) | $\vert{}0\rangle$ | $\vert{}1\rangle$ |
| Diagonal (X) | $\vert{}+\rangle$ | $\vert{}-\rangle$ |

where

$$
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

$$
|-\rangle=\frac{|0\rangle-|1\rangle}{\sqrt2}
$$

**Rectilinear basis (Z)**

![Rectilinear basis (Z)](assets/q48a.svg)

**Diagonal basis (X)**

![Diagonal basis (X)](assets/q48b.svg)

*One possible consistent polarization-encoding convention.*

#### 2. Protocol steps

1. **Random generation:** Alice generates random bits and random encoding bases.
2. **Quantum transmission:** Alice prepares and sends the corresponding quantum states.
3. **Measurement:** Bob independently selects a random Z or X basis for each received qubit. His recorded outcomes form his raw measurement key.
4. **Basis reconciliation:** Alice and Bob publicly compare their bases through an authenticated classical channel.
5. **Key sifting:** They discard positions where their bases differ.
6. **Error estimation:** They compare a randomly selected subset to calculate QBER.
7. **Key distillation:** Error correction and privacy amplification produce a shorter shared secret key.

#### 3. Example

| Position | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Alice's bit | 1 | 0 | 1 | 1 | 0 | 0 |
| Alice's basis | Z | X | Z | X | Z | X |
| Bob's basis | Z | Z | Z | X | X | X |
| Bob's measured bit | 1 | 1 | 1 | 1 | 0 | 0 |
| Decision | Keep | Discard | Keep | Keep | Discard | Keep |

Sifted key:

$$
\boxed{1110}
$$

In ideal conditions, approximately 50% of the transmitted and detected bits survive basis sifting when bases are chosen uniformly.

#### 4. Security

An eavesdropper who measures using an incorrect basis may disturb the quantum state and introduce detectable errors.

**Reference:** Quantum Communication, section 4.4; supplementary IBM Quantum Learning, Quantum Key Distribution. <!-- Original citation ID: turn412547view0 -->

---

## Q49. [10 Marks]

### Question

Explain the role of conjugate (non-orthogonal) bases in the BB84 protocol and justify why using two mutually unbiased bases is essential for enabling eavesdropper detection.

### Answer

BB84 uses two mutually unbiased bases to encode and measure quantum information.

**1. Computational or rectilinear basis**

$$
Z=\{|0\rangle,|1\rangle\}
$$

**2. Hadamard or diagonal basis**

$$
X=\{|+\rangle,|-\rangle\}
$$

where

$$
|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}
$$

$$
|-\rangle=\frac{|0\rangle-|1\rangle}{\sqrt2}
$$

States within each basis are orthogonal, but states belonging to different bases are non-orthogonal.

**3. Mutually unbiased property**

$$
|\langle0|+\rangle|^2
=|\langle0|-\rangle|^2=\frac12
$$

Similarly,

$$
|\langle1|+\rangle|^2
=|\langle1|-\rangle|^2=\frac12
$$

Thus, measuring a state using the incorrect basis produces completely random outcomes.

**Example:**

If Alice sends $|+\rangle$, but Eve measures using Z,

$$
P(0)=P(1)=\frac12
$$

Eve's measurement generally destroys the original diagonal-basis state.

**4. Eavesdropper detection**

Suppose Eve intercepts every qubit, measures in a random basis and resends the resulting state.

- Probability that Eve selects the wrong basis: $1/2$.
- Probability of an erroneous Bob outcome, given a wrong Eve basis and matching Alice–Bob bases: $1/2$.

Therefore, the expected error rate among sifted bits is

$$
QBER=\frac12\times\frac12
$$

$$
\boxed{QBER=25\%}
$$

This value applies to the ideal full intercept–resend attack.

**5. Importance of two bases**

If only one known orthogonal basis were used, Eve could measure and resend every state without introducing errors.

Two mutually unbiased bases prevent perfect discrimination of all four possible states, creating an information–disturbance trade-off.

Alice and Bob can detect excessive disturbance through error-rate estimation and abort an insecure exchange.

**Reference:** GQuantum Vectors, slides 8–9; GQuantum Comm Notes, eavesdropping section; supplementary BB84 security analysis. <!-- Original citation ID: turn377475search3 -->

---

## Q50. [10 Marks]

### Question

Explain the BB84 quantum key distribution protocol, describing the functions of the rectilinear and diagonal bases, and discuss how the presence of an eavesdropper leads to detectable errors.

### Answer

BB84 is a quantum cryptographic protocol that allows Alice and Bob to establish a shared secret key and estimate possible eavesdropping through quantum measurement disturbance.

**1. Quantum encoding**

Alice randomly encodes each bit using one of two bases:

| Classical bit | Rectilinear basis (Z) | Diagonal basis (X) |
|---|---|---|
| 0 | $\vert{}0\rangle$ | $(\vert{}0\rangle+\vert{}1\rangle)/\sqrt2$ |
| 1 | $\vert{}1\rangle$ | $(\vert{}0\rangle-\vert{}1\rangle)/\sqrt2$ |

Correct-basis measurement gives the encoded bit in ideal conditions. Incorrect-basis measurement gives a random result.

**2. BB84 protocol**

![BB84 key-generation process](assets/q50a.svg)

*BB84 key-generation process, proceeding only if security checks pass*

1. Alice generates random bits and bases.
2. Alice sends the encoded quantum states.
3. Bob measures each state using a randomly selected basis.
4. Both compare bases and retain matching positions.
5. A random subset of retained bits is compared to estimate errors.
6. If security conditions are satisfied, error correction and privacy amplification produce the final key.

**3. Eavesdropping scenario**

![Intercept–resend scenario](assets/q50b.svg)

If Alice sends $|+\rangle$ and Eve measures using Z, Eve obtains $|0\rangle$ or $|1\rangle$ randomly.

When Bob measures the resent state using X, he may obtain $|-\rangle$, corresponding to an incorrect bit.

For a full intercept–resend attack:

$$
P(\text{Eve chooses wrong basis})=\frac12
$$

$$
P(\text{error}\mid\text{wrong basis})=\frac12
$$

$$
\boxed{QBER=\frac14=25\%}
$$

**4. Error detection**

$$
QBER=
\frac{\text{Number of incorrect tested bits}}
{\text{Total number of tested bits}}
\times100\%
$$

If the estimated QBER exceeds the security threshold for the particular implementation, Alice and Bob discard the key.

The no-cloning theorem prevents Eve from perfectly copying the transmitted non-orthogonal quantum states.

**Reference:** GQuantum Comm Notes, No-Cloning and Eavesdropping Detection sections; Quantum Communication, section 4.4; supplementary IBM Quantum Learning, Quantum Key Distribution. <!-- Original citation ID: turn412547view0 -->

---
