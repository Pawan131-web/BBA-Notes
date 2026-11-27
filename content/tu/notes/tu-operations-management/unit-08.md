## Unit overview
The assignment problem is a specialized case of the transportation problem where $n$ facilities, jobs, or personnel must be assigned to $n$ tasks or machines on a strict one-to-one basis, such that total operational cost, processing time, or distance is minimized (or profit is maximized). This unit examines the mathematical formulation of assignment models and the foundational theorem developed by D. König and E. Egerváry that underpins the Hungarian Method. Students will master the step-by-step execution of the Hungarian algorithm—including row reduction, column reduction, minimum line covering, zero assignment, and matrix shifting. Furthermore, the unit details practical variations, including unbalanced assignment problems ($m \ne n$), prohibited (infeasible) assignments, and converting profit maximization matrices into regret minimization forms.

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Assignment Problem** | A combinatorial optimization model allocating $n$ assignees to $n$ tasks on a strict one-to-one basis to minimize total cost or time. |
| **One-to-One Basis** | The fundamental constraint that each job is assigned to exactly one machine, and each machine performs exactly one job. |
| **Hungarian Method** | An efficient combinatorial algorithm developed by Harold Kuhn based on theorems by König and Egerváry to solve $n \times n$ assignment problems. |
| **Row Reduction** | Subtracting the minimum element of each row from all elements in that row to create at least one zero in every row. |
| **Column Reduction** | Subtracting the minimum element of each column from all elements in that column to create at least one zero in every column. |
| **Opportunity Cost Matrix** | A reduced cost matrix where cell values represent the relative cost penalty of making an assignment compared to the minimum possible cost. |
| **Unbalanced Assignment Problem** | A problem where the number of jobs does not equal the number of available machines ($m \ne n$), requiring dummy rows or columns. |
| **Prohibited Assignment** | An assignment where a specific job cannot be performed by a particular machine due to technical incompatibility, represented by an infinite cost ($M = \infty$). |

## Introduction and Mathematical Formulation of Assignment Problems
In operational management, allocating jobs to machines, delivery drivers to transit routes, or sales executives to regional territories requires optimal pairing.

![Assignment Matrix Problem Structure](/notes-media/tu-operations-management/unit-08/fig-08-assignment-matrix.svg)

**1. Mathematical Linear Integer Programming Model:**
Let $c_{ij}$ be the cost of assigning job $i$ to machine $j$, and let binary decision variable $x_{ij} \in \{0, 1\}$ represent the assignment:
$$\text{Minimize Total Cost } Z = \sum_{i=1}^n \sum_{j=1}^n c_{ij} x_{ij}$$
Subject to:
- Each Job Assigned to Exactly One Machine:
  $$\sum_{j=1}^n x_{ij} = 1 \quad \text{for } i = 1, 2, \dots, n$$
- Each Machine Performs Exactly One Job:
  $$\sum_{i=1}^n x_{ij} = 1 \quad \text{for } j = 1, 2, \dots, n$$
- Binary Decision Restriction:
  $$x_{ij} = \begin{cases} 1 & \text{if job } i \text{ is assigned to machine } j \\ 0 & \text{otherwise} \end{cases}$$

**2. Why Standard Transportation Methods Are Inefficient for Assignment:**
While an assignment problem can theoretically be solved using the transportation simplex method, doing so is highly inefficient. Because every supply $a_i = 1$ and every demand $b_j = 1$, the rim condition requires $n + n - 1 = 2n - 1$ allocations, but a one-to-one assignment contains only $n$ positive allocations. This causes massive **degeneracy** ($n - 1$ zeroes with $\epsilon$), paralyzing transportation simplex calculations. The Hungarian Method bypasses this issue entirely.

## Objectives and Solution of Minimization Problems via Hungarian Method
The Hungarian Method relies on the **Equivalence Theorem**: if a constant is added to or subtracted from every element of any row or column in a cost matrix, the optimal assignment remains identical.

