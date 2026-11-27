This unit explores non-linear algebraic, transcendental, and rational functions and their computational numerical solutions in business administration. Students examine cubic cost functions exhibiting classical inflection points and variable returns; analyze exponential compounding and demographic growth curves; utilize logarithmic transformations for proportional elasticity and compounding rate analysis; evaluate hyperbolic average fixed cost functions and asymptotic properties; and implement iterative numerical algorithms—specifically the Bisection Method and the Newton-Raphson Method—to solve non-linear managerial equations lacking analytical closed-form solutions.

| Term | Meaning |
| --- | --- |
| Polynomial Function | A mathematical function involving a sum of non-negative integer powers of an independent variable ($f(x) = \sum_{i=0}^n a_i x^i$). |
| Cubic Cost Function | A third-degree polynomial cost model ($TC = aQ^3 + bQ^2 + cQ + d$) capturing increasing, diminishing, and negative marginal returns. |
| Exponential Function | A transcendental function of the form $f(x) = a b^x$ or $f(x) = A e^{kt}$, where the variable appears in the exponent. |
| Logarithmic Function | The inverse operation of exponentiation ($y = \log_b(x) \iff b^y = x$ or $y = \ln(x) \iff e^y = x$). |
| Hyperbolic Function | A rational function of the form $f(x) = \frac{a}{bx + c}$, graphing as a rectangular hyperbola with vertical and horizontal asymptotes. |
| Asymptote | A straight line that a curve approaches arbitrarily closely as the coordinate variable approaches infinity or a point of discontinuity. |
| Bisection Method | A robust numerical interval-halving algorithm finding roots of a continuous function based on the Intermediate Value Theorem. |
| Newton-Raphson Method | A rapidly convergent numerical root-finding algorithm that uses tangent line linear approximations to iteratively converge to a zero ($x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$). |

## Polynomial Functions: Cubic and Higher-Order Curves

A polynomial function of degree $n$ is defined as:
$$P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 \quad (a_n \neq 0)$$
In managerial economics, polynomial functions of degree three (**cubic functions**) provide the mathematical foundation for neoclassical short-run production and cost theory:
$$TC(Q) = aQ^3 - bQ^2 + cQ + d \quad (a, b, c, d > 0)$$
Where:
- $d$ represents fixed overhead cost ($FC = d$).
- The cubic variable cost structure $VC(Q) = aQ^3 - bQ^2 + cQ$ incorporates the **Law of Variable Proportions**:
  - For small initial output ranges, the curve is concave downward, reflecting **increasing marginal returns** to the variable factor due to labor specialization and plant efficiency.
  - At the inflection point $Q_{inf} = \frac{b}{3a}$, the curve changes curvature from concave downward to concave upward.
  - Beyond the inflection point, the curve is concave upward, reflecting **diminishing marginal returns** and eventual plant congestion costs.

The corresponding **Average Cost ($AC$)** and **Marginal Cost ($MC$)** equations derived from cubic total cost are U-shaped quadratic parabolas:
$$AC(Q) = \frac{TC}{Q} = aQ^2 - bQ + c + \frac{d}{Q}$$
$$MC(Q) = \frac{d(TC)}{dQ} = 3aQ^2 - 2bQ + c$$
The minimum point of the marginal cost curve occurs precisely at the total cost inflection point $Q = \frac{b}{3a}$.

## Exponential Functions and Growth Models

An exponential function expresses the dependent variable as a constant base raised to a variable exponent:
$$y = f(t) = A b^t \quad \text{or} \quad y = f(t) = A_0 e^{kt}$$
Where:
- $A_0$ represents the initial baseline level at time $t = 0$.
- $e \approx 2.71828$ is Euler's mathematical constant (the base of the natural logarithm).
- $k$ represents the continuous proportional growth rate (when $k > 0$) or decay rate (when $k < 0$).

**Business Applications of Exponential Functions**
1. **Continuous Compound Interest**:
   When principal $P$ is compounded continuously at annual nominal rate $r$, the future accumulated sum $A(t)$ after $t$ years is:
   $$A(t) = P e^{rt}$$
2. **Sales Adoption and Diffusion Curves**:
   New product commercialization frequently displays modified exponential growth approaching a maximum market saturation ceiling $M$:
   $$S(t) = M(1 - e^{-kt})$$
   At launch ($t = 0$), sales $S(0) = 0$. As $t \to \infty$, market penetration asymptotically approaches total capacity $M$.
3. **Depreciation and Asset Devaluation**:
   Under continuous exponential depreciation at annual rate $\delta$, an asset with initial acquisition cost $V_0$ maintains value:
   $$V(t) = V_0 e^{-\delta t}$$

