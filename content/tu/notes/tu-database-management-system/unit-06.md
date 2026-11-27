## Unit Overview
Unit 6 addresses Transaction Processing and Concurrency Control. In multi-user corporate environments, hundreds of users execute concurrent database operations simultaneously. A database transaction represents an atomic logical unit of work. This unit covers the fundamental ACID properties (Atomicity, Consistency, Isolation, Durability), transaction states, concurrent execution anomalies (dirty reads, lost updates, unrepeatable reads), serializability theory, Two-Phase Locking (2PL) protocols, and deadlock management strategies (prevention, detection via Wait-For Graphs, and victim selection).

## ACID Properties of Database Transactions
A **transaction** is a logical unit of database processing that includes one or more database access operations (read, insert, update, delete). To maintain data integrity, transactions must satisfy the **ACID** properties:

![ACID Properties](/notes-media/tu-database-management-system/unit-06/fig-01-acid-properties.svg)

| Property | Meaning | Subsystem Responsible |
| :--- | :--- | :--- |
| **Atomicity** | "All or Nothing." Either all operations of the transaction complete successfully, or none of them do. | Recovery Manager (using Transaction Log / WAL) |
| **Consistency** | The transaction transforms the database from one valid, consistent state to another, preserving all integrity constraints. | Application Programmer and DBMS Constraint Enforcers |
| **Isolation** | Intermediate state changes of a transaction are concealed from other concurrently executing transactions until commit. | Concurrency Control Manager |
| **Durability** | Once committed, all database modifications persist permanently and cannot be lost, even in system crashes. | Recovery Manager (Non-volatile storage / WAL) |

> **Mnemonic:** Remember the ACID properties and their core meaning: **A**ll-or-nothing, **C**onstraints preserved, **I**solated execution, **D**urable persistence.

## Transaction States and Lifecycle
During its execution, a transaction transitions through several formal states:
1. **Active:** Initial state; the transaction stays here while executing its read and write operations.
2. **Partially Committed:** Entered after the final operation has completed, but before write operations are flushed to stable storage.
3. **Committed:** Entered after all operations have completed and log records are flushed to non-volatile disk. The transaction has successfully ended.
4. **Failed:** Entered when normal execution can no longer proceed due to hardware errors, constraint violations, or system aborts.
5. **Aborted:** The transaction has been rolled back; all modified data items are restored to their pre-transaction values, and the transaction is terminated.

## Transaction Schedules and Serializability
A **schedule (history)** $S$ is an ordered sequence of execution of operations belonging to a set of concurrent transactions.
- **Serial Schedule:** A schedule where the operations of each transaction execute consecutively without interleaving operations of other transactions. Serial schedules are inherently consistent, but offer poor throughput and CPU utilization.
- **Non-Serial Schedule:** A schedule where operations of concurrent transactions are interleaved, maximizing resource utilization.
- **Serializable Schedule:** A non-serial schedule that produces the exact same database state as some serial execution of the same transactions.

#### Concurrency Anomalies Prevented by Serializability
Without proper concurrency control, interleaving transactions produces three catastrophic anomalies:
1. **Lost Update Problem:** Two transactions read the same data item concurrently; transaction $T_1$ modifies it, and then $T_2$ overwrites it, destroying $T_1$'s update.
2. **Dirty Read (Temporary Update) Problem:** Transaction $T_1$ updates an item and then fails; transaction $T_2$ reads the updated value *before* $T_1$ rolls back, basing calculations on invalid data.
3. **Unrepeatable (Inconsistent Analysis) Read:** Transaction $T_1$ reads a data item, $T_2$ modifies or deletes it, and $T_1$ reads it again, getting a different value within the same transaction.

## Conflict and View Serializability
Serializability is formally evaluated using conflict and view equivalence:
1. **Conflicting Operations:** Two operations in a schedule conflict if and only if:
   - They belong to different transactions, AND
   - They access the exact same data item, AND
   - At least one of the operations is a **Write** operation.
   *(Read-Read operations never conflict).*
