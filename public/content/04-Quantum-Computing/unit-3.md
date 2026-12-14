# UNIT 3 — Quantum Algorithms

**6 Marks Questions**

## Q27. [6 Marks]

### Question

Analyze how noise and decoherence affect the performance of Grover’s Algorithm and Shor’s Algorithm. Compare their sensitivity to quantum errors and explain which algorithm is likely to be more affected and why.

### Answer

Quantum algorithms depend on maintaining coherent quantum states and accurate gate operations.

| Factor | Grover's algorithm | Shor's algorithm |
|---|---|---|
| Principle | Amplitude amplification | Quantum period finding |
| Effect of decoherence | Weakens amplitude amplification | Destroys periodic interference |
| Bit-flip errors | May produce incorrect search results | May corrupt register values |
| Phase errors | Disturb oracle and diffusion operations | Disturb Fourier-transform interference |
| Consequence | Reduced search success probability | Incorrect period and factorization failure |

**Shor's algorithm is generally more demanding** in practical large-scale implementations because it requires complex modular exponentiation, quantum Fourier transforms and long coherent computations.

However, actual sensitivity depends on circuit depth, problem size, hardware and noise characteristics.

Both algorithms benefit from quantum error correction, improved gate fidelity and reduced circuit depth.

**Reference:** GQuantum Algorithms, challenges section; Grover, Practical Considerations; Shor, Complexity Analysis; supplementary quantum-noise analysis.

---

## Q28. [6 Marks]

### Question

Define quantum speed-up and explain the difference between polynomial speed-up and exponential speed-up, using Grover’s Algorithm and Shor’s Algorithm as examples.

### Answer

**Quantum speed-up** refers to the reduction in computational resources required by a quantum algorithm compared with a classical algorithm for the same problem.

| Property | Polynomial speed-up | Exponential-type speed-up |
|---|---|---|
| Improvement | Polynomial factor | Much larger asymptotic improvement |
| Example | Grover's algorithm | Shor's algorithm |
| Problem | Unstructured search | Integer factorization |
| Classical complexity | $O(N)$ queries | Best-known general methods are sub-exponential in input bit length |
| Quantum complexity | $O(\sqrt N)$ queries | Polynomial in $\log N$ |

**Grover's algorithm:**

For $N=10^6$ search items,

$$
\sqrt N=1000
$$

It requires approximately 785 Grover iterations for one marked item, compared with an order of one million classical queries.

**Shor's algorithm:**

For an $n$-bit integer, Shor's algorithm performs factorization in polynomial time in $n$, whereas the best-known general classical methods require superpolynomial time.

Shor's advantage is relative to known classical algorithms; an unconditional exponential lower bound for classical factoring has not been proved.

**Reference:** GQuantum Algorithms, historical algorithm comparison; Grover, Complexity Analysis; Shor, sections 3 and 8.

---

## Q29. [6 Marks]

### Question

Describe the overall structure of Shor’s Algorithm for integer factorization. Explain how the classical pre-processing and post- processing steps, together with the quantum order-finding subroutine, work together to factor a composite number.

### Answer

Shor's algorithm factors a composite integer $N$ by reducing factorization to **modular order finding**.

**1. Classical pre-processing**

- Check whether $N$ is even or a perfect power.
- Choose an integer $a$, where $1<a<N$.
- Calculate $\gcd(a,N)$. If greater than 1, a factor is obtained directly.

**2. Quantum order finding**

Find the smallest positive integer $r$ satisfying

$$
a^r\equiv1\pmod N
$$

The quantum subroutine uses:

- Hadamard gates to create superposition.
- Modular exponentiation $f(x)=a^x\bmod N$.
- Quantum Fourier transform and measurement.
- Classical continued fractions to extract $r$.

**3. Classical post-processing**

If $r$ is even and

$$
a^{r/2}\not\equiv-1\pmod N
$$

calculate

$$
p=\gcd(a^{r/2}-1,N)
$$

$$
q=\gcd(a^{r/2}+1,N)
$$

These provide non-trivial factors. If the conditions fail, retry with another suitable value of $a$.

**Reference:** Shor, sections 3.1–3.2 and 5.

---

**8 Marks Questions**

## Q30. [8 Marks]

### Question

Explain the main idea behind Grover’s Search Algorithm. Describe how the oracle and the diffusion operator work together to amplify the probability of the marked state.

