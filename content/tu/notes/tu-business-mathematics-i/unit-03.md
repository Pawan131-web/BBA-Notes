This unit examines quadratic functions and second-degree algebraic equations in commercial management. Students analyze the parabolic geometry of quadratic curves, vertices, and axes of symmetry; solve quadratic equations using factoring, completing the square, and the quadratic formula; determine real and complex roots via the discriminant; and apply quadratic models to optimize total revenue, minimize quadratic cost structures, and establish profitable production intervals bounded by break-even points.

| Term | Meaning |
| --- | --- |
| Quadratic Function | A polynomial function of degree two with the standard mathematical form $f(x) = ax^2 + bx + c$, where $a \neq 0$. |
| Parabola | The symmetrical U-shaped planar curve formed by graphing a quadratic function. |
| Vertex | The turning point of a parabola, representing the global minimum when $a > 0$ or global maximum when $a < 0$. |
| Axis of Symmetry | The vertical line $x = -\frac{b}{2a}$ passing through the vertex, dividing the parabola into two symmetrical halves. |
| Quadratic Formula | The algebraic closed-form solution giving the roots of $ax^2 + bx + c = 0$: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. |
| Discriminant | The algebraic term $\Delta = b^2 - 4ac$ determining the nature and multiplicity of the roots of a quadratic equation. |
| Profit Function | An enterprise performance equation $\pi(q) = TR(q) - TC(q)$, which frequently assumes an inverted quadratic parabola ($a < 0$). |
| Break-Even Roots | The output volumes at which the profit parabola intersects the horizontal axis ($\pi(q) = 0$), defining the boundaries of profitable production. |

## Graphs of Quadratic Functions and Parabolic Geometry

A quadratic function is a second-order polynomial equation of the form:
$$y = f(x) = ax^2 + bx + c \quad (a \neq 0)$$
Where:
- $a$ is the leading quadratic coefficient determining curvature and orientation.
- $b$ is the linear coefficient influencing lateral displacement.
- $c$ is the constant term representing the vertical $y$-intercept $(0, c)$.

**Geometric Characteristics of the Parabola**
1. **Direction of Opening**:
   - If $a > 0$, the parabola opens **upward** ($\cup$), possessing a global minimum turning point. This characterizes typical U-shaped total cost, average cost, and marginal cost curves.
   - If $a < 0$, the parabola opens **downward** ($\cap$), possessing a global maximum turning point. This characterizes downward-sloping demand revenue functions and inverted quadratic profit parabolas.
2. **Coordinates of the Vertex**:
   The vertex $V(h, k)$ represents the extrema of the function. By completing the square or applying introductory differential calculus:
   $$h = x^* = -\frac{b}{2a}$$
   Substituting $h$ back into the original quadratic yields the optimum functional value $k$:
   $$k = y^* = f\left(-\frac{b}{2a}\right) = c - \frac{b^2}{4a}$$
3. **Axis of Symmetry**:
   A vertical line passing through the vertex with equation:
   $$x = -\frac{b}{2a}$$
   Every point $(h - d, y)$ on the left arm of the parabola has an identical reflection point $(h + d, y)$ on the right arm.
4. **Intercepts**:
   - Vertical $y$-intercept: $(0, c)$.
   - Horizontal $x$-intercepts (roots): Occur where $y = 0$, requiring solution of the quadratic equation $ax^2 + bx + c = 0$.

| Parameter / Feature | When $a > 0$ (Upward Opening) | When $a < 0$ (Downward Opening) |
| --- | --- | --- |
| Parabola Curvature | Convex to the horizontal axis ($\cup$). | Concave to the horizontal axis ($\cap$). |
| Vertex Nature | Global minimum point ($k = \text{Minimum}$). | Global maximum point ($k = \text{Maximum}$). |
| Business Application | Total cost and average variable cost minimization. | Total revenue and corporate profit maximization. |
| Range of Function | $[k, \infty)$ | $(-\infty, k]$ |

## Quadratic Equations and Solution Methods