2. **Conflict Serializability:** A schedule $S$ is conflict serializable if it can be transformed into an equivalent serial schedule by a series of non-conflicting operation swaps.
3. **Testing Conflict Serializability via Precedence (Serialization) Graph:**
   - Create a directed graph $G = (V, E)$ where nodes $V$ represent transactions.
   - Draw a directed edge $T_i \rightarrow T_j$ if an operation of $T_i$ precedes and conflicts with an operation of $T_j$.
   - **Theorem:** A schedule $S$ is conflict serializable if and only if its precedence graph contains **no directed cycles**.

## Lock-Based Concurrency Control Protocols
Locking is the primary mechanism to enforce isolation and prevent concurrent conflicts. A **lock** is a variable associated with a data item that describes its status relative to operations that can be performed on it.

![Concurrency Control](/notes-media/tu-database-management-system/unit-06/fig-02-concurrency-control.svg)

- **Lock Types:**
  - *Shared Lock ($S$):* Multiple transactions can acquire shared locks on item $A$ simultaneously to read it. No writes are permitted.
  - *Exclusive Lock ($X$):* Only a single transaction can hold an exclusive lock on item $A$ to read and write. No other transaction can hold any lock on $A$.
- **Two-Phase Locking (2PL) Protocol:**
  - *Phase 1: Growing Phase:* The transaction may acquire locks, but cannot release any lock.
  - *Phase 2: Shrinking Phase:* The transaction may release locks, but cannot acquire any new locks.
  - **Guarantee:** Standard 2PL guarantees conflict serializability.
- **Variations of 2PL:**
  - *Strict 2PL:* All Exclusive ($X$) locks are held until the transaction commits or aborts. Prevents cascading aborts.
  - *Rigorous 2PL:* ALL locks ($S$ and $X$) are held until the transaction commits or aborts. Guarantees strict serializability.

## Deadlock Management
A **deadlock** occurs when two or more transactions are in a simultaneous circular wait state, each waiting for a lock held by the other.

1. **Deadlock Prevention Protocols (Timestamp-Based):**
   - *Wait-Die Scheme (Non-preemptive):* If older transaction $T_{old}$ requests an item held by younger $T_{young}$, $T_{old}$ is allowed to wait. If younger $T_{young}$ requests an item held by older $T_{old}$, $T_{young}$ dies (rolls back).
   - *Wound-Wait Scheme (Preemptive):* If older $T_{old}$ requests an item held by younger $T_{young}$, $T_{old}$ "wounds" and preempts $T_{young}$, forcing it to roll back. If younger $T_{young}$ requests an item held by older $T_{old}$, $T_{young}$ is allowed to wait.
2. **Deadlock Detection and Recovery:**
   - *Wait-For Graph (WFG):* A directed graph where nodes represent transactions and edges $T_1 \rightarrow T_2$ indicate $T_1$ is waiting for $T_2$ to release a lock. A deadlock exists if and only if the WFG contains a cycle.
   - *Recovery:* The system selects a **victim transaction** (based on least computational investment or fewest locks held) and rolls it back, releasing its locks.

## Key Terms
- **Transaction:** A single atomic logical unit of work encompassing multiple database operations.
- **ACID Properties:** The four core guarantees of transactional integrity: Atomicity, Consistency, Isolation, Durability.
- **Conflict Serializability:** Property of a schedule reducible to a serial schedule via non-conflicting operation swaps.
- **Two-Phase Locking (2PL):** Protocol requiring a growing phase (locking) followed by a shrinking phase (unlocking).
- **Deadlock:** A state where two or more transactions are permanently blocked waiting for resources held by each other.
- **Wait-For Graph (WFG):** Directed graph used by the DBMS to detect deadlocks through cycle detection.

## Beyond the Syllabus
In high-throughput internet systems, traditional Two-Phase Locking can create severe concurrency bottlenecks. Modern RDBMSs (such as PostgreSQL, Oracle, and SQL Server) widely implement **Multi-Version Concurrency Control (MVCC)**. In MVCC, readers never block writers and writers never block readers. When a transaction writes to a row, the DBMS creates a new timestamped version of that row. Readers read a consistent historical snapshot corresponding to their transaction start time, drastically increasing concurrent read performance.

