# Multicore Architecture and Programming (23CI71) — Model Answers

All 125 questions in the supplied question bank, with original wording and marks. These are model answers, not an official marking scheme.

**Reference convention:** TB = Shameem Akhter and Jason Roberts, *Multi-Core Programming*, Intel Press (2006), supplied in the ZIP archive. Page numbers refer to printed textbook pages, not PDF viewer indices. References indicate the conceptual sections; original illustrative code and modern API clarifications are not claimed to be verbatim textbook content. Modern OpenMP tasking and threadprivate semantics are supplementary; see the [OpenMP specification](https://www.openmp.org/specifications/), [taskwait](https://www.openmp.org/spec-html/5.1/openmpsu103.html) and [threadprivate](https://www.openmp.org/spec-html/5.2/openmpse24.html). For POSIX barriers/condition variables see [pthread_barrier_wait](https://www.man7.org/linux/man-pages/man3/pthread_barrier_wait.3p.html) and [pthread_cond_wait](https://www.man7.org/linux/man-pages/man3/pthread_cond_wait.3.html). Programs are compact examination examples; error handling for system-call failures is abbreviated where appropriate.

# UNIT 5 — Solutions to Common Parallel Programming Problems

## Q111. 6 Marks

### Question

With a code snippet, explain “try lock” approach of providing synchronization. Also discuss the issues with contended locks.

### Answer

A contended lock has multiple threads competing for ownership. Blocking may cause context switches; spin waiting wastes CPU; cache-line transfers and priority inversion degrade performance. **Try-lock** attempts acquisition immediately without blocking.

```c
#include <pthread.h>
#include <errno.h>
void attempt(pthread_mutex_t *m) {
    int rc=pthread_mutex_trylock(m);
    if(rc==0) {
        /* protected operation */
        pthread_mutex_unlock(m);
    } else if(rc==EBUSY) {
        /* perform independent work or back off */
    } else { /* handle error */ }
}
```

Use shorter critical sections, partition locks, reduce shared state, use backoff or blocking rather than incessant retry, and consider priority inheritance. Try-lock does not ensure fairness or progress on its own.

**Reference:** TB, pp. 181–186.

---

## Q112. 6 Marks

### Question

Why is memory access often a bottleneck in modern computing systems, and how can multi-core processors exacerbate this issue?

### Answer

Processors can execute instructions faster than main memory can supply data. Cache misses incur long latency; memory bandwidth limits the amount of data transferred per second. Multiple cores concurrently request memory, saturate shared channels, compete for cache capacity and generate coherence traffic on shared lines. False sharing and irregular access worsen the bottleneck. NUMA remote accesses may be slower than local ones.

Solutions: exploit temporal/spatial locality, contiguous accesses, cache blocking, thread-local data, appropriate partitioning/NUMA placement and fewer shared writes. Adding cores after bandwidth saturation may provide little speedup; measure memory traffic and execution time.

**Reference:** TB, pp. 193–200.

---

## Q113. 6 Marks

### Question

Illustrate thread-safe functions and libraries with an example.

### Answer

A function/library is **thread-safe** if concurrent calls obey its documented contract without corrupting shared state. Avoid unprotected static/global mutable state; use local variables, thread-local storage, synchronization or atomics.

```c
#include <pthread.h>
static int count;
static pthread_mutex_t m=PTHREAD_MUTEX_INITIALIZER;
int next_id(void) {
    pthread_mutex_lock(&m);
    int id=++count;
    pthread_mutex_unlock(&m);
    return id;
}
```

The mutex prevents concurrent lost updates (assuming no integer overflow). A pure function with only local variables is naturally thread-safe. Some libraries guarantee concurrent use of different objects but require caller locking for the same object; follow documented guarantees. Hidden shared state must also be protected.

**Reference:** TB, pp. 192–193.

---

## Q114. 7 Marks

### Question

How does the organization of data in memory impact the performance of multithreaded programs, particularly in terms of cache usage and memory access efficiency?

### Answer

Data organization determines cache hit rate, memory bandwidth and inter-core coherence traffic.
- **Spatial locality:** store/access adjacent data contiguously (row-major traversal in C).
- **Temporal locality:** reuse recently accessed data; tile/block matrices to fit cache.
- **Partitioning:** assign disjoint contiguous chunks to threads, reducing conflicting accesses.
- **False sharing:** independent frequently written variables on one cache line cause invalidations; align/pad or aggregate locally.
- Choose array-of-structures versus structure-of-arrays according to access pattern; avoid needless fields and pointer chasing.
- On NUMA systems place memory near the threads using it.

Example: per-thread partial sums stored locally, combined once at end rather than repeatedly updating adjacent shared counters. These techniques reduce cache misses, memory transactions and contention, improving throughput and scalability.

**Reference:** TB, pp. 193–204; 212–213.

---

## Q115. 7 Marks

### Question

Identify overheads of mutex locking. Suggest solution to overcome each overhead?

### Answer

| Mutex overhead | Solution |
|---|---|
| Atomic acquisition/release cost even without contention | Eliminate unnecessary locking; batch operations; thread-local state |
| Waiting for another owner | Shorten critical section, partition data, finer locks where useful |
| Blocking, wakeup and context switching | Adaptive locks; spin only for short waits; reuse workers |
| Cache-line bouncing | Reduce shared writes and lock contention; avoid false sharing |
| Priority inversion/convoying | Priority inheritance/ceiling, shorter lock holds, avoid blocking operations under lock |
| Deadlock risk with several locks | Consistent ordering; try-lock plus safe backoff where suitable |

Use atomics for simple operations and proven non-blocking structures only when justified. Profile rather than assuming finer locks or spin locks are always faster.

**Reference:** TB, pp. 181–186; 190; 200–204.

---

## Q116. 8 Marks

### Question

Discuss the cache related issues that occur during in multiprogramming environment.

### Answer

Multithreaded systems have private/shared caches; concurrent access introduces:
- **Capacity/conflict misses:** working sets compete for cache space; improve locality and block data.
- **Coherence misses:** a write invalidates another core's cached copy; minimize true shared writes.
- **False sharing:** separate variables on one cache line are written by different cores, causing unnecessary invalidations. Pad/align or assign separate cache-line-sized regions.
- **Cache-line ping-pong:** repeated ownership transfer of a hot line under locks or atomic contention; use local accumulation/partitioning.
- **Memory bandwidth contention:** misses from several cores saturate memory channels; reduce traffic and improve reuse.
- **Memory consistency:** visibility/order differs from source order unless correctly synchronized; use locks/atomics with appropriate semantics.

```text
Core A writes x ─→ cache line [x | y] ←─ Core B writes y
                   repeated invalidations
```

Measure cache misses and bandwidth; balance locality with available parallelism.

**Reference:** TB, pp. 193–204.

---

## Q117. 10 Marks

### Question

Explain data races in parallel programming. What are the consequences of data races, and how can developers prevent or resolve them effectively?

### Answer

A **data race** occurs when two concurrent accesses conflict on the same memory location, at least one is a write, and no required synchronization orders them (for ordinary non-atomic accesses). In C/C++ such a race causes undefined behavior.

```text
count = 5
T1: read 5 → compute 6 → write 6
T2: read 5 → compute 6 → write 6
Expected 7; possible lost update 6 (illustrative)
```

Consequences: corrupted state, incorrect results, intermittent failures and difficult debugging. Prevention:
- Protect shared invariants using a mutex consistently around check/update.
- Use atomic operations for suitable scalar accesses.
- Privatize data or partition into disjoint regions; use reductions for aggregation.
- Establish ordering through barriers, joins, conditions or release/acquire synchronization.
- Use thread-safe libraries and avoid hidden shared mutable state.
- Review ownership and lock discipline; test with race detectors (e.g., ThreadSanitizer) and stress tests.

```c
pthread_mutex_lock(&m);
count++;
pthread_mutex_unlock(&m);
```

Distinguish data races from broader race conditions (outcome depends on timing). `volatile` is not a substitute for synchronization. Choose the least costly correct method.

**Reference:** TB, pp. 174–181; 53–68.

---

## Q118. 10 Marks

### Question

Discuss effective solutions for mitigating the negative effects of heavily contended locks and priority inversion.

### Answer

Heavily contended locks serialize work and cause waiting, context switches and coherence traffic. Priority inversion occurs when a high-priority thread waits on a lock held by a low-priority thread while medium-priority work delays the holder.

Solutions to contention: shorten critical sections, move I/O outside locks, partition shared objects, use thread-local accumulation/reductions, read-write locks for read-mostly workloads, suitable try-lock/backoff and adaptive spinning, reduce excessive runnable threads, and use proven atomics/non-blocking algorithms where appropriate.

Solutions to priority inversion:
- **Priority inheritance:** temporarily boost lock holder to waiting higher priority.
- **Priority ceiling:** lock protocol raises/controls priority based on resource ceiling.
- Bound lock holding time and avoid blocking operations inside locks.
- Use appropriate real-time scheduling and minimize cross-priority shared resources.

Priority inheritance addresses scheduling inversion, not arbitrary deadlocks. Profile wait time and throughput; choose synchronization based on contention and correctness.

**Reference:** TB, pp. 181–186.

---

## Q119. 10 Marks

### Question

Provide recommendations for designing and implementing thread-safe functions and libraries. What principles should developers follow to ensure thread safety in their code?

### Answer

Recommendations for thread-safe functions/libraries:
- Prefer local immutable or thread-local state; avoid unprotected global/static mutable data.
- Protect shared state and invariants with mutexes/atomics, including hidden shared implementation state.
- Document concurrent-call guarantees: different objects versus same object, ownership and lock requirements.
- Use reentrant interfaces with caller-provided buffers where practical; avoid returning pointers to shared scratch buffers.
- Use consistent lock order, short critical sections and avoid calling unknown callbacks while holding locks.
- Initialize shared state safely (e.g., `pthread_once`); reclaim memory only when no thread can access it.
- Use correct memory ordering, not `volatile` alone; use atomic reference-count operations when appropriate and ensure safe object lifetime.
- Test concurrent execution with stress tests and race detection; profile lock contention.

Example: a function updating a shared counter uses `atomic_fetch_add` on a C11 atomic counter. An ordinary local-only computation needs no shared lock. Thread safety need not imply all operations can concurrently mutate the same object; the contract must be explicit.

**Reference:** TB, pp. 192–193; 204–211.

---

## Q120. 10 Marks

### Question

Discuss strategies for optimizing memory usage and working efficiently within the cache to enhance overall program performance.

### Answer

Memory/cache optimization strategies:
- Improve spatial locality: sequential traversal of contiguous data, avoid irregular pointer chasing.
- Improve temporal locality: reuse data while cached, use loop tiling/blocking.
- Reduce working-set size; choose compact data representation and avoid unnecessary allocations/copies.
- Partition work so threads access independent contiguous chunks; keep intermediate results private and reduce at end.
- Avoid false sharing using appropriate padding/alignment or separate storage for frequent per-thread writes.
- Reduce true sharing and coherence traffic; batch writes and shorten lock scope.
- Use NUMA-aware placement/first touch where applicable; avoid remote memory when practical.
- Select data layout (SoA/AoS) for dominant access and vectorization patterns; avoid bandwidth saturation by tuning thread count.

Example: block matrix multiplication to reuse submatrices in cache rather than repeatedly fetching entire rows/columns. Profile cache hit/miss rate, bandwidth and elapsed time. Cache-aware design must preserve correct synchronization and memory ordering; padding can increase working set, so measure trade-offs.

**Reference:** TB, pp. 193–204; 211–213.

---

## Q121. 10 Marks

### Question

Discuss Data races, Deadlocks and Live locks.

### Answer

| Problem | Meaning | Example | Remedy |
|---|---|---|---|
| Data race | Unsynchronized conflicting memory accesses, at least one write | Two threads increment shared ordinary counter | Mutex, atomics, privatization/reduction |
| Deadlock | Threads block indefinitely waiting for one another | T1 holds A waits B; T2 holds B waits A | Global lock order, avoid hold-and-wait, safe try-lock |
| Livelock | Active threads repeatedly react/retry without useful progress | Both release and retry locks in synchrony | Randomized backoff, asymmetric protocol |

```text
Deadlock: T1 → waits B → T2 → waits A → T1
```

Deadlock requires mutual exclusion, hold-and-wait, no preemption and circular wait. Break any necessary condition to prevent it. Data races affect correctness (undefined behavior in C/C++); deadlock and livelock affect progress. Livelocked threads remain active unlike blocked deadlocked threads. Starvation is distinct: one thread is indefinitely denied progress while others may succeed. Test interleavings; use documented thread-safe primitives, consistent ownership and minimal shared state.

**Reference:** TB, pp. 174–181.

---

## Q122. 10 Marks

### Question

Discuss Thread Safe functions and its libraries.

### Answer

**Thread-safe functions and libraries** can be invoked concurrently according to their documented guarantees without corrupting state. Local-only functions are generally safe; shared static buffers, counters and hidden mutable state require protection.

```c
#include <stdatomic.h>
static _Atomic int count=0;
int next_id(void) {
    return atomic_fetch_add(&count,1)+1;
}
```

This modern C11 example safely assigns incrementing IDs while values fit the type. A non-thread-safe version `return ++count` on ordinary shared data can lose updates. Use locks for multi-field invariants, atomics for appropriate scalar updates, thread-local storage or caller-supplied buffers. Reentrant routines avoid unsafe persistent shared state; thread-safe functions may still use locks and need not be reentrant in every context. Document whether operations on the same object require caller synchronization; protect hidden sharing such as reference counts. Check library thread-safety guarantees instead of assuming them. Trade-off: excessive locking reduces performance; testing and profiling are needed.

**Reference:** TB, pp. 192–193; modern C11 atomic example.

---

## Q123. 10 Marks

### Question

Write a Non-blocking algorithms with example.

### Answer

A **non-blocking algorithm** avoids waiting for another thread to release a lock. Lock-free progress means some operation completes despite contention; wait-free is stronger (each operation finishes within bounded steps). Compare-and-swap (CAS) is commonly used.

Example: atomic fetch-and-update using CAS (C11):

```c
#include <stdatomic.h>
_Atomic unsigned counter=0;
unsigned increment(void) {
    unsigned old=atomic_load(&counter);
    for(;;) {
        unsigned next=old+1;
        if(atomic_compare_exchange_weak(&counter,&old,next))
            return next;
        /* failure updates old; retry */
    }
}
```

Each attempt reads/computes/replaces atomically if value matches; a failed attempt retries. This is lock-free when the atomic type/implementation supplies lock-free CAS (not guaranteed for every C implementation). It avoids mutex priority/convoy problems, but a particular thread may starve; retry traffic can cause cache ping-pong. Pointer-based structures additionally face ABA and safe memory reclamation. Use version tags/hazard pointers or proven reclamation algorithms as appropriate. Prefer established primitives over unverified custom linked structures.

**Reference:** TB, pp. 186–191; modern C11 atomic example.

---

## Q124. 10 Marks

### Question

Discuss ABA problems and Cache Line ping ponging problems in parallel programming.

### Answer

**ABA problem:** a CAS observes value A, another thread changes it A→B→A, and CAS succeeds because the current value equals expected A, although relevant history changed. In a lock-free stack, T1 reads top A and next B; T2 removes/reinserts A with a different successor; T1's stale CAS can install the wrong next pointer.

```text
T1: read A,next=B ───────── CAS(A,B) succeeds incorrectly
T2:             A → other → A (next changed)
```

Solutions: tagged/versioned pointers checked with CAS, avoid unsafe node reuse, and use appropriate hazard pointers/epoch reclamation or garbage collection. Reclamation alone must also address logical node reuse.

**Cache-line ping-pong:** several cores repeatedly write/perform atomic updates on the same line, causing coherence ownership to bounce between cores. This increases latency, bus traffic and failed CAS retries; false sharing can cause similar traffic on unrelated fields.

```text
Core 1 cache ← ownership of hot line → Core 2 cache
```

Solutions: partition state, per-thread aggregation, padding/alignment for false sharing, backoff, reduce contention and compare against efficient locks. Non-blocking is not automatically faster.

**Reference:** TB, pp. 188–191.

---

## Q125. 10 Marks

### Question

What is priority inversion and how is it caused? List out the solutions to solve priority inversion.

### Answer

**Priority inversion** occurs when a high-priority thread H is blocked by a low-priority thread L holding a resource, and medium-priority thread M preempts L, delaying H indirectly.

```text
L: acquire mutex → preempted by M → resume → release
H: request mutex → waits ----------------→ runs
M:                 runs ahead of L
```

This reverses the intended scheduling order and can cause missed real-time deadlines. Solutions:
- **Priority inheritance:** boost L temporarily to the priority of waiting H until it releases the mutex.
- **Priority ceiling protocol:** use a resource ceiling to bound inversion according to scheduling protocol.
- Keep critical sections short and bounded; do not hold locks across slow/blocking I/O.
- Minimize sharing across priority levels, partition resources or use suitable non-blocking communication.
- Use scheduler-supported real-time mutex protocols and analyze worst-case blocking.

Example: a low-priority logging thread holds a buffer lock needed by a high-priority control task. Inheritance lets the logger finish before unrelated medium-priority work delays it. It does not eliminate deadlocks; lock ordering remains necessary.

**Reference:** TB, pp. 181–186.

---
