## Unit Overview
Unit 2 addresses Linear Inequalities and Linear Programming Problems (LPP)—a premier quantitative optimization technique in managerial decision-making. Business executives constantly face resource constraints such as limited labor hours, machinery capacity, capital budgets, and raw materials. Linear programming provides the formal mathematical machinery to maximize corporate profits or minimize operational costs subject to a system of linear constraints. This unit covers two-variable systems of linear inequalities, mathematical problem formulation, the Graphical solution method (Corner Point Theorem), the Simplex Method, and Duality theory.

## Linear Inequalities in Two Variables
A **linear inequality in two variables** $x$ and $y$ takes one of the four standard algebraic forms:
$$ax + by \le c, \quad ax + by < c, \quad ax + by \ge c, \quad ax + by > c$$
where $a, b,$ and $c$ are real constants and $a$ and $b$ are not both zero.

- **Geometric Interpretation:**
  - The equation $ax + by = c$ defines a boundary line dividing the Cartesian plane into two **half-planes**.
  - A closed inequality ($\le$ or $\ge$) includes the boundary line (drawn solid).
  - An open inequality ($<$ or $>$) excludes the boundary line (drawn dashed).
  - To determine the correct half-plane, select a test point not on the line (e.g., the origin $(0, 0)$). If the coordinates satisfy the inequality, shade the region containing the test point.
- **System of Inequalities & Feasible Region:**
  - The intersection of all half-planes determined by a system of simultaneous inequalities defines the **feasible region** (or solution space).

## Introduction to Linear Programming Problem
**Linear Programming (LP)** is an operations research mathematical modeling technique used to optimize (maximize or minimize) a linear objective function subject to a set of linear equality or inequality constraints.

![Graphical LP](/notes-media/tu-business-mathematics-ii/unit-02/fig-01-graphical-lp.svg)

- **Core Components of an LP Model:**
  1. **Decision Variables:** The controllable variables whose values are to be determined (e.g., $x_1, x_2$).
  2. **Objective Function:** A linear mathematical function expressing the corporate goal (e.g., Maximize Profit $Z = c_1 x_1 + c_2 x_2$).
  3. **Structural Constraints:** A set of linear equations or inequalities reflecting physical, technological, or financial limitations (e.g., labor, materials).
  4. **Non-Negativity Restrictions:** Mandatory real-world condition stating variables cannot be negative: $x_1 \ge 0, x_2 \ge 0$.

| Dimension | Linear Formulation Component | Business Interpretation |
| :--- | :--- | :--- |
| **Decision Variables** | $x_1, x_2, \dots, x_n$ | Production quantities, investment allocations |
| **Objective Function** | $\text{Max/Min } Z = \sum c_j x_j$ | Total gross contribution margin or total operating cost |
| **Technological Constraints** | $\sum a_{ij} x_j \le b_i$ | Machine capacity, raw material availability, labor hours |
| **Non-Negativity** | $x_j \ge 0 \quad \forall j$ | Physical impossibility of producing negative units |

> **Mnemonic:** Remember the 4 essential steps of Linear Programming with **"D-O-C-N"**: **D**ecision variables, **O**bjective function, **C**onstraints, and **N**on-negativity.

## Formulation of Linear Programming Problems
Translating verbal business descriptions into rigorous mathematical models requires a structured process:
1. Define the decision variables clearly with units of measurement.
2. Formulate the linear objective function, identifying revenue contributions or unit costs.
3. Construct linear inequality constraints representing limited resource consumption.
4. Append explicit non-negativity restrictions.

- **Worked Example:**
  A furniture manufacturer produces desks ($x_1$) and chairs ($x_2$). Each desk yields Rs. 500 profit and requires 4 hours of carpentry and 2 hours of finishing. Each chair yields Rs. 300 profit and requires 2 hours of carpentry and 3 hours of finishing. Total available hours per week are 240 for carpentry and 180 for finishing. Formulate the LP model.
- **Step-by-Step Solution:**
  1. *Decision Variables:*
     - $x_1 =$ number of desks produced weekly.
     - $x_2 =$ number of chairs produced weekly.
  2. *Objective Function:* Maximize total weekly profit $Z$:
$$\text{Maximize } Z = 500x_1 + 300x_2$$
  3. *Subject to Constraints:*
     - Carpentry constraint: $4x_1 + 2x_2 \le 240$
     - Finishing constraint: $2x_1 + 3x_2 \le 180$
     - Non-negativity restrictions: $x_1 \ge 0, \; x_2 \ge 0$