## Quick Revision Box
- A transaction is an atomic unit of database execution.
- ACID properties: Atomicity (all or nothing), Consistency (rules kept), Isolation (independent), Durability (permanent).
- Transaction states: Active $\rightarrow$ Partially Committed $\rightarrow$ Committed; or Active $\rightarrow$ Failed $\rightarrow$ Aborted.
- Serial schedules execute transactions sequentially; Serializable schedules interleave operations while producing serial results.
- Concurrency anomalies: Lost Updates, Dirty Reads, and Unrepeatable Reads.
- Two operations conflict if they belong to different transactions, access the same item, and at least one is a Write.
- A schedule is conflict serializable if its Precedence Graph has no directed cycles.
- Two-Phase Locking (2PL) has a Growing Phase (only acquire locks) and a Shrinking Phase (only release locks).
- Strict 2PL holds exclusive locks until commit/abort, completely preventing cascading rollbacks.
- Deadlocks are detected using cycles in the Wait-For Graph (WFG) and resolved by rolling back victim transactions.

## Exam-Style Questions

### Short Questions
1. Define the Atomicity and Durability properties of a transaction.
2. What is a dirty read problem? Provide a brief numerical example.
3. Define conflict serializability.
4. What is the fundamental difference between a Shared ($S$) lock and an Exclusive ($X$) lock?
5. State the core rule governing the Two-Phase Locking (2PL) protocol.
6. How does a DBMS detect deadlocks using a Wait-For Graph (WFG)?

### 5-Mark Questions
1. Describe the transaction state transition diagram, explaining the conditions under which a transaction enters each state.
2. Explain the Lost Update and Unrepeatable Read anomalies. How does concurrency control prevent them?
3. Compare the Wait-Die and Wound-Wait deadlock prevention protocols. Which protocol is preemptive?
4. Explain Strict Two-Phase Locking (Strict 2PL). Why is it widely preferred in commercial database systems over basic 2PL?

### 10-Mark Questions
1. Consider the following concurrent schedule involving transactions $T_1$, $T_2$, and $T_3$:
   $$S: r_1(A); \; r_2(B); \; w_1(A); \; r_3(C); \; w_2(B); \; r_1(B); \; w_1(B); \; w_3(C);$$
   a) Identify all conflicting pairs of operations.
   b) Construct the complete Precedence Graph for schedule $S$.
   c) Determine whether schedule $S$ is conflict serializable. If serializable, state the equivalent serial order.
   d) Explain the practical consequences of executing a non-serializable schedule in a commercial banking system.
2. Critically evaluate concurrency control mechanisms in modern DBMS. Compare Lock-Based protocols (2PL, Strict 2PL) with Timestamp Ordering protocols. Discuss how deadlocks arise, how they are detected, and the criteria used to choose victim transactions for recovery.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Explain the ACID properties of a database transaction and identify which DBMS component enforces each property.

**Answer:**
A **transaction** is an atomic sequence of database operations executed as a unified logical unit. To ensure corporate data integrity, every transaction must fulfill the **ACID** properties:

1. **Atomicity ("All or Nothing"):**
   - *Concept:* Entire transaction executes to completion or has zero effect on database state. If failure occurs mid-transaction, all partial updates are completely rolled back.
   - *Enforced by:* **Recovery Manager** using the Write-Ahead Log (WAL).
2. **Consistency:**
   - *Concept:* A transaction must transform the database from one valid consistent state satisfying all business rules and constraints (e.g., account balance $\ge 0$) to another.
   - *Enforced by:* **Application Developer** (correct business logic) and **DBMS Schema Integrity Enforcers** (`CHECK`, `FOREIGN KEY` constraints).
3. **Isolation:**
   - *Concept:* Concurrently executing transactions must execute without interference. The intermediate updates of an uncommitted transaction remain invisible to all other concurrent transactions.
   - *Enforced by:* **Concurrency Control Manager** (via Locking Protocols or MVCC).