### Answer

Grover's algorithm searches an unstructured space containing $N$ items using $O(\sqrt N)$ oracle queries instead of $O(N)$ classical queries.

**1. Initialization**

For $N=2^n$, initialize $n$ qubits to $|0\rangle^{\otimes n}$ and apply Hadamard gates.

$$
|s\rangle=\frac1{\sqrt N}\sum_{x=0}^{N-1}|x\rangle
$$

**2. Oracle**

The oracle identifies marked states by reversing their phase:

$$
O_f|x\rangle=(-1)^{f(x)}|x\rangle
$$

where $f(x)=1$ for a marked state and 0 otherwise.

**3. Diffusion operator**

The diffusion operator reflects amplitudes about their mean.

$$
D=2|s\rangle\langle s|-I
$$

For amplitude $a_x$,

$$
a_x'=2\bar a-a_x
$$

where $\bar a$ is the average amplitude.

**4. Grover iteration**

$$
G=DO_f
$$

The oracle marks the solution by phase inversion, and diffusion converts the phase difference into increased solution amplitude.

For one marked state, approximately

$$
k\approx\frac{\pi}{4}\sqrt N
$$

iterations are required.

**Example: Four-item search**

| State | Initial | After oracle | After diffusion |
|---|---:|---:|---:|
| 00 | 0.5 | 0.5 | 0 |
| 01 | 0.5 | 0.5 | 0 |
| 10 (marked) | 0.5 | −0.5 | 1 |
| 11 | 0.5 | 0.5 | 0 |

After the oracle,

$$
\bar a=\frac{0.5+0.5-0.5+0.5}{4}=0.25
$$

The marked amplitude becomes

$$
2(0.25)-(-0.5)=1
$$

Measuring the system produces $|10\rangle$ with 100% probability in this ideal example.

**Reference:** Grover, Steps 1–3 and detailed four-item worked example. The inconsistent preliminary example in the notes has been corrected mathematically.

---

## Q31. [8 Marks]

### Question

Quantum computing does not speed up all problems equally.” Explain this statement by identifying: (i) problems that benefit from a Grover- style quadratic speed-up, (ii) problems that benefit from a Shor-style exponential speed-up, and (iii) problems for which no quantum speed-up is currently known.

### Answer

Quantum speed-up depends on the mathematical structure of a problem and the available quantum algorithm.

**i. Grover-style quadratic speed-up**

Applicable to problems involving unstructured search:

- Unsorted database search.
- Brute-force symmetric-key search.
- Exhaustive search for satisfying Boolean assignments.

$$
O(N)\rightarrow O(\sqrt N)
$$

For a brute-force search with $2^n$ possibilities, complexity becomes $O(2^{n/2})$, which is still exponential in $n$.

**ii. Shor-style exponential-type speed-up**

Applicable to problems with suitable periodic or algebraic structure:

- Integer factorization.
- Discrete logarithm problems.
- Related cryptographic problems involving RSA and elliptic-curve cryptography.

Shor's algorithm uses quantum order finding to achieve polynomial-time factorization compared with superpolynomial best-known general classical methods.

**iii. Problems with no established general quantum speed-up**

- Copying an arbitrary classical file in full.
- Reading every element of an arbitrary classical dataset.
- General NP-complete problems in polynomial time.
- Arbitrary general-purpose software execution.

| Problem category | Quantum advantage |
|---|---|
| Unstructured search | Quadratic |
| Factorization and discrete logarithms | Superpolynomial over known classical methods |
| General NP-complete problems | No known general polynomial-time quantum solution |
| Full classical input/output tasks | Limited by input/output requirements |

Quantum computers accelerate particular computational structures, not all computations universally.

**Reference:** Grover, Applications and Limitations; Shor, Complexity Class Implications; supplementary IBM Quantum Learning. <!-- Original citation IDs: turn377475search20, turn377475search10 -->

---

## Q32. [8 Marks]

### Question

Explain Grover’s rotations in the Grover search algorithm in detail.

### Answer

Grover's algorithm can be represented geometrically as successive rotations in a two-dimensional subspace.

Let:

- $|w\rangle$: Normalized marked-state superposition.
- $|r\rangle$: Normalized unmarked-state superposition.
- $M$: Number of marked states.
- $N$: Total number of states.

