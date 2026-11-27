## Unit Overview
Unit 4 covers Structured Query Language (SQL)—the international ANSI/ISO standard declarative language for relational database management systems. Students master Data Definition Language (DDL) for creating and modifying schema structures, Data Manipulation Language (DML) for inserting, updating, and querying records, advanced multi-table joins (inner, outer, cross), grouping with aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), nested subqueries, and database views for security and query abstraction.

## Data Definition Language (DDL)
DDL commands are used to define, alter, and manage database structural objects such as tables, schemas, indexes, and views.

![SQL Commands](/notes-media/tu-database-management-system/unit-04/fig-01-sql-commands.svg)

1. **`CREATE TABLE`:** Defines a new relation schema specifying attribute names, data types, and integrity constraints:
```sql
CREATE TABLE Department (
    Dept_ID INT PRIMARY KEY,
    Dept_Name VARCHAR(50) NOT NULL UNIQUE,
    Location VARCHAR(100)
);

CREATE TABLE Employee (
    Emp_ID INT PRIMARY KEY,
    Emp_Name VARCHAR(60) NOT NULL,
    Salary DECIMAL(10, 2) CHECK (Salary > 0),
    Dept_ID INT,
    Hire_Date DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);
```
2. **`ALTER TABLE`:** Modifies an existing table structure by adding, dropping, or modifying columns and constraints:
```sql
ALTER TABLE Employee ADD Email VARCHAR(100) UNIQUE;
ALTER TABLE Employee DROP COLUMN Location;
```
3. **`DROP TABLE`:** Completely removes a table definition and all its data tuples from the database catalog:
```sql
DROP TABLE Department CASCADE;
```
4. **`TRUNCATE TABLE`:** Deletes all tuples from a table quickly while keeping the table structure intact for future insertions.

## Data Manipulation Language (DML)
DML statements enable users to manipulate and modify the tuple instances stored inside database tables:
1. **`INSERT`:** Inserts new tuples into an existing relation:
```sql
INSERT INTO Department (Dept_ID, Dept_Name, Location)
VALUES (101, 'Finance', 'Kathmandu');

INSERT INTO Employee (Emp_ID, Emp_Name, Salary, Dept_ID)
VALUES (1001, 'Sita Sharma', 65000.00, 101);
```
2. **`UPDATE`:** Modifies attribute values of existing tuples satisfying a predicate condition:
```sql
UPDATE Employee
SET Salary = Salary * 1.10
WHERE Dept_ID = 101;
```
3. **`DELETE`:** Removes specific tuples satisfying a `WHERE` condition:
```sql
DELETE FROM Employee
WHERE Emp_ID = 1001;
```

> **Mnemonic:** Remember the 4 core DML commands with **"ISUD"**: **I**nsert, **S**elect, **U**pdate, and **D**elete.

## SQL Queries and Basic Retrieval
The standard SQL retrieval command is the `SELECT` statement. The logical processing order differs from written syntax order:
- **Written Syntax:** `SELECT` $\rightarrow$ `FROM` $\rightarrow$ `WHERE` $\rightarrow$ `GROUP BY` $\rightarrow$ `HAVING` $\rightarrow$ `ORDER BY`
- **Execution Order:** `FROM` $\rightarrow$ `WHERE` $\rightarrow$ `GROUP BY` $\rightarrow$ `HAVING` $\rightarrow$ `SELECT` $\rightarrow$ `ORDER BY`

```sql
SELECT Emp_Name, Salary
FROM Employee
WHERE Salary >= 50000 AND Dept_ID = 101
ORDER BY Salary DESC;
```

## Aggregate Functions and Grouping
Aggregate functions perform mathematical operations over a column of values to return a single summarized scalar value.

| Function | Operation | Example Usage |
| :--- | :--- | :--- |
| `COUNT()` | Returns the number of tuples or non-null values | `SELECT COUNT(*) FROM Employee;` |
| `SUM()` | Calculates total sum of a numeric column | `SELECT SUM(Salary) FROM Employee;` |
| `AVG()` | Calculates arithmetic mean of numeric values | `SELECT AVG(Salary) FROM Employee;` |
| `MIN()` | Returns minimum attribute value | `SELECT MIN(Salary) FROM Employee;` |
| `MAX()` | Returns maximum attribute value | `SELECT MAX(Salary) FROM Employee;` |