A quadratic equation is formed when a quadratic function is set equal to zero:
$$ax^2 + bx + c = 0 \quad (a \neq 0)$$

**1. Factoring Method**
When the quadratic expression can be factored into linear binomials $(px + q)(rx + s) = 0$, applying the zero-product property immediately yields the roots:
$$x = -\frac{q}{p} \quad \text{or} \quad x = -\frac{s}{r}$$

**2. Completing the Square**
Dividing by $a$ and isolating constants:
$$x^2 + \frac{b}{a}x = -\frac{c}{a}$$
Adding the square of half the linear coefficient, $\left(\frac{b}{2a}\right)^2$, to both sides:
$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2} \implies x + \frac{b}{2a} = \pm \frac{\sqrt{b^2 - 4ac}}{2a}$$

**3. The General Quadratic Formula**
Isolating $x$ yields the classical quadratic formula:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

**The Nature of Roots and the Discriminant**
The radicand $\Delta = b^2 - 4ac$ is the **discriminant**, which completely governs the geometric and numerical character of the roots:
- **$\Delta > 0$**: The equation possesses **two distinct real roots** ($x_1 \neq x_2$). Geometrically, the parabola intersects the horizontal axis at two separate points.
- **$\Delta = 0$**: The equation possesses **one real repeated root** (a double root, $x_1 = x_2 = -b/2a$). Geometrically, the parabola is tangent to the horizontal axis at its vertex.
- **$\Delta < 0$**: The equation possesses **two complex conjugate roots** ($x \in \mathbb{C}$, no real solutions). Geometrically, the parabola lies entirely above or below the horizontal axis without touching it. In business contexts, $\Delta < 0$ for a profit equation implies the enterprise cannot break even at any production volume.

## Their Economic Applications in Cost and Revenue Optimization

In microeconomic analysis, quadratic relationships naturally arise when linear behavioral functions interact.

**1. Quadratic Total Revenue ($TR$)**
When an imperfectly competitive firm faces a downward-sloping linear inverse demand function:
$$P = a - bQ \quad (a > 0, b > 0)$$
Total revenue is the product of price and quantity sold:
$$TR = P \times Q = (a - bQ)Q = aQ - bQ^2$$
Because the coefficient of $Q^2$ is negative ($-b < 0$), the total revenue curve is an inverted parabola passing through the origin $(0, 0)$.
The output level that maximizes total revenue occurs at the vertex of the parabola:
$$Q_{TR\text{-max}} = -\frac{a}{2(-b)} = \frac{a}{2b}$$
The maximum possible total revenue is:
$$TR_{max} = a\left(\frac{a}{2b}\right) - b\left(\frac{a}{2b}\right)^2 = \frac{a^2}{2b} - \frac{a^2}{4b} = \frac{a^2}{4b}$$
At this exact volume, price elasticity of demand is $|E_d| = 1$ and marginal revenue is zero ($MR = 0$).

**2. Quadratic Total Cost ($TC$)**
Industrial production processes often display quadratic short-run cost structures reflecting increasing marginal costs:
$$TC = c_0 + c_1 Q + c_2 Q^2 \quad (c_0, c_1, c_2 > 0)$$
- Fixed cost: $FC = c_0$.
- Variable cost: $VC = c_1 Q + c_2 Q^2$.
- Average total cost: $ATC = \frac{TC}{Q} = \frac{c_0}{Q} + c_1 + c_2 Q$.

## Business Applications in Profit Maximization and Break-Even Analysis

Corporate net operating profit ($\pi$) is defined as total revenue minus total cost:
$$\pi(Q) = TR(Q) - TC(Q)$$

When total revenue is quadratic ($TR = aQ - bQ^2$) and total cost is either linear or quadratic ($TC = c_0 + c_1 Q + c_2 Q^2$), the resulting profit function is quadratic:
$$\pi(Q) = (aQ - bQ^2) - (c_0 + c_1 Q + c_2 Q^2) = -(b + c_2)Q^2 + (a - c_1)Q - c_0$$
Let $A = -(b + c_2) < 0$, $B = (a - c_1)$, and $C = -c_0 < 0$. The profit equation takes the standard inverted quadratic form:
$$\pi(Q) = AQ^2 + BQ + C$$