The initial state is

$$
|s\rangle=\cos\theta|r\rangle+
\sin\theta|w\rangle
$$

where

$$
\sin\theta=\sqrt{\frac MN}
$$

**1. Oracle reflection**

The oracle reverses the marked-state amplitude:

$$
O|s\rangle=\cos\theta|r\rangle-
\sin\theta|w\rangle
$$

**2. Diffusion reflection**

The diffusion operator reflects the state about $|s\rangle$:

$$
D=2|s\rangle\langle s|-I
$$

The combined reflections produce a rotation of $2\theta$ toward the marked-state axis.

![Grover rotations](assets/q32.svg)

*Oracle reflection followed by diffusion produces a rotation toward the marked state.*

**3. State after $k$ iterations**

$$
G^k|s\rangle=
\cos((2k+1)\theta)|r\rangle+
\sin((2k+1)\theta)|w\rangle
$$

Success probability:

$$
\boxed{P_k=\sin^2((2k+1)\theta)}
$$

**4. Optimal number of iterations**

$$
k_{\text{opt}}\approx
\operatorname{round}\left(
\frac{\pi}{4\theta}-\frac12
\right)
$$

For $M\ll N$,

$$
k_{\text{opt}}\approx
\frac\pi4\sqrt{\frac NM}
$$

Too many iterations rotate the state away from the marked-state axis and reduce the success probability.

**Reference:** Grover, Geometric Interpretation; supplementary amplitude-amplification derivation.

---

**10 Marks Questions**

## Q33. [10 Marks]

### Question

Describe the working principle of Grover’s algorithm for searching an unstructured database. Explain the role of the oracle and the diffusion operator in amplifying the correct solution.

### Answer

Grover's algorithm is a quantum search algorithm that finds a marked item in an unstructured search space of $N$ items using $O(\sqrt N)$ oracle queries.

**Algorithm flow:**

![Grover algorithm flow](assets/q33.svg)

**1. Initialization**

$$
|\psi_0\rangle=|0\rangle^{\otimes n}
$$

Apply Hadamard gates:

$$
|s\rangle=H^{\otimes n}|\psi_0\rangle
=\frac1{\sqrt N}\sum_x|x\rangle
$$

**2. Oracle operation**

Define

$$
f(x)=
\begin{cases}
1,&x\text{ is marked}\\
0,&\text{otherwise}
\end{cases}
$$

$$
O_f|x\rangle=(-1)^{f(x)}|x\rangle
$$

The oracle changes the sign of marked amplitudes without directly revealing the solution.

**3. Diffusion operation**

$$
D=2|s\rangle\langle s|-I
$$

Each amplitude is reflected about the average:

$$
a_x'=2\bar a-a_x
$$

This increases the marked-state amplitude and decreases unmarked-state amplitudes during the initial amplification iterations.

**4. Iteration**

$$
G=DO_f
$$

For a single solution,

$$
k\approx\frac{\pi}{4}\sqrt N
$$

**5. Worked example**

For $N=4$, let the marked state be $|10\rangle$.

Initial state:

$$
|s\rangle=\frac12
(|00\rangle+|01\rangle+|10\rangle+|11\rangle)
$$

After oracle:

$$
|\psi_1\rangle=\frac12
(|00\rangle+|01\rangle-|10\rangle+|11\rangle)
$$

Average amplitude:

$$
\bar a=\frac{0.5+0.5-0.5+0.5}{4}=0.25
$$

After diffusion:

$$
a_{10}'=2(0.25)-(-0.5)=1
$$

$$
a_{\text{others}}'=2(0.25)-0.5=0
$$

Therefore,

$$
|\psi_2\rangle=|10\rangle
$$

The correct result is obtained with probability 1 in this ideal example.

**Complexity:**

- Classical search: $O(N)$ queries.
- Quantum search: $O(\sqrt N)$ queries.
- Advantage: Quadratic speed-up.

**Reference:** Grover, Steps 1–3, detailed four-item example and Complexity Analysis.

---

## Q34. [10 Marks]

### Question

Apply Shor’s algorithm to factorize 𝑁=15 using 𝑎=2. Show all steps, including period finding and GCD calculations to determine the prime factors.

### Answer

**Given:**

$$
N=15,\qquad a=2
$$

**Step 1: Check coprimality**

