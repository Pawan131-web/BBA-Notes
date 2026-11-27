## Unit Overview
Unit 3 introduces Matrix Algebra and its extensive commercial applications in business economics. Modern organizations handle massive multidimensional datasets covering sales across stores, cost structures, and inter-industry resource allocations. Matrices provide a compact, powerful mathematical notation to structure and solve large-scale simultaneous linear equation systems. This unit examines matrix types, elementary operations (addition, subtraction, scalar multiplication, matrix multiplication), determinants, Cramer's Rule, matrix inversion via Gauss-Jordan elimination, and the Nobel prize-winning Leontief Input-Output model.

## Introduction to Matrices
A **matrix** is a rectangular array of numbers, parameters, or variables arranged systematically in horizontal rows and vertical columns, enclosed within brackets $[\;]$ or parentheses $(\;)$.
- **Dimension (Order):** A matrix with $m$ rows and $n$ columns has dimension $m \times n$ (read "$m$ by $n$"):
$$A = \begin{bmatrix} a_{11} & a_{12} & \dots & a_{1n} \\ a_{21} & a_{22} & \dots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \dots & a_{mn} \end{bmatrix} = [a_{ij}]_{m \times n}$$
where $a_{ij}$ denotes the entry in row $i$ and column $j$.

## Types of Matrices
1. **Row Matrix:** A matrix possessing exactly one row: $[a_{11}, a_{12}, \dots, a_{1n}]$ of dimension $1 \times n$.
2. **Column Matrix:** A matrix possessing exactly one column, dimension $m \times 1$.
3. **Square Matrix:** A matrix where the number of rows equals the number of columns ($m = n$).
4. **Diagonal Matrix:** A square matrix where all off-diagonal entries are zero ($a_{ij} = 0$ for $i \ne j$).
5. **Scalar Matrix:** A diagonal matrix where all diagonal entries are equal to a common scalar $k$.
6. **Identity (Unit) Matrix ($I$):** A scalar matrix whose diagonal entries are all $1$ ($I_n$). For any matrix $A$, $A I = I A = A$.
7. **Null (Zero) Matrix ($O$):** A matrix whose entries are all zero.
8. **Symmetric Matrix:** A square matrix equal to its transpose ($A = A^T$, so $a_{ij} = a_{ji}$).
9. **Skew-Symmetric Matrix:** A square matrix satisfying $A^T = -A$.

| Matrix Type | Mathematical Condition | Concrete Example |
| :--- | :--- | :--- |
| **Square** | Rows = Columns ($m = n$) | $\begin{bmatrix} 2 & 5 \\ 1 & 4 \end{bmatrix}_{2 \times 2}$ |
| **Identity ($I_2$)** | $a_{ii} = 1, a_{ij} = 0$ ($i \ne j$) | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| **Diagonal** | $a_{ij} = 0$ for all $i \ne j$ | $\begin{bmatrix} 4 & 0 \\ 0 & -7 \end{bmatrix}$ |
| **Symmetric** | $A = A^T$ | $\begin{bmatrix} 3 & 8 \\ 8 & 5 \end{bmatrix}$ |

> **Mnemonic:** Remember the 5 foundational matrix structures with **"R-C-S-I-D"**: **R**ow, **C**olumn, **S**quare, **I**dentity, and **D**iagonal.

## Matrix Operations - Addition and Subtraction

| Operation | Algebraic Condition | Commutative? | Identity Element |
| :--- | :--- | :--- | :--- |
| **Matrix Addition** | Identical order $m \times n$ | Yes ($A+B = B+A$) | Zero matrix $O$ |
| **Scalar Multiplication** | Any real scalar $k$ | Yes ($kA = Ak$) | Scalar $1$ |
| **Matrix Multiplication** | Columns of $A$ = Rows of $B$ | No ($AB \ne BA$) | Identity matrix $I$ |
| **Matrix Inversion** | Square and $\det(A) \ne 0$ | Yes ($A A^{-1} = A^{-1} A = I$) | None |

Two matrices $A$ and $B$ can be added or subtracted if and only if they possess **identical dimensions** (conformable for addition):
$$C = A + B \implies c_{ij} = a_{ij} + b_{ij} \quad \forall i, j$$
- **Algebraic Properties:**
  1. *Commutative Law:* $A + B = B + A$
  2. *Associative Law:* $(A + B) + C = A + (B + C)$
  3. *Additive Identity:* $A + O = A$
  4. *Additive Inverse:* $A + (-A) = O$

## Matrix Subtraction Properties
Matrix subtraction is defined as the addition of the additive inverse:
$$A - B = A + (-1)B \implies [a_{ij} - b_{ij}]$$
- **Properties of Subtraction:**
  - Subtraction is **not commutative**: $A - B \ne B - A$ (in fact, $A - B = -(B - A)$).
  - Subtraction is **not associative**: $(A - B) - C \ne A - (B - C)$.