| Characteristic | Linear Function ($y = mt + c$) | Exponential Function ($y = A e^{kt}$) |
| --- | --- | --- |
| Absolute Rate of Change ($\frac{dy}{dt}$) | Constant ($m$). | Proportionally increasing or decreasing ($k \cdot y$). |
| Percentage / Relative Rate of Change | Decreasing over time ($\frac{m}{mt+c}$). | Strictly constant ($k \times 100\%$). |
| Graph Shape | Straight line with uniform slope. | Steepening upward curve or asymptotically decaying curve. |
| Long-Horizon Extrapolation | Often underestimates compounding business phenomena. | Accurately models compounding interest, inflation, and digital user adoption. |

## Logarithmic Functions and Natural Scale Transformations

Logarithmic functions represent the direct inverse operation of exponential functions. If $y = b^x$, then:
$$x = \log_b(y)$$
When the base is Euler's number $e$, the logarithm is the **natural logarithm**, denoted $\ln(x)$:
$$y = e^x \iff x = \ln(y) \quad (y > 0)$$

**Essential Laws of Logarithms**
1. **Product Rule**: $\ln(uv) = \ln(u) + \ln(v)$
2. **Quotient Rule**: $\ln\left(\frac{u}{v}\right) = \ln(u) - \ln(v)$
3. **Power Rule**: $\ln(u^k) = k \ln(u)$
4. **Base Identity**: $\ln(e) = 1, \quad \ln(1) = 0$

**Managerial Uses of Logarithmic Transformations**
1. **Linearizing Non-Linear Power Relationships (Cobb-Douglas Model)**:
   The neoclassical production function $Q = A K^\alpha L^\beta$ is non-linear. Taking natural logarithms of both sides converts it into a linear equation:
   $$\ln(Q) = \ln(A) + \alpha \ln(K) + \beta \ln(L)$$
   This transformation enables management to estimate output elasticities ($\alpha, \beta$) using standard linear least squares regression.
2. **Calculating Doubling Time for Investments**:
   To determine how long it takes an investment earning interest rate $r$ compounded continuously to double in real purchasing value ($A = 2P$):
   $$2P = P e^{rt} \implies 2 = e^{rt} \implies \ln(2) = rt \implies t = \frac{\ln(2)}{r} \approx \frac{0.6931}{r}$$
   This provides the exact mathematical derivation of the financial **Rule of 70** ($t \approx 70 / \text{percentage rate}$).

## Hyperbolic Forms and Rectangular Hyperbolas

In business mathematics, rational functions of the hyperbolic form:
$$f(x) = \frac{a}{bx + c} \quad (b \neq 0)$$
graph as a **rectangular hyperbola**.

**Asymptotic Properties**
1. **Vertical Asymptote**: Occurs at the value of $x$ where the denominator equals zero:
   $$bx + c = 0 \implies x = -\frac{c}{b}$$
   As $x$ approaches $-\frac{c}{b}$, the function value tends toward positive or negative infinity ($f(x) \to \pm \infty$).
2. **Horizontal Asymptote**: Determined by evaluating the behavior as $x$ expands infinitely ($x \to \pm \infty$):
   $$\lim_{x \to \infty} \frac{a}{bx + c} = 0$$
   The horizontal line $y = 0$ (the horizontal axis) serves as the horizontal asymptote.

**Economic Application: Average Fixed Cost ($AFC$)**
When an enterprise incurs fixed overhead $FC$, the average fixed cost per unit of output $Q$ is:
$$AFC(Q) = \frac{FC}{Q}$$
This is the classic rectangular hyperbola where:
- The vertical axis ($Q = 0$) is the vertical asymptote (fixed cost per unit approaches infinity when output approaches zero).
- The horizontal axis ($AFC = 0$) is the horizontal asymptote (average fixed cost approaches zero as production scales infinitely, though it never touches zero).
- The total geometric area under the curve at any output point equals the constant fixed cost ($Q \times AFC(Q) = FC$).

## Bisection Method for Numerical Root Finding

Many realistic business models—such as finding the internal rate of return ($IRR$) for non-conventional project cash flows or solving complex pricing equilibria—generate non-linear equations $f(x) = 0$ that cannot be solved through algebraic factoring or closed-form quadratic formulas. Numerical root-finding techniques compute approximations to any desired level of precision.

The **Bisection Method** is an interval-halving numerical method based on the **Intermediate Value Theorem**:
If a real-valued continuous function $f(x)$ changes sign across a closed interval $[a, b]$, such that $f(a) \cdot f(b) < 0$, then there exists at least one real root $\alpha \in (a, b)$ satisfying $f(\alpha) = 0$.