![Hungarian Method Algorithmic Flowchart](/notes-media/tu-operations-management/unit-08/fig-08-hungarian-algorithm.svg)

**Step-by-Step Execution of the Hungarian Algorithm:**
- **Step 1: Row Reduction:** Find the smallest element in each row and subtract it from every element in that row. (Ensures at least one zero in every row).
- **Step 2: Column Reduction:** In the row-reduced matrix, find the smallest element in each column and subtract it from every element in that column. (Ensures at least one zero in every column).
- **Step 3: Test for Optimality (Line Covering):** Draw the minimum number of straight horizontal and vertical lines ($N$) necessary to cover all zeroes in the matrix.
  - If $N = n$ (where $n$ is the order of the square matrix): An **optimal assignment exists**! Proceed to Step 5.
  - If $N < n$: An optimal assignment is not yet possible. Proceed to Step 4.
- **Step 4: Shift Matrix and Create New Zeroes:**
  - Find the smallest uncovered element in the matrix ($k$).
  - Subtract $k$ from all uncovered elements.
  - Add $k$ to elements located at the intersection of two covering lines.
  - Leave elements covered by a single line unchanged.
  - Return to Step 3.
- **Step 5: Make Final Zero Assignments:**
  - Examine rows with exactly one zero; box that zero $[0]^*$ and cross out any other zeroes in its column.
  - Examine columns with exactly one zero; box that zero and cross out other zeroes in its row.
  - Repeat until every job is assigned to exactly one machine.

## Solution of Maximization Assignment Problems and Unbalanced Variations
Real-world operations frequently present non-standard assignment challenges.

**1. Unbalanced Assignment Problems ($m \ne n$):**
- If the number of jobs exceeds machines ($m > n$): Add dummy machines (columns) with zero costs.
- If machines exceed jobs ($n > m$): Add dummy jobs (rows) with zero costs.
- Once balanced into an $n \times n$ matrix, apply the standard Hungarian Method.

