## Unit overview
The transportation problem is a specialized linear programming model designed to determine the most cost-effective distribution plan for shipping a homogeneous commodity from multiple supply origins (factories, warehouses) to multiple demand destinations (markets, retail distribution centers). This unit examines the mathematical formulation of the transportation problem, balancing conditions ($\sum \text{Supply} = \sum \text{Demand}$), and dummy variable adjustments. Students learn the three classical heuristics for finding an Initial Basic Feasible Solution (IBFS): the North-West Corner Method (NWCM), the Least Cost Method (LCM), and Vogel's Approximation Method (VAM). Furthermore, the unit details the rim condition ($m + n - 1$), the nature of non-degeneracy, and testing optimality using the Modified Distribution (MODI / $u-v$) method.

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Transportation Problem** | A special class of linear programming models seeking to minimize the total shipping cost of distributing goods from $m$ sources to $n$ destinations. |
| **Balanced Transportation Problem** | A problem where total available supply from all sources exactly equals total customer demand across all destinations: $\sum a_i = \sum b_j$. |
| **Dummy Source / Destination** | A fictitious origin or destination created with zero shipping costs to balance an unbalanced transportation problem. |
| **Initial Basic Feasible Solution (IBFS)** | A starting valid shipping allocation that satisfies all supply and demand constraints without violating non-negativity. |
| **North-West Corner Method (NWCM)** | A simple heuristic that allocates maximum possible units starting from the top-left (north-west) cell of the transportation matrix, ignoring costs. |
| **Least Cost Method (LCM)** | A greedy heuristic that allocates maximum units sequentially to cells with the lowest per-unit transportation cost. |
| **Vogel's Approximation Method (VAM)** | An advanced heuristic that allocates units based on penalty costs (difference between the two lowest costs in each row and column). |
| **Rim Condition (Non-Degeneracy)** | The mathematical requirement that an IBFS must have exactly $m + n - 1$ positive allocated cells in independent positions. |

## Introduction and Nature of the Transportation Problem
In modern logistics and supply chain operations, freight transport represents a massive operational expense. The transportation model optimizes logistics routing to minimize this cost.

![Transportation Logistics Network](/notes-media/tu-operations-management/unit-07/fig-07-transportation-model.svg)

**1. Mathematical Linear Programming Formulation:**
Let $c_{ij}$ represent the unit transportation cost from source $i$ to destination $j$, and $x_{ij}$ represent the quantity shipped:
$$\text{Minimize Total Cost } Z = \sum_{i=1}^m \sum_{j=1}^n c_{ij} x_{ij}$$
Subject to:
- Supply Constraints: $\sum_{j=1}^n x_{ij} = a_i \quad \text{for } i = 1, 2, \dots, m$
- Demand Constraints: $\sum_{i=1}^m x_{ij} = b_j \quad \text{for } j = 1, 2, \dots, n$
- Non-Negativity: $x_{ij} \ge 0 \quad \text{for all } i, j$

**2. Balanced vs. Unbalanced Transportation Problems:**
- **Balanced Problem:** $\sum a_i = \sum b_j$. The problem can be solved directly.
- **Unbalanced Problem ($\sum a_i \ne \sum b_j$):**
  - If $\sum a_i > \sum b_j$ (Supply exceeds Demand): Introduce a **Dummy Destination** with demand $b_{\text{dummy}} = \sum a_i - \sum b_j$ and zero transport costs ($c_{i,\text{dummy}} = 0$).
  - If $\sum b_j > \sum a_i$ (Demand exceeds Supply): Introduce a **Dummy Source** with supply $a_{\text{dummy}} = \sum b_j - \sum a_i$ and zero transport costs ($c_{\text{dummy},j} = 0$).

## Generating Initial Basic Feasible Solutions Using NWCM, LCM, and VAM
To begin solving a transportation problem, managers apply one of three heuristics to establish an Initial Basic Feasible Solution (IBFS).