**Algorithm Steps**
1. Choose initial boundary values $a$ and $b$ such that $f(a)$ and $f(b)$ have opposite signs ($f(a) \cdot f(b) < 0$).
2. Compute the midpoint:
   $$m = \frac{a + b}{2}$$
3. Evaluate $f(m)$:
   - If $f(m) = 0$ (or $|f(m)| < \epsilon$), $m$ is the exact root.
   - If $f(a) \cdot f(m) < 0$, the root lies in the left sub-interval; set $b = m$.
   - If $f(m) \cdot f(b) < 0$, the root lies in the right sub-interval; set $a = m$.
4. Repeat steps 2 and 3 until the interval width $(b - a) / 2^n < \text{Tolerance}$.

**Worked Numerical Example: Bisection Method**
Find the root of the non-linear equation $f(x) = x^3 - 2x - 5 = 0$ in the interval $[2, 3]$ to four iterations.
Evaluating interval endpoints:
$$f(2) = 2^3 - 2(2) - 5 = 8 - 4 - 5 = -1 < 0$$
$$f(3) = 3^3 - 2(3) - 5 = 27 - 6 - 5 = 16 > 0$$
Since $f(2) \cdot f(3) = (-1)(16) = -16 < 0$, a real root lies within $[2, 3]$.

| Iteration | Lower Bound ($a$) | Upper Bound ($b$) | Midpoint ($m = \frac{a+b}{2}$) | $f(m) = m^3 - 2m - 5$ | Sign of $f(m)$ | Next Bracket |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | $2.0000$ | $3.0000$ | $2.5000$ | $+5.6250$ | Positive | $[2.0000, 2.5000]$ |
| 2 | $2.0000$ | $2.5000$ | $2.2500$ | $+1.8906$ | Positive | $[2.0000, 2.2500]$ |
| 3 | $2.0000$ | $2.2500$ | $2.1250$ | $+0.3457$ | Positive | $[2.0000, 2.1250]$ |
| 4 | $2.0000$ | $2.1250$ | $2.0625$ | $-0.3538$ | Negative | $[2.0625, 2.1250]$ |

After four iterations, the root is enclosed within $[2.0625, 2.1250]$, with the fourth-stage estimated midpoint root $x \approx 2.0938$.

## Newton-Raphson Equation Solving and Iterative Convergence

The **Newton-Raphson Method** is a powerful gradient-based iterative numerical technique for finding real roots of a differentiable non-linear equation $f(x) = 0$.

**Geometrical Derivation**
Starting from an initial numerical estimate $x_0$, the tangent line to the curve $y = f(x)$ at point $(x_0, f(x_0))$ has slope $f'(x_0)$:
$$y - f(x_0) = f'(x_0)(x - x_0)$$
Setting $y = 0$ to find where this tangent line intercepts the horizontal axis yields the next improved approximation $x_1$:
$$0 - f(x_0) = f'(x_0)(x_1 - x_0) \implies x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}$$

