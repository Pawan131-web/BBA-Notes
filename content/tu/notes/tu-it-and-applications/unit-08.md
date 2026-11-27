This unit examines database management systems and enterprise data architecture. Students analyze fundamental database concepts, data independence, and data dictionaries; evaluate the ANSI/SPARC Three-Schema DBMS Architecture spanning external, conceptual, and internal levels; contrast database management systems with traditional flat-file processing across redundancy, consistency, and security dimensions; survey classic and modern data models including hierarchical, network, and relational structures; and investigate enterprise database applications powering core banking, inventory tracking, airline reservations, and modern analytics.

| Term | Meaning |
| --- | --- |
| Database | An organized, integrated collection of logically related data stored with minimal redundancy to serve multiple business applications. |
| Database Management System (DBMS) | A software suite that facilitates the creation, maintenance, querying, and administrative control of computerized databases. |
| Data Independence | The capacity to modify schema definitions at one level of a database system without necessitating alterations to schemas at higher levels. |
| Physical Data Independence | The immunity of the conceptual database schema to changes in the underlying physical storage structures and file access methods. |
| Logical Data Independence | The immunity of external user views and application programs to modifications made to the global conceptual logical schema. |
| Relational Data Model | A data model that organizes enterprise data into two-dimensional tables (relations) consisting of rows (tuples) and columns (attributes). |
| Primary Key | An attribute or combination of attributes that uniquely identifies each individual record (tuple) within a database table. |
| Foreign Key | An attribute in a database table that matches the primary key of another table, establishing a referential link between relations. |

## Database Concepts and Data Independence

In contemporary business enterprises, operational data serves as the foundation for transaction processing, financial auditing, and strategic analytics:

**1. Fundamental Database Terminology**
- **Data**: Raw, unprocessed facts, numbers, dates, and symbols lacking business context (e.g., `45000`, `2026-11-21`).
- **Information**: Data that has been processed, structured, categorized, and presented in a meaningful context to facilitate decision-making (e.g., "Monthly payroll expense for Unit B was NPR 45,000 in November 2026").
- **Metadata**: "Data about data"—structured definitions recorded in a **Data Dictionary (System Catalog)** that describe table schemas, attribute data types, field lengths, primary key constraints, foreign key relationships, and user access permissions.
- **Database Administrator (DBA)**: The senior technical professional responsible for physical database design, performance tuning, security provisioning, backup scheduling, and disaster recovery planning.

**2. The Concept of Data Independence**
In early computing, applications were tightly coupled to physical storage media; changing a record layout required rewriting every computer program accessing that file. Modern database systems achieve **Data Independence**—the separation of data definitions from the application programs that manipulate them:
- **Logical Data Independence**: The ability to modify the conceptual schema (adding a new table, adding an attribute, or altering relationship rules) without requiring modifications to existing external views or user application programs.
- **Physical Data Independence**: The ability to alter the physical internal storage structure (migrating from spinning hard disks to NVMe SSD arrays, reorganizing disk indexing B-trees, or altering file compression algorithms) without modifying the conceptual logical schema or external application code.

## DBMS Architecture and Three-Schema Framework

To provide data independence and isolate users from low-level physical storage details, the American National Standards Institute (ANSI/SPARC) established the **Three-Schema Architecture**:

```
[ External View 1 ]   [ External View 2 ]   [ External View 3 ]   <- External Level (User Views)
         \                    |                    /
          -----------------------------------------
                              |
                   [ Conceptual Schema ]                          <- Conceptual Level (Logical Schema)
                              |
                   [ Internal Schema ]                            <- Internal Level (Physical Storage)
                              |
                   [ Physical Database ]
```

**1. External Level (View Level)**
The highest layer of database abstraction, describing the specific subset of the database relevant to individual end users or application programs:
- Different departments see customized, restricted **views** of the identical underlying database.
- *Example*: A payroll clerk views employee bank account numbers and salary rates but cannot see clinical medical history; a corporate medical officer views health records but cannot view executive compensation.
- External views protect confidentiality and shield users from unneeded organizational complexity.

**2. Conceptual Level (Logical Level)**
The global, community-wide logical view of the entire database:
- Describes **what data is stored** in the database and the logical relationships among entities.
- Specifies all entity tables, attributes, data types, and business integrity constraints (such as primary key uniqueness and foreign key referential integrity).
- Completely independent of physical storage hardware and software applications.