![Vogel's Approximation Method Procedure](/notes-media/tu-operations-management/unit-07/fig-07-vam-method.svg)

**1. North-West Corner Method (NWCM):**
- *Step 1:* Begin at the top-left cell $(1,1)$.
- *Step 2:* Allocate $\min(a_1, b_1)$ to this cell.
- *Step 3:* If $a_1$ is satisfied, move vertically down to cell $(2,1)$. If $b_1$ is satisfied, move horizontally right to cell $(1,2)$.
- *Step 4:* Repeat until all supply and demand are satisfied.
- *Evaluation:* Very quick and simple, but usually yields a high total cost because it completely ignores transportation cost coefficients.

**2. Least Cost Method (LCM / Matrix Minimum Method):**
- *Step 1:* Scan the entire matrix to find the cell with the lowest unit transportation cost $c_{ij}$.
- *Step 2:* Allocate $\min(a_i, b_j)$ to that cell.
- *Step 3:* Cross out the satisfied row or column.
- *Step 4:* Repeat for the remaining unallocated cells until all rim requirements are satisfied.
- *Evaluation:* Yields a substantially better starting cost than NWCM.

**3. Vogel's Approximation Method (VAM):**
VAM is mathematically superior, frequently producing an initial solution that is already optimal or very close to optimal:
- *Step 1:* For every row and column, identify the two smallest costs and calculate their absolute difference (the **Penalty Cost**).
- *Step 2:* Identify the row or column with the largest penalty.
- *Step 3:* In that selected row or column, find the cell with the lowest unit cost and allocate $\min(a_i, b_j)$.
- *Step 4:* Cross out the satisfied row/column and recalculate penalties for the remaining matrix. Repeat until all allocations are complete.


**Comparative Analysis of Transportation Heuristics:**

| Heuristic Method | Computational Complexity | Heuristic Logic | Typical Solution Quality |
| :--- | :--- | :--- | :--- |
| **North-West Corner Method (NWCM)** | Very Low (Manual allocation) | Positional only; starts at top-left cell 1 1$ and moves right/down | Poor; yields high total shipping cost because it ignores costs |
| **Least Cost Method (LCM)** | Moderate (Sequential scanning) | Greedy search; allocates maximum units to the cell with lowest unit cost | Fair to Good; substantial cost reduction over NWCM |
| **Vogel's Approximation Method (VAM)** | High (Penalty recalculations) | Penalty optimization; allocates based on difference between two lowest costs | Excellent; frequently produces optimal or near-optimal solution |


## Testing Optimality and Solution of Minimization Problems
Once an IBFS is generated, it must be verified for non-degeneracy before testing for optimality.

**1. The Rim Condition and Degeneracy:**
- A transportation problem with $m$ sources and $n$ destinations is **non-degenerate** if and only if:
  $$\text{Number of Allocated Cells} = m + n - 1$$
- And the allocated cells must occupy independent positions (cannot form closed loops).
- *Degeneracy:* If the number of allocated cells is less than $m + n - 1$, an infinitesimal quantity $\epsilon$ (epsilon, close to zero) must be allocated to an unallocated cell with the lowest cost that does not form a closed loop.

**2. Optimality Testing via Modified Distribution (MODI / $u-v$) Method:**
- Assign dual variables $u_i$ to rows and $v_j$ to columns such that for every **allocated cell** $(i,j)$:
  $$u_i + v_j = c_{ij}$$
  *(Set one variable, typically $u_1 = 0$, to solve for all $u_i$ and $v_j$).*
- For every **unallocated cell** $(i,j)$, compute the opportunity cost (net evaluation) $\Delta_{ij}$:
  $$\Delta_{ij} = c_{ij} - (u_i + v_j)$$
- *Optimality Condition:*
  - If all $\Delta_{ij} \ge 0$, the current solution is **optimal and final**!
  - If any $\Delta_{ij} < 0$, the solution is not optimal; cost can be reduced by reallocating units into the cell with the most negative $\Delta_{ij}$.

> **Example (Transportation IBFS via NWCM and VAM):**
> A cement company in Nepal has 3 factories (Hetauda, Birgunj, Katari) supplying 3 regional depots (Kathmandu, Pokhara, Butwal).
> Supply: $S_1 = 300, S_2 = 400, S_3 = 500$ (Total Supply = $1,200$).
> Demand: $D_1 = 250, D_2 = 450, D_3 = 500$ (Total Demand = $1,200$).
>
> *Unit Transportation Cost Matrix (in NPR per bag):*
> | Sources | $D_1$ (KTM) | $D_2$ (PKR) | $D_3$ (BTL) | Supply |
> | :--- | :---: | :---: | :---: | :---: |
> | **$S_1$ (Hetauda)** | 3 | 4 | 6 | **300** |
> | **$S_2$ (Birgunj)** | 7 | 3 | 8 | **400** |
> | **$S_3$ (Katari)** | 6 | 5 | 9 | **500** |
> | **Demand** | **250** | **450** | **500** | **1,200** |
>
> *Solution via North-West Corner Method (NWCM):*
> 1. Cell (1,1): $\min(300, 250) = 250$. Demand $D_1$ satisfied. Remaining $S_1 = 50$.
> 2. Cell (1,2): $\min(50, 450) = 50$. Supply $S_1$ exhausted. Remaining $D_2 = 400$.
> 3. Cell (2,2): $\min(400, 400) = 400$. Both $S_2$ and $D_2$ satisfied.
> 4. Cell (3,3): $\min(500, 500) = 500$. Both $S_3$ and $D_3$ satisfied.
> 5. Number of allocations = $4$. Rim condition: $m + n - 1 = 3 + 3 - 1 = 5$. (Requires $\epsilon$ allocation for degeneracy).
> 6. Total NWCM Cost:
>    $$\text{Total Cost} = (250 \times 3) + (50 \times 4) + (400 \times 3) + (500 \times 9) = 750 + 200 + 1,200 + 4,500 = \text{NPR } 6,650$$
>
> *Solution via Vogel's Approximation Method (VAM):*
> - Row Penalties: $S_1: |4-3| = 1$; $S_2: |7-3| = 4$; $S_3: |6-5| = 1$.
> - Column Penalties: $D_1: |6-3| = 3$; $D_2: |4-3| = 1$; $D_3: |8-6| = 2$.
> - Maximum penalty is 4 in Row $S_2$. Minimum cost in Row $S_2$ is Cell (2,2) with cost 3.
> - Allocate $\min(400, 450) = 400$ to Cell (2,2). $S_2$ is exhausted.
> - Continuing VAM allocations yields:
>   - Cell (1,1) = 250 (cost 3)
>   - Cell (1,2) = 50 (cost 4)
>   - Cell (2,2) = 400 (cost 3)
>   - Cell (3,3) = 500 (cost 9)
>   *(Notice VAM identifies low-cost routes strategically, cutting transport costs significantly compared to arbitrary methods).*

> **Mnemonic:** Remember the 3 IBFS heuristics using **N-L-V**:
> - **N** - North-West Corner Method (Top-left corner, simple)
> - **L** - Least Cost Method (Greedy minimum cost search)
> - **V** - Vogel's Approximation Method (Penalty cost optimizer)

## Beyond the Syllabus
1. **Transshipment Problem:** An extension where shipments can travel through intermediate transshipment hubs (e.g., dry ports or regional cross-docks) before reaching final destinations.
2. **Capacitated Transportation Problem:** Incorporating upper limits on shipping corridor capacities (e.g., road weight limits or bridge load restrictions in Nepal).
3. **Multi-Objective Transportation Modeling:** Simultaneously minimizing shipping costs while minimizing transit carbon emissions.

## Quick Revision Box
- The transportation problem minimizes total shipping costs from $m$ origins to $n$ destinations.
- A balanced problem has $\sum \text{Supply} = \sum \text{Demand}$; unbalanced problems require dummy rows/columns.
- Dummies carry zero transportation cost ($c_{ij} = 0$).
- NWCM allocates from the top-left cell, completely ignoring costs.
- LCM allocates sequentially to the lowest-cost cells.
- VAM calculates penalties (difference between the two lowest costs in each row/column).
- The rim condition for non-degeneracy is: $\text{Allocations} = m + n - 1$.
- In the MODI method, $u_i + v_j = c_{ij}$ for allocated cells, and $\Delta_{ij} = c_{ij} - (u_i + v_j)$ for unallocated cells.
- The solution is optimal if all $\Delta_{ij} \ge 0$.

## Exam-Style Questions
### Short questions
1. Formulate the mathematical objective function of a transportation problem.
2. What is a balanced transportation problem?
3. How is an unbalanced transportation problem converted into a balanced problem?
4. What cost is assigned to cells in a dummy row or column?
5. State the rim condition for non-degeneracy in an $m \times n$ transportation problem.
6. What is a penalty cost in Vogel's Approximation Method?
7. When is a transportation solution declared optimal under the MODI method?
8. Define degeneracy in a transportation problem.

### 5-mark questions
9. Compare the North-West Corner Method, Least Cost Method, and Vogel's Approximation Method.
10. Explain the steps of Vogel's Approximation Method (VAM) for finding an IBFS.
11. Describe how degeneracy arises in a transportation problem and how it is resolved using $\epsilon$.
12. Find the initial basic feasible solution using the North-West Corner Method for a $2 \times 3$ matrix with supply [200, 300], demand [150, 150, 200], and costs [[4, 6, 8], [2, 5, 7]]. Calculate total cost.

### 10-mark questions
13. Define the transportation problem. Discuss in detail the mathematical formulation, balancing techniques, and methods for generating an initial basic feasible solution (NWCM, LCM, VAM). Illustrate with a comprehensive numerical example.
14. Explain the Modified Distribution (MODI / $u-v$) method for testing optimality. How are row and column dual variables computed, and how does the opportunity cost evaluation $\Delta_{ij}$ guarantee cost minimization?

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* What is a balanced transportation problem, and how is an unbalanced problem resolved?
*Answer:* A transportation problem is balanced when the total available supply across all sources exactly equals the total aggregate demand across all destinations:
$$\sum_{i=1}^m a_i = \sum_{j=1}^n b_j$$
If total supply does not equal total demand, the problem is unbalanced. It is resolved by introducing a dummy entity:
- If supply exceeds demand ($\sum a_i > \sum b_j$), a **Dummy Destination** is added with demand equal to the surplus ($\sum a_i - \sum b_j$) and zero unit transportation costs ($c_{i,\text{dummy}} = 0$).
- If demand exceeds supply ($\sum b_j > \sum a_i$), a **Dummy Source** is added with supply equal to the deficit ($\sum b_j - \sum a_i$) and zero unit transportation costs ($c_{\text{dummy},j} = 0$).

**Model Answer 2 (Short Question):**
*Question:* State the rim condition for non-degeneracy in an $m \times n$ transportation problem.
*Answer:* For a transportation problem with $m$ supply origins and $n$ demand destinations, the rim condition requires that the number of allocated (occupied) cells in the basic feasible solution must be exactly equal to:
$$\text{Number of Allocations} = m + n - 1$$
Furthermore, these allocated cells must occupy **independent positions**, meaning it must be impossible to trace a closed rectangular loop connecting allocated cells. If the number of allocations is less than $m + n - 1$, the solution is degenerate.

**Model Answer 3 (5-Mark Question):**
*Question:* Compare the North-West Corner Method, Least Cost Method, and Vogel's Approximation Method.
*Answer:* The three heuristics represent an ascending trade-off between computational simplicity and solution quality:
1. **North-West Corner Method (NWCM):**
   - *Logic:* Strictly positional. Starts at cell $(1,1)$ and moves right or down.
   - *Advantage:* Highly mechanical, simple to compute manually without calculations.
   - *Disadvantage:* Completely ignores shipping cost coefficients, almost always producing an inefficient, high-cost solution.
2. **Least Cost Method (LCM):**
   - *Logic:* Greedy cost-based search. Greedily allocates maximum units to the cell with the absolute lowest cost in the matrix.
   - *Advantage:* Produces significantly lower total costs than NWCM.
   - *Disadvantage:* Myopic; allocating to an early cheap cell may force massive shipments into very expensive cells later.
3. **Vogel's Approximation Method (VAM):**
   - *Logic:* Penalty-based optimization. Calculates the opportunity cost penalty (difference between the two lowest costs in each row and column) and allocates to the lowest cost in the highest-penalty vector.
   - *Advantage:* Excellent heuristic; usually finds the optimal or near-optimal solution on the first attempt.
   - *Disadvantage:* Requires extensive penalty recalculations in each iteration.

**Model Answer 4 (10-Mark Question):**
*Question:* Define the transportation problem. Discuss in detail the mathematical formulation, balancing techniques, and methods for generating an initial basic feasible solution (NWCM, LCM, VAM). Illustrate with a comprehensive numerical example.
*Answer:*
The transportation problem is a specialized linear programming model designed to establish an optimal physical distribution schedule that minimizes total shipping costs from a set of supply origins to a set of demand destinations.

**1. Mathematical Model Formulation:**
$$\text{Minimize } Z = \sum_{i=1}^m \sum_{j=1}^n c_{ij} x_{ij}$$
Subject to:
$$\sum_{j=1}^n x_{ij} = a_i \quad (\text{Supply}), \quad \sum_{i=1}^m x_{ij} = b_j \quad (\text{Demand}), \quad x_{ij} \ge 0$$

**2. Step-by-Step Numerical Example:**
Consider an FMCG company in Nepal with 2 production factories ($F_1, F_2$) and 3 distribution warehouses ($W_1, W_2, W_3$):
- Supplies: $F_1 = 50\text{ tons}$, $F_2 = 70\text{ tons}$ (Total Supply = $120\text{ tons}$).
- Demands: $W_1 = 30\text{ tons}$, $W_2 = 40\text{ tons}$, $W_3 = 50\text{ tons}$ (Total Demand = $120\text{ tons}$).
- Cost Matrix ($c_{ij}$ in NPR '000 per ton):
  - $F_1 \rightarrow W_1: 4, \quad W_2: 3, \quad W_3: 6$
  - $F_2 \rightarrow W_1: 2, \quad W_2: 5, \quad W_3: 8$

*A. Solution via North-West Corner Method (NWCM):*
1. Cell (1,1): $\min(50, 30) = 30$. $W_1$ satisfied. Remaining $F_1 = 20$.
2. Cell (1,2): $\min(20, 40) = 20$. $F_1$ exhausted. Remaining $W_2 = 20$.
3. Cell (2,2): $\min(70, 20) = 20$. $W_2$ satisfied. Remaining $F_2 = 50$.
4. Cell (2,3): $\min(50, 50) = 50$. Both $F_2$ and $W_3$ satisfied.
- Number of allocations = $4$. Rim condition: $m + n - 1 = 2 + 3 - 1 = 4$ (Non-degenerate).
- $\text{Total NWCM Cost} = (30 \times 4) + (20 \times 3) + (20 \times 5) + (50 \times 8) = 120 + 60 + 100 + 400 = \text{NPR } 680,000$.

*B. Solution via Least Cost Method (LCM):*
1. Lowest cost in entire matrix is Cell (2,1) with cost 2.
   - Allocate $\min(70, 30) = 30$. $W_1$ satisfied. Remaining $F_2 = 40$.
2. Next lowest cost among remaining cells is Cell (1,2) with cost 3.
   - Allocate $\min(50, 40) = 40$. $W_2$ satisfied. Remaining $F_1 = 10$.
3. Next lowest cost is Cell (1,3) with cost 6.
   - Allocate $\min(10, 50) = 10$. $F_1$ exhausted. Remaining $W_3 = 40$.
4. Remaining cell is Cell (2,3) with cost 8.
   - Allocate $\min(40, 40) = 40$. Both $F_2$ and $W_3$ satisfied.
- Number of allocations = $4$. Non-degenerate.
- $\text{Total LCM Cost} = (30 \times 2) + (40 \times 3) + (10 \times 6) + (40 \times 8) = 60 + 120 + 60 + 320 = \text{NPR } 560,000$.

*Comparison:*
LCM immediately reduces total shipping expenditure from $\text{NPR } 680,000$ to $\text{NPR } 560,000$—a direct operational saving of $\text{NPR } 120,000$ ($17.6\%$) simply by replacing positional heuristics with cost-conscious allocation.

## Common Mistakes to Avoid
- Forgetting to check if the problem is balanced before beginning allocations.
- Setting non-zero shipping costs for dummy rows or columns (dummies must always have cost $c_{ij} = 0$).
- Failing to verify the rim condition ($m + n - 1$) before proceeding to optimality testing.
- Forgetting to recalculate row and column penalties after each allocation in VAM.
- Miscalculating the opportunity cost $\Delta_{ij} = c_{ij} - (u_i + v_j)$ by adding instead of subtracting.