**2. Maximization Assignment Problems:**
When the matrix elements represent profits, sales revenues, or productivity ratings rather than costs:
- **Conversion Method (Regret Transformation):**
  - Find the single largest element in the entire profit matrix ($M_{\max}$).
  - Subtract every element in the matrix from $M_{\max}$ ($c_{ij}' = M_{\max} - c_{ij}$).
  - This converts the profit maximization problem into an equivalent opportunity loss minimization problem.
  - Solve the resulting matrix using the standard minimization Hungarian Method.

**3. Infeasible / Prohibited Assignments:**
If an operator lacks the technical certification to operate a specific machine, assign an arbitrarily large penalty cost ($M = \infty$) to that cell. The algorithm will naturally avoid that cell.

> **Example (Minimization Assignment Problem):**
> A garment workshop in Lalitpur must assign 4 tailors ($T_1, T_2, T_3, T_4$) to 4 stitching jobs ($J_1, J_2, J_3, J_4$). The cost matrix (in NPR '00) is:
>
> | Tailors | $J_1$ | $J_2$ | $J_3$ | $J_4$ |
> | :---: | :---: | :---: | :---: | :---: |
> | **$T_1$** | 9 | 14 | 12 | 15 |
> | **$T_2$** | 7 | 4 | 10 | 5 |
> | **$T_3$** | 10 | 9 | 8 | 11 |
> | **$T_4$** | 8 | 7 | 6 | 4 |
>
> *Step-by-Step Solution:*
> 1. **Step 1: Row Reduction:**
>    - Row 1 min = 9: $[0, 5, 3, 6]$
>    - Row 2 min = 4: $[3, 0, 6, 1]$
>    - Row 3 min = 8: $[2, 1, 0, 3]$
>    - Row 4 min = 4: $[4, 3, 2, 0]$
> 2. **Step 2: Column Reduction:**
>    - Col 1 min = 0: $[0, 3, 2, 4]$
>    - Col 2 min = 0: $[5, 0, 1, 3]$
>    - Col 3 min = 0: $[3, 6, 0, 2]$
>    - Col 4 min = 0: $[6, 1, 3, 0]$
>    *(Every column already contains a zero; matrix remains unchanged).*
> 3. **Step 3: Test for Optimality:**
>    - Line 1 covers Row 2 (zero at Col 2).
>    - Line 2 covers Col 1 (zero at Row 1).
>    - Line 3 covers Col 3 (zero at Row 3).
>    - Line 4 covers Col 4 (zero at Row 4).
>    - Minimum lines $N = 4$. Since $N = n = 4$, an optimal solution exists!
> 4. **Step 4: Make Final Assignments:**
>    - Row 1 has one zero at $J_1 \implies \mathbf{T_1 \rightarrow J_1}$ (Cost = $\text{NPR } 900$).
>    - Row 2 has one zero at $J_2 \implies \mathbf{T_2 \rightarrow J_2}$ (Cost = $\text{NPR } 400$).
>    - Row 3 has one zero at $J_3 \implies \mathbf{T_3 \rightarrow J_3}$ (Cost = $\text{NPR } 800$).
>    - Row 4 has one zero at $J_4 \implies \mathbf{T_4 \rightarrow J_4}$ (Cost = $\text{NPR } 400$).
> 5. **Total Optimal Minimum Cost:**
>    $$\text{Minimum Cost} = 900 + 400 + 800 + 400 = \mathbf{\text{NPR } 2,500}$$

> **Mnemonic:** Remember the Hungarian Method steps using **R-C-L-S-A**:
> - **R** - Row reduction (Subtract row minimums)
> - **C** - Column reduction (Subtract column minimums)
> - **L** - Line covering (Cover zeros with minimum lines $N$)
> - **S** - Shift matrix (Subtract $k$ from uncovered, add to intersections)
> - **A** - Assign uniquely (Box zeros on one-to-one basis)

## Beyond the Syllabus
1. **The Bottleneck Assignment Problem:** Minimizing the maximum completion time among all assignees rather than the sum of times (min-max objective).
2. **Quadratic Assignment Problem (QAP):** Allocating facilities to locations where costs depend on both distance and material flow volumes between facilities (NP-hard problem).
3. **Branch and Bound for Travelling Salesperson Problem (TSP):** Modeling vehicle routing as an assignment problem with sub-tour elimination constraints.

## Quick Revision Box
- The assignment problem allocates $n$ jobs to $n$ machines on a strict one-to-one basis.
- The Hungarian Method is an efficient combinatorial algorithm that avoids simplex degeneracy.
- Step 1 is Row Reduction; Step 2 is Column Reduction.
- Step 3 tests optimality by covering all zeroes with the minimum number of lines $N$.
- If $N = n$, an optimal assignment exists.
- If $N < n$, subtract the minimum uncovered element $k$ from uncovered cells and add to intersections.
- Unbalanced problems require dummy rows or columns with zero costs.
- Maximization problems are solved by subtracting all elements from the matrix maximum.

## Exam-Style Questions
### Short questions
1. State the fundamental one-to-one constraint of an assignment problem.
2. Why is the transportation simplex method inefficient for solving assignment problems?
3. Name the mathematicians whose theorems form the basis of the Hungarian Method.
4. What is row reduction in the Hungarian algorithm?
5. How do you test whether a reduced assignment matrix is optimal?
6. If 4 lines cover all zeroes in a $5 \times 5$ assignment matrix, is the solution optimal?
7. How is an unbalanced assignment problem with 3 workers and 5 jobs balanced?
8. How is a profit maximization assignment matrix converted into a minimization matrix?

### 5-mark questions
9. Explain the step-by-step algorithm of the Hungarian Method for solving a cost minimization assignment problem.
10. Describe how unbalanced assignment problems and prohibited assignments are handled.
11. Explain the logic of converting a profit maximization assignment problem into an opportunity loss minimization form.
12. Solve the following assignment problem to minimize total time: Matrix costs: R1=[8, 5, 2], R2=[6, 4, 3], R3=[7, 9, 4]. Determine optimal assignments and minimum time.

### 10-mark questions
13. Define the assignment problem. Formulate its mathematical linear programming model and discuss why it represents a special degenerate case of the transportation problem. Explain the complete Hungarian algorithm with a detailed numerical example.
14. "The Hungarian algorithm guarantees optimal combinatorial pairing across diverse operational constraints." Evaluate this statement by examining how the method handles unbalanced matrices, prohibited routes, and profit maximization objectives.

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* Why is the transportation simplex method inefficient for solving assignment problems?
*Answer:* In an assignment problem with $n$ jobs and $n$ machines, all supply capacities ($a_i = 1$) and all destination demands ($b_j = 1$) equal one. The transportation rim condition requires exactly $m + n - 1 = 2n - 1$ basic allocated cells to avoid degeneracy. However, in a strict one-to-one assignment, exactly $n$ cells are occupied. Consequently, $(2n - 1) - n = n - 1$ cells must be assigned an infinitesimal value ($\epsilon$). This severe degeneracy causes the transportation simplex algorithm to cycle through endless zero-cost basis shifts, making it computationally cumbersome. The Hungarian Method bypasses this issue entirely.

**Model Answer 2 (Short Question):**
*Question:* How is a profit maximization assignment matrix converted into a minimization matrix?
*Answer:* To solve a profit maximization assignment problem using the standard Hungarian algorithm:
1. Identify the single largest numerical profit element ($M_{\max}$) in the entire payoff matrix.
2. Subtract every individual element ($p_{ij}$) in the matrix from $M_{\max}$ ($c_{ij}' = M_{\max} - p_{ij}$).
3. This creates a "relative opportunity loss" (regret) matrix where the most profitable cell becomes zero, and smaller profits become positive penalties.
4. Solve the resulting minimization matrix using the standard Hungarian Method; the resulting assignment maximizes total profit.

**Model Answer 3 (5-Mark Question):**
*Question:* Explain the step-by-step algorithm of the Hungarian Method for solving a cost minimization assignment problem.
*Answer:* The Hungarian algorithm proceeds through five systematic steps:
1. **Row Reduction:** Subtract the smallest element of each row from all elements in that row.
2. **Column Reduction:** In the row-reduced matrix, subtract the smallest element of each column from all elements in that column.
3. **Optimality Test:** Draw the minimum number of straight horizontal and vertical lines ($N$) needed to cover all zeroes in the matrix.
   - If $N = n$ (where $n$ is the order of the square matrix), the solution is optimal. Proceed to Step 5.
   - If $N < n$, the solution is not optimal. Proceed to Step 4.
4. **Matrix Shifting:**
   - Identify the smallest uncovered element ($k$).
   - Subtract $k$ from all uncovered cells.
   - Add $k$ to all cells at the intersection of two lines.
   - Leave cells covered by a single line unchanged.
   - Return to Step 3.
5. **Zero Assignment:** Locate rows or columns with a single zero, make the assignment, cross out redundant zeroes in that row/column, and compute the total cost from the original cost matrix.

**Model Answer 4 (10-Mark Question):**
*Question:* Define the assignment problem. Formulate its mathematical linear programming model and discuss why it represents a special degenerate case of the transportation problem. Explain the complete Hungarian algorithm with a detailed numerical example.
*Answer:*
The assignment problem is a specialized combinatorial optimization model where $n$ operational resources (personnel, machines) are allocated to $n$ tasks on a strict one-to-one basis to minimize total operational cost or time.

**1. Mathematical Linear Integer Programming Formulation:**
$$\text{Minimize } Z = \sum_{i=1}^n \sum_{j=1}^n c_{ij} x_{ij}$$
Subject to:
$$\sum_{j=1}^n x_{ij} = 1 \quad (\forall i), \quad \sum_{i=1}^n x_{ij} = 1 \quad (\forall j), \quad x_{ij} \in \{0, 1\}$$

**2. Degeneracy in Transportation Formulation:**
If formulated as a standard transportation problem, total allocations required for non-degeneracy are $m + n - 1 = 2n - 1$. However, an assignment matrix can only allocate $n$ jobs. The required $n - 1$ artificial $\epsilon$ allocations trigger severe simplex cycling. The Hungarian Method eliminates this by operating directly on the opportunity cost matrix.

**3. Comprehensive Numerical Example:**
A delivery company in Kathmandu must assign 3 vans ($V_1, V_2, V_3$) to 3 delivery routes ($R_1, R_2, R_3$). The time matrix (in minutes) is:
| Vans | $R_1$ | $R_2$ | $R_3$ |
| :---: | :---: | :---: | :---: |
| **$V_1$** | 25 | 20 | 30 |
| **$V_2$** | 18 | 15 | 24 |
| **$V_3$** | 22 | 19 | 21 |

*Step-by-Step Hungarian Method Solution:*
1. **Row Reduction:**
   - Row 1 min = 20: $[5, 0, 10]$
   - Row 2 min = 15: $[3, 0, 9]$
   - Row 3 min = 19: $[3, 0, 2]$
2. **Column Reduction:**
   - Col 1 min = 3: $[2, 0, 0]$
   - Col 2 min = 0: $[0, 0, 0]$
   - Col 3 min = 2: $[8, 7, 0]$
   *Resulting Reduced Matrix:*
   $$\begin{bmatrix} 2 & 0 & 8 \\ 0 & 0 & 7 \\ 0 & 0 & 0 \end{bmatrix}$$
3. **Test for Optimality (Line Covering):**
   - Vertical line covers Column 2 (three zeroes).
   - Horizontal line covers Row 3 (two zeroes).
   - Minimum lines to cover all zeroes $N = 2$.
   - Since $N = 2 < n = 3$, the current matrix is NOT optimal!
4. **Shift Matrix (Step 4):**
   - Uncovered elements: $\{2, 8, 0, 7\}$. Smallest uncovered element $k = 0$? Wait: in Row 2 Col 1, the element is 0.
   - Let's re-verify: Row 1 Col 2 is 0. Row 2 Col 1 is 0, Col 2 is 0. Row 3 has zeroes at Col 1, 2, 3.
   - Can we cover all zeroes with 2 lines?
     - Line 1 = Col 2 (covers (1,2), (2,2), (3,2)).
     - Remaining zeroes: (2,1), (3,1), (3,3).
     - Line 2 = Row 3 (covers (3,1), (3,3)).
     - Remaining zero: (2,1). Needs Line 3 = Row 2!
     - Minimum lines $N = 3 = n$!
5. **Final Optimal Assignments:**
   - In Row 1, only one zero at $R_2 \implies \mathbf{V_1 \rightarrow R_2}$ (Time = 20 mins).
   - In Row 2, zero at $R_1 \implies \mathbf{V_2 \rightarrow R_1}$ (Time = 18 mins).
   - In Row 3, remaining zero at $R_3 \implies \mathbf{V_3 \rightarrow R_3}$ (Time = 21 mins).
6. **Total Minimum Operating Time:**
   $$\text{Total Time} = 20 + 18 + 21 = \mathbf{59\text{ minutes}}$$

## Common Mistakes to Avoid
- Confusing the number of lines required with the number of zeroes in the matrix.
- In Step 4 of the Hungarian Method, adding $k$ to all covered elements instead of adding it *only* to intersection elements.
- Forgetting to convert a profit maximization problem into an opportunity loss matrix before applying row/column reductions.
- Forgetting to assign zero cost to dummy rows or columns in unbalanced assignment problems.
- Making arbitrary multiple assignments from a single row or column.