**3. Internal Level (Physical Level)**
The lowest layer of database abstraction, describing **how data is physically stored** on secondary storage media:
- Specifies record blocking factors, data compression formats, encryption algorithms, hashing methods, index structures (B+ trees), and physical file allocation paths on storage drives.

## Database Systems Versus Traditional File Systems

Prior to the advent of database management systems, organizations utilized **Traditional Flat-File Processing Systems**, where each corporate department developed its own independent computer programs and private text or binary data files. This legacy architecture suffered from severe structural limitations:

| Evaluation Dimension | Traditional File Processing System | Modern Database Management System (DBMS) |
| --- | --- | --- |
| **Data Redundancy** | High; identical customer details duplicated across sales, billing, and shipping files. | Minimal; data is stored once in a centralized or logically coordinated structure. |
| **Data Inconsistency** | Frequent; updating an address in the sales file leaves old addresses in shipping files. | Prevented; updating a single master entity immediately reflects across all user views. |
| **Data Isolation** | High; data is scattered across disparate proprietary file formats, preventing cross-queries. | Unified; standard relational schemas permit multi-table JOIN operations seamlessly. |
| **Program-Data Dependency**| Severe; altering a single field length requires rewriting and recompiling all programs. | High Data Independence; physical and logical schemas are decoupled from applications. |
| **Concurrent Access** | Poor; opening a file locks out other users or causes catastrophic overwrites. | Sophisticated concurrency control (locking, timestamps) enables thousands of simultaneous users. |
| **Security & Privacy** | Crude; basic file-level OS permissions (read/write), difficult to enforce field-level privacy. | Granular Role-Based Access Control (RBAC); permissions enforced at column/row levels. |
| **Crash Recovery & ACID** | Primitive; power interruption during file writing causes corrupted data and partial states. | Full **ACID Compliance**; transaction logging guarantees rollback and durability. |

**The ACID Properties of Database Transactions**
A transaction is a single logical unit of database work (such as transferring money between two bank accounts). A robust DBMS enforces the four **ACID properties**:
- **Atomicity**: "All or nothing"—either all operations of a transaction complete successfully, or the entire transaction is rolled back to its initial state if a failure occurs.
- **Consistency**: A transaction transitions the database from one valid state satisfying all integrity constraints to another valid state.
- **Isolation**: Concurrent transactions execute independently without interfering with each other's intermediate uncommitted states.
- **Durability**: Once a transaction commits, its modifications are permanently recorded in non-volatile storage and survive even sudden hardware crashes.

## Data Models: Hierarchical, Network, and Relational

A **data model** is an integrated collection of concepts for describing data, data relationships, data semantics, and consistency constraints:

**1. Hierarchical Data Model (1960s)**
Organizes data into a top-down, tree-like structure composed of nodes:
- Each record type represents a node; relationships represent parent-child links.
- *Strict Rule*: A parent node can have multiple child nodes, but **each child node can have exactly one parent node** (strict $1:N$ relationship).
- *Limitation*: Cannot model natural many-to-many ($M:N$) relationships (such as students enrolling in multiple courses, and courses containing multiple students) without duplicating data nodes.
- *Classic Implementation*: IBM Information Management System (IMS).

**2. Network Data Model (CODASYL, 1970s)**
Expands the hierarchical model by replacing strict trees with flexible graph structures:
- A child record (called a **member**) can have **multiple parent records** (called **owners**).
- Successfully models many-to-many relationships through complex pointer linkages.
- *Limitation*: Complex physical pointer networks make database navigation, schema modification, and query design extraordinarily difficult.

**3. Relational Data Model (E.F. Codd, 1970 - Present)**
Formulated by Edgar F. Codd at IBM, the relational model eliminated physical pointers entirely by establishing a mathematical foundation based on first-order predicate logic and set theory:
- Data is represented purely as two-dimensional tables called **Relations**.
- *Terminology Mapping*:
  - Table = Relation
  - Row = Tuple / Record
  - Column = Attribute / Field
  - Column Domain = Data type and valid range of values
- *Relationships via Keys*: Relations link to each other dynamically through matching **Foreign Keys** rather than hardwired physical pointers.
- *Declarative Querying*: Users specify *what* data they desire using **Structured Query Language (SQL)** rather than coding procedural navigation routines.
- *Dominant Relational Engines*: Oracle Database, Microsoft SQL Server, MySQL, PostgreSQL, SQLite.