## Scalar Multiplication of a Matrix
Multiplying a matrix $A$ by a scalar real number $k$ involves multiplying every individual entry of $A$ by $k$:
$$k A = [k \cdot a_{ij}]_{m \times n}$$
- **Properties of Scalar Multiplication:**
  - $k(A + B) = kA + kB$
  - $(k_1 + k_2)A = k_1 A + k_2 A$
  - $k_1 (k_2 A) = (k_1 k_2) A$

## Matrix Multiplication and Applications

#### Worked Example: Step-by-Step Solution
Solve the matrix equation $A X = B$ for:
$$A = \begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 25 \\ 10 \end{bmatrix}$$
1. **Step 1:** Compute the determinant:
   $$\det(A) = (4)(2) - (3)(1) = 8 - 3 = 5 \ne 0$$
2. **Step 2:** Formulate the adjoint:
   $$\text{adj}(A) = \begin{bmatrix} 2 & -3 \\ -1 & 4 \end{bmatrix}$$
3. **Step 3:** Calculate the solution vector:
   $$X = \frac{1}{5} \begin{bmatrix} 2 & -3 \\ -1 & 4 \end{bmatrix} \begin{bmatrix} 25 \\ 10 \end{bmatrix} = \frac{1}{5} \begin{bmatrix} 50 - 30 \\ -25 + 40 \end{bmatrix} = \frac{1}{5} \begin{bmatrix} 20 \\ 15 \end{bmatrix} = \begin{bmatrix} 4 \\ 3 \end{bmatrix}$$

Two matrices $A$ and $B$ can be multiplied to form $C = AB$ if and only if the **number of columns in $A$ equals the number of rows in $B$**:
$$A_{m \times p} \times B_{p \times n} = C_{m \times n}$$
The entry $c_{ij}$ is the dot product of row $i$ of $A$ and column $j$ of $B$:
$$c_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj} = a_{i1} b_{1j} + a_{i2} b_{2j} + \dots + a_{ip} b_{pj}$$

![Matrix Operations](/notes-media/tu-business-mathematics-ii/unit-03/fig-01-matrix-operations.svg)

- **Crucial Property:** Matrix multiplication is **generally NOT commutative**:
$$A B \ne B A$$

#### Solving Systems of Linear Equations: Cramer's Rule
Given the matrix system $A X = B$:
$$x_i = \frac{\det(A_i)}{\det(A)} \quad (\text{provided } \det(A) \ne 0)$$
where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the constants column vector $B$.

#### Leontief Input-Output Analysis
Developed by Wassily Leontief, this model structures interdependencies between industrial sectors:

![Leontief Model](/notes-media/tu-business-mathematics-ii/unit-03/fig-02-input-output-leontief.svg)

- **Technology Matrix ($A$):** $a_{ij} = \frac{x_{ij}}{X_j}$ represents the value of input from sector $i$ required to produce one unit of output in sector $j$.
- **Fundamental Equation:** Total Gross Output = Intermediate Demand + Final Demand ($D$):
$$X = A X + D \implies (I - A) X = D \implies X = (I - A)^{-1} D$$
- **Hawkins-Simon Conditions for Economic Viability:**
  1. All principal diagonal elements must be positive: $(1 - a_{ii}) > 0$.
  2. The determinant must be positive: $\det(I - A) > 0$.

## Key Terms
- **Matrix:** A rectangular array of mathematical elements arranged in rows and columns.
- **Identity Matrix ($I$):** A square matrix with ones on the main diagonal and zeros elsewhere.
- **Determinant:** A scalar numerical value computed from a square matrix.
- **Singular Matrix:** A square matrix whose determinant equals zero (non-invertible).
- **Adjoint Matrix:** The transpose of the cofactor matrix of a square matrix.
- **Cramer's Rule:** Direct determinant ratio formula for solving non-singular linear systems.
- **Technology Matrix:** Input-output matrix displaying per-unit intermediate resource consumption.
- **Hawkins-Simon Conditions:** Criteria ensuring positive gross output under positive final demand.

## Beyond the Syllabus
In modern big data and machine learning, matrix decomposition techniques such as **Singular Value Decomposition (SVD)** and **Principal Component Analysis (PCA)** reduce thousands of correlated business metrics into a few orthogonal dimensions, powering recommendation engines at Netflix and Amazon.