**1. Profit Maximization**
Because $A < 0$, the profit parabola attains a unique global maximum at its vertex:
$$Q^* = -\frac{B}{2A} = \frac{a - c_1}{2(b + c_2)}$$
The corresponding maximum corporate profit is:
$$\pi_{max} = \pi(Q^*) = A(Q^*)^2 + B(Q^*) + C$$

**2. Break-Even Analysis and Profitable Operating Range**
Break-even output points occur where total profit equals zero ($\pi(Q) = 0$):
$$AQ^2 + BQ + C = 0$$
Using the quadratic formula:
$$Q_{BE} = \frac{-B \pm \sqrt{B^2 - 4AC}}{2A}$$
Provided the discriminant $\Delta = B^2 - 4AC > 0$, there exist two positive real roots $Q_1$ and $Q_2$ ($Q_1 < Q_2$):
- **$Q < Q_1$**: The enterprise incurs an operating loss ($\pi < 0$) because sales volume is insufficient to absorb fixed setup costs ($c_0$).
- **$Q_1 \le Q \le Q_2$**: The **Profitable Operating Zone**, where $\pi(Q) \ge 0$. The firm generates positive operating returns, peaking at $Q^*$.
- **$Q > Q_2$**: The enterprise incurs an operating loss ($\pi < 0$) because excessive production incurs severe congestion costs and depresses market clearing prices.

**Worked Numerical Example: Corporate Profit Optimization**
A commercial beverage bottling company in Pokhara produces specialty sparkling herbal tea. Market demand dictates the following revenue function, while factory operations dictate total costs:
$$TR(q) = 120q - 2q^2$$
$$TC(q) = 100 + 20q + q^2$$
Where $q$ represents thousands of bottles produced per week, and currency is measured in thousand NPR.

**Step 1: Construct the Profit Function**
$$\pi(q) = TR(q) - TC(q) = (120q - 2q^2) - (100 + 20q + q^2)$$
$$\pi(q) = -3q^2 + 100q - 100$$
Here, $A = -3$, $B = 100$, and $C = -100$.

**Step 2: Calculate the Profit-Maximizing Output**
The vertex formula yields optimal production volume:
$$q^* = -\frac{B}{2A} = -\frac{100}{2(-3)} = \frac{100}{6} \approx 16.67 \text{ thousand bottles}$$
Substitute $q^* = 16.67$ into the profit equation:
$$\pi_{max} = -3(16.67)^2 + 100(16.67) - 100 = -3(277.89) + 1667.00 - 100$$
$$\pi_{max} = -833.67 + 1667.00 - 100 = 733.33 \text{ thousand NPR}$$
Maximum weekly operating profit is NPR $733,330$.

**Step 3: Determine the Break-Even Boundaries**
Set profit to zero:
$$-3q^2 + 100q - 100 = 0 \implies 3q^2 - 100q + 100 = 0$$
Compute the discriminant:
$$\Delta = (-100)^2 - 4(3)(100) = 10000 - 1200 = 8800$$
$$\sqrt{8800} \approx 93.808$$
Evaluate the break-even roots:
$$q_1 = \frac{100 - 93.808}{2(3)} = \frac{6.192}{6} \approx 1.032 \text{ thousand bottles}$$
$$q_2 = \frac{100 + 93.808}{2(3)} = \frac{193.808}{6} \approx 32.301 \text{ thousand bottles}$$
The enterprise earns positive net profit if weekly production remains strictly between **$1,032$ bottles** and **$32,301$ bottles**.

## Quick revision

