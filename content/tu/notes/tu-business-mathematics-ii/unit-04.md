## Unit Overview
Unit 4 covers Multivariable Calculus and Partial Differentiation. In the real commercial world, business outcomes rarely depend on a single variable. A firm's total output depends simultaneously on capital investment, labor hours, and technology; consumer demand depends on own price, competitors' prices, advertising expenditure, and consumer disposable income. This unit establishes functions of several variables, first- and second-order partial derivatives, economic elasticities, returns to scale in Cobb-Douglas production functions, unconstrained multi-variable optimization, and constrained optimization using Lagrange Multipliers.

## Functions of Several Variables
A **function of several variables** is a mathematical rule that assigns a unique real output number $z$ to an ordered tuple of independent inputs $(x_1, x_2, \dots, x_n)$:
$$z = f(x_1, x_2, \dots, x_n)$$
For a two-variable function $z = f(x, y)$, the domain consists of points in the two-dimensional Cartesian plane $\mathbb{R}^2$, and its graph forms a **surface in three-dimensional space $\mathbb{R}^3$**.

![Multivariable Calculus](/notes-media/tu-business-mathematics-ii/unit-04/fig-01-multivariable-surfaces.svg)

## Applications of Functions of Two Variables in Business
1. **Multi-Product Total Cost Function:**
   A manufacturer producing two products $Q_1$ and $Q_2$ incurs joint production costs:
$$TC(Q_1, Q_2) = a Q_1^2 + b Q_2^2 + c Q_1 Q_2 + d$$
2. **Multi-Product Total Revenue Function:**
   With prices $P_1(Q_1)$ and $P_2(Q_2)$:
$$TR(Q_1, Q_2) = P_1 Q_1 + P_2 Q_2$$
3. **Cobb-Douglas Production Function:**
   Relates physical output $Q$ to physical inputs of Labor ($L$) and Capital ($K$):
$$Q = A K^\alpha L^\beta$$
   where $A > 0$ represents Total Factor Productivity, and $\alpha, \beta > 0$ are output elasticities.
   - If $\alpha + \beta = 1$: **Constant Returns to Scale (CRS)** (Doubling inputs doubles output).
   - If $\alpha + \beta > 1$: **Increasing Returns to Scale (IRS)** (Doubling inputs more than doubles output).
   - If $\alpha + \beta < 1$: **Decreasing Returns to Scale (DRS)** (Doubling inputs yields less than double output).

| Business Function | Formulation | Practical Economic Interpretation |
| :--- | :--- | :--- |
| **Joint Cost** | $TC(x, y) = 3x^2 + 2y^2 + xy + 100$ | Shared overhead and complementary production |
| **Joint Profit** | $\Pi(x, y) = TR(x, y) - TC(x, y)$ | Net corporate operating income |
| **Cobb-Douglas Output** | $Q = 10 K^{0.4} L^{0.6}$ | Manufacturing output with $\alpha + \beta = 1.0$ (CRS) |
| **Consumer Utility** | $U(x, y) = x^a y^b$ | Satisfaction derived from consuming goods $x$ and $y$ |

> **Mnemonic:** Remember Cobb-Douglas returns to scale with **"C-I-D"**: $\alpha + \beta = 1$ is **C**onstant, $> 1$ is **I**ncreasing, $< 1$ is **D**ecreasing returns to scale.

## Economic Applications of Multi-Variable Functions
- **Partial Elasticity of Demand:**
  - *Own-Price Elasticity ($E_P$):*
$$E_P = \frac{\partial Q}{\partial P} \cdot \frac{P}{Q}$$
  - *Cross-Price Elasticity ($E_{P_B}$):* Measures demand responsiveness of good $A$ to price changes in related good $B$:
$$E_{AB} = \frac{\partial Q_A}{\partial P_B} \cdot \frac{P_B}{Q_A}$$
    - If $E_{AB} > 0$: Goods $A$ and $B$ are **Substitutes** (e.g., Coke and Pepsi).
    - If $E_{AB} < 0$: Goods $A$ and $B$ are **Complements** (e.g., Coffee and Sugar).
    - If $E_{AB} = 0$: Goods are **Independent**.

## Partial Differentiation
The **first-order partial derivative** of $z = f(x, y)$ with respect to $x$ measures the instantaneous rate of change of $z$ as $x$ varies while holding $y$ strictly constant:
$$\frac{\partial z}{\partial x} = f_x = \lim_{\Delta x \to 0} \frac{f(x + \Delta x, y) - f(x, y)}{\Delta x}$$
Similarly, the partial derivative with respect to $y$ treats $x$ as a constant:
$$\frac{\partial z}{\partial y} = f_y = \lim_{\Delta y \to 0} \frac{f(x, y + \Delta y) - f(x, y)}{\Delta y}$$

