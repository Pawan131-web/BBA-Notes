## Unit Overview
Unit 7 focuses on Database Recovery Techniques and enterprise backup architectures. Computer systems are inherently vulnerable to software crashes, operating system failures, power outages, and catastrophic storage media failures. The database recovery subsystem guarantees the Atomicity and Durability properties of transactions following unexpected interruptions. This unit examines the Write-Ahead Logging (WAL) protocol, system checkpoints, deferred update (NO-UNDO/REDO), immediate update (UNDO/REDO), shadow paging, and enterprise disaster recovery backup regimes.

## Core Database Recovery Concepts
Database recovery is the process of restoring the database to the most recent consistent state that existed immediately prior to a system failure.
- **Types of System Failures:**
  1. *Transaction Failure:* Logical errors (e.g., division by zero, invalid input) or system aborts due to deadlock.
  2. *System Crash (Soft Failure):* Hardware faults, operating system kernel panics, or sudden power interruptions that clear volatile RAM cache memory while leaving disk storage uncorrupted.
  3. *Media Failure (Hard Crash):* Disk head crashes, physical drive failures, or file corruption destroying persistent storage.
- **Write-Ahead Logging (WAL) Protocol:**
  The fundamental rule of database recovery states that **no database modification can be written to persistent disk storage until the corresponding log record describing the update has been written to stable log storage**:
$$\text{Flush Log Record}(T, X, v_{old}, v_{new}) \quad \text{BEFORE} \quad \text{Flush Database Buffer}(X)$$
- **Log Record Types:**
  - `[start_transaction, T]`
  - `[write_item, T, X, old_value, new_value]`
  - `[commit, T]`
  - `[abort, T]`
  - `[checkpoint]`

![Recovery Techniques](/notes-media/tu-database-management-system/unit-07/fig-01-recovery-techniques.svg)

#### The Role of Checkpoints in Recovery
Under basic logging, recovering after a crash requires scanning the transaction log back to the beginning of time. **Checkpoints** solve this inefficiency:
1. The DBMS suspends new transaction execution briefly.
2. All modified database buffers in volatile RAM (dirty blocks) are flushed to disk.
3. A `[checkpoint]` log record is written to stable storage.
4. *Recovery Impact:* Any transaction that committed *prior* to the latest checkpoint is ensured to have its updates permanently on disk and requires **NO REDO** processing during recovery.

## Deferred Update Recovery Technique
The **Deferred Update (NO-UNDO / REDO)** protocol defers all physical updates to disk until after a transaction successfully commits.
- **Operational Rules:**
  - While a transaction is active, its write operations are recorded *only in the transaction log* and local memory workspace.
  - The physical database on disk is never modified prior to commit.
  - When the transaction reaches commit point, log records are flushed to disk, followed by writing updates to the database.
- **Recovery Actions Following a Crash:**
  - *Transactions Active at Crash Time:* Did not commit; their updates were never written to disk. Action: **NO-UNDO needed** (simply ignore them).
  - *Transactions Committed Before Crash:* Action: **REDO** their write operations using log records to ensure updates reach disk.

| Recovery Technique | UNDO Needed? | REDO Needed? | Overhead / Characteristics |
| :--- | :--- | :--- | :--- |
| **Deferred Update** | **NO** | **YES** | No undo overhead; requires buffer caching of all updates until commit. |
| **Immediate Update** | **YES** | **YES** | Complex recovery; allows memory blocks to flush before commit. |
| **Shadow Paging** | **NO** | **NO** | Zero log scanning; causes disk fragmentation and garbage collection. |

> **Mnemonic:** Remember the recovery mechanics: **Deferred = NO-UNDO / REDO**; **Immediate = UNDO / REDO**; **Shadow = NO-UNDO / NO-REDO**.

