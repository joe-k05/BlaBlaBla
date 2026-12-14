# Multicore Architecture and Programming (23CI71) — Model Answers

All 125 questions in the supplied question bank, with original wording and marks. These are model answers, not an official marking scheme.

**Reference convention:** TB = Shameem Akhter and Jason Roberts, *Multi-Core Programming*, Intel Press (2006), supplied in the ZIP archive. Page numbers refer to printed textbook pages, not PDF viewer indices. References indicate the conceptual sections; original illustrative code and modern API clarifications are not claimed to be verbatim textbook content. Modern OpenMP tasking and threadprivate semantics are supplementary; see the [OpenMP specification](https://www.openmp.org/specifications/), [taskwait](https://www.openmp.org/spec-html/5.1/openmpsu103.html) and [threadprivate](https://www.openmp.org/spec-html/5.2/openmpse24.html). For POSIX barriers/condition variables see [pthread_barrier_wait](https://www.man7.org/linux/man-pages/man3/pthread_barrier_wait.3p.html) and [pthread_cond_wait](https://www.man7.org/linux/man-pages/man3/pthread_cond_wait.3.html). Programs are compact examination examples; error handling for system-call failures is abbreviated where appropriate.

# UNIT 1 — Introduction to Multi-Core Architecture and Overview of Threading

## Q1. 4 Marks

### Question

Compare Amdahl’s Laws vs Gustafson’s Law with respect to parallel computing.

### Answer

| Amdahl’s law | Gustafson’s law |
|---|---|
| Fixed problem size | Problem size grows with processor count |
| Measures reduction in execution time | Measures scaled speedup for fixed execution time |
| $S=1/[(1-p)+p/N]$ | $S=N-(N-1)s$ |
| Serial fraction limits speedup to $1/(1-p)$ | Larger parallel workloads can yield nearly linear speedup |

Here $N$ is processor count, $p$ is the parallel fraction of original execution time and $s$ is the serial fraction of scaled execution time. Both assume idealized execution without additional overhead.

**Reference:** TB, pp. 14–19.

---

## Q2. 5 Marks

### Question

Suppose that we want to enhance the processor used for web serving. The new processor is 10 times faster on computation in the Web serving application than the original processor. Assume that the original processor is busy with computation 40% of the time and is waiting for I/O 60% of the time, what is the overall speed up gained by incorporating the enhancement.

### Answer

Given computation fraction $f=0.4$, I/O fraction $0.6$, enhancement $k=10$.

$$
S=\frac{1}{(1-f)+f/k}=\frac{1}{0.6+0.4/10}=\frac{1}{0.64}=1.5625.
$$


Overall speedup = **1.5625 times**. The enhanced execution time is 64% of the original.

**Reference:** TB, pp. 14–18.

---

## Q3. 5 Marks

### Question

A program runs in 100 seconds on a single processor. 60% of the program can be parallelized, and the remaining 40% must run sequentially. Calculate the theoretical speedup of the program when run on a system with 4 processors, using Amdahl’s Law.

### Answer

Given $T_1=100$ s, $p=0.6$, $N=4$.

$$
T_4=100(0.4)+100(0.6)/4=40+15=55\text{ s}.
$$

$$
S_4=T_1/T_4=100/55=\boxed{1.82\text{ times}}.
$$


**Reference:** TB, pp. 14–18.

---

## Q4. 5 Marks

### Question

If 30% of a program cannot be parallelized, what is the theoretical maximum speedup that can be achieved, according to Amdahl’s Law, if an unlimited number of processors are used?

### Answer

Serial fraction $s=0.30$; parallel fraction $p=0.70$.

$$
S(N)=\frac{1}{0.30+0.70/N}.
$$

$$
\lim_{N\to\infty}S(N)=\frac{1}{0.30}=\boxed{3.33\text{ times}}.
$$


The sequential portion cannot be accelerated by adding processors.

**Reference:** TB, pp. 14–18.

---

## Q5. 6 Marks

### Question

Discuss briefly the overview of parallel computing platforms.

### Answer

Parallel computing platforms execute multiple operations simultaneously. Flynn’s classification is based on instruction streams and data streams.

| Platform | Meaning | Example |
|---|---|---|
| SISD | One instruction, one data stream | Traditional sequential processor |
| SIMD | One instruction, multiple data streams | Vector image processing |
| MISD | Multiple instructions, one data stream | Specialized redundant processing; rare |
| MIMD | Multiple instructions, multiple data streams | Multicore and multiprocessor systems |

SIMD exploits **data-level parallelism**; MIMD supports independent tasks and data. MIMD systems may communicate through shared memory or distributed message passing.

**Reference:** TB, pp. 5–7.

---

## Q6. 6 Marks

### Question

Define Virtual environment. Explain the system virtualization.

### Answer

A **virtual environment** is an abstraction that presents a program or operating system with a logical execution platform independent of some physical details.

System virtualization creates multiple virtual machines (VMs) on a physical computer using a **virtual machine monitor (VMM)/hypervisor**.

```text
 Applications       Applications
 Guest OS A         Guest OS B
     VM A               VM B
          Hypervisor
       Physical hardware
```

The hypervisor allocates virtual CPU, memory, storage and I/O, schedules virtual processors and isolates guests. Each VM can run its own operating system. Benefits: consolidation, isolation, portability and testing. Limitations: virtualization overhead and shared-resource contention. Examples: VMware and KVM (illustrative).

**Reference:** TB, pp. 33–35.

---

## Q7. 6 Marks

### Question

With a neat diagram, explain threading inside the operating System.

### Answer

The operating system divides execution into user and kernel levels.

```text
User mode:    Application / user threads
                         |
                   System libraries
---------------- System-call boundary ----------------
Kernel mode:  Process/thread scheduler | I/O manager
              Memory manager | Other kernel services
                         |
             Hardware abstraction layer (HAL)
                         |
Hardware:          Processor(s)/cores
```

System libraries expose thread APIs. The kernel maintains process and thread records, creates/schedules kernel threads and performs context switches. Each thread has a stack, registers and program counter; threads in a process share its address space. The scheduler maps runnable threads to hardware cores. User-level threads may be mapped to kernel threads (1:1, M:1 or M:N).

**Reference:** TB, pp. 26–29.

---

## Q8. 6 Marks

### Question

Suppose that we want to enhance the processor used for web serving. The new processor is 10 times faster on computation in the Web serving application than the original processor. Assume that the original processor is busy with computation 40% of the time and is waiting for I/O 60% of the time, what is the overall speed up gained by incorporating the enhancement.

### Answer

Given $f=0.40$, $k=10$, unaffected I/O fraction $=0.60$.

Amdahl’s law: $S=1/[(1-f)+f/k]$.

$$
T_{new}/T_{old}=0.60+0.40/10=0.64
$$

$$
S=1/0.64=\boxed{1.5625\text{ times}}.
$$


Time saved = $1-0.64=36\%$. I/O limits the overall gain.

**Reference:** TB, pp. 14–18.

---

## Q9. 6 Marks

### Question

List the difference between Hyper Threading technology and Multi- Threading on Single core Vs Multicore Platforms.

### Answer

| Feature | Single-core multithreading | Hyper-Threading (SMT) | Multicore multithreading |
|---|---|---|---|
| Physical cores | One | One core with multiple logical contexts (per HT core) | Two or more |
| Execution | Time slicing on one non-SMT core | Multiple hardware threads share execution units | Threads run on separate cores |
| Resources | One core’s resources | Architectural state replicated; execution resources shared | Separate core execution resources; some cache/memory shared |
| Performance | Hides I/O waits, improves responsiveness | Improves utilization/throughput | Genuine core-level parallelism and greater potential speedup |
| Limit | No simultaneous CPU execution on a non-SMT core | Competition for shared resources | Serial fraction, synchronization, bandwidth |

Hyper-Threading is a hardware technique; software multithreading can use either SMT or multiple physical cores.

**Reference:** TB, pp. 8–13.

---

## Q10. 6 Marks

### Question

State and Explain Amdahl's Law in detail.

### Answer

**Amdahl’s law** gives the maximum ideal speedup obtainable by improving a fraction of a fixed workload.

Let $T_1$ be original time, $p$ parallelizable fraction and $N$ processors. Then $T_N=T_1(1-p)+T_1p/N$.

$$
S_N=\frac{T_1}{T_N}=\frac{1}{(1-p)+p/N}.
$$


More generally, replacing $N$ with enhancement factor $k$ gives the speedup of a partial enhancement. As $N\to\infty$, $S_{max}=1/(1-p)$. For $p=0.8,N=4$, $S=1/(0.2+0.2)=2.5$. The serial fraction creates diminishing returns. The formula assumes a fixed workload, perfect parallel division and negligible overhead; real synchronization, memory and communication costs reduce gains.

**Reference:** TB, pp. 13–18.

---

## Q11. 6 Marks

### Question

Distinguish between Runtime and System Virtualization.

### Answer

| Runtime virtualization | System virtualization |
|---|---|
| Provides virtual execution environment for an application | Provides virtual hardware to a whole guest OS |
| Managed bytecode/intermediate instructions are interpreted or JIT-compiled | Hypervisor manages virtual processors, memory and devices |
| Generally runs above host OS | Can run on bare metal or on a host OS |
| Lifetime generally tied to application/runtime | VM has its own OS lifecycle |
| Portability, type/runtime services | OS isolation, consolidation, testing |
| Examples: JVM, CLR | Examples: VMware, KVM |

Both abstract the underlying platform, but at different levels.

**Reference:** TB, pp. 33–35.

---

## Q12. 6 Marks

### Question

Outline the multitrading on single core v/s multithreading on multicore platforms.

### Answer

On a single non-SMT core the scheduler interleaves threads using time slices and context switches; blocked threads give way to runnable ones. This provides **concurrency** and responsiveness, not simultaneous CPU execution.

```text
Single core: T1 | T2 | T1 | T2  → time
Core 1:      T1 | T1 | T1
Core 2:      T2 | T2 | T2        → time
```

On multicore systems distinct threads execute simultaneously on separate cores. Independent work can reduce runtime. Both models require synchronization when sharing data; multicore additionally faces cache coherence and bandwidth contention. Speedup is limited by serial code and overhead.

**Reference:** TB, pp. 8–13.

---

## Q13. 6 Marks

### Question

Discuss the process of creation of threads in details.

### Answer

1. A program specifies an entry function and arguments through a thread API such as `pthread_create`.
2. The runtime/OS allocates a thread descriptor, identifier, stack and initial register context; process code, data and resources are shared.
3. The new thread is registered with the OS and becomes runnable.
4. The scheduler chooses an available logical processor according to scheduling policy and affinity.
5. The thread begins executing its entry routine, possibly blocking and resuming on synchronization or I/O.
6. On completion it terminates; another thread may join it to retrieve the result and reclaim resources, or it may be detached.

```text
Create → Ready → Running → Terminated → Join/reclaim
           ↑       |  
           └ Blocked (on event)
```

**Reference:** TB, pp. 30–32; 75–78; 120–123.

---

## Q14. 6 Marks

### Question

Explore briefly system view of the threads.

### Answer

A **thread** is a sequence of execution within a process; it has its own stack, registers and program counter while sharing process resources.

System view consists of three levels:
- **User level:** application defines work using APIs (Pthreads, Win32, OpenMP) or runtime environments (JVM/CLR).
- **Kernel level:** the OS creates, schedules, blocks and resumes kernel threads; it maintains process/thread tables.
- **Hardware level:** logical processors execute instructions on cores, potentially using SMT.

```text
Application / runtime → OS threads → Hardware threads/cores
```

The OS scheduler maps runnable threads to available hardware; context switching supports concurrency even with fewer cores.

**Reference:** TB, pp. 21–26; 29–32.

---

## Q15. 6 Marks

### Question

Discuss the communication models of parallel platforms.

### Answer

Two major communication models:

| Shared memory | Distributed memory/message passing |
|---|---|
| Threads share address space | Processes have separate address spaces |
| Communicate by loads/stores to shared data | Explicit send/receive transfers |
| Synchronization using locks, atomics, barriers | Communication and coordination via messages |
| Easier data sharing; races and cache contention possible | Greater scalability across nodes; network latency and copying overhead |
| Example: Pthreads/OpenMP | Example: MPI cluster |

Shared-memory multiprocessors may use uniform or non-uniform memory access; hybrid systems combine shared-memory threads within nodes with messages between nodes.

**Reference:** TB, pp. 5–7; 22–29; 68–71.

---

## Q16. 6 Marks

### Question

Discuss the different kinds of parallelism in applications. How computers can exploit these kinds of application parallelism in major ways?

### Answer

- **Data-level parallelism (DLP):** same operation on independent data elements, e.g., adding vectors. Hardware exploits it using SIMD/vector units or multiple cores processing data chunks.
- **Task/thread-level parallelism (TLP):** independent tasks/threads, e.g., decoding audio and video. MIMD multiprocessors, multicore and SMT exploit it.
- **Instruction-level parallelism (ILP):** independent instructions from one thread overlap. Pipelining, superscalar issue and out-of-order scheduling exploit it in hardware.

Applications can also use pipeline stages to overlap work on successive inputs. Dependencies, available hardware resources and granularity determine the achievable parallelism.

**Reference:** TB, pp. 5–13; 38–44.

---

## Q17. 6 Marks

### Question

A parallelizable computation constitutes 80% of a program's execution time. The program is executed on a system with 4 processors. Assume the overhead due to parallelization is negligible. i. Calculate the speedup of the program using Amdahl's Law. ii. If the number of processors is increased to 8, what will be the new speedup? iii. What is the theoretical maximum speedup achievable for this program, regardless of the number of processors?

### Answer

Given $p=0.8$, serial fraction $0.2$.

(i) $S_4=1/(0.2+0.8/4)=1/0.4=\boxed{2.5}$.

(ii) $S_8=1/(0.2+0.8/8)=1/0.3=\boxed{3.33}$.

(iii) $S_{max}=\lim_{N\to\infty}1/(0.2+0.8/N)=\boxed{5}$.

All results are speedup ratios (times). The serial 20% limits the maximum.

**Reference:** TB, pp. 14–18.

---

## Q18. 6 Marks

### Question

Describe the Amdahl’s law and also explain how it is used in parallel computing.

### Answer

Amdahl’s law estimates speedup for fixed-size computations. If $p$ is the parallel fraction and $N$ processors, then $T_N=T_1[(1-p)+p/N]$ and $S_N=1/[(1-p)+p/N]$.

Example: $p=0.9,N=4$ gives $S=1/(0.1+0.225)=3.08$. Maximum speedup as processors increase is $1/(1-p)=10$.

Uses: predict ideal performance, select processor count, identify serial bottlenecks, estimate benefits of partial hardware/software enhancements and evaluate diminishing returns. The ideal estimate excludes synchronization and communication overhead.

**Reference:** TB, pp. 13–18.

---

## Q19. 6 Marks

### Question

State Amdahl’s Law and explain its significance in parallel computing. How does it predict the potential performance improvement in a parallel system, and what are the limitations imposed by this law on scalability?

### Answer

Amdahl’s law states that speedup from parallelizing a fixed workload is limited by its sequential fraction.

$$
S_N=\frac{1}{s+(1-s)/N},\quad S_{max}=\frac1s.
$$


Here $s$ is the serial fraction and $N$ the processor count. For $s=0.25,N=4$, speedup $=1/(0.25+0.75/4)=2.286$; even infinite processors give only $4$ times. It guides optimization toward reducing serial bottlenecks and predicts diminishing returns and falling efficiency $S_N/N$. Assumptions: fixed problem size and no overhead; actual scaling is also limited by communication, synchronization and memory. Gustafson’s law uses a scaled problem size instead.

**Reference:** TB, pp. 13–19.

---

## Q20. 7 Marks

### Question

With a neat diagram, explain threading inside the operating System.

### Answer

```text
USER SPACE
 Applications (user threads T1, T2, ...)
                 |
 System libraries / threading APIs
-----------------|------------------
KERNEL SPACE     v
 Process/thread/resource scheduler
 I/O manager | Memory manager | Kernel services
                 |
 Hardware abstraction layer (HAL)
-----------------|------------------
HARDWARE         v
          Core 1 | Core 2 | ...
```

User-level APIs request thread creation, synchronization and management. The kernel maintains PCBs and thread control information, schedules ready threads and switches register contexts. All threads in a process share its address space but have independent stacks and registers. Kernel threads can execute simultaneously on separate cores. Mapping models: **1:1** (one user thread per kernel thread), **M:1** (many share one kernel thread), **M:N** (many map to several). HAL hides architecture-specific details. Blocking threads wait for events and become runnable when ready.

**Reference:** TB, pp. 26–29.

---

## Q21. 7 Marks

### Question

Categorize parallel computation by the following approaches based on: i. Granularity. ii. Employment in handling instructions and data.

### Answer

**(i) Granularity** is the amount of useful computation performed between coordination events or within a task. Fine-grained: many small tasks, high parallelism but frequent synchronization (pixel operations). Medium-grained: groups of operations (image tiles). Coarse-grained: large tasks with less frequent communication (independent pages or jobs), possibly poorer load balance.

**(ii) Flynn’s instruction/data classification:**

| | One data stream | Multiple data streams |
|---|---|---|
| One instruction stream | SISD: serial processor | SIMD: vector operations |
| Multiple instruction streams | MISD: rare specialized architectures | MIMD: multicore/cluster |

Granularity affects scheduling overhead and load balancing; Flynn’s taxonomy describes hardware execution organization.

**Reference:** TB, pp. 5–7; 38–44.

---

## Q22. 8 Marks

### Question

Outline Amdahl’s law. Explain its factors with an examples.

### Answer

Amdahl’s law predicts the gain when only a fraction of execution is improved. Let $f$ be the original fraction enhanced and $k$ its speedup.

$$
T_{new}=T_{old}[(1-f)+f/k],\qquad S=\frac{1}{(1-f)+f/k}.
$$


For parallel processors, $k=N$ under ideal scaling. The factors are: (1) fraction improved, (2) speedup of that fraction, (3) unaffected serial fraction; real gains also depend on communication/synchronization and balance. Example: $f=0.75,k=4$, $T_{new}/T_{old}=0.25+0.1875=0.4375$, so $S=2.286$. Maximum $S=1/0.25=4$. Efficiency on four processors is $2.286/4=57.1\%$. Fixed problem size imposes diminishing returns; optimize the largest bottleneck first.

**Reference:** TB, pp. 13–18.

---

## Q23. 8 Marks

### Question

Give a comparison of single-core, multi-processor and multi-core architectures.

### Answer

| Aspect | Single-core (non-SMT) | Multiprocessor | Multicore |
|---|---|---|---|
| Hardware | One physical core | Multiple CPU packages | Multiple cores within one package |
| Execution | Interleaved threads | Parallel across CPUs | Parallel across cores |
| Memory | One processor’s memory hierarchy | Shared or distributed; NUMA possible | Shared main memory, private/shared caches |
| Communication | Shared process memory | Interconnect or memory | On-chip interconnect/cache coherence |
| Cost/power | Generally simpler | Additional sockets/interconnect | Integration often improves energy/area efficiency |
| Scalability | Limited CPU parallelism | Can scale across packages/nodes | Limited by cores, bandwidth and serial work |
| Example | Traditional uniprocessor | Dual-socket server | Quad-core CPU |

```text
Single: [CPU] → RAM
Multi-CPU: [CPU A] ─┬─ [CPU B] → memory/interconnect
Multicore: [ CPU: Core 1 | Core 2 | ... ] → RAM
```

A multiprocessor can itself contain multicore CPUs.

**Reference:** TB, pp. 7–13; 27–30.

---

## Q24. 8 Marks

### Question

Explain briefly on Symmetric Memory Architecture and Distributed Memory Architecture.

### Answer

Here “symmetric memory” is interpreted as symmetric shared-memory/UMA organization.

```text
Shared/UMA:     P1   P2   P3
                  \  |  /
                 Shared RAM
Distributed:  P1—RAM1 ⇄ Network ⇄ P2—RAM2
```

| Symmetric shared memory (UMA) | Distributed memory |
|---|---|
| Common address space | Separate local address spaces |
| Processors have comparable main-memory access latency | Local access is faster than remote communication |
| Loads/stores communicate data | Explicit messages exchange data |
| Locks/atomics coordinate shared updates | Send/receive and collective operations coordinate |
| Cache coherence and shared bandwidth limit scaling | Network latency and data partitioning limit scaling |
| Example: conventional SMP | Example: cluster |

NUMA is a third arrangement: a shared address space but non-uniform access times. It should not be confused with pure message-passing distributed memory.

**Reference:** TB, pp. 5–7; 193–200.

---

## Q25. 8 Marks

### Question

Compare the relationship between the processors, process and threads.

### Answer

| Entity | Meaning | Resources/role |
|---|---|---|
| Processor/core | Hardware execution resource | Executes instructions of scheduled threads |
| Process | Running program instance | Own virtual address space and resource handles |
| Thread | Execution path within process | Own PC, registers, stack; shares process memory |

```text
Process A: T1, T2      Process B: T3
             \   |      /
                OS scheduler
                   |
              Core 1   Core 2
```

A process contains one or more threads. Multiple processes may run on one processor through time slicing. One process’s threads may run on different cores simultaneously. The OS maintains process and thread records, schedules runnable threads and can use affinity to constrain placement. User threads may map to kernel threads 1:1, M:1 or M:N. Communication between threads is inexpensive but requires synchronization; separate processes generally require IPC.

**Reference:** TB, pp. 22–29.

---

## Q26. 8 Marks

### Question

Provide a brief overview of Virtualization and its variants.

### Answer

**Virtualization** abstracts physical resources into logical execution environments.

- **Runtime virtualization:** a language runtime provides an abstract execution machine; JVM or CLR executes managed code using interpretation/JIT and runtime services. It improves portability and manages application execution.
- **System virtualization:** a VMM/hypervisor creates virtual machines with virtual CPUs, memory, I/O and independent guest operating systems. It isolates and multiplexes physical resources.
- Hypervisors may run directly on hardware (type 1) or above a host OS (type 2).

```text
Runtime: Application → JVM/CLR → Host OS → Hardware
System:  Application → Guest OS → VMM → Hardware
```

Benefits include portability, isolation, consolidation and test environments. Costs include overhead, resource contention and configuration complexity. Threads are ultimately scheduled onto physical/logical processors through the OS or virtualized environment.

**Reference:** TB, pp. 33–35.

---

## Q27. 8 Marks

### Question

Define granularity. Explain its types.

### Answer

**Granularity** is the size of a parallel task, often characterized by the amount of computation relative to communication/synchronization.

| Type | Characteristics | Example |
|---|---|---|
| Fine | Small tasks; frequent communication; high potential parallelism but overhead | Individual pixels |
| Medium | Moderate-size tasks; compromise between overhead and balance | Image tiles or rows |
| Coarse | Large tasks; less coordination; possible load imbalance and fewer tasks | Independent pages |

Fine granularity helps distribute work but may make scheduling costs dominant. Coarse granularity improves locality and amortizes overhead but can leave cores idle. Choose task size using dependencies, core count, memory locality and profiling; hierarchical decomposition can combine levels. No universal numeric boundaries define these categories.

**Reference:** TB, pp. 42–44; 49–51; 72–73.

---

## Q28. 8 Marks

### Question

Explain the factors on which the speedup depends on in Amdahl’s law to find the performance gain. Consider the scenario where processor used for web serving needs enhancement. The new processor is 5 times faster on computation in web serving application than the original processor. Assuming that the original processor is busy with computation 30% of the time and is waiting for I/O 70% of the time, what is the overall speedup gained by incorporating the enhancement.

### Answer

Speedup depends on the fraction improved $f$, enhancement factor $k$ and fraction not improved $1-f$. Actual performance also depends on overhead and load balancing.

Given $f=0.30$, I/O fraction $0.70$, $k=5$:

$$
S=\frac{1}{(1-f)+f/k}=\frac{1}{0.70+0.30/5}=\frac{1}{0.76}=\boxed{1.3158\text{ times}}.
$$


For 100 s originally, improved compute time is $30/5=6$ s and I/O remains 70 s; total 76 s. Runtime falls by 24%. Even infinite computation speed gives only $1/0.70=1.4286$ times.

**Reference:** TB, pp. 13–18.

---

## Q29. 10 Marks

### Question

Discuss the different layers of Operating system with respect to thread inside the OS.

### Answer

```text
USER-LEVEL OS
  Applications and required service components
                     |
                System libraries
---------------- System call interface ----------------
KERNEL-LEVEL OS
  Process, thread and resource scheduler | I/O manager
  Memory manager | Kernel operational manager | Others
                     |
          Hardware abstraction layer (HAL)
                     |
          Processor(s), cores and chipset
```

- Application layer defines threads via explicit APIs or a managed runtime. User threads share process resources and have separate execution contexts.
- System libraries expose APIs and mediate calls requiring kernel privileges.
- Kernel maintains PCB/thread records, controls creation, termination, priority, ready/blocked states and context switching.
- Scheduler maps runnable kernel threads onto logical processors; affinity can constrain placement.
- I/O and memory managers handle device operations, virtual memory and events that can block or wake threads.
- HAL abstracts platform-specific interfaces to hardware.
- Hardware executes instructions; multicore/SMT provides hardware contexts.
- Mapping: 1:1 supports independent kernel scheduling; M:1 uses a library scheduler with one kernel context; M:N multiplexes many user threads over several kernel threads. Kernel threads can execute in parallel on separate cores.

**Reference:** TB, pp. 26–32.

---

## Q30. 10 Marks

### Question

Define Amdahl’s Law and explain its significance in evaluating performance improvements in parallel and enhanced systems. Consider a web-serving processor where a proposed enhancement makes the computation part 10 times faster. The original processor spends 40% of its time performing computation and 60% waiting for I/O. Using Amdahl’s Law, compute the overall speedup achieved by incorporating this enhancement. Show all steps clearly.

### Answer

**Amdahl’s law:** the overall acceleration of a fixed workload is limited by the portion that cannot be improved.

If $f$ is the original time fraction enhanced and $k$ its acceleration,

$$
T_{new}=T_{old}(1-f)+T_{old}f/k,
$$

$$
S=T_{old}/T_{new}=\frac{1}{(1-f)+f/k}.
$$


Given computation $f=0.40$, I/O $=0.60$, $k=10$. Assume original runtime 100 units. Improved computation $=40/10=4$; I/O remains 60; total $=64$.

$$
S=100/64=\boxed{1.5625\text{ times}}.
$$

Time reduction = 36%. Maximum possible speedup even with unlimited compute acceleration is $1/0.60=1.6667$. For parallel execution substitute ideal processor count for $k$. The law predicts gains, identifies bottlenecks and shows diminishing returns. It assumes fixed work and no new overhead.

**Reference:** TB, pp. 13–18.

---

## Q31. 10 Marks

### Question

Discuss the performance of parallel computers based on Amdahl’s Law.

### Answer

For a fixed problem, let $T_1$ denote serial runtime, $p$ the parallel fraction, $N$ processors. Ideally $T_N=T_1(1-p)+T_1p/N$.

$$
S_N=\frac1{(1-p)+p/N},\quad E_N=S_N/N,\quad S_{max}=1/(1-p).
$$


Example with $p=0.9$:

| N | Speedup | Efficiency |
|---:|---:|---:|
| 1 | 1 | 100% |
| 2 | 1.82 | 90.9% |
| 4 | 3.08 | 76.9% |
| 8 | 4.71 | 58.8% |

Adding processors reduces parallel time but not serial time; the maximum is 10. Actual time includes thread creation, communication, synchronization, imbalance and memory contention, so speedup can be lower. Improve the serial fraction, balance load and use efficient locality. Gustafson’s law addresses scaled workloads rather than this fixed-size assumption.

**Reference:** TB, pp. 13–19.

---