## Quick Revision Box
- Two matrices are conformable for addition/subtraction if and only if they have identical dimensions.
- Matrix addition is commutative ($A + B = B + A$); matrix multiplication is generally NOT commutative ($AB \ne BA$).
- For $A B$ to exist, the number of columns in $A$ must equal the number of rows in $B$.
- An identity matrix $I$ acts as the multiplicative identity: $A I = I A = A$.
- A matrix is invertible (non-singular) if and only if its determinant is non-zero ($\det(A) \ne 0$).
- Inverse formula: $A^{-1} = \frac{1}{\det(A)} \text{adj}(A)$.
- Cramer's Rule solves linear systems: $x_i = \frac{\det(A_i)}{\det(A)}$.
- Leontief Input-Output balance equation: $X = (I - A)^{-1} D$.
- Matrix $(I - A)^{-1}$ is the Leontief Multiplier Matrix.
- Hawkins-Simon conditions require $(1 - a_{ii}) > 0$ and $\det(I - A) > 0$ for economic system viability.

## Exam-Style Questions

### Short Questions
1. Define a singular matrix and state its consequence for matrix inversion.
2. Given $A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 5 & 1 \\ 0 & -2 \end{bmatrix}$, compute $2A - 3B$.
3. Why is matrix multiplication non-commutative? Provide a simple counter-example.
4. State Cramer's Rule for solving a system of three linear equations.
5. What is the economic significance of the technology matrix $A$ in Leontief analysis?
6. State the two Hawkins-Simon conditions for the viability of an economic system.

### 5-Mark Questions
1. Find the inverse of the matrix $A = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}$ using the adjoint method. Verify that $A A^{-1} = I$.
2. Solve the following linear equation system using Cramer's Rule:
   $$2x + 3y = 13 \quad \text{and} \quad 5x - y = 7$$
3. Describe the Leontief Input-Output model. Explain how gross output $X$ is determined from final demand vector $D$.
4. Given the technology matrix $A = \begin{bmatrix} 0.2 & 0.3 \\ 0.4 & 0.1 \end{bmatrix}$, test whether the system satisfies the Hawkins-Simon conditions.

### 10-Mark Questions
1. Solve the following system of linear equations using the Matrix Inversion method:
   $$\begin{aligned} x + y + z &= 6 \\ 2x - y + z &= 3 \\ x + 2y - z &= 2 \end{aligned}$$
   a) Express the system in matrix form $A X = B$.
   b) Compute the determinant $\det(A)$ and prove that the system is non-singular.
   c) Formulate the cofactor matrix and compute the adjoint matrix $\text{adj}(A)$.
   d) Compute the inverse matrix $A^{-1}$.
   e) Determine the solution vector $X = [x, y, z]^T$.
2. In a two-industry economy (Agriculture and Manufacturing), the input-output transaction matrix and final demand are given below:
   - Agriculture inputs to itself: 20 units; inputs to Manufacturing: 40 units; Final Demand: 40 units; Gross Output: 100 units.
   - Manufacturing inputs to Agriculture: 30 units; inputs to itself: 20 units; Final Demand: 50 units; Gross Output: 100 units.
   a) Construct the technology coefficient matrix $A$.
   b) Verify the Hawkins-Simon conditions.
   c) Compute the Leontief inverse matrix $(I - A)^{-1}$.
   d) If final demand changes to 60 units for Agriculture and 80 units for Manufacturing, determine the new gross output levels required.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Test the viability of an economic system whose technology matrix is:
$$A = \begin{bmatrix} 0.3 & 0.4 \\ 0.2 & 0.5 \end{bmatrix}$$
using the Hawkins-Simon conditions.

**Answer:**
The **Hawkins-Simon conditions** state that an economic system is viable (capable of generating positive gross output for any non-negative final demand) if and only if:
1. The diagonal elements of $(I - A)$ are strictly positive: $(1 - a_{11}) > 0$ and $(1 - a_{22}) > 0$.
2. The determinant of $(I - A)$ is strictly positive: $\det(I - A) > 0$.

**Step 1: Compute the Leontief Matrix $(I - A)$:**
$$I - A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} - \begin{bmatrix} 0.3 & 0.4 \\ 0.2 & 0.5 \end{bmatrix} = \begin{bmatrix} 1 - 0.3 & -0.4 \\ -0.2 & 1 - 0.5 \end{bmatrix} = \begin{bmatrix} 0.7 & -0.4 \\ -0.2 & 0.5 \end{bmatrix}$$

**Step 2: Check Condition 1:**
- $1 - a_{11} = 0.7 > 0$ (Satisfied)
- $1 - a_{22} = 0.5 > 0$ (Satisfied)
Condition 1 holds.

**Step 3: Check Condition 2:**
$$\det(I - A) = (0.7)(0.5) - (-0.4)(-0.2) = 0.35 - 0.08 = 0.27$$
Since $\det(I - A) = 0.27 > 0$, Condition 2 is satisfied.

**Conclusion:**
Both Hawkins-Simon conditions are fully satisfied. The economic system is **viable**.

