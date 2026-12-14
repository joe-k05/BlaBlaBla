# Multicore Architecture and Programming (23CI71) — Model Answers

All 125 questions in the supplied question bank, with original wording and marks. These are model answers, not an official marking scheme.

**Reference convention:** TB = Shameem Akhter and Jason Roberts, *Multi-Core Programming*, Intel Press (2006), supplied in the ZIP archive. Page numbers refer to printed textbook pages, not PDF viewer indices. References indicate the conceptual sections; original illustrative code and modern API clarifications are not claimed to be verbatim textbook content. Modern OpenMP tasking and threadprivate semantics are supplementary; see the [OpenMP specification](https://www.openmp.org/specifications/), [taskwait](https://www.openmp.org/spec-html/5.1/openmpsu103.html) and [threadprivate](https://www.openmp.org/spec-html/5.2/openmpse24.html). For POSIX barriers/condition variables see [pthread_barrier_wait](https://www.man7.org/linux/man-pages/man3/pthread_barrier_wait.3p.html) and [pthread_cond_wait](https://www.man7.org/linux/man-pages/man3/pthread_cond_wait.3.html). Programs are compact examination examples; error handling for system-call failures is abbreviated where appropriate.

# UNIT 2 — Fundamental Concepts of Parallel Programming

## Q32. 6 Marks

### Question

Show how the error diffusion algorithm is analyzed in the context of parallel programming? Justify.

### Answer

The Floyd–Steinberg algorithm quantizes each pixel, computes the error and distributes it to unprocessed neighbors. A pixel requires the error from its left neighbor and up to three pixels in the previous row. Therefore arbitrary pixel-level parallelism violates dependencies; assigning alternate pixels to threads causes frequent waits.

Use **data-flow decomposition** and a wavefront: each worker processes a row, starting only after the preceding row has computed the required first pixels. Maintain separate error values or safely coordinate writes; allow a row to advance only when its predecessors are ready. This preserves the sequential dependencies while overlapping rows. The startup delay and synchronization overhead must be amortized by sufficiently long rows.

**Reference:** TB, pp. 45–50.

---

## Q33. 6 Marks

### Question

What are the key considerations in designing for threads in parallel programming? Explain.

### Answer

- Identify independent tasks and data dependencies before partitioning.
- Choose task, data or data-flow decomposition appropriate to the problem.
- Select granularity large enough to amortize thread creation and scheduling costs.
- Synchronize shared state using suitable locks, barriers or message passing.
- Balance work to minimize idle time; use dynamic assignment if costs vary.
- Minimize communication and maximize memory locality; avoid false sharing.
- Assess scalability, correctness and performance by testing and profiling on multiple core counts.

**Reference:** TB, pp. 37–44.

---

## Q34. 6 Marks

### Question

Provide examples of applications where data decomposition is essential. Discuss.

### Answer

**Data decomposition** divides a data set into chunks and applies the same operation to each chunk using separate workers. Examples:
- Matrix addition: each worker computes a disjoint group of rows.
- Image filtering: divide image into tiles; exchange halo pixels if required.
- Large array summation: compute partial sums and reduce them to a total.
- Scientific simulation: divide the spatial mesh into subdomains and exchange boundary data.
- Video processing: process independent frames in parallel.

It gives scalable work distribution and good locality if data is partitioned well. Boundary dependencies, unequal workloads and combining results require care.

**Reference:** TB, pp. 39–42; 43–44.

---

## Q35. 6 Marks

### Question

Explain data flow decomposition with an example.

### Answer

Data-flow decomposition divides computation according to the flow of data between tasks. Tasks may not be independent: a consumer uses the output of a producer.

```text
Input → [Read/decode] → Queue → [Process] → Queue → [Output]
```

Example: a video pipeline decodes frame 3 while another stage filters frame 2 and a third writes frame 1. Queues and synchronization preserve dependencies. After pipeline startup, several items are processed simultaneously. Throughput is limited by the slowest stage; balanced stages, bounded buffers and efficient communication improve performance.

**Reference:** TB, pp. 40–44.

---

## Q36. 6 Marks

### Question

Illustrate error diffusion algorithm with an example.

### Answer

Error diffusion converts a continuous-tone image into a limited-tone image while retaining perceived shades.

For each grayscale pixel, threshold at 128, output 0 or 255, calculate $e=I-Q$, distribute error:

```text
              [current]  7/16
       3/16     5/16     1/16
```

For input 168, output 255 (binary 1); error $=168-255=-87$. Add $-38.0625$ to right, $-16.3125$ to bottom-left, $-27.1875$ to bottom and $-5.4375$ to bottom-right, when these pixels exist. Repeat in raster order. The weights sum to one, and propagated errors compensate quantization in neighboring pixels.

**Reference:** TB, pp. 45–47.

---

## Q37. 6 Marks

### Question

Describe the challenges faced by programmers in managing simultaneous activities when implementing threads.

### Answer

The four main challenges are:
- **Synchronization:** coordinate tasks and prevent simultaneous conflicting accesses; locks/barriers introduce waits.
- **Communication:** exchanging data creates bandwidth and latency overhead; reduce unnecessary copying.
- **Load balancing:** uneven work leaves processors idle; partition evenly or schedule dynamically.
- **Scalability:** adding threads should improve performance; serial work, memory contention and coordination limit speedup.

Data races, deadlocks and debugging nondeterministic behavior are practical correctness challenges. Select suitable task granularity and measure parallel performance.

**Reference:** TB, pp. 42–44.

---

## Q38. 8 Marks

### Question

Describe any two major forms of decomposition used in developing a parallel program along with an application for each.

### Answer

Two major forms:

**Task decomposition:** separate the application into independent functions, assign tasks to threads. Example: media application concurrently decodes audio and video. It is easy to design when functions are independent; task dependencies and unequal execution times may limit scaling.

```text
Input → [Audio task] ─┐
      → [Video task] ─┴→ playback
```

**Data decomposition:** split input into subsets, perform the same operation on each subset and combine results if needed. Example: matrix addition with each thread processing a disjoint group of rows. It scales with data size and can exploit cache locality; boundary exchanges and reductions may be needed.

```text
Array → chunk A → Worker 1
      → chunk B → Worker 2 → combine
```

**Reference:** TB, pp. 38–42.

---

## Q39. 8 Marks

### Question

Why is processing pages independently not always the best approach for parallelization in error diffusion? Discuss the issues and provide the solution for the same.

### Answer

Page-level parallelism is attractive because pages are often independent, but:
- An image can span several pages, creating boundary dependencies.
- Each high-resolution page and its intermediate data consume substantial memory (8.5 × 11 inches at 1200 dpi gives about 134.6 million pixels; memory depends on representation).
- A single-page job cannot exploit page-level decomposition.

**Solution:** data-flow/wavefront decomposition within a page. Assign rows or regions to workers. A row starts once the preceding row has processed the required pixels; for the left-to-right Floyd–Steinberg kernel this produces a two-pixel startup offset. Use synchronized progress and safe error communication. Independent pages can additionally be processed in parallel when memory permits. This hybrid approach improves utilization, including single-page workloads, without ignoring cross-boundary errors.

**Reference:** TB, pp. 48–51.

---

## Q40. 10 Marks

### Question

List out the various forms of Decomposition. Explain each in detail.

### Answer

| Decomposition | Method | Example | Limitation |
|---|---|---|---|
| Task | Divide program into distinct functions/tasks | Audio and video decoding | Unequal tasks, dependencies |
| Data | Divide data into chunks, run similar operations | Matrix rows; image tiles | Boundary exchange, partitioning |
| Data flow | Divide along producer–consumer dependencies | Video processing pipeline | Slowest stage, startup latency |

Task decomposition focuses on functional independence; data decomposition on independent data subsets; data flow on ordering and communication. Task decomposition may be easy to implement but bounded by number of tasks. Data decomposition often scales with problem size and improves locality. Data-flow patterns overlap stages or dependency-ready work. Choose based on workload, available hardware, memory, dependencies and profiling. Hybrid decomposition combines methods, e.g. independent video frames processed through a pipeline.

**Reference:** TB, pp. 37–42.

---

## Q41. 10 Marks

### Question

Mention the different Parallel Programming patterns with suitable examples.

### Answer

| Pattern | Decomposition | Working and example |
|---|---|---|
| Task-level parallelism | Task | Execute independent tasks; independent searches or requests. |
| Divide and conquer | Task/data | Recursively split problem, solve subproblems concurrently, combine; merge sort. |
| Geometric decomposition | Data | Partition spatial data into blocks; heat diffusion mesh with halo exchange. |
| Pipeline | Data flow | Assign stages to workers, overlap different items; decode/filter/output video. |
| Wavefront | Data flow | Execute elements whose predecessors have completed; dynamic programming or error diffusion. |

```text
Divide/conquer:   problem → A || B → combine
Pipeline:         read → process → write
Wavefront:        1 2 3
                  2 3 4    same number = ready level
                  3 4 5
```

Correctness depends on preserving dependencies. Performance depends on granularity, locality and load balancing.

**Reference:** TB, pp. 42–44.

---

## Q42. 10 Marks

### Question

Illustrate the steps involved in Error Diffusion Algorithm with example. Write the code snippet for implementing of Effort diffusion algorithm.

### Answer

Floyd–Steinberg error diffusion: (1) threshold current pixel at 128 to obtain binary output; (2) compute $e=I-255Q$; (3) propagate fractions to future neighbors; (4) repeat for every pixel. For $I=168$, $Q=1$, $e=-87$.

```text
              X     7/16
       3/16  5/16   1/16
```

C99 implementation (input is a mutable floating-point image; output is binary):

```c
void diffuse(int h, int w, double a[h][w], int out[h][w]) {
    for (int i=0; i<h; i++) {
        for (int j=0; j<w; j++) {
            out[i][j] = (a[i][j] >= 128);
            double e = a[i][j] - 255*out[i][j];
            if (j+1<w) a[i][j+1] += e*7/16;
            if (i+1<h) {
                if (j>0) a[i+1][j-1] += e*3/16;
                a[i+1][j] += e*5/16;
                if (j+1<w) a[i+1][j+1] += e/16;
            }
        }
    }
}
```

Time complexity $O(hw)$; auxiliary working space $O(1)$ excluding arrays. Naive parallel loops are invalid because of pixel dependencies; use a synchronized row wavefront if parallelizing. Boundary checks and signed floating-point errors correct limitations of the simplified textbook listing.

**Reference:** TB, pp. 45–50.

---

## Q43. 10 Marks

### Question

Compare and contrast Task, Data and Data flow decomposition.

### Answer

| Criterion | Task | Data | Data flow |
|---|---|---|---|
| Division | Different functions | Different data chunks | Dependent stages |
| Work | Usually heterogeneous | Usually similar operation | Producer–consumer |
| Communication | Often low if independent | Boundary exchanges/reduction | Frequent intermediate transfers |
| Synchronization | Task completion | Shared boundaries/results | Readiness of inputs |
| Scalability | Number of independent tasks | Data size and chunk count | Number and balance of stages |
| Example | Audio/video decoding | Matrix addition | Image-processing pipeline |
| Main risk | Load imbalance | Poor partitioning, false sharing | Bottleneck stage, startup/drain |

All aim to expose concurrency while preserving correctness. Task and data decomposition can be combined, and data-flow decomposition can use multiple workers per stage. Select the method using dependencies, workload size and empirical performance.

**Reference:** TB, pp. 38–44.

---

## Q44. 10 Marks

### Question

Describe implications of Decompositions and its challenges programmer’s face, while writing Parallel programming.

### Answer

**Implications:** task decomposition is straightforward for distinct functions but can restrict scalability; data decomposition scales with data size but may require boundary coordination and combining partial results; data-flow decomposition overlaps dependent stages but can suffer from startup latency and slow stages. For video, compare one thread per function versus one thread per independent frame. Resource constraints and locality can determine the better choice.

**Challenges:** synchronization for correctness, communication bandwidth/latency, load balancing, and scalability. Race conditions, deadlock and nondeterminism also complicate implementation. Choose appropriate granularity, minimize sharing, use queues or synchronization primitives, balance tasks dynamically when needed and measure speedup across core counts. Empirical timing is essential; no single decomposition is always best.

**Reference:** TB, pp. 41–44.

---