- A quadratic function has the standard form $y = ax^2 + bx + c$ ($a \neq 0$) and graphs as a symmetric parabola.
- When $a > 0$, the parabola opens upward with a global minimum; when $a < 0$, it opens downward with a global maximum.
- The parabolic vertex coordinates are given by $h = -\frac{b}{2a}$ and $k = f(h) = c - \frac{b^2}{4a}$.
- The axis of symmetry is the vertical line $x = -\frac{b}{2a}$.
- The discriminant $\Delta = b^2 - 4ac$ indicates two distinct real roots ($\Delta > 0$), one repeated real root ($\Delta = 0$), or two complex conjugate roots ($\Delta < 0$).
- Under linear demand $P = a - bQ$, total revenue is quadratic: $TR = aQ - bQ^2$, reaching a maximum at $Q = \frac{a}{2b}$.
- The corporate profit function $\pi(Q) = AQ^2 + BQ + C$ attains its global maximum at the vertex $Q^* = -\frac{B}{2A}$.
- The two break-even roots define the boundaries of the profitable operating zone $[Q_1, Q_2]$.

## Answer-writing outlines

- **10-Mark Question: Analyze the Geometric Properties of a Parabola and Demonstrate How Quadratic Functions Are Applied to Determine Maximum Corporate Profit and Break-Even Points**
  - **Introduction**: Define quadratic functions ($y = ax^2 + bx + c$) and describe the parabolic curve.
  - **Geometric Derivations**:
    - Explain the significance of leading coefficient $a$ ($a > 0$ versus $a < 0$).
    - Derive vertex coordinates $(h, k)$ where $h = -\frac{b}{2a}$ by completing the square.
    - Define axis of symmetry and discriminant $\Delta = b^2 - 4ac$.
  - **Formulating the Economic Profit Model**:
    - Express $TR = P \times Q = aQ - bQ^2$.
    - Express $TC = c_0 + c_1 Q + c_2 Q^2$.
    - Construct profit function: $\pi(Q) = -(b + c_2)Q^2 + (a - c_1)Q - c_0$.
  - **Numerical Application**:
    - Present numerical example: $\pi(q) = -3q^2 + 100q - 100$.
    - Compute vertex output: $q^* = \frac{100}{6} \approx 16.67$.
    - Calculate maximum profit: $\pi_{max} = 733.33$.
    - Solve break-even roots using quadratic formula: $q_1 \approx 1.03$ and $q_2 \approx 32.30$.
  - **Managerial Recommendations**: Explain why managers should operate near $q^*$ and strictly avoid output outside the $[q_1, q_2]$ interval.

- **5-Mark Question: Explain the Role of the Discriminant in Determining the Feasibility of Enterprise Operations**
  - **Mathematical Definition**: Define $\Delta = b^2 - 4ac$.
  - **Three Mathematical States**:
    - $\Delta > 0$: Two distinct break-even points, viable operational range.
    - $\Delta = 0$: Tangent break-even point, single zero-profit output (fragile operation).
    - $\Delta < 0$: No real roots; profit parabola lies entirely below the axis, indicating perpetual loss under existing technology and pricing.
  - **Managerial Decision**: If $\Delta < 0$, management must re-engineer processes to reduce costs or reposition pricing before launching production.

## Practice questions

1. For the quadratic function $y = -2x^2 + 12x - 10$:
   a) Find the coordinates of the vertex.
   b) State the equation of the axis of symmetry.
   c) Determine the $x$-intercepts and $y$-intercept.
   d) Sketch the parabola indicating all key features.
2. A company faces an inverse demand equation $P = 240 - 4Q$ and a total cost function $TC = 400 + 40Q$. Formulate the total revenue and profit functions. Calculate the output level that maximizes total revenue and the output that maximizes profit.
3. Solve the quadratic equation $5x^2 - 18x + 9 = 0$ using:
   a) Factoring method.
   b) The general quadratic formula.
4. An agro-processing venture analyzes its weekly net profit function as $\pi(q) = -4q^2 + 160q - 1200$, where $q$ is quintals of processed pulses. Determine the break-even output quantities and the maximum possible profit.
5. Explain why a profit-maximizing firm with a quadratic profit function does not produce at the output level that maximizes total revenue.
