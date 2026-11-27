## Unit Overview
Unit 5 addresses Relational Database Design theory and the formal process of Normalization. Badly designed database schemas suffer from severe data redundancy and operational anomalies during insertions, deletions, and updates. This unit establishes informal design heuristics and formal functional dependency (FD) theory, including Armstrong's axioms. Students learn the progressive criteria and decomposition algorithms for First Normal Form (1NF), Second Normal Form (2NF), Third Normal Form (3NF), and Boyce-Codd Normal Form (BCNF), ensuring lossless joins and dependency preservation.

## Functional Dependencies and Inference Rules
A **Functional Dependency (FD)** is a formal constraint between two sets of attributes in a relational schema.
- **Formal Definition:** Given a relation schema $R$ and subsets of attributes $X, Y \subseteq R$, the functional dependency $X \rightarrow Y$ (read "$X$ functionally determines $Y$") holds if and only if whenever two tuples $t_1, t_2 \in r(R)$ agree on their $X$ values, they must also agree on their $Y$ values:
$$\forall t_1, t_2 \in r(R), \quad \text{if } t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$$

![Functional Dependencies](/notes-media/tu-database-management-system/unit-05/fig-02-functional-dependencies.svg)

#### Armstrong's Axioms for FD Inference
Armstrong's inference rules are sound and complete, allowing derivation of all valid functional dependencies:
1. **Axiom of Reflexivity:** If $Y \subseteq X$, then $X \rightarrow Y$ (Trivial dependency).
2. **Axiom of Augmentation:** If $X \rightarrow Y$, then $XZ \rightarrow YZ$ for any attribute set $Z$.
3. **Axiom of Transitivity:** If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.
- **Secondary Derived Rules:**
  - *Union:* If $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$.
  - *Decomposition:* If $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$.
  - *Pseudo-transitivity:* If $X \rightarrow Y$ and $WY \rightarrow Z$, then $WX \rightarrow Z$.

## Informal Design Guidelines for Relational Schemas
Experienced database designers adhere to four pragmatic heuristics to ensure sound relational structures:
1. **Clear Semantics:** Design schemas so that attributes within each table belong logically to a single real-world entity or relationship.
2. **Minimizing Redundant Information:** Prevent duplicate storage of facts across tuples, which wastes disk space and triggers update anomalies.
3. **Minimizing Null Values:** Avoid attributes that will be `NULL` for the majority of tuples; place sparse attributes in separate extension tables.
4. **Preventing Spurious Tuples:** Ensure relations are designed such that natural joins on primary/foreign keys do not generate erroneous, phantom rows (Lossless Join Guarantee).

| Operational Anomaly | Manifestation | Real-World Impact |
| :--- | :--- | :--- |
| **Insertion Anomaly** | Cannot record new information without entering unrelated data. | Cannot register a new department without first hiring an employee if `Emp_ID` is primary key. |
| **Deletion Anomaly** | Deleting one piece of data inadvertently erases unrelated facts. | Deleting the last employee in a department erases the department's existence entirely. |
| **Update Anomaly** | Modifying a repeated value requires updating multiple rows. | Changing a department manager requires modifying hundreds of employee records. |

> **Mnemonic:** Remember the three deadly database anomalies with **"I-D-U"**: **I**nsertion, **D**eletion, and **U**pdate anomalies.

## First Normal Form (1NF)
**First Normal Form (1NF)** is the foundational baseline of relational database design.
- **Rule:** A relation is in 1NF if and only if the domain of each attribute contains only **atomic (indivisible)** values, and the value of any attribute in a tuple is a single value from the domain of that attribute.
- **Violations of 1NF:** Multivalued attributes (e.g., storing multiple phone numbers comma-separated in a single field) and repeating groups (e.g., columns `Subject1`, `Subject2`, `Subject3`).
- **Remedy:** Flatten repeating groups by creating a separate tuple for each value, or decompose into a new child table with a foreign key.

## Second Normal Form (2NF)
**Second Normal Form (2NF)** eliminates partial functional dependencies.
- **Rule:** A relation is in 2NF if it is in 1NF and **every non-prime attribute is fully functionally dependent on the entire primary key**.
- **Prime Attribute:** An attribute that is a member of any candidate key.
- **Partial Dependency:** Occurs when a non-prime attribute depends on only a *proper subset* of a composite primary key:
$$\{A, B\} \rightarrow C \quad \text{and} \quad A \rightarrow C \quad (C \text{ is partially dependent on } A)$$
- **Remedy:** Decompose the relation: move the partially dependent attributes and the subset of the key into a new table. Note that any table with a single-attribute primary key in 1NF is automatically in 2NF.