## Immediate Update Recovery Technique
Under the **Immediate Update (UNDO / REDO)** protocol, database modifications can be written to disk storage while the transaction is still active, before it reaches its commit point.
- **Operational Rules:**
  - Follows strict Write-Ahead Logging: the log record containing both $v_{old}$ (before-image) and $v_{new}$ (after-image) must be flushed to disk before the data page is written to disk.
- **Recovery Actions Following a Crash:**
  - *Transactions Committed Before Crash:* Action: **REDO** using after-images ($v_{new}$) to ensure persistence.
  - *Transactions Active / Uncommitted at Crash:* Action: **UNDO** using before-images ($v_{old}$) to roll back partial changes.

## Shadow Paging Architecture
**Shadow Paging** is an alternative recovery architecture that avoids maintaining transaction log records for crash recovery.
- **Operational Mechanism:**
  - The database is organized into fixed-size physical disk pages accessed via a **Page Table**.
  - During transaction execution, two page tables are maintained:
    1. *Current Page Table:* Reflects current transactional modifications.
    2. *Shadow Page Table:* Stores the uncorrupted state that existed when the transaction started.
  - When a page is updated, a new disk page is allocated; the shadow page is never overwritten.
  - **Commit Operation:** To commit, the DBMS atomically updates a single disk pointer to point to the current page table.
  - **Recovery Action:** If a crash occurs before commit, the DBMS simply restores the pointer to the shadow page table. **NO UNDO and NO REDO** are required.

## Database Backup Strategies and Disaster Recovery
Hardware crashes or natural disasters require comprehensive physical database backups.

![Backup Strategies](/notes-media/tu-database-management-system/unit-07/fig-02-backup-strategies.svg)

1. **Full Backup:** Complete copy of the entire database files and system catalog. Provides the primary restoration baseline but consumes significant storage and time.
2. **Differential Backup:** Captures only the data blocks that have been modified since the last **Full Backup**. Restoration requires: Latest Full Backup + Latest Differential Backup.
3. **Incremental / Transaction Log Backup:** Captures continuous log records generated since the previous log backup. Enables precise **Point-in-Time Recovery (PITR)**.
4. **Disaster Recovery Metrics:**
   - **Recovery Point Objective (RPO):** The maximum acceptable age of data that can be lost following a disaster (e.g., maximum 15 minutes of transactional data).
   - **Recovery Time Objective (RTO):** The maximum acceptable duration of system downtime before operational services must be restored.

## Key Terms
- **Database Recovery:** Restoring a database to its most recent consistent state after a failure.
- **Write-Ahead Logging (WAL):** Protocol ensuring log records precede database page flushes to disk.
- **Checkpoint:** Mechanism flushing dirty memory buffers to disk to restrict log recovery scan length.
- **Deferred Update:** Recovery model postponing disk writes until commit (NO-UNDO/REDO).
- **Immediate Update:** Recovery model allowing active transactions to write to disk (UNDO/REDO).
- **Shadow Paging:** Technique maintaining two page tables to eliminate log processing during recovery.
- **RPO (Recovery Point Objective):** Maximum acceptable duration of transactional data loss.
- **RTO (Recovery Time Objective):** Maximum acceptable downtime to restore system availability.

## Beyond the Syllabus
Modern high-performance relational engines implement the **ARIES (Algorithms for Recovery and Isolation Exploiting Semantics)** recovery algorithm developed by C. Mohan at IBM. ARIES utilizes Log Sequence Numbers (LSNs) on every database page, a Dirty Page Table (DPT), and a Transaction Table. During recovery, ARIES executes three distinct passes:
1. *Analysis Pass:* Scans the log forward from the latest checkpoint to reconstruct system state at crash time.
2. *Redo Pass:* Repeats history from the earliest unwritten change to restore state exactly as it existed before the crash.
3. *Undo Pass:* Scans backward, rolling back all active "loser" transactions and writing Compensation Log Records (CLRs) to ensure idempotency.