- **Second-Order Partial Derivatives:**
  - Direct second partials: $f_{xx} = \frac{\partial^2 z}{\partial x^2}$ and $f_{yy} = \frac{\partial^2 z}{\partial y^2}$.
  - Cross (mixed) partials: $f_{xy} = \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)$ and $f_{yx} = \frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)$.
  - **Young's Theorem:** If mixed partial derivatives are continuous, they are equal: $f_{xy} = f_{yx}$.

## Applications of Partial Differentiation and Optimization

| Optimization Test | Mathematical Condition | Graphical Nature on Surface |
| :--- | :--- | :--- |
| **Local Maximum** | $D > 0$ and $f_{xx} < 0$ | Peak of 3D dome |
| **Local Minimum** | $D > 0$ and $f_{xx} > 0$ | Valley bottom of 3D bowl |
| **Saddle Point** | $D < 0$ | Mountain pass / saddle shape |
| **Inconclusive Test** | $D = 0$ | Higher-order test required |


#### Worked Example: Step-by-Step Solution
Find the first partial derivatives of $z = 4x^3 y^2 + 5x^2 - 3y + 12$:
1. **Step 1:** Differentiate with respect to $x$ (treating $y$ as constant):
   $$\frac{\partial z}{\partial x} = 12x^2 y^2 + 10x$$
2. **Step 2:** Differentiate with respect to $y$ (treating $x$ as constant):
   $$\frac{\partial z}{\partial y} = 8x^3 y - 3$$


#### 1. Unconstrained Optimization
To find the relative extrema (local maxima or minima) of $z = f(x, y)$:
- **First-Order Necessary Conditions (FONC):**
$$f_x = 0 \quad \text{and} \quad f_y = 0$$
  Solving these simultaneous equations yields the **critical points** $(a, b)$.
- **Second-Order Sufficient Conditions (Hessian Discriminant $D$):**
$$D = f_{xx}(a, b) \cdot f_{yy}(a, b) - [f_{xy}(a, b)]^2$$
  1. If $D > 0$ and $f_{xx} < 0$: Local **Maximum** at $(a, b)$.
  2. If $D > 0$ and $f_{xx} > 0$: Local **Minimum** at $(a, b)$.
  3. If $D < 0$: **Saddle Point** (inflection point).
  4. If $D = 0$: Test is inconclusive.

![Lagrange Multipliers](/notes-media/tu-business-mathematics-ii/unit-04/fig-02-lagrange-multipliers.svg)

#### 2. Constrained Optimization via Lagrange Multipliers
When optimizing $f(x, y)$ subject to an equality constraint $g(x, y) = k$:
- **Lagrangian Function:**
$$L(x, y, \lambda) = f(x, y) + \lambda [k - g(x, y)]$$
  where $\lambda$ is the **Lagrange Multiplier**.
- **First-Order Conditions:**
$$\frac{\partial L}{\partial x} = f_x - \lambda g_x = 0$$
$$\frac{\partial L}{\partial y} = f_y - \lambda g_y = 0$$
$$\frac{\partial L}{\partial \lambda} = k - g(x, y) = 0$$
- **Economic Interpretation of $\lambda$ (Shadow Price):**
$$\lambda = \frac{\partial f^*}{\partial k}$$
  $\lambda$ measures the marginal increase in the optimal objective value resulting from relaxing the constraint by one unit (e.g., marginal utility of money, marginal cost of output).

## Key Terms
- **Partial Derivative:** Rate of change of a multivariable function with respect to one variable, holding all others constant.
- **Marginal Productivity:** Change in output resulting from a unit increase in an input (e.g., $MP_L = \frac{\partial Q}{\partial L}$).
- **Cross-Price Elasticity:** Measure of responsiveness of demand for good $A$ to price changes of good $B$.
- **Critical Point:** A coordinate where all first-order partial derivatives vanish simultaneously ($f_x = 0, f_y = 0$).
- **Saddle Point:** A critical point that is a maximum along one axis and a minimum along another ($D < 0$).
- **Lagrange Multiplier ($\lambda$):** Parameter representing the shadow price of an equality constraint.

## Beyond the Syllabus
In advanced managerial economics, the **Envelope Theorem** proves that the derivative of the value function with respect to an exogenous parameter equals the partial derivative of the Lagrangian evaluated at the optimal point. This mathematically justifies Roy's Identity (recovering consumer demand from indirect utility) and Hotelling's Lemma (recovering firm supply functions from profit functions).

