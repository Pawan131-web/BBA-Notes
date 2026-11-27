## Unit Overview
Unit 3 presents the formal theoretical foundations of Edgar F. Codd's Relational Data Model and the rigorous structural constraints that preserve consistency across relational databases. Students explore the core mathematical definitions of relations, tuples, domains, attributes, and degree versus cardinality. The unit analyzes domain constraints, key constraints, entity integrity, and referential integrity (foreign keys). Finally, the unit covers the complete 7-step mapping algorithm for systematically translating conceptual ER diagrams into fully normalized relational schemas.

## Relational Model Concepts and Terminology
The **Relational Model** represents a database as a collection of two-dimensional tables called **relations**. It was formally proposed by Dr. Edgar F. Codd of IBM in 1970 and became the dominant database paradigm globally.

- **Formal Terminology vs. Informal Table Terms:**
  - *Relation:* A two-dimensional table consisting of rows and columns.
  - *Tuple:* A single row in a relation, representing a specific record of related data values.
  - *Attribute:* A named column in a relation, representing a distinct data field.
  - *Domain ($D$):* The set of all permissible atomic values that an attribute can assume.
  - *Relation Schema $R(A_1, A_2, \dots, A_n)$:* The structural definition consisting of the relation name $R$ and a list of attributes $A_i$.
  - *Degree (Arity):* The total number of attributes (columns) in a relation schema.
  - *Cardinality:* The total number of tuples (rows) currently stored in a relation instance.

| Formal Relational Term | Informal File/Table Term | Practical Meaning |
| :--- | :--- | :--- |
| **Relation** | Table | The complete structured data entity |
| **Tuple** | Row / Record | Single entity instance |
| **Attribute** | Column / Field | Specific property or measurement |
| **Domain** | Data Type / Permissible Values | Allowed range and format of values |
| **Relation State** | Table Contents | Set of current rows at time $t$ |

## Domain Constraints
**Domain constraints** specify that within each tuple, the value of each attribute $A$ must be an atomic value from the physical domain $\text{dom}(A)$.
- **Data Types:** Standard primitive domains include integers, floating-point numbers, characters, strings, dates, and booleans.
- **Range Constraints:** Business rules restricting numerical boundaries (e.g., $18 \le \text{Age} \le 65$).
- **Null Values:** A special marker indicating that an attribute value is unknown, currently missing, or not applicable. Domain constraints specify whether an attribute allows `NULL` or enforces `NOT NULL`.

## Key Constraints and Candidate Keys

| Key Classification | Uniqueness Enforced | Nullable | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **Superkey** | Yes | Yes (unless restricted) | Tuple uniqueness |
| **Candidate Key** | Yes | No (for PK candidates) | Minimal superkey with zero redundancy |
| **Primary Key** | Yes | Strictly No (Entity Integrity) | Principal tuple identifier |
| **Foreign Key** | Matches Referenced PK | Yes (unless NOT NULL) | Cross-table referential integrity |

A fundamental requirement of the relational model is that no two tuples in a relation state can have identical values across all their attributes.

![Relational Constraints](/notes-media/tu-database-management-system/unit-03/fig-01-relational-constraints.svg)

1. **Superkey ($SK$):** A set of one or more attributes that uniquely identifies each tuple in a relation. If $SK$ is a superkey, then no two distinct tuples in any valid relation state can have identical values on $SK$.
2. **Candidate Key ($CK$):** A minimal superkey. A superkey $K$ is a candidate key if removing any attribute from $K$ causes it to lose its uniqueness property.
3. **Primary Key ($PK$):** The specific candidate key chosen by the database designer to uniquely identify tuples in the relation. In relational schema notation, primary key attributes are underlined.
4. **Alternate (Secondary) Key:** Any candidate key that was not selected as the primary key.
5. **Foreign Key ($FK$):** An attribute or set of attributes in a referencing relation that matches the primary key of a referenced relation, establishing a logical cross-table association.

> **Mnemonic:** Remember the key hierarchy with **"SC-PAF"**: **S**uperkey, **C**andidate key, **P**rimary key, **A**lternate key, and **F**oreign key.

## Entity Integrity and Referential Integrity
Integrity constraints guarantee that data modifications (insertions, updates, deletions) do not result in corrupted or inconsistent data states.

1. **Entity Integrity Constraint:**
   - *Rule:* No primary key value can be `NULL` in any tuple of a base relation:
$$\forall t \in r(R), \quad t[PK] \ne \text{NULL}$$
   - *Rationale:* The primary key identifies individual tuples. If a primary key attribute were null, the database could not differentiate that tuple from others, violating uniqueness.
2. **Referential Integrity Constraint:**
   - *Rule:* A foreign key value in a referencing relation $R_1$ must either match an existing primary key value in the referenced relation $R_2$, or be completely `NULL`:
$$\forall t_1 \in r_1(R_1), \quad t_1[FK] = t_2[PK] \text{ for some } t_2 \in r_2(R_2) \quad \lor \quad t_1[FK] = \text{NULL}$$
   - *Enforcement Actions on Deletion/Update of Referenced Tuples:*
     - *RESTRICT (REJECT):* Disallows the deletion/update if referencing child tuples exist.
     - *CASCADE:* Automatically deletes or updates referencing child tuples.
     - *SET NULL:* Sets the foreign key attributes of referencing child tuples to `NULL`.
     - *SET DEFAULT:* Sets the foreign key attributes to a pre-defined default value.

## ER-to-Relational Mapping Algorithms
Translating a conceptual ER diagram into a relational schema follows a systematic 7-step algorithmic procedure:

![ER to Relational Flow](/notes-media/tu-database-management-system/unit-03/fig-02-er-to-relational-flow.svg)

- **Step 1: Mapping Regular (Strong) Entity Types:**
  - Create a relation $R$ containing all simple attributes of the strong entity.
  - Choose one of the key attributes as the primary key of $R$.
  - Flatten composite attributes into their simple component fields.
- **Step 2: Mapping Weak Entity Types:**
  - Create a relation $W$ containing all simple attributes of the weak entity.
  - Include the primary key attribute(s) of the identifying owner relation as foreign key attributes in $W$.
  - The primary key of $W$ is the composite of the owner's primary key and the weak entity's partial key.
- **Step 3: Mapping 1:1 Binary Relationship Types:**
  - *Foreign Key Approach (Most common):* Identify one participating relation (preferably with total participation) and embed the primary key of the other relation as a foreign key.
- **Step 4: Mapping 1:N Binary Relationship Types:**
  - Locate the relation on the "Many" ($N$) side of the relationship.
  - Embed the primary key of the relation on the "One" ($1$) side as a foreign key in the "Many" relation.
- **Step 5: Mapping M:N Binary Relationship Types:**
  - Create a new cross-reference (junction / join) relation $J$.
  - Include the primary keys of both participating relations as foreign keys in $J$.
  - The primary key of $J$ is the composite combination of both foreign keys.
  - Include any descriptive relationship attributes in $J$.
- **Step 6: Mapping Multivalued Attributes:**
  - Create a new relation $M$ for the multivalued attribute.
  - Include the primary key of the parent entity as a foreign key in $M$.
  - The primary key of $M$ is the composite combination of the foreign key and the multivalued attribute value itself.
- **Step 7: Mapping N-ary ($N > 2$) Relationships:**
  - Create a new relation and include the primary keys of all participating relations as foreign keys, forming a composite primary key.

## Key Terms
- **Relation:** A mathematical set of tuples conforming to a specified schema; informally, a table.
- **Tuple:** An individual ordered row of attribute values within a relation.
- **Superkey:** A set of attributes that uniquely distinguishes every tuple in a relation.
- **Candidate Key:** A minimal superkey containing no redundant attributes.
- **Primary Key:** The designated candidate key chosen to identify tuples uniquely.
- **Foreign Key:** An attribute set referencing the primary key of another relation to enforce referential integrity.
- **Degree:** The number of attributes (columns) in a relation.
- **Cardinality:** The number of tuples (rows) in a relation state.