## Quick Revision Box
- Database recovery maintains the Atomicity and Durability properties following failures.
- Types of failures: Transaction failure, System crash (soft crash), and Media crash (hard disk failure).
- Write-Ahead Logging (WAL) requires log entries to be flushed before the corresponding database page is flushed.
- Checkpoints write dirty memory buffers to disk, eliminating REDO work for transactions committed prior to the checkpoint.
- Deferred Update writes to disk only after commit, requiring NO-UNDO and only REDO.
- Immediate Update writes to disk while transactions are active, requiring UNDO for active transactions and REDO for committed ones.
- Shadow Paging maintains a current and shadow page table, requiring neither UNDO nor REDO.
- Enterprise backups include Full, Differential, and Transaction Log backups.
- Point-in-Time Recovery (PITR) uses transaction log backups to restore data to an exact minute.
- Disaster recovery planning relies on RPO (acceptable data loss window) and RTO (acceptable downtime duration).

## Exam-Style Questions

### Short Questions
1. What is the fundamental principle of the Write-Ahead Logging (WAL) protocol?
2. Differentiate between a soft crash (system crash) and a hard crash (media failure).
3. Why is NO UNDO processing required in the Deferred Update recovery model?
4. What is the purpose of a checkpoint in database recovery?
5. Define Recovery Point Objective (RPO) and Recovery Time Objective (RTO).
6. State two major disadvantages of the Shadow Paging recovery technique.

### 5-Mark Questions
1. Compare Deferred Update and Immediate Update recovery techniques across write timing, UNDO requirement, REDO requirement, and system overhead.
2. Explain the mechanism of Checkpoints. How do checkpoints reduce recovery time following a system crash?
3. Describe the architecture of Shadow Paging. Explain how a transaction commits and how it recovers from a system crash without log scanning.
4. Compare Full Backup, Differential Backup, and Transaction Log Backup. Outline the restoration steps after a drive failure.

### 10-Mark Questions
1. A banking DBMS experiences a sudden power outage. The log file contains the following sequence of operations:
   `[start_transaction, T1]` $\rightarrow$ `[write_item, T1, A, 1000, 1200]` $\rightarrow$ `[start_transaction, T2]` $\rightarrow$ `[write_item, T2, B, 500, 700]` $\rightarrow$ `[checkpoint]` $\rightarrow$ `[commit, T1]` $\rightarrow$ `[start_transaction, T3]` $\rightarrow$ `[write_item, T3, C, 300, 450]` $\rightarrow$ `[write_item, T2, B, 700, 900]` $\rightarrow$ **SYSTEM CRASH**.
   a) Identify which transactions must be REDONE and which must be UNDONE under the Immediate Update protocol.
   b) Detail the step-by-step actions executed by the recovery manager.
   c) How would the recovery procedure differ if the system used Deferred Update instead?
2. Critically analyze database recovery and business continuity. Discuss how modern enterprise architectures protect against data loss, analyze the ARIES recovery algorithm passes, and formulate a disaster recovery plan for a commercial bank.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Explain the mechanism of Checkpointing in database recovery and discuss how it optimizes recovery time after a crash.

**Answer:**
Under standard write-ahead logging, the database log records all operations continuously. If a crash occurs after months of operation, searching the entire log to identify which operations must be redone or undone would be computationally prohibitive. **Checkpointing** is a scheduled operational mechanism designed to bound recovery time.

**Checkpoint Execution Procedure:**
1. The DBMS temporarily halts the initiation of new transactions.
2. All modified database pages currently resident in volatile RAM cache memory (dirty buffers) are physically written to disk.
3. A special `[checkpoint, Active_Transaction_List]` log record is written to stable storage.
4. Normal transaction processing resumes.

**Optimization During Crash Recovery:**
When a system crash occurs, the recovery manager does not scan back to the start of the log:
- Any transaction $T$ that committed **before the checkpoint** is ensured to have all its updates already written to persistent disk storage. Therefore, these transactions require **NO REDO** processing.
- The recovery manager only scans backward to the most recent checkpoint to identify transactions active at that time, and scans forward from the checkpoint.
- By eliminating unnecessary re-executions of historical transactions, checkpointing reduces system restart downtime from hours to seconds.

