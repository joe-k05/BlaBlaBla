# Multicore Architecture and Programming (23CI71) — Model Answers

All 125 questions in the supplied question bank, with original wording and marks. These are model answers, not an official marking scheme.

**Reference convention:** TB = Shameem Akhter and Jason Roberts, *Multi-Core Programming*, Intel Press (2006), supplied in the ZIP archive. Page numbers refer to printed textbook pages, not PDF viewer indices. References indicate the conceptual sections; original illustrative code and modern API clarifications are not claimed to be verbatim textbook content. Modern OpenMP tasking and threadprivate semantics are supplementary; see the [OpenMP specification](https://www.openmp.org/specifications/), [taskwait](https://www.openmp.org/spec-html/5.1/openmpsu103.html) and [threadprivate](https://www.openmp.org/spec-html/5.2/openmpse24.html). For POSIX barriers/condition variables see [pthread_barrier_wait](https://www.man7.org/linux/man-pages/man3/pthread_barrier_wait.3p.html) and [pthread_cond_wait](https://www.man7.org/linux/man-pages/man3/pthread_cond_wait.3.html). Programs are compact examination examples; error handling for system-call failures is abbreviated where appropriate.

# UNIT 4 — OpenMP: A Portable Solution for Threading

## Q75. 4 Marks

### Question

Explain the barrier and nowait clauses of OpenMP Standards.

### Answer

- `#pragma omp barrier`: all threads in the team must reach the barrier before continuing; it is a standalone directive.
- `nowait`: clause on supported work-sharing constructs that removes their implicit end barrier.

```c
#pragma omp parallel
{
    #pragma omp for nowait
    for(int i=0;i<n;i++) a[i]=i;
    #pragma omp barrier
    /* all a[] entries are now ready */
}
```

Use `nowait` only when later work has no unsatisfied dependency (or a suitable synchronization point exists). It reduces waiting overhead.

**Reference:** TB, pp. 152–154.

---

## Q76. 5 Marks

### Question

List and explain any five data scoping attribute clauses.

### Answer

| Clause | Purpose |
|---|---|
| `shared(x)` | All threads refer to same original variable |
| `private(x)` | Separate uninitialized copy for each relevant task/thread (for ordinary scalar) |
| `firstprivate(x)` | Private copy initialized from original value |
| `lastprivate(x)` | Copies value from logically last iteration/section back to original |
| `default(none)` | Requires explicit data-sharing specification for variables without predetermined attributes |

Example: `#pragma omp parallel for shared(a,n) private(tmp) firstprivate(k)`.

**Reference:** TB, pp. 141–143; 155–157.

---

## Q77. 6 Marks

### Question

Discuss the clauses provided by OpenMP Standards to accomplish data copy-in and copy-out operations.

### Answer

OpenMP supports these data transfer clauses:
- `firstprivate(x)`: each private copy receives initial value from original variable.
- `lastprivate(x)`: copies the value from the logically last iteration/section to the original after the construct.
- `copyin(x)`: copies the primary thread's `threadprivate` value to other threads at start of a parallel region.
- `copyprivate(x)`: on `single`, broadcasts private/threadprivate value from the executing thread to others at the implicit barrier; cannot combine with `nowait`.

```c
int k=2,last;
#pragma omp parallel for firstprivate(k) lastprivate(last)
for(int i=0;i<4;i++) last=k+i;
/* last == 5 */
```

`firstprivate` is copy-in initialization; `lastprivate` is copy-out. These do not imply arbitrary shared writes are safe.

**Reference:** TB, pp. 155–157.

---

## Q78. 6 Marks

### Question

Demonstrate OpenMP library functions.

### Answer

OpenMP runtime functions are declared in `<omp.h>`.

| Function | Purpose |
|---|---|
| `omp_set_num_threads(n)` | Sets requested team size for subsequent regions |
| `omp_get_num_threads()` | Size of current team |
| `omp_get_thread_num()` | Current thread ID (0 to team size−1) |
| `omp_get_num_procs()` | Available processors |
| `omp_get_max_threads()` | Upper bound on default next team size |
| `omp_get_wtime()` | Wall-clock timestamp in seconds |

```c
omp_set_num_threads(4);
#pragma omp parallel
{
    printf("%d/%d\n",omp_get_thread_num(),omp_get_num_threads());
}
```

Actual team size may differ from request. Include `<stdio.h>` and compile with OpenMP support.

**Reference:** TB, pp. 162–163.

---

## Q79. 6 Marks

### Question

Illustrate the challenges involved in threading a interleaving single- thread and multithread execution.

### Answer

OpenMP follows a **fork–join** model. A serial thread encounters `parallel`, a team executes work, then joins. Frequently alternating serial and parallel regions introduces creation/scheduling and synchronization overhead. Shared data must be visible at phase boundaries; serial work must not accidentally execute on every thread.

Use one enclosing parallel region to amortize overhead:

```c
#pragma omp parallel
{
    #pragma omp for
    for(int i=0;i<n;i++) a[i]=i;
    #pragma omp single
    { prepare_next_phase(); }
    #pragma omp for
    for(int i=0;i<n;i++) b[i]=a[i]*2;
}
```

`single` executes on one thread and has an implicit barrier by default. `master` (historical terminology) runs only on primary thread without an implicit barrier. Use `nowait` only when safe, maintain data scoping, and balance work.

**Reference:** TB, pp. 149–157.

---

## Q80. 6 Marks

### Question

List and explain the environment variable functions in OpenMP.

### Answer

The question says “functions”; the following are OpenMP environment **variables**, which configure the runtime before execution.

| Variable | Purpose |
|---|---|
| `OMP_NUM_THREADS` | Requested default team size |
| `OMP_DYNAMIC` | Allows dynamic adjustment of team size |
| `OMP_SCHEDULE` | Schedule and chunk for `schedule(runtime)` |
| `OMP_NESTED` | Historical switch for nested parallelism (deprecated in modern OpenMP; use `OMP_MAX_ACTIVE_LEVELS`) |
| `OMP_MAX_ACTIVE_LEVELS` | Maximum nested active parallel levels |
| `OMP_PROC_BIND` | Controls thread binding (modern OpenMP) |

Example: `export OMP_NUM_THREADS=4; export OMP_SCHEDULE=dynamic,4`. Runtime functions such as `omp_set_num_threads` may override corresponding settings. Modern additions are supplementary to the 2006 textbook.

**Reference:** TB, pp. 163–164.

---

## Q81. 6 Marks

### Question

Explain data handling in openMP in detail.

### Answer

OpenMP uses shared-memory data scoping:
- `shared`: common storage; synchronize conflicting accesses.
- `private`: independent copy; ordinary scalar values initially undefined.
- `firstprivate`: private copy initialized from original.
- `lastprivate`: copies logically last iteration/section result back.
- `reduction(+:sum)`: private partial values combined at end.
- `threadprivate`: per-thread copy of eligible static/global data; `copyin` initializes team copies from primary thread.
- `default(none)` forces explicit scoping where required.

```c
int sum=0;
#pragma omp parallel for reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```

Loop iteration variable is private by rule. Protect shared updates using `atomic`, `critical` or locks. Avoid races and false sharing.

**Reference:** TB, pp. 141–143; 147–149; 155–159.

---

## Q82. 6 Marks

### Question

With syntax explain the barrier and critical directives.

### Answer

**Barrier:** waits for all participating threads before the next phase.

```c
#pragma omp parallel
{
    #pragma omp for nowait
    for(int i=0;i<n;i++) a[i]=i;
    #pragma omp barrier
    /* a[] ready for all threads */
}
```

**Critical:** permits only one thread at a time to execute a named or unnamed critical region of the same name.

```c
#pragma omp parallel for
for(int i=0;i<n;i++) {
    #pragma omp critical(update)
    { sum+=a[i]; }
}
```

Barrier coordinates a whole team, critical protects a shared resource. Excessive use introduces waits/serialization. A reduction is usually better for summation.

**Reference:** TB, pp. 152–154; 157–160.

---

## Q83. 6 Marks

### Question

With syntax explain the structure of openMp. Explain with examples.

### Answer

OpenMP is a portable shared-memory threading API for C/C++/Fortran. C/C++ syntax: `#pragma omp directive [clause ...]`, followed by the relevant structured block/loop (unless standalone directive).

```c
#include <omp.h>
#include <stdio.h>
int main(void) {
    int sum=0;
    #pragma omp parallel for num_threads(4) reduction(+:sum)
    for(int i=1;i<=10;i++) sum+=i;
    printf("%d\n",sum); /* 55 */
}
```

The primary thread forks a team; `for` distributes iterations, `reduction` combines private sums, and the implicit join completes the region. Other constructs include `parallel`, `sections`, `single`, `critical`, `barrier`. Compile with `gcc -fopenmp file.c -o app`.

**Reference:** TB, pp. 135–137; 141–152.

---

## Q84. 6 Marks

### Question

List and explain synchronization directives in OpenMP.

### Answer

| Synchronization construct | Function |
|---|---|
| `barrier` | All team threads wait at a phase boundary |
| `critical` | Mutual exclusion for a structured block |
| `atomic` | Atomic access/update of supported memory operation |
| `ordered` | Orders specified region of loop iterations |
| `flush` | Specified memory-consistency/ordering effects |
| Locks (`omp_set_lock`, `omp_unset_lock`) | Explicit mutual exclusion through runtime |
| Implicit barrier | At end of parallel and most work-sharing constructs unless allowed `nowait` |

Example: `#pragma omp atomic update` followed by `count++;`. `nowait` removes an eligible implicit barrier; `single` controls one-thread execution but is not a general lock. Prefer reduction for associative accumulation.

**Reference:** TB, pp. 152–160; 162–163.

---

## Q85. 6 Marks

### Question

Summarize the essential syntax rules, structure, and commonly used clauses of OpenMP. Support your explanation with example code.

### Answer

Syntax: `#pragma omp directive clause(...)` in C/C++; directives apply to the next associated block or canonical loop. Examples: `parallel` creates a team, `for` distributes iterations, `sections` distributes different blocks; `single` runs one block on one team member. Clauses include `num_threads`, `shared`, `private`, `firstprivate`, `lastprivate`, `schedule`, `reduction`, `nowait` (where valid).

```c
#include <omp.h>
#include <stdio.h>
int main(void) {
    int sum=0;
    #pragma omp parallel for default(none) reduction(+:sum) schedule(static)
    for(int i=1;i<=10;i++) sum+=i;
    printf("%d\n",sum);
}
```

Compile with `-fopenmp`. Structured blocks must obey OpenMP control-flow rules; a work-sharing `for` uses a canonical loop and normally ends with an implicit barrier. Runtime calls use `<omp.h>`.

**Reference:** TB, pp. 135–164.

---

## Q86. 6 Marks

### Question

Explain the shared memory programming model used in OpenMP and describe how threads operate within this model.

### Answer

OpenMP uses a **shared-memory fork–join model**.

```text
Primary thread ── fork ─┬─ T0
                       ├─ T1 → shared address space
                       ├─ T2    (each has private stack/data)
                       └─ T3
                    join → serial thread
```

On `parallel`, a team executes the region. Work-sharing constructs divide loops or sections. Shared variables refer to common storage; private variables are separate. Threads communicate through memory; locks, atomics, reductions and barriers coordinate accesses. At end of the region, threads synchronize and the primary thread resumes. Benefits: incremental parallelization and portability; limitations: races, contention, load imbalance and shared-memory scaling.

**Reference:** TB, pp. 135–137; 141–143.

---

## Q87. 6 Marks

### Question

Describe the different scheduling strategies provided by OpenMP, including static, dynamic, and guided scheduling.

### Answer

| Schedule | Assignment | Best use |
|---|---|---|
| `static[,c]` | Chunks assigned in advance (specified chunks round-robin) | Uniform iterations, locality, low overhead |
| `dynamic[,c]` | Threads request next available chunk after completion | Irregular iteration costs, higher scheduling overhead |
| `guided[,c]` | Initially larger chunks, decrease toward minimum chunk size | Uneven work with lower scheduling overhead than small dynamic chunks |

Example: `#pragma omp parallel for schedule(dynamic,4)` distributes four-iteration chunks on demand. Choose based on load balance, chunk size, cache locality and profiling; scheduling cannot fix loop-carried dependencies.

**Reference:** TB, pp. 143–147.

---

## Q88. 6 Marks

### Question

Implement the Merge Sort algorithm using OpenMP to achieve parallel sorting.

### Answer

Parallel merge sort (modern standard OpenMP tasks, supplementary to historical task-queuing section). `merge` combines sorted halves using a temporary array.

```c
#include <omp.h>
#include <stdlib.h>
void merge(int *a,int l,int m,int r) {
    int *t=malloc((r-l)*sizeof *t);
    int i=l,j=m,k=0;
    while(i<m && j<r) t[k++]=(a[i]<=a[j])?a[i++]:a[j++];
    while(i<m) t[k++]=a[i++];
    while(j<r) t[k++]=a[j++];
    for(i=l;i<r;i++) a[i]=t[i-l];
    free(t);
}
void sort(int *a,int l,int r) {
    if(r-l<2) return;
    int m=l+(r-l)/2;
    #pragma omp task firstprivate(a,l,m) if(r-l>1024)
    sort(a,l,m);
    #pragma omp task firstprivate(a,m,r) if(r-l>1024)
    sort(a,m,r);
    #pragma omp taskwait
    merge(a,l,m,r);
}
void parallel_sort(int *a,int n) {
    #pragma omp parallel
    {
        #pragma omp single
        sort(a,0,n);
    }
}
```

Halves are disjoint; `taskwait` completes both before merging. Work $O(n\log n)$; temporary array space $O(n)$ across concurrent merges (excluding task metadata). Assumes successful allocation. Compile with `-fopenmp`.

**Reference:** TB, pp. 43; 160–162; modern OpenMP tasking (specification link above).

---

## Q89. 6 Marks

### Question

Explain the concept of loop carried dependency. Why do such dependencies limit parallelization in OpenMP loops?

### Answer

A **loop-carried dependence** occurs when an iteration reads or writes a location also used by another iteration and correctness depends on their order.

```c
for(int i=1;i<n;i++) a[i]=a[i-1]+b[i];
```

Iteration i needs the updated result from i−1 (true/RAW dependence). Arbitrary `parallel for` may read stale data and create a race. Other hazards are WAR (anti-dependence) and WAW (output dependence). Independent loops such as `a[i]=b[i]+c[i]` can be distributed safely. Remedies: privatization/renaming for false dependencies, reductions for accumulations, algorithm restructuring (e.g. parallel prefix scan) or explicit dependency synchronization. A schedule alone cannot eliminate dependencies.

**Reference:** TB, pp. 137–141.

---

## Q90. 6 Marks

### Question

Define tasking in OpenMP. Explain how #pragma omp task and #pragma omp taskwait are used to express irregular parallelism.

### Answer

**Tasking** expresses work whose quantity or structure may be determined dynamically, e.g., recursion or tree traversal. Standard OpenMP `task` creates an explicit task that may execute immediately or later on a team thread. `taskwait` (without dependence clauses) waits for child tasks generated by the encountering task before it continues.

```c
#pragma omp parallel
{
    #pragma omp single
    {
        #pragma omp task
        process_left();
        #pragma omp task
        process_right();
        #pragma omp taskwait
        combine();
    }
}
```

The single region prevents duplicate task creation. Use appropriate data scope and dependencies. Tasking enables dynamic load balancing for irregular workloads; fine tasks increase overhead. This is standard OpenMP (introduced in 3.0), distinct from the textbook's older Intel extension.

**Reference:** TB, pp. 160–162; modern OpenMP tasking (specification link above).

---

## Q91. 6 Marks

### Question

Explain the role of OpenMP pragmas and directives in shared-memory programming. Describe how the compiler interprets these directives during parallel execution.

### Answer

OpenMP pragmas give the compiler instructions to generate shared-memory parallel execution while retaining sequential source structure. A supporting compiler translates `parallel` into runtime team management; work-sharing directives partition iterations/sections; data clauses establish shared/private storage; reduction and synchronization constructs generate safe combination/coordination.

```c
#pragma omp parallel for schedule(static) reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```

The runtime creates/reuses a team, distributes iterations, maintains partial sums and combines them before the implicit join. `#pragma omp critical` and `atomic` protect shared updates. Enable OpenMP with `-fopenmp`; unsupported/disabled pragmas generally do not introduce parallel execution, although runtime calls require linkage. Correctness remains the programmer's responsibility.

**Reference:** TB, pp. 135–137; 141–149; 164–165.

---

## Q92. 6 Marks

### Question

Discuss the producer–consumer problem in shared-memory systems. Explain how OpenMP synchronization constructs like #pragma omp critical or omp_lock_t can be used to manage this problem.

### Answer

A producer places items into a shared buffer; a consumer removes them. Correctness requires mutual exclusion, avoiding overflow/underflow and safe publication. A `critical` region or `omp_lock_t` protects queue state and item access. Never wait for space/data while holding the lock needed by the other thread.

```c
/* producer: retry until space available */
#pragma omp critical(queue)
{ if(!full) { slot=42; full=1; produced=1; } }
/* consumer: retry until data available */
#pragma omp critical(queue)
{ if(full) { item=slot; full=0; consumed=1; } }
```

`produced`/`consumed` are worker-local flags; `slot/full` shared and accessed only inside the same named critical section. In a two-worker design, repeat each attempt outside the protected block until successful; initialize `full=0`. Alternatively initialize a lock, acquire around check/update, release and retry, destroy after join. Busy waiting is inefficient; condition variables suit blocking queues where available.

**Reference:** TB, pp. 66–68; 157–163.

---

## Q93. 6 Marks

### Question

Discuss the data scoping mechanisms in OpenMP, including the use of shared, private, firstprivate, and lastprivate clauses. Provide an example to illustrate how these clauses control data access and storage across threads in a parallel region.

### Answer

Data scoping controls which storage each thread accesses.
- `shared(a)`: common array; avoid conflicting writes.
- `private(t)`: each thread has separate scalar storage without original initialization.
- `firstprivate(k)`: private copy initialized to original value.
- `lastprivate(last)`: copies value from sequentially last iteration back to original.

```c
int k=10,t,last,a[4];
#pragma omp parallel for shared(a) private(t) firstprivate(k) lastprivate(last)
for(int i=0;i<4;i++) {
    t=k+i; a[i]=t; last=t;
}
/* a = {10,11,12,13}; last = 13 */
```

Each iteration writes a distinct element. `lastprivate` uses logical iteration order, not the thread finishing last; `t` outside the loop is not updated by its private copies.

**Reference:** TB, pp. 141–143; 155–157.

---

## Q94. 7 Marks

### Question

Write a OpenMP program to calculate PI using Monte Carlo method?

### Answer

Monte Carlo method: generate points uniformly in the unit square; estimate π from fraction within a quarter circle. $\pi\approx4M/N$, where M is the number satisfying $x^2+y^2\le1$.

```c
#include <stdio.h>
#include <stdint.h>
#include <omp.h>
/* independent per-thread PRNG state; simple illustrative generator */
static double uniform(uint64_t *s) {
    *s=*s*6364136223846793005ULL+1442695040888963407ULL;
    return (*s >> 11)*0x1.0p-53;
}
int main(void) {
    long long n=1000000,inside=0;
    #pragma omp parallel reduction(+:inside)
    {
        uint64_t s=1234567ULL+1009ULL*omp_get_thread_num();
        #pragma omp for
        for(long long i=0;i<n;i++) {
            double x=uniform(&s),y=uniform(&s);
            if(x*x+y*y<=1.0) inside++;
        }
    }
    printf("pi = %.6f\n",4.0*inside/n);
}
```

Reduction avoids races and thread-local PRNG state avoids a shared generator. Output is an estimate; for high-quality simulation prefer a validated parallel RNG. Compile with `-fopenmp`.

**Reference:** TB, pp. 147–149; 162–163.

---

## Q95. 8 Marks

### Question

Write an OpenMP program to illustrate mutual exclusion using locks for the producer-consumer problem.

### Answer

Single-slot producer–consumer using an OpenMP lock. Two workers are requested; the code provides a serial fallback if only one is available. Each worker accesses shared state only under the lock.

```c
#include <stdio.h>
#include <omp.h>
int main(void) {
    int slot=0,full=0,item=0;
    omp_lock_t lock;
    omp_init_lock(&lock);
    #pragma omp parallel num_threads(2) shared(lock,slot,full,item)
    {
        if(omp_get_num_threads()==1) { slot=42; item=slot; }
        else if(omp_get_thread_num()==0) {
            omp_set_lock(&lock);
            slot=42; full=1;
            omp_unset_lock(&lock);
        } else {
            int done=0;
            while(!done) {
                omp_set_lock(&lock);
                if(full) { item=slot; full=0; done=1; }
                omp_unset_lock(&lock);
            }
        }
    }
    omp_destroy_lock(&lock);
    printf("%d\n",item);
}
```

Initialize the lock before sharing, release between unsuccessful attempts, and destroy after join. This is a one-item demonstration; polling has overhead. Compile with `-fopenmp`.

**Reference:** TB, pp. 157–163.

---

## Q96. 8 Marks

### Question

Explain the OpenMP programming model with reference to major directives such as parallel, for, sections, reduction, and critical.

### Answer

OpenMP is a shared-memory fork–join programming model. Its directives include:

| Directive/clause | Function | Example |
|---|---|---|
| `parallel` | Creates a team | `#pragma omp parallel` |
| `for` | Distributes loop iterations among team | `#pragma omp for` |
| `sections` | Distributes distinct blocks | `#pragma omp sections` with `section` blocks |
| `reduction` | Combines private partial results | `reduction(+:sum)` |
| `critical` | Executes protected block by one thread at a time | `#pragma omp critical` |

```c
int sum=0;
#pragma omp parallel for reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```

`parallel for` combines team creation and loop work-sharing. Private data isolate worker state; shared data allow communication. Implicit barriers synchronize completion; use `nowait` on supported work-sharing constructs when dependencies permit. Compile with OpenMP support.

**Reference:** TB, pp. 135–137; 147–160.

---

## Q97. 8 Marks

### Question

Discuss the challenges of synchronization and race conditions in shared memory environments. Explain how OpenMP provides mechanisms to resolve these issues.

### Answer

A data race occurs when concurrent conflicting accesses target the same location, at least one is a write, and they lack required synchronization. Example: `sum+=a[i]` by multiple threads may lose updates. Synchronization also introduces overhead, contention, deadlocks from inconsistent lock ordering and barrier waiting.

OpenMP remedies:
- `private/firstprivate`: isolate temporaries.
- `reduction(+:sum)`: private partial results, combined safely.
- `atomic`: supported single-location access/update.
- `critical`: protect multi-statement invariants.
- `barrier`: finish one phase before another; `ordered` for specified loop ordering.
- Runtime locks: explicit mutual exclusion, consistent acquisition order.

```c
#pragma omp parallel for reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```

Avoid unsafe `nowait`, unnecessary sharing, coarse locks and false sharing. Synchronization must match dependencies; simply adding threads does not guarantee speedup.

**Reference:** TB, pp. 140–143; 147–160.

---

## Q98. 8 Marks

### Question

Write an OpenMP code fragment using #pragma omp parallel for to parallelize a simple matrix addition program. Explain how threads are created and scheduled.

### Answer

For matrices of r rows and c columns (C99 variable-length arrays):

```c
void add(int r,int c,const double A[r][c],
         const double B[r][c],double C[r][c]) {
    #pragma omp parallel for schedule(static)
    for(int i=0;i<r;i++) {
        for(int j=0;j<c;j++) C[i][j]=A[i][j]+B[i][j];
    }
}
```

The runtime creates or reuses a team when encountering `parallel for`. Static scheduling partitions the outer loop's rows among threads; i is predetermined private and j is block-local. A, B and C are shared, but each iteration writes disjoint C elements (assume nonoverlapping arrays). No lock is necessary. The implicit barrier/join ensures completion before return. Work $O(rc)$; ideal compute time $O(rc/P)$ for P balanced threads, plus overhead. Contiguous row assignment improves locality.

**Reference:** TB, pp. 135–143.

---

## Q99. 8 Marks

### Question

Develop a program using the reduction clause in OpenMP to compute the sum of an array. Explain how reduction avoids data races in parallel regions.

### Answer

```c
#include <stdio.h>
#include <omp.h>
int main(void) {
    int a[]={1,2,3,4,5};
    int n=sizeof a/sizeof a[0];
    long long sum=0;
    #pragma omp parallel for reduction(+:sum)
    for(int i=0;i<n;i++) sum+=a[i];
    printf("Sum = %lld\n",sum); /* 15 */
}
```

`reduction(+:sum)` gives each implicit task a private sum initialized to the addition identity 0. Iterations accumulate locally; OpenMP combines the private values and original value at region completion. This eliminates concurrent updates to one shared sum. The combination order may vary; floating-point reductions can differ slightly due to rounding. Reduction is typically more efficient than locking each addition. Compile with `-fopenmp`.

**Reference:** TB, pp. 147–149.

---

## Q100. 8 Marks

### Question

How can OpenMP's threadprivate directive be utilized to ensure thread- specific storage for variables in parallel regions? Develop and explain an OpenMP program demonstrating the use of threadprivate for maintaining thread-local data.

### Answer

`threadprivate` gives each OpenMP thread a distinct instance of eligible global/static variables. `copyin` can initialize workers' instances from the primary thread's value at region entry.

```c
#include <stdio.h>
#include <omp.h>
static int local_count;
#pragma omp threadprivate(local_count)
int main(void) {
    local_count=10;
    #pragma omp parallel num_threads(4) copyin(local_count)
    {
        local_count+=omp_get_thread_num();
        #pragma omp critical
        printf("T%d: %d\n",omp_get_thread_num(),local_count);
    }
}
```

If four threads are used, values are 10, 11, 12, 13 (order unspecified). No race occurs on the separate `local_count` instances; critical only serializes output. Unlike block private storage, threadprivate is associated with the thread, but persistence across parallel regions depends on OpenMP conditions. Compile with `-fopenmp`.

**Reference:** TB, pp. 155–157; modern OpenMP threadprivate (specification link above).

---

## Q101. 10 Marks

### Question

Explain how the OpenMP standard provides different clauses to support various program parallelization schemes.

### Answer

OpenMP clauses customize parallelization and data handling:

| Category | Clauses | Purpose |
|---|---|---|
| Team control | `num_threads(n)`, `if(expr)` | Requested team size/conditional parallel execution |
| Data scope | `shared`, `private`, `default(none)` | Common versus individual storage |
| Data transfer | `firstprivate`, `lastprivate`, `copyin`, `copyprivate` | Initialize/copy back/broadcast data as defined by construct |
| Loop work sharing | `schedule(static/dynamic/guided/runtime)` | Partition iterations and balance work |
| Combining results | `reduction(op:var)` | Safely combines partial values |
| Synchronization | `nowait`, `ordered` (where allowed) | Remove eligible implicit barrier or enable ordered loop region |

```c
#pragma omp parallel for num_threads(4) schedule(dynamic,8) reduction(+:total)
for(int i=0;i<n;i++) total+=compute(i);
```

Task/function decomposition uses `sections`, while data decomposition uses `for`; these are directives, not clauses. `single`, `critical`, `atomic` and `barrier` coordinate execution. Clauses must be legal on the associated construct and respect dependencies. Choose scheduling and granularity by profiling; use reduction or private data instead of contended updates.

**Reference:** TB, pp. 135–160.

---

## Q102. 10 Marks

### Question

Describe the four schedule schemes in OpenMP.

### Answer

The textbook's four OpenMP scheduling schemes are:

| Scheme | Allocation | Advantages / limitations |
|---|---|---|
| `static[,c]` | Preassigned chunks; specified chunks round-robin | Low overhead, locality; imbalance with variable work |
| `dynamic[,c]` | Next chunk assigned when worker finishes | Good balance, more runtime overhead |
| `guided[,c]` | Decreasing chunk sizes down to specified minimum | Balance with fewer scheduling operations; uneven initial chunks possible |
| `runtime` | Kind/chunk determined from runtime setting (`OMP_SCHEDULE` or `omp_set_schedule`) | Tune without recompiling; must configure runtime |

```c
#pragma omp parallel for schedule(static,4)
for(int i=0;i<n;i++) process(i);
```

For 16 iterations, four threads and static chunk 4, each gets four consecutive iterations. Dynamic suits irregular tasks, guided reduces request overhead; runtime supports experiments. Modern OpenMP additionally supports `auto` (implementation chooses); not one of the four textbook schemes. Correctness must not depend on a specific schedule.

**Reference:** TB, pp. 143–147.

---

## Q103. 10 Marks

### Question

Illustrate with an example how effective load balancing and optimal performance can be achieved using OpenMP for a multithreaded application.

### Answer

Load balancing means distributing useful work so threads finish at approximately the same time. Unequal task costs cause idle cores at barriers. For an irregular workload, use dynamic/guided scheduling:

```c
double t0=omp_get_wtime();
#pragma omp parallel for schedule(dynamic,8)
for(int i=0;i<n;i++) result[i]=expensive_work(i);
double elapsed=omp_get_wtime()-t0;
```

Independent iterations are assigned in chunks; when a worker finishes it requests another. A chunk of 8 is illustrative and should be tuned. Uniform workloads often benefit from static scheduling for low overhead/locality. Additional techniques: use sufficiently coarse tasks, avoid repeatedly creating parallel regions, minimize shared writes/false sharing, use reductions, align data access, and avoid oversubscription. Measure serial time $T_1$, parallel time $T_P$, speedup $T_1/T_P$ and efficiency $S/P$. Compare schedules and chunk sizes on representative data; optimal performance is hardware/workload-dependent.

**Reference:** TB, pp. 143–152; 167–169.

---

## Q104. 10 Marks

### Question

List all challenges in threading a loop and explain any three.

### Answer

Challenges in threading a loop: loop-carried dependence, data-race conditions, shared/private data management, scheduling and partitioning/load imbalance, effective reductions, thread creation/synchronization overhead, memory locality and false sharing.

Explain any three:
1. **Loop-carried dependence:** `a[i]=a[i-1]+1` requires preceding iteration; naive parallelization is invalid. Restructure using an appropriate parallel algorithm or retain serial execution.
2. **Data race:** parallel `sum+=a[i]` conflicts on shared sum. Use `reduction(+:sum)` or suitable atomics.
3. **Scheduling/load balance:** equal iteration counts need not mean equal execution time; `schedule(static)` suits uniform costs, `dynamic`/`guided` suits irregular costs. Tune chunk size to balance overhead and idle time.

Other challenges are reduced using `private` temporaries, one enclosing region and contiguous partitions. Validate correctness before benchmarking.

**Reference:** TB, pp. 137–152.

---

## Q105. 10 Marks

### Question

With a diagram, explain Intel task queing execution model.

### Answer

**Intel taskqueuing extension** (historical, nonstandard syntax in the prescribed textbook) supports work not known in advance, such as dynamic tree search, recursion and linked-list traversal.

```text
              parallel taskq → create thread team
                          |
             selected producer thread Tk
                          |
                  enqueue task units
                          v
                      Work queue
                   /      |      \
                 T1      T2     ... TN
               dequeue/execute tasks
                          |
             all queued work finished → join
```

- `#pragma intel omp parallel taskq`: creates team and task-queue environment.
- One selected thread executes control structure and encounters tasks, enqueuing work units; other threads dequeue and execute them.
- `#pragma intel omp task`: identifies work unit for potential execution by another thread.
- `captureprivate(p)`: captures a private copy of variable value when task is enqueued.
- Queue is disbanded after the taskq block ends and queued work completes.

Example: a producer traverses a linked list, captures each node pointer in a task; workers independently process nodes. This supports irregular work and dynamic balance. Historical Intel extension is distinct from modern `#pragma omp task` and is not portable standard OpenMP syntax.

**Reference:** TB, pp. 160–162.

---

## Q106. 10 Marks

### Question

Describe the effective use of reductions with an example program.

### Answer

A reduction combines multiple private results into a single value using an operator such as `+`, `*`, `min` or `max` (where supported). Direct shared accumulation can cause races and lock contention.

```c
#include <stdio.h>
#include <omp.h>
int main(void) {
    double a[]={2,4,6,8,10},sum=0;
    #pragma omp parallel for reduction(+:sum)
    for(int i=0;i<5;i++) sum+=a[i];
    printf("Sum = %.1f\n",sum); /* 30.0 */
}
```

```text
T0 → partial s0 ─┐
T1 → partial s1 ─┼→ combine with initial sum → final sum
T2 → partial s2 ─┘
```

For addition each private copy begins at zero. Threads update their own copy; OpenMP combines at completion according to the operator. This avoids per-iteration synchronization and generally improves scalability. Use a valid reduction operator/type and access the result only after synchronization; floating-point addition is not exactly associative, so order may affect rounding. Work remains $O(n)$.

**Reference:** TB, pp. 147–149.

---

## Q107. 10 Marks

### Question

Illustrate the significance of environment variables in OpenMP and how are they used.

### Answer

Environment variables set runtime defaults externally, enabling tuning without source changes.

| Variable | Significance |
|---|---|
| `OMP_NUM_THREADS` | Requested team size |
| `OMP_DYNAMIC` | Dynamic team-size adjustment |
| `OMP_SCHEDULE` | Schedule/chunk for `schedule(runtime)` |
| `OMP_NESTED` | Historical nested-parallelism switch; modern replacement `OMP_MAX_ACTIVE_LEVELS` |
| `OMP_MAX_ACTIVE_LEVELS` | Maximum active nesting depth (modern) |
| `OMP_PROC_BIND`, `OMP_PLACES` | Thread binding and placement (modern) |
| `OMP_STACKSIZE` | Stack size for runtime-created threads (modern) |

```sh
export OMP_NUM_THREADS=4
export OMP_DYNAMIC=FALSE
export OMP_SCHEDULE=guided,8
./app
```

Program: `#pragma omp parallel for schedule(runtime)` uses the configured schedule. Runtime calls and directive clauses can override relevant defaults. Actual team size depends on runtime limits/resources. Compare settings using elapsed time, speedup and correctness. Modern variables supplement the older textbook list.

**Reference:** TB, pp. 163–164.

---

## Q108. 10 Marks

### Question

Evaluate the accuracy and performance of an OpenMP-based Monte Carlo π computation as the number of threads increases.

### Answer

For N uniformly sampled independent points, M fall inside the quarter circle, $\hat\pi=4M/N$. With ideal independent random samples, $p=\pi/4$ and

$$
\operatorname{SE}(\hat\pi)=4\sqrt{p(1-p)/N}\approx1.642/\sqrt N.
$$


For fixed N, increasing thread count does **not** inherently improve statistical accuracy; accuracy primarily depends on sample size and RNG quality. For $N=10^6$, ideal standard error ≈0.00164. Independent or validated partitioned random streams and reduction avoid shared-state races. Reusing seeds or low-quality correlated streams can harm accuracy.

Performance: measure $T_P$ using `omp_get_wtime()`, speedup $S_P=T_1/T_P$ and efficiency $E_P=S_P/P$. Ideal compute time decreases approximately as N/P; runtime startup, reduction, scheduling and resource contention limit gains. With fixed samples per thread, total N rises with P and ideal statistical error decreases as $1/\sqrt P$. Compare repeated runs at 1, 2, 4, 8 threads using a fixed workload and report error and time separately. No measured runtime or accuracy results were provided; actual speedup cannot be quantified.

**Reference:** TB, pp. 147–149; 162–169; supplementary binomial sampling calculation.

---

## Q109. 10 Marks

### Question

Write a parallel program to find the sum of n numbers using openMP pragmas.

### Answer

```c
#include <stdio.h>
#include <omp.h>
int main(void) {
    int n;
    if(scanf("%d",&n)!=1 || n<0) return 1;
    long long sum=0;
    #pragma omp parallel for reduction(+:sum) schedule(static)
    for(long long i=1;i<=n;i++) sum+=i;
    printf("Sum = %lld\n",sum);
}
```

Reads positive/zero n and computes sum of integers 1 to n. For n=10, output 55; check by $n(n+1)/2$. If the question means n arbitrary input numbers, use this alternative after reading n:

```c
/* assume a has n allocated elements */
for(int i=0;i<n;i++) scanf("%d",&a[i]);
sum=0;
#pragma omp parallel for reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```

`parallel for` distributes independent iterations, reduction creates private sums and combines them after completion, avoiding races. Work $O(n)$, ideal compute time $O(n/P)$ plus overhead. Compile `gcc sum.c -fopenmp -o sum`.

**Reference:** TB, pp. 147–149.

---

## Q110. 10 Marks

### Question

Explain the following openMP pragmas with examples: Parallel, parallel for, reduce and sections.

### Answer

1. **parallel** creates team; each thread executes block.
```c
#pragma omp parallel
{ do_thread_work(); }
```
2. **parallel for** creates team and distributes loop iterations.
```c
#pragma omp parallel for
for(int i=0;i<n;i++) a[i]=i*i;
```
3. **reduction** (not `reduce`) combines private values with specified operator.
```c
int sum=0;
#pragma omp parallel for reduction(+:sum)
for(int i=0;i<n;i++) sum+=a[i];
```
4. **sections** distributes distinct blocks among team members, one thread per section execution.
```c
#pragma omp parallel sections
{
    #pragma omp section
    { taskA(); }
    #pragma omp section
    { taskB(); }
}
```

`parallel` alone does not divide loop iterations. `for` and `sections` are work-sharing constructs; reduction avoids shared accumulation races. Implicit synchronization completes the regions (unless an eligible work-sharing barrier is removed). Use only independent work or explicit synchronization.

**Reference:** TB, pp. 135–137; 147–152.

---