## Quick Revision Box
- Partial differentiation measures the rate of change with respect to one variable while treating others as constants.
- In Cobb-Douglas $Q = A K^\alpha L^\beta$, returns to scale are given by $\alpha + \beta$ (CRS, IRS, or DRS).
- Cross-price elasticity $E_{AB} > 0$ indicates substitutes; $E_{AB} < 0$ indicates complements.
- Young's Theorem guarantees that mixed partial derivatives are equal ($f_{xy} = f_{yx}$) for continuous functions.
- Critical points require both first-order partials to vanish: $f_x = 0$ and $f_y = 0$.
- The Hessian discriminant is $D = f_{xx} f_{yy} - (f_{xy})^2$.
- $D > 0$ and $f_{xx} < 0$ yields a Local Maximum; $D > 0$ and $f_{xx} > 0$ yields a Local Minimum.
- $D < 0$ signifies a Saddle Point.
- The Lagrange multiplier method maximizes $f(x, y)$ subject to $g(x, y) = k$ using $L = f + \lambda(k - g)$.
- The multiplier $\lambda$ represents the shadow price or marginal value of relaxing the constraint.

## Exam-Style Questions

### Short Questions
1. Define a partial derivative with formal limit notation.
2. What does Young's Theorem state regarding mixed partial derivatives?
3. State the condition for Constant Returns to Scale in the Cobb-Douglas production function $Q = A K^\alpha L^\beta$.
4. What is a saddle point on a three-dimensional mathematical surface?
5. Interpret the economic meaning of a cross-price elasticity of demand $E_{AB} = -1.8$.
6. State the Hessian discriminant formula for two-variable unconstrained optimization.

### 5-Mark Questions
1. Given the production function $Q = 50 K^{0.4} L^{0.6}$, determine the Marginal Product of Capital ($MP_K$) and Marginal Product of Labor ($MP_L$) when $K = 16$ and $L = 81$.
2. Find all first- and second-order partial derivatives of $z = 3x^2 y + 2xy^3 - 5x + 7y$. Verify that $f_{xy} = f_{yx}$.
3. Find the critical points of $f(x, y) = x^2 + y^2 - 4x - 6y + 14$ and determine whether they are relative maxima, minima, or saddle points.
4. Explain the Lagrange multiplier method. How is the multiplier $\lambda$ interpreted economically in a consumer utility maximization problem?

### 10-Mark Questions
1. A multi-product firm produces two goods, $X$ and $Y$. The joint cost function is:
   $$TC(x, y) = 2x^2 + y^2 + xy + 10$$
   The market prices per unit are $P_x = \text{Rs. } 60$ and $P_y = \text{Rs. } 75$.
   a) Formulate the Total Revenue function $TR(x, y)$ and the Profit function $\Pi(x, y)$.
   b) Derive the first-order partial derivatives $\Pi_x$ and $\Pi_y$.
   c) Solve the simultaneous linear equations to locate the critical production levels $(x^*, y^*)$.
   d) Compute all second-order partial derivatives and the Hessian discriminant $D$ to confirm profit maximization.
   e) Calculate the maximum total profit $\Pi^*$.
2. A consumer's utility function is given by $U(x, y) = x y$. The consumer has a budget of Rs. 100 to spend on good $X$ and good $Y$, whose market prices are $P_x = \text{Rs. } 2$ and $P_y = \text{Rs. } 5$ respectively.
   a) Formulate the consumer's constrained optimization problem.
   b) Construct the Lagrangian function $L(x, y, \lambda)$.
   c) Derive the first-order conditions for utility maximization.
   d) Find the optimal quantities $x^*$ and $y^*$ consumed.
   e) Determine the value of the Lagrange multiplier $\lambda^*$ and provide its exact economic interpretation.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Find the critical point of $f(x, y) = 2x^2 + y^2 - 4x - 2y + 5$ and determine whether it represents a relative maximum, relative minimum, or saddle point.

**Answer:**
**Step 1: First-Order Necessary Conditions (FONC):**
Compute first partial derivatives and set them to zero:
$$f_x = \frac{\partial}{\partial x}(2x^2 + y^2 - 4x - 2y + 5) = 4x - 4 = 0 \implies 4x = 4 \implies x = 1$$
$$f_y = \frac{\partial}{\partial y}(2x^2 + y^2 - 4x - 2y + 5) = 2y - 2 = 0 \implies 2y = 2 \implies y = 1$$
The unique critical point is **$(1, 1)$**.

**Step 2: Second-Order Partial Derivatives:**
- $f_{xx} = \frac{\partial}{\partial x}(4x - 4) = 4$
- $f_{yy} = \frac{\partial}{\partial y}(2y - 2) = 2$
- $f_{xy} = \frac{\partial}{\partial y}(4x - 4) = 0$

**Step 3: Evaluating the Hessian Discriminant $D$:**
$$D = f_{xx} \cdot f_{yy} - (f_{xy})^2 = (4)(2) - (0)^2 = 8$$