$$
\gcd(2,15)=1
$$

Therefore, quantum order finding is required.

**Step 2: Define the periodic function**

$$
f(x)=2^x\bmod15
$$

| $x$ | $2^x$ | $2^x\bmod15$ |
|---:|---:|---:|
| 0 | 1 | 1 |
| 1 | 2 | 2 |
| 2 | 4 | 4 |
| 3 | 8 | 8 |
| 4 | 16 | 1 |
| 5 | 32 | 2 |

The sequence repeats every four values.

$$
\boxed{r=4}
$$

**Step 3: Quantum period extraction**

Using an illustrative first register of $Q=256$ states:

$$
|\psi\rangle=\frac1{16}
\sum_{x=0}^{255}|x\rangle|2^x\bmod15\rangle
$$

Fourier transformation produces ideal measurement peaks at

$$
y=\frac{jQ}{r}
$$

$$
y\in\{0,64,128,192\}
$$

For example, if $y=64$,

$$
\frac{y}{Q}=\frac{64}{256}=\frac14
$$

Continued fractions recover the candidate period $r=4$.

**Step 4: Verify period conditions**

$$
r=4\text{ is even}
$$

$$
a^{r/2}=2^2=4
$$

$$
4\not\equiv-1\pmod{15}
$$

Both conditions are satisfied.

**Step 5: Calculate factors**

$$
p=\gcd(a^{r/2}-1,N)
$$

$$
p=\gcd(4-1,15)=\gcd(3,15)=3
$$

$$
q=\gcd(a^{r/2}+1,N)
$$

$$
q=\gcd(4+1,15)=\gcd(5,15)=5
$$

**Final answer:**

$$
\boxed{15=3\times5}
$$

The prime factors are **3 and 5**.

**Reference:** Shor, sections 3.1–3.3 and 5.2. Calculations independently performed for the specified $a=2$.

---

## Q35. [10 Marks]

### Question

Explain the basic idea of Shor’s algorithm along with the mathematical equations involved. Illustrate the process with a suitable example.

### Answer

Shor's algorithm is a quantum algorithm that factors large integers in polynomial time by converting integer factorization into a modular period-finding problem.

**1. Choose a suitable integer**

For composite $N$, choose $a$ such that

$$
1<a<N,\qquad\gcd(a,N)=1
$$

**2. Define the periodic function**

$$
f(x)=a^x\bmod N
$$

Find the smallest positive integer $r$ satisfying

$$
a^r\equiv1\pmod N
$$

**3. Quantum order finding**

Initialize two quantum registers and apply Hadamard gates to the first register:

$$
|\psi_1\rangle=\frac1{\sqrt Q}
\sum_{x=0}^{Q-1}|x\rangle|0\rangle
$$

Apply modular exponentiation:

$$
|\psi_2\rangle=\frac1{\sqrt Q}
\sum_{x=0}^{Q-1}|x\rangle|a^x\bmod N\rangle
$$

Apply the quantum Fourier transform to extract periodicity. Measurement produces values near

$$
y\approx\frac{jQ}{r}
$$

Continued fractions applied to $y/Q$ provide candidates for $r$.

**4. Mathematical factorization**

If $r$ is even,

$$
a^r-1\equiv0\pmod N
$$

$$
(a^{r/2}-1)(a^{r/2}+1)\equiv0\pmod N
$$

Provided $a^{r/2}\not\equiv-1\pmod N$,

$$
p=\gcd(a^{r/2}-1,N)
$$

$$
q=\gcd(a^{r/2}+1,N)
$$

**5. Example: Factorize $N=15$, using $a=7$**

$$
\gcd(7,15)=1
$$

| $x$ | $7^x\bmod15$ |
|---:|---:|
| 1 | 7 |
| 2 | 4 |
| 3 | 13 |
| 4 | 1 |

Hence,

$$
r=4,\qquad a^{r/2}=7^2=49
$$

$$
p=\gcd(49-1,15)=\gcd(48,15)=3
$$

$$
q=\gcd(49+1,15)=\gcd(50,15)=5
$$

$$
\boxed{15=3\times5}
$$

Shor's algorithm combines quantum period finding with efficient classical GCD calculations and has significant implications for RSA cryptography.

**Reference:** Shor, sections 3.1–3.3 and 5.2.

---