## Third Normal Form (3NF)
**Third Normal Form (3NF)** eliminates transitive dependencies.
- **Rule:** A relation is in 3NF if it is in 2NF and **no non-prime attribute is transitively dependent on the primary key**.
- **Formal Definition:** A relation $R$ is in 3NF if, for every non-trivial functional dependency $X \rightarrow Y$, at least one of the following holds:
  1. $X$ is a **Superkey** of $R$, OR
  2. $Y$ is a **Prime Attribute** (part of a candidate key).
- **Transitive Dependency:** Occurs when $X \rightarrow Y$ and $Y \rightarrow Z$ hold, where neither $Y$ nor $Z$ is a candidate key. This means $X \rightarrow Z$ transitively through $Y$.
- **Remedy:** Decompose the relation by moving $Y$ and $Z$ into a new table where $Y$ serves as primary key, leaving $Y$ as a foreign key in the original table.

## Boyce-Codd Normal Form (BCNF)

| Normal Form Hierarchy | Core Requirement | Anomalies Removed |
| :--- | :--- | :--- |
| **1NF** | Atomic attribute values; no repeating groups | Structural storage inconsistencies |
| **2NF** | In 1NF + No partial dependencies on PK | Partial-key insertion and deletion anomalies |
| **3NF** | In 2NF + No transitive dependencies on PK | Transitive non-key update anomalies |
| **BCNF** | Every determinant in non-trivial FD is superkey | Overlapping candidate key anomalies |

**Boyce-Codd Normal Form (BCNF)** is a stricter version of 3NF that handles multiple overlapping candidate keys.

![Normal Forms Hierarchy](/notes-media/tu-database-management-system/unit-05/fig-01-normal-forms.svg)

- **Rule:** A relation $R$ is in BCNF if and only if, for every non-trivial functional dependency $X \rightarrow Y$, **$X$ is a Superkey** of $R$.
- **Distinction from 3NF:** 3NF allows $Y$ to be a prime attribute even if $X$ is not a superkey. BCNF strictly eliminates this exception.
- Every relation in BCNF is ensured to be in 3NF, but a 3NF relation with overlapping candidate keys may violate BCNF.

## Key Terms
- **Normalization:** The systematic decomposition of relations to minimize redundancy and eliminate anomalies.
- **Functional Dependency (FD):** A constraint where the value of one attribute set uniquely determines another attribute set.
- **Prime Attribute:** An attribute that belongs to at least one candidate key.
- **Partial Dependency:** A non-prime attribute dependent on only a part of a composite primary key.
- **Transitive Dependency:** A non-prime attribute dependent on another non-prime attribute.
- **Boyce-Codd Normal Form (BCNF):** A normal form requiring the determinant of every non-trivial FD to be a superkey.

## Beyond the Syllabus
Beyond BCNF, advanced database theory specifies **Fourth Normal Form (4NF)** and **Fifth Normal Form (5NF / Project-Join Normal Form)**. 4NF eliminates **Multivalued Dependencies (MVDs)** ($X \twoheadrightarrow Y$), which occur when independent multivalued attributes share a table (e.g., an employee having multiple skills and multiple independent foreign language proficiencies). 5NF addresses **Join Dependencies (JDs)**, where a table can only be reconstructed losslessly by joining three or more decomposed relations.

## Quick Revision Box
- Normalization decomposes relations to minimize data redundancy and prevent operational anomalies.
- Insertion, Deletion, and Update anomalies plague poorly designed, unnormalized tables.
- A Functional Dependency $X \rightarrow Y$ means $X$ uniquely determines $Y$.
- Armstrong's Axioms (Reflexivity, Augmentation, Transitivity) form the basis of FD reasoning.
- 1NF requires atomic attribute values and eliminates repeating groups and multivalued fields.
- 2NF eliminates partial dependencies; all non-prime attributes must depend on the whole composite primary key.
- Tables with single-attribute primary keys in 1NF are automatically in 2NF.
- 3NF eliminates transitive dependencies; non-key attributes cannot determine other non-key attributes.
- In 3NF: For every $X \rightarrow Y$, $X$ must be a superkey OR $Y$ must be a prime attribute.
- In BCNF: For every $X \rightarrow Y$, $X$ MUST be a superkey, with zero exceptions.

## Exam-Style Questions