## Methods of Solving Linear Programming Problems
Two primary analytical methods exist for solving LP models:

![Simplex Tableau](/notes-media/tu-business-mathematics-ii/unit-02/fig-02-simplex-tableau.svg)

1. **The Graphical Method (Two-Variable Problems):**
   - **Corner Point Theorem:** If an optimal solution exists for a bounded feasible region, it occurs at one of the extreme vertices (corner points) of the feasible region.
   - *Procedure:*
     1. Graph all constraint boundary lines and shade the mutual feasible region in Quadrant I.
     2. Identify and compute the coordinates of all corner points by solving simultaneous linear equations.
     3. Evaluate the objective function $Z$ at each corner point.
     4. Select the point yielding maximum $Z$ (for maximization) or minimum $Z$ (for minimization).

2. **The Simplex Method (Multi-Variable Problems):**
   - Formulated by George Dantzig, the Simplex Method is an iterative algebraic algorithm that moves systematically from one basic feasible corner point to an adjacent better corner point until optimality is attained.
   - *Standard Form Conversion:*
     - For $\le$ constraints: Add a non-negative **Slack variable** ($s_i \ge 0$) representing unused capacity.
     - For $\ge$ constraints: Subtract a **Surplus variable** ($s_i \ge 0$) and add an **Artificial variable** ($A_i \ge 0$).
   - *Simplex Tableau Mechanics:*
     - **Pivot Column (Entering Variable):** Column with the most negative value in the objective $Z$-row (for maximization).
     - **Pivot Row (Leaving Variable):** Row corresponding to the minimum non-negative ratio of $\frac{\text{RHS}}{\text{Pivot Column Entry}}$.
     - **Pivot Element:** The intersection element of pivot row and column.
     - Apply Gauss-Jordan row operations to make the pivot element $1$ and all other column entries $0$.
     - **Optimality Condition:** Achieved when all coefficients in the bottom $Z$-row are $\ge 0$.

3. **Duality in Linear Programming:**
   - Every LP problem (termed the **Primal**) has an associated companion LP problem termed the **Dual**.
   - *Primal-Dual Relationships:*
     - If Primal is Maximization with $\le$ constraints, Dual is Minimization with $\ge$ constraints.
     - Primal objective coefficients become Dual right-hand side capacities.
     - Primal right-hand side resource limits become Dual objective function coefficients.
     - The optimal values of the Primal and Dual objective functions are identical: $\text{Max } Z = \text{Min } W$.
     - Optimal Dual variable values represent **Shadow Prices**—the marginal value of acquiring an extra unit of the constrained resource.

| Primal Problem (Maximization) | Dual Problem (Minimization) |
| :--- | :--- |
| Maximize $Z = c^T x$ | Minimize $W = b^T y$ |
| Subject to $A x \le b$ | Subject to $A^T y \ge c$ |
| Non-negativity $x \ge 0$ | Non-negativity $y \ge 0$ |
| Number of variables: $n$ | Number of constraints: $n$ |
| Number of constraints: $m$ | Number of variables: $m$ |

## Key Terms
- **Linear Programming:** Mathematical modeling method to optimize a linear objective subject to linear constraints.
- **Feasible Region:** The convex set of all points satisfying all structural constraints and non-negativity rules.
- **Corner Point (Extreme Point):** A boundary vertex of the feasible region where constraint lines intersect.
- **Slack Variable:** A non-negative variable added to a $\le$ inequality to convert it into a strict equality.
- **Surplus Variable:** A non-negative variable subtracted from a $\ge$ inequality.
- **Shadow Price:** The marginal increase in optimal profit per additional unit of a constrained resource.
- **Duality:** The mathematical correspondence between a primal optimization problem and its dual counterpart.

## Beyond the Syllabus
In large-scale commercial analytics (e.g., airline scheduling, global supply chain networks), LP problems involve millions of variables. In 1984, Narendra Karmarkar developed **Interior Point Methods** (polynomial-time algorithms) that cut through the interior of the feasible polytope rather than walking along exterior edges like Simplex, fundamentally transforming modern computational optimization.