#### The `GROUP BY` and `HAVING` Clauses
- **`GROUP BY`:** Partitions table tuples into subsets based on matching values in grouping attributes.
- **`HAVING`:** Filters grouped partitions based on aggregate conditions (contrasting with `WHERE`, which filters individual tuples before grouping).
```sql
SELECT Dept_ID, COUNT(*) AS Total_Staff, AVG(Salary) AS Average_Salary
FROM Employee
WHERE Salary > 30000
GROUP BY Dept_ID
HAVING COUNT(*) >= 5
ORDER BY Average_Salary DESC;
```

## Table Joins and Multi-Table Queries
Relational databases split data across normalized tables. Joins combine tuples from two or more relations based on related attributes.

![SQL Joins](/notes-media/tu-database-management-system/unit-04/fig-02-sql-joins.svg)

1. **Inner Join:** Returns tuples that have matching values in both tables:
```sql
SELECT E.Emp_Name, D.Dept_Name, E.Salary
FROM Employee E
INNER JOIN Department D ON E.Dept_ID = D.Dept_ID;
```
2. **Left Outer Join:** Returns all tuples from the left table and matching tuples from the right table. For non-matching right tuples, null values are populated:
```sql
SELECT E.Emp_Name, D.Dept_Name
FROM Employee E
LEFT JOIN Department D ON E.Dept_ID = D.Dept_ID;
```
3. **Right Outer Join:** Returns all tuples from the right table and matching tuples from the left table.
4. **Full Outer Join:** Combines the results of both Left and Right outer joins, displaying all rows from both tables with nulls where joins do not match.

## Subqueries and Nested Queries
A **subquery** is a `SELECT` query nested inside another SQL statement (the outer query). Subqueries can appear in `WHERE`, `FROM`, or `HAVING` clauses:
1. **Single-Row (Scalar) Subquery:** Returns a single value to compare with operators (`=`, `<`, `>`):
```sql
SELECT Emp_Name, Salary
FROM Employee
WHERE Salary > (SELECT AVG(Salary) FROM Employee);
```
2. **Multiple-Row Subquery:** Returns a set of values, evaluated using set operators (`IN`, `NOT IN`, `ANY`, `ALL`):
```sql
SELECT Emp_Name
FROM Employee
WHERE Dept_ID IN (SELECT Dept_ID FROM Department WHERE Location = 'Kathmandu');
```
3. **Correlated Subquery:** An inner query that references columns from the outer query tuple, executing once for every row evaluated by the outer query:
```sql
SELECT E.Emp_Name, E.Salary, E.Dept_ID
FROM Employee E
WHERE E.Salary > (SELECT AVG(Salary) FROM Employee WHERE Dept_ID = E.Dept_ID);
```

## Database Views and Virtual Tables
A **view** is a virtual relation defined by an underlying stored SQL `SELECT` query. A view does not store data physically on disk; instead, its rows are dynamically generated whenever the view is queried.

```sql
CREATE VIEW High_Salary_Employees AS
SELECT Emp_ID, Emp_Name, Salary, Dept_ID
FROM Employee
WHERE Salary >= 80000;
```
- **Business Benefits of Views:**
  - *Data Security:* Restricts user access to specific rows and columns (e.g., hiding confidential salary data from front-desk staff).
  - *Query Simplicity:* Encapsulates complex, multi-table joins into a simple virtual table for business reporting.
  - *Logical Data Independence:* Insulates applications from underlying table reorganizations.

## Key Terms
- **Structured Query Language (SQL):** Standardized declarative query language for relational databases.
- **DDL:** Commands defining database schemas (`CREATE`, `ALTER`, `DROP`).
- **DML:** Commands manipulating database tuples (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).
- **Inner Join:** An operation matching rows between relations based on join predicates.
- **Outer Join:** A join operation preserving unmatched rows from one or both tables by padding with nulls.
- **Subquery:** A nested query enclosed in parentheses within an outer SQL statement.
- **View:** A virtual table defined by an underlying stored `SELECT` query.