### Short Questions
1. Define a functional dependency with formal mathematical notation.
2. What are the three primary operational anomalies caused by data redundancy?
3. State the condition required for a relation to be in First Normal Form (1NF).
4. Define a partial dependency and state which normal form eliminates it.
5. What is a prime attribute in relational database theory?
6. State the formal definition of Boyce-Codd Normal Form (BCNF).

### 5-Mark Questions
1. State and explain Armstrong's Axioms for functional dependencies. Derive the decomposition rule from them.
2. Compare and contrast Second Normal Form (2NF) and Third Normal Form (3NF) with illustrative table examples.
3. Explain why BCNF is stricter than 3NF. Under what specific conditions does a 3NF table violate BCNF?
4. Consider the relation $R(A, B, C, D, E)$ with FDs: $A \rightarrow B$, $B \rightarrow C$, and $C \rightarrow D$. Find the candidate keys of $R$ and determine its highest normal form.

### 10-Mark Questions
1. A company maintains an unnormalized table:
   `PROJECT_ASSIGNMENT(Emp_ID, Emp_Name, Dept_No, Dept_Name, Proj_ID, Proj_Name, Hours_Worked)`
   Primary Key is composite: `(Emp_ID, Proj_ID)`.
   a) Identify all functional dependencies in this table.
   b) Identify all partial and transitive dependencies.
   c) Demonstrate the insertion, deletion, and update anomalies present.
   d) Normalize the table progressively into 1NF, 2NF, and 3NF, providing the resulting schemas and keys.
2. Critically analyze the normalization process in relational database design. Discuss the trade-offs between higher normal forms (BCNF/4NF) and query execution performance, and explain the concept of intentional denormalization in data warehousing.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Explain the difference between 3NF and BCNF. Provide a concrete example of a relation that is in 3NF but violates BCNF.

**Answer:**
Both Third Normal Form (3NF) and Boyce-Codd Normal Form (BCNF) aim to eliminate redundancy resulting from functional dependencies, but BCNF is strictly more rigorous.

**Formal Comparison:**
- **3NF Requirement:** For every non-trivial functional dependency $X \rightarrow Y$:
  1. $X$ must be a Superkey, **OR**
  2. $Y$ must be a Prime Attribute (member of a candidate key).
- **BCNF Requirement:** For every non-trivial functional dependency $X \rightarrow Y$:
  - $X$ **must be a Superkey**, without exception.

**Example of 3NF Violating BCNF:**
Consider a college consulting relation where each advisor belongs to only one department, but students can have multiple advisors:
$$\text{ADVISE}(\text{Student\_ID}, \text{Subject}, \text{Advisor})$$
- **Business Rules:**
  1. For each subject, a student has only one advisor: $(\text{Student\_ID}, \text{Subject}) \rightarrow \text{Advisor}$
  2. Each advisor teaches only one subject: $\text{Advisor} \rightarrow \text{Subject}$
- **Candidate Keys:**
  $CK_1 = \{\text{Student\_ID}, \text{Subject}\}$
  $CK_2 = \{\text{Student\_ID}, \text{Advisor}\}$
- **Prime Attributes:** $\{\text{Student\_ID}, \text{Subject}, \text{Advisor}\}$ (All attributes are prime).
- **Evaluating 3NF:**
  - In $\text{Advisor} \rightarrow \text{Subject}$, `Advisor` is NOT a superkey.
  - However, `Subject` is a prime attribute. Therefore, the relation satisfies 3NF!
- **Evaluating BCNF:**
  - In $\text{Advisor} \rightarrow \text{Subject}$, the determinant `Advisor` is NOT a superkey.
  - Therefore, the relation **violates BCNF**.

**Decomposition to BCNF:**
Decompose into two relations:
1. $\text{ADVISOR\_DEPT}(\underline{\text{Advisor}}, \text{Subject})$ — BCNF ($PK = \text{Advisor}$).
2. $\text{STUDENT\_ADVISOR}(\underline{\text{Student\_ID}, \text{Advisor}})$ — BCNF.

#### Model Answer 2 (10 Marks)
**Question:** Consider the unnormalized relation `STUDENT_ENROLLMENT(Roll_No, Student_Name, Course_ID, Course_Name, Instructor_Name, Office_No, Grade)`.
Given that the composite key is `(Roll_No, Course_ID)`, demonstrate step-by-step normalization into 1NF, 2NF, and 3NF.