## Quick Revision Box
- An LP model consists of Decision Variables, Objective Function, Constraints, and Non-Negativity restrictions.
- Graphical method solves two-variable LP models; corner point theorem states optimal solutions lie at vertices.
- Bounded feasible regions guarantee finite optimal solutions; unbounded regions require ray-direction testing.
- The Simplex method solves multi-variable models through iterative algebraic tableaus.
- Slack variables are added to $\le$ constraints to represent unused resource capacities.
- The Pivot Column corresponds to the most negative indicator in the bottom $Z$-row (for maximization).
- The Pivot Row is selected using the minimum positive ratio test: $\text{Min}(\text{RHS} / a_{ij})$ with $a_{ij} > 0$.
- Maximization optimality occurs when all entries in the $Z$-row become non-negative ($\ge 0$).
- Every Primal problem has a Dual; optimal Primal profit equals optimal Dual cost (Fundamental Duality Theorem).
- Dual variables ($y_i$) represent Shadow Prices—the marginal economic value of constrained resources.

## Exam-Style Questions

### Short Questions
1. Define a feasible solution and an optimal solution in Linear Programming.
2. State the Corner Point Theorem for the graphical solution of LP problems.
3. What is the role of a slack variable in the Simplex method?
4. How is the entering variable (pivot column) chosen in a maximization simplex tableau?
5. State the Fundamental Duality Theorem of Linear Programming.
6. What is the economic meaning of a Shadow Price in business decision-making?

### 5-Mark Questions
1. Formulate the following business problem as a Linear Program: A bakery produces chocolate cakes and fruit cakes. Each chocolate cake requires 200g flour and 100g sugar, yielding Rs. 40 profit. Each fruit cake requires 150g flour and 150g sugar, yielding Rs. 50 profit. Available supplies are 6 kg flour and 4.5 kg sugar.
2. Solve the following LP graphically:
   $$\text{Maximize } Z = 3x_1 + 5x_2 \quad \text{Subject to:} \quad x_1 + 2x_2 \le 10, \quad 3x_1 + x_2 \le 15, \quad x_1, x_2 \ge 0$$
3. Convert the following inequality system into standard Simplex form using slack variables:
   $$\text{Maximize } Z = 7x_1 + 4x_2 \quad \text{Subject to:} \quad 2x_1 + 3x_2 \le 24, \quad 4x_1 + x_2 \le 20, \quad x_1, x_2 \ge 0$$
4. State the rules for writing the Dual of a Primal maximization problem. Write the dual for:
   $$\text{Maximize } Z = 40x_1 + 30x_2 \quad \text{Subject to:} \quad x_1 + 2x_2 \le 16, \quad 2x_1 + x_2 \le 12, \quad x_1, x_2 \ge 0$$

### 10-Mark Questions
1. A garment manufacturer produces two types of shirts: Casual ($x$) and Formal ($y$). The manufacturing details are as follows:
   - Cutting Department: Casual shirt requires 1 hour, Formal shirt requires 2 hours. Available capacity is 120 hours.
   - Sewing Department: Casual shirt requires 2 hours, Formal shirt requires 1 hour. Available capacity is 140 hours.
   - Packaging Department: Casual shirt requires 1 hour, Formal shirt requires 1 hour. Available capacity is 80 hours.
   - Profit contribution: Casual shirt yields Rs. 300, Formal shirt yields Rs. 400.
   a) Formulate the complete mathematical Linear Programming model.
   b) Graph all constraint lines and identify the feasible region.
   c) Determine all corner point coordinates.
   d) Calculate profit at each corner point and state the optimal production plan.
   e) Identify which departments have slack (idle) capacity at the optimal plan.
2. Critically analyze the Simplex Method and Duality theory. Detail the step-by-step simplex iteration algorithm, explain how degenerate solutions and unbounded feasible regions are detected in the tableau, and discuss the practical value of Dual Shadow Prices in capital budgeting.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Write the Dual of the following Primal Linear Programming problem:
$$\text{Maximize } Z = 6x_1 + 8x_2$$
Subject to:
$$2x_1 + 3x_2 \le 18$$
$$4x_1 + 2x_2 \le 20$$
$$x_1, x_2 \ge 0$$

**Answer:**
Let the dual decision variables corresponding to the two primal resource constraints be $y_1$ and $y_2$.

**Rules of Duality Transformation:**
1. A Primal **Maximization** problem transforms into a Dual **Minimization** problem ($W$).
2. The Primal right-hand side resource limits ($b_1 = 18, b_2 = 20$) become the Dual objective function coefficients.
3. The Primal objective coefficients ($c_1 = 6, c_2 = 8$) become the Dual right-hand side constraint limits.
4. The constraint matrix is transposed ($A^T$), and $\le$ inequalities flip to $\ge$.