4. **Durability:**
   - *Concept:* Once a transaction commits, its modifications are permanently recorded in non-volatile storage and survive power failures or operating system crashes.
   - *Enforced by:* **Recovery Manager** (flushing log records and checkpoint buffers to persistent disk).

#### Model Answer 2 (10 Marks)
**Question:** Explain the Two-Phase Locking (2PL) protocol. Distinguish between Basic 2PL, Strict 2PL, and Rigorous 2PL, and explain how 2PL guarantees serializability while discussing its relationship with deadlocks.

**Answer:**
The **Two-Phase Locking (2PL)** protocol is the industry-standard concurrency control protocol used to guarantee serializability in multi-user database management systems.

#### 1. Basic Two-Phase Locking (2PL) Protocol
The fundamental rule of 2PL dictates that every transaction must execute in two distinct, non-overlapping phases:
1. **Growing (Expanding) Phase:**
   - The transaction may acquire any number of shared ($S$) or exclusive ($X$) locks as required.
   - **Crucial Rule:** The transaction *cannot release any lock* during this phase.
2. **Shrinking (Contracting) Phase:**
   - The transaction may release locks that are no longer needed.
   - **Crucial Rule:** Once the first lock is released, the transaction *cannot acquire any new locks*.
- **Lock Point:** The exact point in time when the transaction acquires its final lock, marking the transition from growing to shrinking phase.

**Mathematical Guarantee:**
It is formally proven that if every transaction in a schedule follows the Two-Phase Locking protocol, the resulting schedule is **ensured to be conflict serializable**. The serialization order corresponds exactly to the order of their lock points.

#### 2. Variations of Two-Phase Locking
While Basic 2PL guarantees serializability, it suffers from a severe limitation: it is vulnerable to **cascading aborts** (if transaction $T_1$ releases a lock in its shrinking phase and subsequently aborts, another transaction $T_2$ that read the modified item must also be rolled back).

To eliminate cascading aborts, commercial database systems implement stricter variants:

| Variant | Lock Release Rule | Practical Advantage |
| :--- | :--- | :--- |
| **Basic 2PL** | Locks can be released in the shrinking phase before commit. | Maximum concurrency; vulnerable to cascading aborts. |
| **Strict 2PL** | All **Exclusive ($X$) locks** must be held until the transaction explicitly commits or aborts. | Completely prevents cascading aborts; standard in modern RDBMS. |
| **Rigorous 2PL** | **ALL locks** (both Shared $S$ and Exclusive $X$) must be held until commit or abort. | Simplifies recovery; transactions can be serialized in strict commit order. |

#### 3. Two-Phase Locking and Deadlocks
A common misconception is that 2PL prevents deadlocks. **2PL does NOT prevent deadlocks.**
In fact, the requirement that transactions hold locks without releasing them creates the exact conditions necessary for mutual circular waiting:
- *Scenario:* $T_1$ holds an exclusive lock on $A$ and requests a lock on $B$. Meanwhile, $T_2$ holds an exclusive lock on $B$ and requests a lock on $A$.
- Both transactions enter a permanent blocking state.

**Resolution:**
The DBMS must complement 2PL with deadlock management mechanisms:
- **Deadlock Detection:** Periodically constructing a **Wait-For Graph (WFG)** and identifying directed cycles.
- **Deadlock Recovery:** Selecting a victim transaction with minimal rollback cost and aborting it to break the circular dependency.

## Common Mistakes to Avoid
- Assuming that Two-Phase Locking (2PL) prevents deadlocks; 2PL guarantees conflict serializability, but deadlocks can still occur.
- Confusing the roles of `COMMIT` and `ROLLBACK`; committed transactions are permanent and cannot be rolled back.
- Thinking read-read operations conflict; two operations only conflict if at least one of them is a Write.
- Believing Strict 2PL holds shared locks until commit; Strict 2PL holds *exclusive* locks until commit; Rigorous 2PL holds *all* locks until commit.


#### Worked Example: Step-by-Step Solution
1. Step 1: Initial analysis.
2. Step 2: Formal verification.