#### Model Answer 2 (10 Marks)
**Question:** Compare Deferred Update and Immediate Update recovery techniques. Using a sample transaction log, demonstrate step-by-step recovery actions for both techniques.

**Answer:**
Database recovery techniques ensure Atomicity and Durability by managing how and when transactional modifications are written to secondary storage.

#### 1. Comparison of Core Architectures
| Dimension | Deferred Update (NO-UNDO / REDO) | Immediate Update (UNDO / REDO) |
| :--- | :--- | :--- |
| **Write to Disk** | Postponed until after transaction commits. | Allowed while transaction is active (before commit). |
| **Log Requirements** | Records only new values (after-images). | Records both old values (before-image) and new values. |
| **Crash Before Commit** | No changes reached disk; transaction is ignored (**NO-UNDO**). | Partial updates are on disk; must be rolled back (**UNDO**). |
| **Crash After Commit** | Must ensure updates reached disk (**REDO**). | Must ensure updates reached disk (**REDO**). |
| **Buffer Overhead** | High (must buffer all updates in RAM until commit). | Low (buffers can be flushed whenever convenient). |

---

#### 2. Practical Application Scenario
Consider the following transaction log excerpt at the time of a sudden system crash:
```text
1. [start_transaction, T1]
2. [write_item, T1, A, 100, 150]
3. [start_transaction, T2]
4. [write_item, T2, B, 50, 80]
5. [commit, T1]
6. [start_transaction, T3]
7. [write_item, T3, C, 200, 260]
*** SYSTEM CRASH ***
```

#### Step-by-Step Recovery Execution:

**Case A: Under Immediate Update (UNDO / REDO)**
1. **Analysis:** Scan the log to identify committed vs uncommitted transactions at crash time.
   - Committed transactions: $T_1$ (Log record 5).
   - Uncommitted (active) transactions: $T_2$ and $T_3$.
2. **UNDO Phase:**
   - Scan backward from the crash:
     - For $T_3$: Restore data item $C$ to its old value: $C = 200$.
     - For $T_2$: Restore data item $B$ to its old value: $B = 50$.
   - Write `[abort, T3]` and `[abort, T2]` to the log.
3. **REDO Phase:**
   - Scan forward from checkpoint / log start:
     - For $T_1$: Set data item $A$ to its new value: $A = 150$.
4. **Final State:** $A = 150$ (persisted), $B = 50$ (restored), $C = 200$ (restored).

**Case B: Under Deferred Update (NO-UNDO / REDO)**
1. **Analysis:** Scan the log to find transactions with a `[commit]` record.
   - Committed transactions: $T_1$.
   - Uncommitted transactions: $T_2$ and $T_3$.
2. **UNDO Phase:**
   - **NO-UNDO needed.** Since $T_2$ and $T_3$ never committed, their updates were never flushed from memory buffers to persistent database disk files. The system simply ignores them.
3. **REDO Phase:**
   - For all committed transactions ($T_1$):
     - Re-apply the update: $A = 150$.
4. **Final State:** $A = 150$ (updated), $B = 50$ (unchanged), $C = 200$ (unchanged).

Both techniques successfully restore database consistency, with Deferred Update avoiding all undo overhead at the cost of higher memory buffer requirements during execution.

## Common Mistakes to Avoid
- Assuming deferred update never requires recovery; deferred update still requires **REDO** processing for committed transactions.
- Confusing before-images and after-images: UNDO requires before-images ($v_{old}$); REDO requires after-images ($v_{new}$).
- Forgetting that log records must be written to stable storage *before* dirty database pages are written to disk (the WAL rule).
- Believing that checkpoints eliminate all recovery work; checkpoints eliminate REDO work only for transactions committed *before* the checkpoint was taken.


#### Worked Example: Step-by-Step Solution
1. Step 1: Initial analysis.
2. Step 2: Formal verification.