## Database Applications and Enterprise Information Systems

Database management systems serve as the transactional and analytical backbone of contemporary enterprise commerce:

**1. Banking and Financial Management**
Core banking platforms maintain distributed relational databases to track customer deposit accounts, loan amortizations, and real-time electronic fund settlements. Distributed lock management ensures that balance deductions at an ATM and automatic direct debit checks are processed sequentially with absolute ACID guarantees.

**2. Airline and Travel Reservation Systems**
Global Distribution Systems (Sabre, Amadeus) manage massive distributed databases containing real-time flight schedules, seat inventories, passenger fare classes, and ticketing records across thousands of concurrent travel booking agencies worldwide.

**3. Enterprise Resource Planning (ERP) and Supply Chain Systems**
Integrated corporate databases (SAP S/4HANA, Oracle ERP) link inventory warehouses with production assembly lines, procurement purchase orders, and general accounting ledgers, ensuring synchronized operations across global business divisions.

**4. E-Commerce Platforms and Customer Relationship Management**
Digital retailers utilize relational and NoSQL databases to catalog millions of product stock-keeping units (SKUs), track real-time shopping cart states, record order delivery histories, and serve personalized product recommendations based on past purchase behavior.

## Quick revision

- A database is an integrated, organized collection of related data stored with minimal redundancy to serve multiple business applications.
- Data consists of raw facts; information is processed meaningful data; metadata describes data definitions stored in a data dictionary.
- The ANSI/SPARC Three-Schema Architecture provides data independence via External (user views), Conceptual (logical schema), and Internal (physical storage) layers.
- Logical data independence insulates user views from conceptual schema modifications; physical data independence insulates conceptual schema from storage media changes.
- DBMS eliminates the major flaws of flat-file systems: data redundancy, inconsistency, data isolation, and program-data dependence.
- Reliable transactions must satisfy the ACID properties: Atomicity, Consistency, Isolation, and Durability.
- The Hierarchical model uses tree structures ($1:N$ only); the Network model uses graphs allowing multiple parents; the Relational model uses two-dimensional tables (relations).
- In the relational model, tables link via Primary Keys and Foreign Keys, queried through declarative SQL.
- Enterprise applications include core banking, airline reservation systems (GDS), ERP platforms, and e-commerce shopping engines.

## Answer-writing outlines

- **10-Mark Question: Describe the ANSI/SPARC Three-Schema Architecture of a DBMS and Explain How It Achieves Physical and Logical Data Independence**
  - **Introduction**: Define DBMS architecture; state the primary objective of the three-schema framework (isolating user views from physical storage realities).
  - **The Three Schema Levels**:
    - *External Level*: Multiple user views; customized access permissions; role-specific data presentation.
    - *Conceptual Level*: Global logical structure of the entire enterprise database; entities, attributes, relationships, integrity constraints.
    - *Internal Level*: Physical record layouts, indexing structures (B+ trees), file allocation paths, data encryption.
  - **Data Independence Mechanisms**:
    - *Logical Data Independence*: Altering conceptual schema without rewriting user applications.
    - *Physical Data Independence*: Changing physical storage drives or index methods without changing conceptual schema.
  - **Diagram**: Illustrate the three levels with mapping arrows between external, conceptual, and internal layers.
  - **Conclusion**: Summarize how this abstraction drastically lowers corporate software maintenance costs when storage or business rules evolve.

- **5-Mark Question: Explain the Four ACID Properties of a Database Transaction with Illustrative Banking Examples**
  - **Atomicity**: The entire money transfer completes, or nothing changes (debit and credit must both happen).
  - **Consistency**: Account balances must not violate business rules (no negative balance below overdraft limit).
  - **Isolation**: Simultaneous transfers on the same account do not read half-completed intermediate balances.
  - **Durability**: Once transfer confirmation is logged, the new balance persists even if the power fails immediately.

## Practice questions

1. What is the fundamental difference between traditional file processing systems and modern database management systems? Detail four critical advantages of a DBMS.
2. Explain the ANSI/SPARC Three-Schema architecture. How does it separate user application programs from low-level physical disk storage?
3. Define the relational data model. What are tuples, attributes, relations, primary keys, and foreign keys?
4. Explain the four ACID properties required of every enterprise database transaction. What occurs if Atomicity is violated during an online payment?
5. Distinguish between Hierarchical, Network, and Relational data models with respect to relationship modeling capabilities.