**Step 4: Classification:**
- Since $D = 8 > 0$ and $f_{xx} = 4 > 0$, the function attains a **local (relative) minimum** at the point $(1, 1)$.
- The minimum value of the function is:
$$f(1, 1) = 2(1)^2 + (1)^2 - 4(1) - 2(1) + 5 = 2 + 1 - 4 - 2 + 5 = 2$$

#### Model Answer 2 (10 Marks)
**Question:** A manufacturing company's production function is given by $Q = 10 K^{0.5} L^{0.5}$. The unit cost of capital ($K$) is Rs. 20, and the unit cost of labor ($L$) is Rs. 10. The company has a total budget constraint of Rs. 400.
Using the method of Lagrange Multipliers:
1. Formulate the Lagrangian function.
2. Find the optimal combination of Capital ($K$) and Labor ($L$) that maximizes output $Q$.
3. Calculate the maximum output $Q^*$.
4. Determine the value of the Lagrange multiplier $\lambda$ and interpret it economically.

**Answer:**
#### 1. Mathematical Problem Formulation
- **Objective Function:** Maximize Output $Q(K, L) = 10 K^{0.5} L^{0.5}$
- **Budget Constraint:** $P_K K + P_L L = B \implies 20K + 10L = 400$
- **Lagrangian Function:**
$$L(K, L, \lambda) = 10 K^{0.5} L^{0.5} + \lambda [400 - 20K - 10L]$$

---

#### 2. First-Order Necessary Conditions (FONC)
Taking partial derivatives with respect to $K, L,$ and $\lambda$ and equating to zero:
1. $\frac{\partial L}{\partial K} = 10(0.5) K^{-0.5} L^{0.5} - 20\lambda = 0 \implies 5 K^{-0.5} L^{0.5} = 20\lambda \implies \lambda = \frac{5 L^{0.5}}{20 K^{0.5}} = \frac{L^{0.5}}{4 K^{0.5}}$
2. $\frac{\partial L}{\partial L} = 10(0.5) K^{0.5} L^{-0.5} - 10\lambda = 0 \implies 5 K^{0.5} L^{-0.5} = 10\lambda \implies \lambda = \frac{5 K^{0.5}}{10 L^{0.5}} = \frac{K^{0.5}}{2 L^{0.5}}$
3. $\frac{\partial L}{\partial \lambda} = 400 - 20K - 10L = 0 \implies 20K + 10L = 400$

---

#### 3. Solving for Optimal Inputs $K^*$ and $L^*$
Equating the two expressions for $\lambda$:
$$\frac{L^{0.5}}{4 K^{0.5}} = \frac{K^{0.5}}{2 L^{0.5}}$$
Cross-multiplying:
$$2 (L^{0.5})(L^{0.5}) = 4 (K^{0.5})(K^{0.5})$$
$$2L = 4K \implies L = 2K$$

Substitute $L = 2K$ into the budget constraint (Equation 3):
$$20K + 10(2K) = 400$$
$$20K + 20K = 400$$
$$40K = 400 \implies K^* = 10 \text{ units of capital}$$

Now substitute $K^* = 10$ into $L = 2K$:
$$L^* = 2(10) = 20 \text{ units of labor}$$

The optimal input combination is **$K^* = 10$** and **$L^* = 20$**.

---

#### 4. Maximum Total Output $Q^*$
$$Q^* = 10 (10)^{0.5} (20)^{0.5} = 10 \sqrt{200} = 10 (14.142) \approx 141.42 \text{ units}$$

---

#### 5. Evaluation and Interpretation of Lagrange Multiplier $\lambda$
Substitute $K^* = 10$ and $L^* = 20$ into the expression for $\lambda$:
$$\lambda = \frac{L^{0.5}}{4 K^{0.5}} = \frac{\sqrt{20}}{4 \sqrt{10}} = \frac{\sqrt{2} \cdot \sqrt{10}}{4 \sqrt{10}} = \frac{\sqrt{2}}{4} \approx \frac{1.4142}{4} \approx 0.3536$$

**Economic Interpretation:**
The Lagrange multiplier $\lambda = 0.3536$ represents the **marginal physical productivity of money**. If the enterprise increases its investment budget by Rs. 1 (from Rs. 400 to Rs. 401), total physical production will expand by approximately **0.354 units**.

## Common Mistakes to Avoid
- Treating variables as constants when differentiating with respect to them; in $\frac{\partial}{\partial x}(x y)$, $y$ is a constant multiplier, yielding $y$.
- Confusing the second-order optimization conditions: $D > 0$ and $f_{xx} < 0$ implies a **Maximum**, whereas $f_{xx} > 0$ implies a **Minimum**.
- Omitting the constraint equation $\frac{\partial L}{\partial \lambda} = 0$ when solving Lagrange multiplier systems.
- Forgetting that cross-price elasticity is negative for complements and positive for substitutes.