#### Model Answer 2 (10 Marks)
**Question:** Solve the following system of linear equations using the Matrix Inversion method:
$$\begin{aligned} 2x + y + z &= 8 \\ x + 2y + 2z &= 11 \\ 3x - y + z &= 4 \end{aligned}$$

**Answer:**
#### 1. Matrix Representation $A X = B$
$$\begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 2 \\ 3 & -1 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 8 \\ 11 \\ 4 \end{bmatrix}$$
Where $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 2 \\ 3 & -1 & 1 \end{bmatrix}$, $X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}$, and $B = \begin{bmatrix} 8 \\ 11 \\ 4 \end{bmatrix}$.

---

#### 2. Calculation of Determinant $\det(A)$
Expanding along Row 1:
$$\det(A) = 2 \begin{vmatrix} 2 & 2 \\ -1 & 1 \end{vmatrix} - 1 \begin{vmatrix} 1 & 2 \\ 3 & 1 \end{vmatrix} + 1 \begin{vmatrix} 1 & 2 \\ 3 & -1 \end{vmatrix}$$
$$\det(A) = 2(2(1) - 2(-1)) - 1(1(1) - 2(3)) + 1(1(-1) - 2(3))$$
$$\det(A) = 2(2 + 2) - 1(1 - 6) + 1(-1 - 6)$$
$$\det(A) = 2(4) - 1(-5) + 1(-7) = 8 + 5 - 7 = 6$$
Since $\det(A) = 6 \ne 0$, the matrix $A$ is non-singular and a unique inverse $A^{-1}$ exists.

---

#### 3. Calculation of Cofactors and Adjoint Matrix
Computing the cofactor $C_{ij} = (-1)^{i+j} M_{ij}$:
- $C_{11} = +((2)(1) - (2)(-1)) = 4$
- $C_{12} = -((1)(1) - (2)(3)) = -(-5) = 5$
- $C_{13} = +((1)(-1) - (2)(3)) = -7$
- $C_{21} = -((1)(1) - (1)(-1)) = -(2) = -2$
- $C_{22} = +((2)(1) - (1)(3)) = 2 - 3 = -1$
- $C_{23} = -((2)(-1) - (1)(3)) = -(-5) = 5$
- $C_{31} = +((1)(2) - (1)(2)) = 0$
- $C_{32} = -((2)(2) - (1)(1)) = -(3) = -3$
- $C_{33} = +((2)(2) - (1)(1)) = 4 - 1 = 3$

The Cofactor Matrix $C$:
$$C = \begin{bmatrix} 4 & 5 & -7 \\ -2 & -1 & 5 \\ 0 & -3 & 3 \end{bmatrix}$$
The Adjoint Matrix $\text{adj}(A) = C^T$:
$$\text{adj}(A) = \begin{bmatrix} 4 & -2 & 0 \\ 5 & -1 & -3 \\ -7 & 5 & 3 \end{bmatrix}$$

---

#### 4. Formulating the Inverse Matrix $A^{-1}$
$$A^{-1} = \frac{1}{\det(A)} \text{adj}(A) = \frac{1}{6} \begin{bmatrix} 4 & -2 & 0 \\ 5 & -1 & -3 \\ -7 & 5 & 3 \end{bmatrix}$$

---

#### 5. Computing the Solution Vector $X = A^{-1} B$
$$X = \frac{1}{6} \begin{bmatrix} 4 & -2 & 0 \\ 5 & -1 & -3 \\ -7 & 5 & 3 \end{bmatrix} \begin{bmatrix} 8 \\ 11 \\ 4 \end{bmatrix}$$
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 4(8) + (-2)(11) + 0(4) \\ 5(8) + (-1)(11) + (-3)(4) \\ -7(8) + 5(11) + 3(4) \end{bmatrix}$$
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 32 - 22 + 0 \\ 40 - 11 - 12 \\ -56 + 55 + 12 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 10 \\ 17 \\ 11 \end{bmatrix} = \begin{bmatrix} 5/3 \\ 17/6 \\ 11/6 \end{bmatrix}$$

**Verification:**
$$2(5/3) + 17/6 + 11/6 = 20/6 + 28/6 = 48/6 = 8$$ (Matches Equation 1).
The exact solution is:
$$x = \frac{5}{3}, \quad y = \frac{17}{6}, \quad z = \frac{11}{6}$$

## Common Mistakes to Avoid
- Multiplying matrices in reverse order; $A B \ne B A$.
- Forgetting to transpose the cofactor matrix to obtain the adjoint; $\text{adj}(A) = C^T$.
- Attempting to invert a singular matrix whose determinant is zero (division by zero).
- In Leontief analysis, subtracting $A - I$ instead of $I - A$.