**Answer:**
#### 1. Identification of Functional Dependencies
From business domain rules:
- $FD_1: \{\text{Roll\_No}, \text{Course\_ID}\} \rightarrow \text{Grade}$ (Grade depends on both student and course).
- $FD_2: \text{Roll\_No} \rightarrow \text{Student\_Name}$ (Student name depends only on `Roll_No`).
- $FD_3: \text{Course\_ID} \rightarrow \{\text{Course\_Name}, \text{Instructor\_Name}\}$ (Course attributes depend only on `Course_ID`).
- $FD_4: \text{Instructor\_Name} \rightarrow \text{Office\_No}$ (Instructor office depends on the instructor).

**Primary Key:** Composite key $\{\text{Roll\_No}, \text{Course\_ID}\}$.
- **Prime Attributes:** $\{\text{Roll\_No}, \text{Course\_ID}\}$.
- **Non-Prime Attributes:** $\{\text{Student\_Name}, \text{Course\_Name}, \text{Instructor\_Name}, \text{Office\_No}, \text{Grade}\}$.

---

#### 2. First Normal Form (1NF)
- *Requirement:* All attribute values must be atomic; no repeating groups.
- *Status:* Assuming each cell stores single atomic values, the table is in 1NF.
- *Current Table:*
  $$\text{ENROLLMENT\_1NF}(\underline{\text{Roll\_No}, \text{Course\_ID}}, \text{Student\_Name}, \text{Course\_Name}, \text{Instructor\_Name}, \text{Office\_No}, \text{Grade})$$

---

#### 3. Decomposition into Second Normal Form (2NF)
- *Requirement:* Eliminate all partial dependencies (non-prime attributes depending on a proper subset of the composite primary key).
- *Violations:*
  - In $FD_2$, `Student_Name` depends only on `Roll_No` (part of the composite key).
  - In $FD_3$, `Course_Name` and `Instructor_Name` depend only on `Course_ID` (part of the key).
- *Decomposition:* Isolate the partially dependent attributes into separate tables:
  1. $\text{STUDENT}(\underline{\text{Roll\_No}}, \text{Student\_Name})$
  2. $\text{COURSE}(\underline{\text{Course\_ID}}, \text{Course\_Name}, \text{Instructor\_Name}, \text{Office\_No})$
  3. $\text{ENROLLMENT}(\underline{\text{Roll\_No}, \text{Course\_ID}}, \text{Grade})$
- *Result:* All relations are now in 2NF because all non-prime attributes are fully dependent on their respective complete primary keys.

---

#### 4. Decomposition into Third Normal Form (3NF)
- *Requirement:* Eliminate transitive dependencies (non-prime attributes determining other non-prime attributes).
- *Check Tables:*
  - $\text{STUDENT}$: In 3NF (No transitive dependencies).
  - $\text{ENROLLMENT}$: In 3NF (Only `Grade` exists, fully dependent on the key).
  - $\text{COURSE}$: In $\text{Course\_ID} \rightarrow \text{Instructor\_Name}$ and $\text{Instructor\_Name} \rightarrow \text{Office\_No}$. Here, `Office_No` is transitively dependent on `Course_ID` through `Instructor_Name`!
- *Decomposition of COURSE:*
  1. $\text{COURSE}(\underline{\text{Course\_ID}}, \text{Course\_Name}, \text{Instructor\_Name})$
     *(`Instructor_Name` is an $FK$ referencing `INSTRUCTOR`).*
  2. $\text{INSTRUCTOR}(\underline{\text{Instructor\_Name}}, \text{Office\_No})$

---

#### 5. Final 3NF Schema Architecture
1. $\text{STUDENT}(\underline{\text{Roll\_No}}, \text{Student\_Name})$
2. $\text{COURSE}(\underline{\text{Course\_ID}}, \text{Course\_Name}, \text{Instructor\_Name})$
3. $\text{INSTRUCTOR}(\underline{\text{Instructor\_Name}}, \text{Office\_No})$
4. $\text{ENROLLMENT}(\underline{\text{Roll\_No}, \text{Course\_ID}}, \text{Grade})$

This decomposition achieves zero redundancy, completely eliminates update anomalies, preserves all functional dependencies, and guarantees a lossless join.

## Common Mistakes to Avoid
- Failing to identify all composite primary keys before testing for 2NF partial dependencies.
- Believing a table with a single-attribute primary key can violate 2NF; it cannot, as no proper subset of the key exists.
- Decomposing a relation in a manner that loses functional dependencies or creates spurious tuples (lossy join).
- Assuming higher normalization is always superior; extreme normalization (e.g., beyond 3NF) introduces multiple joins that can degrade read performance in OLAP systems.


#### Worked Example: Step-by-Step Solution
1. Step 1: Initial analysis.
2. Step 2: Formal verification.