## Beyond the Syllabus
Modern SQL standards support advanced analytical capabilities through **Window Functions** (`OVER (PARTITION BY ... ORDER BY ...)`), including ranking functions (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`) and moving aggregates. In addition, **Common Table Expressions (CTEs)** using the `WITH` clause improve query readability and enable recursive querying of hierarchical structures (e.g., corporate organizational trees and bill-of-materials networks).

## Quick Revision Box
- DDL statements (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) manage schema structures and catalog metadata.
- DML statements (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) manipulate data tuples within relations.
- Logical query processing sequence is: `FROM` $\rightarrow$ `WHERE` $\rightarrow$ `GROUP BY` $\rightarrow$ `HAVING` $\rightarrow$ `SELECT` $\rightarrow$ `ORDER BY`.
- `WHERE` filters individual rows before aggregation; `HAVING` filters aggregated group records.
- Standard aggregate functions are `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`.
- Inner Joins return matching tuples; Left Outer Joins preserve all tuples from the left relation.
- Subqueries can return scalar values, lists (used with `IN`, `ANY`, `ALL`), or tables.
- Correlated subqueries reference outer query columns and evaluate once per candidate outer row.
- Views are virtual tables providing data security, query simplification, and logical data independence.
- `TRUNCATE` rapidly removes all table rows while maintaining schema structure; `DROP` removes the schema entirely.

## Exam-Style Questions

### Short Questions
1. Differentiate between `DROP TABLE` and `TRUNCATE TABLE`.
2. Explain the fundamental operational difference between `WHERE` and `HAVING` clauses.
3. What is the difference between an Inner Join and a Left Outer Join?
4. Write an SQL statement to find the average salary of employees in Department 10.
5. Define a correlated subquery and state how it differs from an independent subquery.
6. State two major security advantages of using database views.

### 5-Mark Questions
1. Write complete SQL DDL statements to create two related tables: `COURSE(Course_ID, Title, Credits)` and `ENROLLMENT(Student_ID, Course_ID, Grade)`. Include primary key, foreign key, and check constraints.
2. Explain SQL aggregate functions. Provide example queries demonstrating `GROUP BY` and `HAVING` clauses.
3. Compare scalar subqueries and multi-row subqueries with illustrative SQL syntax and business scenarios.
4. Explain database views. Discuss how views enhance security and support logical data independence.

### 10-Mark Questions
1. Given the following relational schema:
   - `CUSTOMER(Cust_ID, Cust_Name, City, Rating)`
   - `ORDERS(Order_ID, Order_Date, Cust_ID, Salesman_ID, Amount)`
   Write SQL statements for the following business requirements:
   a) Retrieve customer names and order amounts for orders over Rs. 50,000.
   b) Find total sales amount and number of orders for each customer in 'Kathmandu'.
   c) Display customers who have placed orders exceeding the average order amount across all orders.
   d) List customers who have never placed an order (using an Outer Join and alternatively using `NOT IN`).
   e) Create a view displaying top-rated customers (Rating > 3) and their total expenditure.
2. Critically analyze SQL Join operations. Compare Inner Join, Left Join, Right Join, and Full Outer Join using sample data tables. Explain the internal evaluation process and evaluate performance considerations when joining large enterprise tables.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Differentiate between the `WHERE` clause and the `HAVING` clause in SQL, providing clear syntactical examples for each.

**Answer:**
Both `WHERE` and `HAVING` are filtering clauses in SQL, but they operate at fundamentally different stages of query execution:

| Feature | `WHERE` Clause | `HAVING` Clause |
| :--- | :--- | :--- |
| **Stage of Execution** | Executed before data is grouped (`GROUP BY`). | Executed after grouping and aggregate calculation. |
| **Filtering Level** | Filters individual table tuples/rows. | Filters aggregated groups of rows. |
| **Use with Aggregates** | Cannot contain aggregate functions (`AVG`, `SUM`, etc.). | Specifically designed to filter on aggregate functions. |
| **Clause Dependency** | Can be used with or without `GROUP BY`. | Typically requires a preceding `GROUP BY` clause. |

**Code Example Demonstrating Both Clauses:**
```sql
SELECT Dept_ID, COUNT(*) AS Total_Employees, AVG(Salary) AS Avg_Salary
FROM Employee
WHERE Status = 'Active'             -- WHERE filters individual active employees
GROUP BY Dept_ID                    -- Groups surviving rows by department
HAVING AVG(Salary) > 50000;         -- HAVING filters groups with average salary > 50,000
```

#### Model Answer 2 (10 Marks)
**Question:** Explain the various types of SQL Joins. Illustrate Inner Join, Left Outer Join, Right Outer Join, and Full Outer Join using sample relational tables.

**Answer:**
In a relational database, data is decomposed across normalized tables to eliminate redundancy. **Joins** allow reconstruction of multi-table relationships by combining tuples from two or more relations based on related attributes.

#### Sample Input Tables:
- **`STUDENT` Table:**
  | Student_ID | Name | Major |
  | :--- | :--- | :--- |
  | 1 | Aarav | Finance |
  | 2 | Binod | Marketing |
  | 3 | Chandani | HR |

- **`SCHOLARSHIP` Table:**
  | Student_ID | Amount |
  | :--- | :--- |
  | 1 | 25,000 |
  | 2 | 15,000 |
  | 4 | 30,000 |

#### 1. Inner Join
- *Concept:* Evaluates join predicates and returns only the tuples where matching values exist in both tables. Unmatched tuples from either table are discarded.
- *SQL Query:*
```sql
SELECT S.Student_ID, S.Name, K.Amount
FROM STUDENT S
INNER JOIN SCHOLARSHIP K ON S.Student_ID = K.Student_ID;
```
- *Result:*
  | Student_ID | Name | Amount |
  | :--- | :--- | :--- |
  | 1 | Aarav | 25,000 |
  | 2 | Binod | 15,000 |

  *(Chandani and Student 4 are omitted).*

#### 2. Left Outer Join
- *Concept:* Returns all tuples from the left table (`STUDENT`), along with matched values from the right table (`SCHOLARSHIP`). If no match exists, null values are populated for right-table columns.
- *SQL Query:*
```sql
SELECT S.Student_ID, S.Name, K.Amount
FROM STUDENT S
LEFT JOIN SCHOLARSHIP K ON S.Student_ID = K.Student_ID;
```
- *Result:*
  | Student_ID | Name | Amount |
  | :--- | :--- | :--- |
  | 1 | Aarav | 25,000 |
  | 2 | Binod | 15,000 |
  | 3 | Chandani | NULL |

#### 3. Right Outer Join
- *Concept:* Returns all tuples from the right table (`SCHOLARSHIP`), along with matched values from the left table (`STUDENT`). Where no match exists, null values are populated for left-table columns.
- *SQL Query:*
```sql
SELECT S.Student_ID, S.Name, K.Amount
FROM STUDENT S
RIGHT JOIN SCHOLARSHIP K ON S.Student_ID = K.Student_ID;
```
- *Result:*
  | Student_ID | Name | Amount |
  | :--- | :--- | :--- |
  | 1 | Aarav | 25,000 |
  | 2 | Binod | 15,000 |
  | 4 | NULL | 30,000 |

#### 4. Full Outer Join
- *Concept:* Combines results of both Left and Right outer joins. All tuples from both relations are retained, with nulls substituted whenever a match cannot be found.
- *SQL Query:*
```sql
SELECT S.Student_ID, S.Name, K.Amount
FROM STUDENT S
FULL OUTER JOIN SCHOLARSHIP K ON S.Student_ID = K.Student_ID;
```
- *Result:*
  | Student_ID | Name | Amount |
  | :--- | :--- | :--- |
  | 1 | Aarav | 25,000 |
  | 2 | Binod | 15,000 |
  | 3 | Chandani | NULL |
  | 4 | NULL | 30,000 |

Outer joins are essential in enterprise business intelligence to detect missing associations (e.g., identifying registered students who received zero scholarship support).

## Common Mistakes to Avoid
- Using aggregate functions in the `WHERE` clause (e.g., `WHERE Salary > AVG(Salary)`); aggregate conditions belong strictly in `HAVING` or subqueries.
- Omitting table aliases in multi-table queries, causing ambiguity errors when columns share identical names across tables.
- Forgetting that `NULL` comparisons require `IS NULL` or `IS NOT NULL`, rather than `= NULL` or `!= NULL`.
- Overusing nested subqueries where an indexed `INNER JOIN` executes significantly faster.


#### Worked Example: Step-by-Step Solution
1. Step 1: Initial analysis.
2. Step 2: Formal verification.