**Dual Problem Formulation:**
$$\text{Minimize } W = 18y_1 + 20y_2$$
Subject to:
$$2y_1 + 4y_2 \ge 6 \quad (\text{Constraint for } x_1)$$
$$3y_1 + 2y_2 \ge 8 \quad (\text{Constraint for } x_2)$$
$$y_1 \ge 0, \; y_2 \ge 0 \quad (\text{Non-negativity})$$

**Economic Meaning:**
$y_1$ and $y_2$ represent the **shadow prices** of the first and second resource capacities respectively. The dual problem minimizes the total evaluated cost of resources while ensuring the imputed value of inputs is at least equal to product unit profits.

#### Model Answer 2 (10 Marks)
**Question:** Solve the following Linear Programming problem using the Graphical Method:
$$\text{Maximize } Z = 4x_1 + 3x_2$$
Subject to:
$$2x_1 + x_2 \le 10 \quad (\text{Resource 1})$$
$$x_1 + 2x_2 \le 8 \quad (\text{Resource 2})$$
$$x_1, x_2 \ge 0$$

**Answer:**
#### 1. Plotting the Boundary Lines
Treating inequalities as equations to locate axis intercepts:
- **Line 1:** $2x_1 + x_2 = 10$
  - If $x_1 = 0 \implies x_2 = 10 \implies (0, 10)$
  - If $x_2 = 0 \implies 2x_1 = 10 \implies x_1 = 5 \implies (5, 0)$
- **Line 2:** $x_1 + 2x_2 = 8$
  - If $x_1 = 0 \implies 2x_2 = 8 \implies x_2 = 4 \implies (0, 4)$
  - If $x_2 = 0 \implies x_1 = 8 \implies (8, 0)$

---

#### 2. Determining the Feasible Region
Testing the origin $(0, 0)$:
- Line 1: $2(0) + (0) = 0 \le 10$ (True; shade toward origin).
- Line 2: $(0) + 2(0) = 0 \le 8$ (True; shade toward origin).
- Non-negativity ($x_1 \ge 0, x_2 \ge 0$) restricts the feasible space to the First Quadrant.
- The feasible region is a bounded convex polygon $OABC$.

---

#### 3. Calculating Corner Point Coordinates
- **Point O:** Origin $(0, 0)$.
- **Point A:** $x_1$-intercept of Line 1 $\implies (5, 0)$.
- **Point C:** $x_2$-intercept of Line 2 $\implies (0, 4)$.
- **Point B:** Intersection of Line 1 and Line 2:
  Multiply Line 2 by 2:
  $$2x_1 + 4x_2 = 16$$
  Subtract Line 1 ($2x_1 + x_2 = 10$):
  $$3x_2 = 6 \implies x_2 = 2$$
  Substitute $x_2 = 2$ into Line 1:
  $$2x_1 + 2 = 10 \implies 2x_1 = 8 \implies x_1 = 4$$
  Therefore, **Point B is $(4, 2)$**.

---

#### 4. Evaluating the Objective Function $Z = 4x_1 + 3x_2$
| Corner Point | Coordinates $(x_1, x_2)$ | Evaluation of $Z = 4x_1 + 3x_2$ | Value of $Z$ |
| :--- | :--- | :--- | :--- |
| **O** | $(0, 0)$ | $4(0) + 3(0)$ | Rs. 0 |
| **A** | $(5, 0)$ | $4(5) + 3(0)$ | Rs. 20 |
| **B** | **$(4, 2)$** | **$4(4) + 3(2) = 16 + 6$** | **Rs. 22 (Maximum)** |
| **C** | $(0, 4)$ | $4(0) + 3(4)$ | Rs. 12 |

---

#### 5. Conclusion and Management Recommendation
- The maximum profit is **$Z = \text{Rs. } 22$**, attained at:
$$x_1 = 4 \text{ units and } x_2 = 2 \text{ units}$$
- Both resources are fully utilized:
  - Resource 1: $2(4) + 2 = 10$ (Zero slack).
  - Resource 2: $(4) + 2(2) = 8$ (Zero slack).

## Common Mistakes to Avoid
- Omitting non-negativity restrictions ($x_1, x_2 \ge 0$); without non-negativity, the solution space includes Quadrants II, III, and IV.
- Misidentifying the feasible region when inequalities face different directions ($\le$ versus $\ge$).
- Confusing Primal and Dual rules; in dualization, the row coefficients become column coefficients (transposition).
- Forgetting to test whether the feasible region is bounded or unbounded before claiming an optimal solution.