## Beyond the Syllabus
In advanced relational database theory, Codd defined twelve fundamental rules (Codd's 12 Rules) that any commercial software system must satisfy to be classified as a truly relational DBMS (RDBMS). Key rules include Rule 1 (The Information Rule: all data must be represented solely as values in table cells), Rule 3 (Systematic Treatment of Null Values), and Rule 4 (Active Online Catalog Based on the Relational Model). Modern relational engines also implement Object-Relational Database Management System (ORDBMS) standards (SQL:1999 and SQL:2003), supporting user-defined structured types, table inheritance, and array types.

## Quick Revision Box
- The relational model represents data as mathematical relations (tables) with tuples (rows) and attributes (columns).
- Degree equals the number of columns; Cardinality equals the current number of rows.
- Domain constraints enforce data type validity, range limits, and nullability.
- A Superkey guarantees uniqueness; a Candidate Key is a minimal superkey with no redundant attributes.
- The Primary Key is the designated candidate key; it cannot contain NULL values (Entity Integrity).
- Referential Integrity mandates that foreign keys must match a valid parent primary key or be NULL.
- Regular entities map to individual tables with primary keys chosen from their key attributes.
- Weak entities include their owner's primary key as part of their composite primary key.
- 1:N relationships are mapped by placing the "One" side's primary key as a foreign key into the "Many" relation.
- M:N relationships require a separate junction table whose primary key is the composite of both foreign keys.

## Exam-Style Questions

### Short Questions
1. Distinguish between the degree and cardinality of a relation.
2. Define candidate key and primary key.
3. State the Entity Integrity constraint in formal relational notation.
4. What is a foreign key, and what condition must it satisfy under referential integrity?
5. How is a multivalued attribute in an ER diagram mapped into relational schema?
6. Identify three referential integrity violation actions that a DBMS can execute on deletion.

### 5-Mark Questions
1. Compare superkey, candidate key, primary key, and alternate key with a concrete example table.
2. Explain the Entity Integrity and Referential Integrity constraints. Provide real-world violation examples.
3. Describe the procedure for mapping a 1:N binary relationship and an M:N binary relationship into relational tables.
4. Given the relation `STUDENT(Roll_No, Reg_No, Name, Email, Class_ID)`, identify potential candidate keys and justify your selection of the primary key.

### 10-Mark Questions
1. Detail the complete 7-step algorithm for converting an Entity-Relationship (ER) diagram into a Relational Schema. Illustrate each step with an ER component and the resulting table structure.
2. "Integrity constraints preserve the accuracy and reliability of enterprise databases." Discuss the four major types of constraints in the relational model. Analyze how modern relational engines enforce referential integrity during update and delete operations.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Explain the difference between a Superkey, a Candidate Key, and a Primary Key using an illustrative example table.

**Answer:**
In the Relational Model, identifying individual tuples uniquely is achieved through a hierarchy of keys:

1. **Superkey ($SK$):**
   - *Definition:* Any set of one or more attributes that, taken collectively, uniquely identifies a tuple within a relation.
   - *Property:* A superkey may contain redundant attributes that are unnecessary for uniqueness.
2. **Candidate Key ($CK$):**
   - *Definition:* A minimal superkey. A superkey is a candidate key if no proper subset of its attributes is itself a superkey.
   - *Property:* It guarantees uniqueness without any superfluous attributes. A relation can possess multiple candidate keys.
3. **Primary Key ($PK$):**
   - *Definition:* The specific candidate key chosen by the database designer as the principal mechanism for identifying tuples.
   - *Property:* It is strictly enforced to be unique and cannot contain `NULL` values (Entity Integrity).

**Illustrative Example:**
Consider an `EMPLOYEE` table with schema:
$$\text{EMPLOYEE}(\underline{\text{Emp\_ID}}, \text{Citizenship\_No}, \text{Name}, \text{Email}, \text{Department})$$
Assume that `Emp_ID`, `Citizenship_No`, and `Email` are each unique across all employees.

- **Superkeys:**
  - $\{\text{Emp\_ID}\}$, $\{\text{Citizenship\_No}\}$, $\{\text{Email}\}$
  - $\{\text{Emp\_ID}, \text{Name}\}$, $\{\text{Citizenship\_No}, \text{Department}\}$, $\{\text{Emp\_ID}, \text{Email}, \text{Name}\}$
  *(The composite sets are superkeys because they uniquely identify tuples, but they contain redundant attributes like `Name`).*
- **Candidate Keys:**
  - $CK_1 = \{\text{Emp\_ID}\}$, $CK_2 = \{\text{Citizenship\_No}\}$, $CK_3 = \{\text{Email}\}$
  *(Each is minimal; removing any attribute destroys uniqueness).*
- **Primary Key:**
  - The designer selects $PK = \{\text{Emp\_ID}\}$ due to its compact integer size and organizational stability.
  - $CK_2$ and $CK_3$ become **Alternate Keys**.

#### Model Answer 2 (10 Marks)
**Question:** Detail the systematic ER-to-relational mapping algorithm for 1:1, 1:N, and M:N relationships, as well as multivalued attributes. Provide schema examples for each.

**Answer:**
Mapping a conceptual ER diagram into a relational schema is an algorithmic process that preserves semantic associations, keys, and constraints.

#### 1. Mapping 1:1 Binary Relationships
Three alternative strategies exist, with the Foreign Key approach being the industry standard:
- **Foreign Key Approach:** Choose one of the relations—preferably the one with total participation—and embed the primary key of the other relation as a foreign key ($FK$). Also include any attributes of the relationship in that relation.
- *Schema Example:* An employee manages a department:
  - $\text{EMPLOYEE}(\underline{\text{Emp\_ID}}, \text{Name}, \text{Salary})$
  - $\text{DEPARTMENT}(\underline{\text{Dept\_ID}}, \text{Dept\_Name}, \text{Manager\_Emp\_ID}, \text{Start\_Date})$
  *(Here, `Manager_Emp_ID` is an $FK$ referencing `EMPLOYEE(Emp_ID)` with a `UNIQUE` constraint to enforce 1:1).*

#### 2. Mapping 1:N Binary Relationships
- **Procedure:** Identify the relation on the "Many" ($N$) side of the relationship. Embed the primary key of the relation on the "One" ($1$) side as a foreign key in the "Many" relation. Include any relationship attributes in the "Many" relation.
- *Rationale:* Each entity on the "Many" side is associated with at most one entity on the "One" side; thus, storing the single parent key avoids repeating groups.
- *Schema Example:* A department employs multiple employees:
  - $\text{DEPARTMENT}(\underline{\text{Dept\_ID}}, \text{Dept\_Name})$
  - $\text{EMPLOYEE}(\underline{\text{Emp\_ID}}, \text{Name}, \text{Salary}, \text{Dept\_ID})$
  *(`Dept_ID` in `EMPLOYEE` is an $FK$ referencing `DEPARTMENT(Dept_ID)`).*

#### 3. Mapping M:N Binary Relationships
- **Procedure:** A direct foreign key cannot be placed in either original relation without creating multivalued attributes or massive data redundancy. Therefore, create a **new junction (cross-reference) relation** $J$.
- Embed the primary keys of both participating relations as foreign keys in $J$.
- The primary key of $J$ is the composite combination of both foreign keys.
- Include any descriptive attributes of the relationship in $J$.
- *Schema Example:* Employees work on projects:
  - $\text{EMPLOYEE}(\underline{\text{Emp\_ID}}, \text{Name})$
  - $\text{PROJECT}(\underline{\text{Proj\_ID}}, \text{Proj\_Name}, \text{Budget})$
  - $\text{WORKS\_ON}(\underline{\text{Emp\_ID}, \text{Proj\_ID}}, \text{Hours})$
  *(`Emp_ID` references `EMPLOYEE`, `Proj_ID` references `PROJECT`).*

#### 4. Mapping Multivalued Attributes
- **Procedure:** A multivalued attribute violates the First Normal Form (atomicity). To map it, create a new relation $R_{multivalued}$.
- Include the primary key of the parent entity as a foreign key in $R_{multivalued}$.
- The primary key of the new relation is the composite combination of the foreign key and the multivalued attribute itself.
- *Schema Example:* An employee with multiple contact phone numbers:
  - $\text{EMPLOYEE}(\underline{\text{Emp\_ID}}, \text{Name}, \text{Salary})$
  - $\text{EMP\_PHONE}(\underline{\text{Emp\_ID}, \text{Phone\_Number}})$
  *(`Emp_ID` is an $FK$ referencing `EMPLOYEE`).*

This structured mapping ensures zero data loss, enforces relational integrity, and satisfies foundational normalization rules.

## Common Mistakes to Avoid
- Placing foreign keys on the "One" side of a 1:N relationship; foreign keys must always be placed on the "Many" side to prevent multivalued attributes.
- Creating a separate table for a 1:N relationship when embedding an FK on the "Many" side is far more computationally efficient.
- Omitting the owner's primary key when mapping weak entities, which leaves the weak entity table without a valid primary key.
- Allowing primary key attributes to accept `NULL` values, which violates the Entity Integrity rule.


#### Worked Example: Step-by-Step Solution
1. Step 1: Initial analysis.
2. Step 2: Formal verification.
