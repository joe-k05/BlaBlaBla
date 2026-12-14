# Multicore Architecture and Programming (23CI71) — Model Answers

All 125 questions in the supplied question bank, with original wording and marks. These are model answers, not an official marking scheme.

**Reference convention:** TB = Shameem Akhter and Jason Roberts, *Multi-Core Programming*, Intel Press (2006), supplied in the ZIP archive. Page numbers refer to printed textbook pages, not PDF viewer indices. References indicate the conceptual sections; original illustrative code and modern API clarifications are not claimed to be verbatim textbook content. Modern OpenMP tasking and threadprivate semantics are supplementary; see the [OpenMP specification](https://www.openmp.org/specifications/), [taskwait](https://www.openmp.org/spec-html/5.1/openmpsu103.html) and [threadprivate](https://www.openmp.org/spec-html/5.2/openmpse24.html). For POSIX barriers/condition variables see [pthread_barrier_wait](https://www.man7.org/linux/man-pages/man3/pthread_barrier_wait.3p.html) and [pthread_cond_wait](https://www.man7.org/linux/man-pages/man3/pthread_cond_wait.3.html). Programs are compact examination examples; error handling for system-call failures is abbreviated where appropriate.

# UNIT 3 — Threading and Parallel Programming Constructs and Threading APIs

## Q45. 5 Marks

### Question

Implement multi-threading to simulate concurrent bank transactions.

### Answer

C/Pthreads example: two concurrent withdrawals, protected by a mutex (positive amounts; initial balance 1000).

```c
#include <stdio.h>
#include <pthread.h>
int balance=1000;
pthread_mutex_t m=PTHREAD_MUTEX_INITIALIZER;
void *withdraw(void *p) {
    int a=*(int*)p;
    pthread_mutex_lock(&m);
    if (balance>=a) balance-=a;
    pthread_mutex_unlock(&m);
    return NULL;
}
int main(void) {
    pthread_t t[2]; int a[]={300,500};
    for(int i=0;i<2;i++) pthread_create(&t[i],NULL,withdraw,&a[i]);
    for(int i=0;i<2;i++) pthread_join(t[i],NULL);
    printf("%d\n",balance); /* 200 */
    pthread_mutex_destroy(&m);
}
```

Compile: `gcc bank.c -pthread`. Mutex protects check and update as one critical section.

**Reference:** TB, pp. 53–60; 120–124.

---

## Q46. 6 Marks

### Question

Describe the key features and advantages of using Microsoft's threading APIs for Windows development.

### Answer

Microsoft threading APIs include native **Win32**, MFC wrappers and managed **.NET** threading. Key features:
- `CreateThread` (or CRT-compatible `_beginthreadex` for native C/C++ runtime usage) and `AfxBeginThread` create workers; .NET uses `Thread` or thread pool.
- `WaitForSingleObject`, `WaitForMultipleObjects` and thread handles support coordination.
- Priority and scheduling APIs support management; OS schedules native threads.
- Critical sections, mutexes, semaphores, events and interlocked operations synchronize shared state.
- MFC provides worker/UI thread abstractions; .NET provides managed abstractions and pooling.

Advantages: responsiveness, concurrent I/O, multicore utilization, flexible synchronization and reusable workers. Win32/MFC is Windows-specific; synchronization and scheduling overhead remain.

**Reference:** TB, pp. 75–120.

---

## Q47. 6 Marks

### Question

Outline the concept of Flow Control-based Concepts.

### Answer

Flow control-based concepts coordinate execution order and memory visibility across threads.
- **Fence:** enforces specified ordering constraints on memory operations; e.g., release/acquire synchronization prevents publishing a flag before associated data is ready. A fence alone does not provide mutual exclusion.
- **Barrier:** all participating threads wait at a logical program point before any proceeds. Example: finish matrix iteration $k$ before iteration $k+1$.

```text
T1: work ──|wait|── next
T2: work ───────|── next
           barrier release
```

They preserve required dependencies; too many fences/barriers introduce overhead and idle time. Use library/compiler synchronization rather than ad hoc hardware fences.

**Reference:** TB, pp. 71–73.

---

## Q48. 6 Marks

### Question

Discuss the different ways to manage the threads.

### Answer

Thread management consists of:
- Creation: specify entry function, arguments and attributes (`pthread_create`, `CreateThread`).
- Scheduling: OS manages ready/running/blocked states, priority and affinity.
- Waiting: join or wait for completion (`pthread_join`, `WaitForSingleObject`, .NET `Join`).
- Termination: return from worker routine; cooperative cancellation is preferable to forced termination.
- Synchronization: mutexes, conditions, events, semaphores and barriers.
- Reuse: thread pools amortize creation overhead; join or detach workers and release handles/resources properly.

Thread suspension/resumption exists in some APIs but arbitrary suspension can cause deadlock; prefer cooperative signalling.

**Reference:** TB, pp. 75–86; 107–120; 120–124.

---

## Q49. 6 Marks

### Question

Explore the role of compilation and linking in threaded programs. What considerations are important during the compilation and linking phases?

### Answer

Threaded programs need correct compiler and linker support.
- Include headers (`<pthread.h>`, `<windows.h>`, `<omp.h>`) and use matching declarations.
- Enable thread-aware compilation/linking: `gcc main.c -pthread -o app` for POSIX; `gcc main.c -fopenmp -o app` for OpenMP.
- `-pthread` sets relevant compilation options and links threading support; `-fopenmp` enables pragmas and the runtime.
- Use compatible ABI, libraries and architecture; avoid unsafe non-thread-safe dependencies.
- Compiler optimizations must respect synchronization; do not use `volatile` as a replacement for atomic/mutex operations.
- Resolve linker symbols and test with multiple threads and diagnostics.

**Reference:** TB, pp. 132; 164–165.

---

## Q50. 6 Marks

### Question

Discuss the different types of messages in threading and parallel programming constructs.

### Answer

Message passing transfers data/control information between threads or processes via send/receive.
- **Blocking send:** returns when the send's completion condition is met (buffer reuse is safe); may wait for receiver.
- **Blocking receive:** waits until the matching message is received.
- **Nonblocking send/receive:** initiation returns before completion; wait/test later.
- **Buffered:** temporary storage can decouple sender and receiver; finite capacity and copying cost.
- **Unbuffered/rendezvous:** transfer coordinated with a matching receiver; less buffering but possible waiting.

Messages may also represent work, results or signals. Match messages and respect buffer lifetimes to avoid races and deadlocks.

**Reference:** TB, pp. 68–71.

---

## Q51. 6 Marks

### Question

Provide examples of scenarios where effective synchronization is crucial? Discuss in detail.

### Answer

Synchronization coordinates shared data and execution order. Examples:
- Bank transactions: mutex protects balance check/update from lost updates.
- Producer–consumer: mutex protects queue, condition variables wait for nonempty/nonfull states.
- Parallel sum: reduction or atomic operation combines local results safely.
- Scientific iteration: barrier ensures all grid updates finish before the next phase.
- Reader–writer database/cache: read-write lock allows multiple readers but exclusive writers.
- Resource pool: counting semaphore limits concurrent resource users.

Choose the least costly correct primitive; keep critical sections short and use consistent lock order to avoid deadlock.

**Reference:** TB, pp. 53–68.

---

## Q52. 6 Marks

### Question

Explain the POSIX threads standard. How does it address thread creation, management, and synchronization in Unix-based systems?

### Answer

**POSIX Threads (Pthreads)** is an IEEE/POSIX standardized C threading API for Unix-like systems. Include `<pthread.h>` and compile with `-pthread`.
- Creation: `pthread_create(&id, &attr, routine, arg)`; attributes configure detach state, stack and other supported properties.
- Management: `pthread_join`, `pthread_detach`, `pthread_self`, cooperative cancellation.
- Synchronization: `pthread_mutex_lock/unlock`, `pthread_cond_wait/signal`, read-write locks, barriers (where supported); POSIX semaphores also available.
- Signalling: condition variables for shared predicates; `pthread_kill` delivers a signal to a thread.
- Threads share process address space but have separate stacks and register state.

Benefits: portability, explicit control and parallel execution; programmer must ensure race-free and deadlock-free code.

**Reference:** TB, pp. 120–132.

---

## Q53. 6 Marks

### Question

Provide real-world examples where thread pools and flow control-based concepts are beneficial. Discuss.

### Answer

**Thread pools:** reusable workers consume tasks from a queue. A web server handles incoming requests with a bounded worker pool instead of creating a thread per request; a GUI/background job system executes expensive work without blocking its UI. Benefits: reduced creation overhead, bounded concurrency and improved responsiveness.

**Flow control:** barriers coordinate phases of simulations; a memory-ordering mechanism ensures a consumer sees properly published data; producer/consumer queues signal availability and capacity. These mechanisms preserve dependencies. Pools need safe queues and load balancing; avoid blocking every worker while waiting for work that requires the same pool.

**Reference:** TB, pp. 71–73; 112–117.

---

## Q54. 6 Marks

### Question

Explain the advantages of threaded programming models.

### Answer

Threaded programming models provide:
- **Responsiveness:** UI stays active while work runs in background.
- **Resource sharing:** threads share code, heap and process resources.
- **Economy:** creation/context switching is generally cheaper than separate processes.
- **Parallelism:** independent threads use multiple cores.
- **Latency hiding:** other threads execute while one waits for I/O.
- **Simpler communication:** shared data avoids explicit copying/messages in many cases.

Trade-offs: synchronization, races, deadlocks, cache contention and difficult debugging. The advantages depend on workload and correct design.

**Reference:** TB, pp. 22–24; 32; 53–56.

---

## Q55. 6 Marks

### Question

Discuss the importance of barriers in pthreads. Differentiate between log barrier and linear barrier?

### Answer

A barrier blocks each participating thread until all have arrived. POSIX: initialize with `pthread_barrier_init(&b,NULL,N)`, call `pthread_barrier_wait(&b)`, destroy after use. It is useful between parallel phases.

| Linear/central barrier | Logarithmic/tree or dissemination barrier |
|---|---|
| All threads coordinate via central counter/state | Threads coordinate in levels/rounds |
| $O(N)$ aggregate arrivals at one hotspot | $O(\log N)$ communication rounds on critical path |
| Simple, suitable for small teams | Scales better for large teams |
| Central contention can grow | Extra per-thread state and coordination |

Algorithmic comparison; POSIX does not prescribe its barrier implementation.

**Reference:** TB, pp. 72–73; 123–124; POSIX barrier semantics (link above); linear/log algorithm comparison is supplementary.

---

## Q56. 6 Marks

### Question

Explain the structure of message passing paradigm.

### Answer

Message passing uses explicit communication to exchange data between concurrent execution units.

```text
Sender → send(destination, tag, data) → channel/buffer
                                          |
Receiver ← receive(source, tag, buffer) ←─┘
```

1. Sender prepares message (payload and routing/matching information).
2. Channel/runtime transfers or buffers it.
3. Receiver matches and obtains message, optionally acknowledges.
4. Blocking calls wait according to completion semantics; nonblocking calls return a request checked later.

Buffered communication permits temporal decoupling; rendezvous requires matching endpoints. It is especially useful in distributed memory and avoids direct shared-state accesses, but latency, copying and deadlock from mismatched ordering are possible.

**Reference:** TB, pp. 68–71.

---

## Q57. 7 Marks

### Question

Define critical sections, deadlock, and live lock. How do these impact multi-threaded programs?

### Answer

- **Critical section:** code accessing shared state that must not be concurrently executed by conflicting threads. Mutex/atomic operations ensure correct updates.
- **Deadlock:** a set of threads waits indefinitely for resources held by one another. E.g., T1 holds A and waits B, T2 holds B and waits A. Conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Prevent through global lock order or avoiding hold-and-wait.
- **Livelock:** threads remain active and repeatedly react/retry but make no useful progress; e.g., both release locks and retry in synchrony. Use randomized backoff or asymmetric ordering.

Impact: incorrect results if critical sections are unprotected; stalled progress in deadlock/livelock; lower throughput. Keep lock scope short and test concurrent interleavings.

**Reference:** TB, pp. 56–59; 174–181.

---

## Q58. 7 Marks

### Question

Discuss the importance of barriers in pthreads. What is the difference between log barrier and linear barrier?

### Answer

A Pthreads barrier synchronizes phases. `pthread_barrier_init(&b,NULL,n)` sets participants, `pthread_barrier_wait(&b)` releases them when all arrive, and `pthread_barrier_destroy(&b)` frees resources after use. Example: all threads finish updating disjoint grid cells before any reads the next state.

```text
Linear: T1,T2,T3,T4 → central barrier → all released
Tree:   T1↔T2   T3↔T4  → leaders coordinate → release
```

| Linear | Logarithmic |
|---|---|
| Central count/serial coordination | Tree/dissemination rounds |
| $O(N)$ arrivals at central state | $O(\log N)$ rounds on critical path |
| Shared hotspot; simple | Distributed contention; more state |
| Good for small teams | Often better for large teams |

POSIX specifies semantics, not algorithm or exact timing.

**Reference:** TB, pp. 72–73; 123–124; POSIX barrier semantics (link above); linear/log algorithm comparison is supplementary.

---

## Q59. 7 Marks

### Question

Write a Pthreads program that computes a DAXPY DAXPY: 

```c
    void daxpy(double y[], double a, double x[], int n) {
        int i;
        for (i = 0; i< n; i++)
            y[i] = a*x[i] + y[i];
    }
```

The main thread should read in n, allocate storage for x and y, and read in x, y and alpha. When the threads have finished computing the DAXPY, the main thread should print the result. (You can make x, y, alpha(a), and n global variables. )

### Answer

C/Pthreads solution, using two workers and disjoint index ranges (assume valid positive n, successful allocation/thread creation):

```c
#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
int n; double *x,*y,a;
void *work(void *p) {
    int id=*(int*)p;
    for(int i=id*n/2;i<(id+1)*n/2;i++) y[i]=a*x[i]+y[i];
    return NULL;
}
int main(void) {
    pthread_t t[2]; int id[]={0,1};
    scanf("%d",&n);
    if(n<=0) return 1;
    x=malloc((size_t)n*sizeof *x); y=malloc((size_t)n*sizeof *y);
    if(!x || !y) { free(x); free(y); return 1; }
    for(int i=0;i<n;i++) scanf("%lf",&x[i]);
    for(int i=0;i<n;i++) scanf("%lf",&y[i]);
    scanf("%lf",&a);
    for(int k=0;k<2;k++) pthread_create(&t[k],NULL,work,&id[k]);
    for(int k=0;k<2;k++) pthread_join(t[k],NULL);
    for(int i=0;i<n;i++) printf("%.2f ",y[i]);
    puts(""); free(x); free(y);
}
```

Each worker writes distinct elements. Joining before printing ensures completion. Compile with `-pthread`.

**Reference:** TB, pp. 120–124.

---

## Q60. 7 Marks

### Question

Threaded programming models offer significant advantages over message-passing programming models along with some disadvantages as well. Discuss them.

### Answer

| Threaded/shared memory | Message passing |
|---|---|
| Same address space; direct shared data access | Separate address spaces; explicit messages |
| Low-cost sharing and context switches | Serialization/copying/network overhead possible |
| Convenient for shared structures | Clearer ownership and isolation |
| Supports fine-grained coordination | Well suited to distributed nodes |
| Races, lock contention and false sharing possible | Communication latency and message-order deadlocks possible |

Advantages of threading: economy, responsiveness, multicore utilization and simple sharing. Disadvantages: errors can corrupt shared state; synchronization and debugging complexity, memory-bandwidth bottlenecks and generally limited to one shared-memory system. Choice depends on locality, isolation and scale; hybrid models are common.

**Reference:** TB, pp. 22–24; 32; 68–71.

---

## Q61. 8 Marks

### Question

What are synchronization primitives? Discuss with examples such as semaphores and locks.

### Answer

Synchronization primitives are mechanisms for coordinating concurrent threads and protecting shared state.
- **Mutex/lock:** one owner at a time; protects critical sections. `lock(m); balance+=x; unlock(m);`
- **Counting semaphore:** integer permit count; wait acquires a permit, post releases one. Initialize to $k$ to limit access to $k$ resources. Binary semaphore has one permit but is not necessarily ownership-based.
- **Condition variable:** wait for a predicate with a mutex; signal/broadcast when state changes. Recheck predicate in a loop.
- **Read-write lock:** multiple readers or one exclusive writer.
- **Barrier:** waits for a group to reach a phase boundary.
- **Atomic operation:** indivisible update such as fetch-add/CAS.

Choose according to resource ownership, communication and phase ordering; avoid excessive synchronization and lock-order cycles.

**Reference:** TB, pp. 59–68.

---

## Q62. 8 Marks

### Question

Why do we need synchronization? Justify.

### Answer

Synchronization is needed because thread execution order is nondeterministic and threads share data and resources. Without it, conflicting accesses can produce inconsistent state. Example: two threads read counter 5, each increments locally and writes 6; expected result is 7 (lost update).

```text
T1: read 5 → +1 → write 6
T2: read 5 → +1 → write 6
```

- Mutexes serialize critical sections; atomics protect simple updates.
- Semaphores limit resource usage.
- Condition variables coordinate producers and consumers.
- Barriers ensure all threads finish a phase.
- Correct synchronization establishes memory ordering/visibility as specified by the model.

It ensures correctness, predictable coordination and resource integrity. However unnecessary locking reduces parallelism; consistent lock order prevents deadlocks.

**Reference:** TB, pp. 53–59.

---

## Q63. 8 Marks

### Question

Explain atomic operations in threading API for Microsoft windows.

### Answer

Windows provides **Interlocked** APIs for indivisible operations on shared values, avoiding a separate mutex for suitable simple updates.

| API | Operation |
|---|---|
| `InterlockedIncrement` | Increment and return new value |
| `InterlockedDecrement` | Decrement and return new value |
| `InterlockedExchange` | Replace value, return old value |
| `InterlockedExchangeAdd` | Add value, return old value |
| `InterlockedCompareExchange` | Replace only if equals expected, return previous value |

```c
#include <windows.h>
volatile LONG count=0;
void increment(void) { InterlockedIncrement(&count); }
```

CAS can implement retry-based updates: read current value, calculate new value, CAS; repeat on failure. Interlocked APIs provide documented atomicity and ordering; use correct types and alignment. They reduce lock overhead but contention/ABA issues may remain; `volatile` alone is not synchronization.

**Reference:** TB, pp. 75–107; 186–188.

---

## Q64. 8 Marks

### Question

How synchronization operations are performed in an actual multi- threaded implementation? Explain in detail.

### Answer

Actual multithreaded synchronization uses hardware atomic operations plus OS/runtime services.
1. A thread requests a mutex; an atomic operation attempts to acquire ownership.
2. On success it enters the critical section. On failure it may spin briefly or block via runtime/OS wait mechanisms.
3. On unlock, ownership is released and a waiting thread may be awakened; synchronization provides appropriate memory ordering.
4. Semaphores manage available permits; wait/post control access to a limited pool.
5. Condition variables atomically release the associated mutex when waiting, reacquire it on wakeup, and require predicate rechecking.
6. Barriers wait for all participants; read-write locks permit concurrent readers but exclude writers.

Example: `pthread_mutex_lock(&m); shared++; pthread_mutex_unlock(&m);`. Deadlock avoidance requires consistent lock ordering; minimize contention and critical-section duration.

**Reference:** TB, pp. 53–68; 75–107; 123–124.

---

## Q65. 8 Marks

### Question

Summarize the different types locks in parallel programming constructs.

### Answer

| Lock type | Working/use |
|---|---|
| Mutex | Exclusive ownership; blocked wait or adaptive implementation |
| Spin lock | Repeatedly checks lock; best for very short waits, wastes CPU otherwise |
| Recursive lock | Same owner can acquire repeatedly; equal releases required |
| Read-write lock | Multiple concurrent readers or one exclusive writer |
| Try-lock | Attempts acquisition without waiting; permits alternate work/retry |
| Fine-grained locks | Separate locks protect separate objects/partitions |

A Windows critical section is an in-process exclusive lock; a Windows mutex can be shared across processes. Lock scope and ordering must protect invariants. Excessive granularity can add overhead; coarse locks can serialize work. Starvation, deadlock and priority inversion require careful scheduling/design.

**Reference:** TB, pp. 63–68; 181–186.

---

## Q66. 8 Marks

### Question

Discuss the synchronization primitives in pthreads.

### Answer

Pthreads synchronization primitives include:
- `pthread_mutex_init`, `pthread_mutex_lock`, `pthread_mutex_trylock`, `pthread_mutex_unlock`, `pthread_mutex_destroy`: protect exclusive critical sections.
- `pthread_cond_wait`, `pthread_cond_signal`, `pthread_cond_broadcast`: wait for changes in a shared predicate under mutex. Always wait in a `while` loop.
- `pthread_rwlock_rdlock`, `pthread_rwlock_wrlock`, `pthread_rwlock_unlock`: shared readers/exclusive writer.
- `pthread_barrier_init`, `pthread_barrier_wait`: phase synchronization (where supported).
- POSIX `sem_wait`/`sem_post` (semaphore API): counting permits.

```c
pthread_mutex_lock(&m);
while (!ready) pthread_cond_wait(&cv,&m);
/* consume data */
pthread_mutex_unlock(&m);
```

Initialize before sharing, destroy after use, and check error returns in production.

**Reference:** TB, pp. 123–124.

---

## Q67. 8 Marks

### Question

Differentiate between blocking and non blocking message passing paradigm using buffered and non buffered approaches.

### Answer

| Mode | Buffered | Unbuffered/rendezvous |
|---|---|---|
| Blocking send | May return when copied into buffer; can wait if full | Typically waits for matching receiver/transfer |
| Blocking receive | Waits until matching message available | Waits for matching sender |
| Nonblocking send | Initiates send and returns request; buffer cannot be reused until completion | Initiates operation and returns; transfer may require matching receive |
| Nonblocking receive | Posts receive and returns; use data after completion | Posts receive before matching sender; wait/test later |

```text
Buffered:   Sender → Queue → Receiver
Unbuffered: Sender ⇄ rendezvous ⇄ Receiver
```

Blocking is simpler but can stall/deadlock if operations are ordered badly. Nonblocking enables computation–communication overlap but requires explicit completion checks. Buffered operation consumes memory; unbuffered requires coordination. Exact completion semantics depend on API/send mode.

**Reference:** TB, pp. 68–71.

---

## Q68. 8 Marks

### Question

Write a program of producer consumer using conditional variables.

### Answer

Single-slot producer–consumer using Pthreads condition variables. `full` is the predicate protected by `m`; one item transferred.

```c
#include <pthread.h>
#include <stdio.h>
int slot,full=0;
pthread_mutex_t m=PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cv=PTHREAD_COND_INITIALIZER;
void *producer(void *p) {
    pthread_mutex_lock(&m);
    while(full) pthread_cond_wait(&cv,&m);
    slot=42; full=1;
    pthread_cond_broadcast(&cv);
    pthread_mutex_unlock(&m); return NULL;
}
void *consumer(void *p) {
    pthread_mutex_lock(&m);
    while(!full) pthread_cond_wait(&cv,&m);
    printf("%d\n",slot); full=0;
    pthread_cond_broadcast(&cv);
    pthread_mutex_unlock(&m); return NULL;
}
int main(void) {
    pthread_t p,c;
    pthread_create(&p,NULL,producer,NULL);
    pthread_create(&c,NULL,consumer,NULL);
    pthread_join(p,NULL); pthread_join(c,NULL);
    pthread_cond_destroy(&cv); pthread_mutex_destroy(&m);
}
```

`pthread_cond_wait` releases and reacquires the mutex atomically with the wait; the loop protects against spurious wakeups. Compile with `-pthread`.

**Reference:** TB, pp. 66–68; 123–124; POSIX condition variable semantics (link above).

---

## Q69. 8 Marks

### Question

Describe briefly the non blocking message passing operations with diagram and examples.

### Answer

Nonblocking communication initiates send or receive and immediately returns a request/handle; completion is established later by wait/test. It allows useful computation while communication progresses.

```text
Sender:   Isend ── compute ── Wait ── reuse buffer
                \ transfer /
Receiver: Irecv ── compute ── Wait ── use data
```

Example (MPI-style pseudocode on matching processes):

```text
Rank 0: Isend(buf, rank1, tag, request)
        compute_independent_work()
        Wait(request)
Rank 1: Irecv(buf, rank0, tag, request)
        compute_independent_work()
        Wait(request); consume(buf)
```

Buffered sends may use temporary storage; rendezvous may wait for receiver in the background. Do not modify send buffers or access receive data before completion. Benefits: overlap, fewer ordering stalls; limitations: request management, buffer lifetime, progress implementation and potential deadlock if matching operations are absent.

**Reference:** TB, pp. 68–71.

---

## Q70. 8 Marks

### Question

What are read-write locks? Discuss about its role in controlling and synchronizing the threads.

### Answer

A **read-write lock** has shared read mode and exclusive write mode. Multiple readers may access an object concurrently when no writer holds the lock. A writer requires exclusive access, blocking readers and other writers until release.

```text
R1 ─┐
R2 ─┼→ shared read lock → read data
R3 ─┘
W1 ──→ exclusive write lock → update data
```

POSIX: `pthread_rwlock_rdlock(&rw)`, `pthread_rwlock_wrlock(&rw)`, `pthread_rwlock_unlock(&rw)`. Example: read-mostly dictionary/cache, with occasional updates. Benefits: more read concurrency than mutex; safe writers; drawbacks: additional overhead and possible starvation depending on implementation. All accesses must obey the same lock discipline.

**Reference:** TB, pp. 63–68; 123–124.

---

## Q71. 8 Marks

### Question

Apply the concept of read–write locks to show how multiple reader threads and a single writer thread can safely access shared data. Provide an example scenario.

### Answer

Example: shared inventory `stock` is frequently queried and occasionally updated. A read-write lock permits simultaneous reads but prevents observations of partially updated data.

```c
#include <pthread.h>
pthread_rwlock_t rw=PTHREAD_RWLOCK_INITIALIZER;
int stock=100;
int read_stock(void) {
    pthread_rwlock_rdlock(&rw);
    int s=stock;
    pthread_rwlock_unlock(&rw);
    return s;
}
void add_stock(int x) {
    pthread_rwlock_wrlock(&rw);
    stock+=x;
    pthread_rwlock_unlock(&rw);
}
```

```text
Phase 1: R1 + R2 + R3 read together; W waits
Phase 2: W updates exclusively; readers wait
Phase 3: readers may read updated stock
```

The lock ensures mutual exclusion between writes and other accesses, without serializing compatible readers. Reader/writer fairness depends on implementation; use a mutex for workloads where RW-lock overhead outweighs benefit.

**Reference:** TB, pp. 63–68; 123–124.

---

## Q72. 10 Marks

### Question

Explain the architectural differences between Win32/MFC threading and .NET managed threading in terms of creating threads, managing threads and thread priorities.

### Answer

| Aspect | Win32/MFC native threading | .NET managed threading |
|---|---|---|
| Architecture | OS thread handles; MFC `CWinThread` wrapper | CLR `System.Threading.Thread` object over runtime/OS services |
| Creation | `CreateThread`, CRT `_beginthreadex`; MFC `AfxBeginThread` | `new Thread(delegate); Start()` |
| Entry routine | Native function pointer and argument | Managed delegate/method |
| Management | Wait functions, handles, exit status; close handle | `Join`, managed state, cooperative cancellation |
| Priorities | `SetThreadPriority` relative to process priority class | `Thread.Priority` abstract levels; mapped to OS policy |
| Synchronization | Critical sections, events, mutexes, semaphores, Interlocked | `lock`/Monitor, Mutex, Semaphore, Interlocked, events |
| Pooling | Native thread-pool APIs | CLR `ThreadPool`/task abstractions |
| Memory/resources | Explicit resource management | Managed memory plus explicit disposal for unmanaged resources |

Both ultimately rely on the OS for scheduling, can run across cores, and require synchronization. MFC offers UI/worker abstractions. Priority is a scheduling hint, not a correctness mechanism; arbitrary suspend/abort is unsafe or obsolete in modern managed code.

**Reference:** TB, pp. 75–86; 107–120.

---

## Q73. 10 Marks

### Question

Explain how flow Control-based concepts, fences and synchronization barrier mechanisms help in managing thread coordination in multicore systems.

### Answer

**Flow-control synchronization** enforces dependencies in concurrent execution. A **fence** constrains memory operation ordering (depending on acquire/release/full semantics); it helps ensure published data is visible with matching synchronization, but does not itself lock a variable. A **barrier** waits for every participating thread to reach a logical point before any continue.

```text
T1: phase A ─── wait ─┐
T2: phase A ────────┼─ release → phase B
T3: phase A ── wait ─┘
```

For a parallel simulation each worker computes its partition, then a barrier ensures all results are ready for the next iteration. In producer–consumer communication, release/acquire ordering via an atomic flag can publish initialized data. Mutexes, conditions and message completion also establish ordering through their defined semantics. Fences address memory ordering; barriers address group progress and associated visibility; locks address exclusive access. Excessive fences stall optimization; imbalanced tasks increase barrier waits. Use library primitives, sufficient task granularity and consistent participation.

**Reference:** TB, pp. 71–73.

---

## Q74. 10 Marks

### Question

Explain the advantages of threaded programming models in improving program performance and responsiveness.

### Answer

Threaded models improve performance and responsiveness through:
- **Parallel execution:** independent computations run on multiple cores; ideal speedup bounded by Amdahl's law.
- **Responsiveness:** separate UI thread from long-running computations or network I/O.
- **Latency hiding:** while a thread blocks on I/O, another can execute.
- **Economy:** threads share process resources and address space, generally reducing creation/communication overhead relative to separate processes.
- **Throughput:** servers serve multiple requests concurrently; thread pools reuse workers and bound resource usage.
- **Scalability:** data decomposition and balanced tasks exploit available cores.
- **Modularity:** independent activities can be structured as workers or pipelines.

Example: UI stays responsive while a worker processes an image, using data-parallel workers for tiles. Limitations: races, deadlocks, synchronization overhead, serial bottlenecks, oversubscription and memory contention. Use appropriate pool size, short critical sections, locality and profiling to realize benefits.

**Reference:** TB, pp. 22–24; 32; 37–44; 112–117.

---