Generalizing to the $n$-th iteration produces the **Newton-Raphson Recurrence Formula**:
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)} \quad (f'(x_n) \neq 0)$$

**Convergence Properties**
- **Quadratic Convergence**: Near a simple root, the Newton-Raphson method converges quadratically; the number of correct decimal digits roughly doubles with every single iteration.
- **Limitation**: The algorithm fails if $f'(x_n) = 0$ (division by zero at a horizontal tangent) or if the initial guess $x_0$ is chosen too far from the root, which can cause divergent oscillations.

**Worked Numerical Example: Newton-Raphson Solution**
Apply the Newton-Raphson method to solve $f(x) = x^3 - 2x - 5 = 0$ starting with initial guess $x_0 = 2$.
First derivative:
$$f'(x) = 3x^2 - 2$$

**Iteration 1:**
$$f(x_0) = f(2) = 2^3 - 2(2) - 5 = -1$$
$$f'(x_0) = f'(2) = 3(2)^2 - 2 = 12 - 2 = 10$$
$$x_1 = 2 - \frac{-1}{10} = 2 + 0.1 = 2.1$$

**Iteration 2:**
$$f(x_1) = f(2.1) = (2.1)^3 - 2(2.1) - 5 = 9.261 - 4.2 - 5 = 0.061$$
$$f'(x_1) = f'(2.1) = 3(2.1)^2 - 2 = 3(4.41) - 2 = 13.23 - 2 = 11.23$$
$$x_2 = 2.1 - \frac{0.061}{11.23} = 2.1 - 0.005432 = 2.094568$$

**Iteration 3:**
$$f(x_2) = f(2.094568) = (2.094568)^3 - 2(2.094568) - 5 = 0.000186$$
$$f'(x_2) = 3(2.094568)^2 - 2 \approx 11.1616$$
$$x_3 = 2.094568 - \frac{0.000186}{11.1616} = 2.094568 - 0.000017 = 2.094551$$
At $x_3 = 2.094551$, $f(x_3) \approx 0.000000001$. The root is determined to six decimal places in just three iterations, demonstrating the remarkable computational speed of the Newton-Raphson algorithm compared to interval bisection.

## Quick revision

- A cubic total cost function $TC = aQ^3 - bQ^2 + cQ + d$ models increasing marginal returns followed by diminishing marginal returns beyond the inflection point $Q = \frac{b}{3a}$.
- Exponential growth models $y = A_0 e^{kt}$ represent phenomena where the growth rate is strictly proportional to current size.
- Continuous compounding is given by $A = P e^{rt}$; the investment doubling time is derived as $t = \frac{\ln(2)}{r} \approx \frac{0.693}{r}$.
- Logarithmic transformations linearize multiplicative economic models such as the Cobb-Douglas production function.
- The rectangular hyperbola $f(x) = \frac{a}{bx + c}$ possesses vertical asymptote $x = -\frac{c}{b}$ and horizontal asymptote $y = 0$, representing average fixed cost curves ($AFC = FC/Q$).
- The Bisection Method guarantees convergence by repeatedly halving an interval $[a, b]$ where $f(a) \cdot f(b) < 0$.
- The Newton-Raphson formula $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ converges quadratically by following tangent lines to the horizontal axis.

## Answer-writing outlines

- **10-Mark Question: Contrast the Bisection Method and the Newton-Raphson Method for Solving Non-Linear Equations, Demonstrating Both on $f(x) = x^3 - 2x - 5 = 0$**
  - **Introduction**: Define non-linear equations and explain why numerical iterative techniques are required when analytical closed-form solutions do not exist.
  - **Theoretical Comparison**:
    - *Bisection*: Relies on the Intermediate Value Theorem; requires opposite signs ($f(a)f(b) < 0$); linearly convergent; slow but guaranteed to converge.
    - *Newton-Raphson*: Relies on differential calculus tangent approximations; quadratically convergent; extremely fast but can diverge if initial guess is poor or derivative vanishes ($f'(x) = 0$).
  - **Numerical Application**:
    - Present the test equation: $f(x) = x^3 - 2x - 5 = 0$.
    - Show 3-4 steps of Bisection on $[2, 3]$ with tabular midpoints.
    - Show 2-3 steps of Newton-Raphson starting at $x_0 = 2$ using $f'(x) = 3x^2 - 2$.
    - Demonstrate how Newton-Raphson reaches 6-decimal accuracy ($x \approx 2.094551$) in 3 steps, whereas bisection requires over 20 steps for equivalent precision.
  - **Summary Table**: Side-by-side comparison of convergence order, requirements, pros, and cons.

- **5-Mark Question: Explain the Economic Significance of the Inflection Point in a Cubic Cost Function**
  - **Mathematical Definition**: The point where second derivative equals zero ($\frac{d^2 TC}{dQ^2} = 0$).
  - **Economic Interpretation**:
    - Marks the boundary between increasing marginal returns and diminishing marginal returns.
    - Represents the exact output where marginal cost ($MC$) reaches its global minimum.
  - **Managerial Relevance**: Identifies the threshold beyond which additional production runs incur escalating unit marginal costs.

## Practice questions

1. A manufacturing enterprise operates with total cost function $TC(Q) = 2Q^3 - 18Q^2 + 60Q + 200$. Determine:
   a) The fixed cost.
   b) The output level corresponding to the inflection point.
   c) The marginal cost at the inflection point.
2. An investment fund promises an interest rate of $9\%$ per annum compounded continuously. How many years will it take for an initial deposit of NPR $500,000$ to accumulate to NPR $1,500,000$?
3. Linearize the generalized Cobb-Douglas production function $Q = 5 K^{0.4} L^{0.6}$ using natural logarithms, and explain how output elasticity is interpreted.
4. Explain the asymptotic behavior of the average fixed cost function $AFC = \frac{10000}{Q}$. Why can average fixed cost never become negative or exactly zero?
5. Find the real root of $f(x) = x^3 - 5x + 1 = 0$ in the interval $[0, 1]$ using the Newton-Raphson method with initial guess $x_0 = 0.5$ carry out three complete iterations.
