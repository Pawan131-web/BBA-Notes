This unit introduces the foundational ideas of calculus — limits, continuity, and differentiation — and applies them systematically to business and economic analysis. Students examine the concept of a limit to rigorously define the derivative; master the standard rules of differentiation; apply derivatives to compute marginal revenue, marginal cost, and marginal profit functions; derive average cost minimum conditions; find and classify stationary points of economic objective functions; solve unconstrained profit maximization and cost minimization problems; and calculate point price elasticity of demand from the derivative.

| Term | Meaning |
| --- | --- |
| Limit | The value that a function $f(x)$ approaches as the independent variable $x$ tends toward a specific value $a$, written $\lim_{x \to a} f(x)$. |
| Derivative | The instantaneous rate of change of a function at a point, defined as $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$. |
| Marginal Cost ($MC$) | The additional cost incurred by producing one more unit of output: $MC = \frac{dTC}{dQ}$. |
| Marginal Revenue ($MR$) | The additional revenue gained from selling one more unit of output: $MR = \frac{dTR}{dQ}$. |
| Marginal Profit ($M\pi$) | The rate of change of total profit with respect to output: $M\pi = \frac{d\pi}{dQ} = MR - MC$. |
| Stationary Point | An output level $Q^*$ where $f'(Q^*) = 0$; a candidate for a local maximum or minimum. |
| Second Derivative Test | Classifies a stationary point: local maximum when $f''(Q^*) < 0$; local minimum when $f''(Q^*) > 0$. |
| Point Elasticity of Demand | Measures proportional responsiveness of quantity demanded to price: $E_d = \frac{dQ}{dP} \cdot \frac{P}{Q}$. |

## Limits and Continuity of Functions

The concept of a **limit** provides the mathematical foundation for the derivative. The limit of $f(x)$ as $x$ approaches a value $a$ is defined as:
$$\lim_{x \to a} f(x) = L$$
This means that the function values $f(x)$ can be made arbitrarily close to $L$ by restricting $x$ to be sufficiently close to (but not equal to) $a$.

**Standard Limit Laws**
Let $\lim_{x \to a} f(x) = L$ and $\lim_{x \to a} g(x) = M$. Then:
- **Sum Rule**: $\lim_{x \to a} [f(x) + g(x)] = L + M$
- **Product Rule**: $\lim_{x \to a} [f(x) \cdot g(x)] = L \cdot M$
- **Quotient Rule**: $\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M} \quad (M \neq 0)$
- **Constant Multiple**: $\lim_{x \to a} [c \cdot f(x)] = c \cdot L$
- **Power Rule**: $\lim_{x \to a} [f(x)]^n = L^n$

**Limits at Infinity and Asymptotic Behaviour**
For rational functions representing average cost curves:
$$\lim_{Q \to \infty} \frac{a}{Q} = 0$$
This confirms that average fixed cost ($AFC = FC / Q$) asymptotically approaches zero as production scale expands, but never reaches zero.

**Continuity**
A function $f(x)$ is **continuous** at $x = a$ if three conditions are simultaneously satisfied:
1. $f(a)$ is defined.
2. $\lim_{x \to a} f(x)$ exists (left and right limits agree).
3. $\lim_{x \to a} f(x) = f(a)$ (the limit equals the function value).

Differentiability requires continuity; every differentiable function is continuous, though the converse is not necessarily true.

## Rules of Differentiation

The derivative of $f(x)$, denoted $f'(x)$ or $\frac{dy}{dx}$, is defined as:
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

For computational efficiency, the following algebraic differentiation rules are applied without computing limits each time:

**1. Constant Rule**
$$\frac{d}{dx}[c] = 0 \quad \text{(the derivative of any constant is zero)}$$

**2. Power Rule**
$$\frac{d}{dx}[x^n] = n x^{n-1} \quad \text{(for any real exponent } n \text{)}$$

**3. Constant Multiple Rule**
$$\frac{d}{dx}[c \cdot f(x)] = c \cdot f'(x)$$

**4. Sum / Difference Rule**
$$\frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x)$$

**5. Product Rule**
$$\frac{d}{dx}[f(x) \cdot g(x)] = f'(x) \cdot g(x) + f(x) \cdot g'(x)$$

**6. Quotient Rule**
$$\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right] = \frac{f'(x) \cdot g(x) - f(x) \cdot g'(x)}{[g(x)]^2} \quad (g(x) \neq 0)$$

**7. Chain Rule**
For composite functions $y = f(u)$ where $u = g(x)$:
$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x)) \cdot g'(x)$$

**8. Derivatives of Special Functions**
$$\frac{d}{dx}[e^x] = e^x, \quad \frac{d}{dx}[e^{kx}] = ke^{kx}$$
$$\frac{d}{dx}[\ln(x)] = \frac{1}{x} \quad (x > 0), \quad \frac{d}{dx}[\ln(kx)] = \frac{1}{x}$$

| Rule | Function Form | Derivative |
| --- | --- | --- |
| Constant | $f(x) = c$ | $f'(x) = 0$ |
| Power | $f(x) = x^n$ | $f'(x) = nx^{n-1}$ |
| Sum | $f(x) + g(x)$ | $f'(x) + g'(x)$ |
| Product | $f(x) \cdot g(x)$ | $f'g + fg'$ |
| Quotient | $\frac{f(x)}{g(x)}$ | $\frac{f'g - fg'}{g^2}$ |
| Chain | $f(g(x))$ | $f'(g(x)) \cdot g'(x)$ |
| Exponential | $e^{kx}$ | $ke^{kx}$ |
| Natural Log | $\ln(x)$ | $1/x$ |

**Worked Numerical Example: Differentiating Business Functions**
Given a quadratic total revenue function $TR(Q) = 100Q - 2Q^2$:
$$MR = \frac{d(TR)}{dQ} = \frac{d}{dQ}[100Q - 2Q^2] = 100 - 4Q$$
Given a cubic total cost function $TC(Q) = Q^3 - 6Q^2 + 15Q + 50$:
$$MC = \frac{d(TC)}{dQ} = 3Q^2 - 12Q + 15$$
$$ATC = \frac{TC}{Q} = Q^2 - 6Q + 15 + \frac{50}{Q}$$

## Marginal Revenue and Cost Analysis

**Marginal Revenue (MR)** is the rate of change of total revenue with respect to output:
$$MR = \frac{dTR}{dQ}$$
Under imperfect competition, the firm faces a downward-sloping inverse demand function $P = a - bQ$, so:
$$TR = P \cdot Q = (a - bQ)Q = aQ - bQ^2 \implies MR = a - 2bQ$$
Note that the marginal revenue curve shares the same vertical intercept ($a$) as the demand curve but falls **twice as steeply** in $Q$.

**Marginal Cost (MC)** is the derivative of total cost with respect to output:
$$MC = \frac{dTC}{dQ}$$
When total cost has a cubic structure $TC = aQ^3 - bQ^2 + cQ + d$, marginal cost is a U-shaped quadratic parabola:
$$MC = 3aQ^2 - 2bQ + c$$

**Key Relationships Between Revenue and Demand Elasticity**
The relationship between marginal revenue, price, and price elasticity:
$$MR = P\left(1 - \frac{1}{|E_d|}\right)$$
- When demand is **elastic** ($|E_d| > 1$): $MR > 0$; cutting price increases total revenue.
- When demand is **unitary** ($|E_d| = 1$): $MR = 0$; total revenue is at its maximum.
- When demand is **inelastic** ($|E_d| < 1$): $MR < 0$; cutting price reduces total revenue.

## Cost Analysis Using Derivatives

Derivative-based cost analysis identifies efficient production thresholds directly from cost functions.

**Minimum Average Total Cost**
The minimum point of the average total cost curve $ATC = \frac{TC(Q)}{Q}$ occurs where average cost equals marginal cost ($ATC = MC$). This is derived by setting:
$$\frac{d(ATC)}{dQ} = 0$$

**The Average-Marginal Relationship**
A powerful identity from differential calculus states that the slope of the average is positive if the marginal exceeds the average, and negative if the marginal is below the average:
$$\frac{d(ATC)}{dQ} = \frac{MC - ATC}{Q}$$
Therefore:
- If $MC < ATC$: Average total cost is **falling** as output expands.
- If $MC = ATC$: Average total cost reaches its **minimum** (bottom of the U-shaped curve).
- If $MC > ATC$: Average total cost is **rising** as output expands.
The marginal cost curve always intersects the average total cost curve at the minimum point of the ATC curve.

**Worked Numerical Example: Minimum ATC Computation**
Given $TC = Q^3 - 6Q^2 + 15Q + 50$:
$$ATC = \frac{TC}{Q} = Q^2 - 6Q + 15 + \frac{50}{Q}$$
$$\frac{d(ATC)}{dQ} = 2Q - 6 - \frac{50}{Q^2} = 0$$
At $Q = 5$: $2(5) - 6 - \frac{50}{25} = 10 - 6 - 2 = 2 \neq 0$ (minimum is not at exactly $Q=5$ here).
Using the $MC = ATC$ condition:
$$MC = 3Q^2 - 12Q + 15, \quad ATC = Q^2 - 6Q + 15 + \frac{50}{Q}$$
Setting $MC = ATC$:
$$3Q^2 - 12Q + 15 = Q^2 - 6Q + 15 + \frac{50}{Q}$$
$$2Q^2 - 6Q = \frac{50}{Q} \implies 2Q^3 - 6Q^2 = 50 \implies Q^3 - 3Q^2 - 25 = 0$$
This cubic yields $Q \approx 5$ as the approximate minimum.

## Optimization of Functions and Economic Applications

Calculus optimization finds the stationary points of a differentiable function and classifies them as maxima, minima, or points of inflection.

**First-Order Necessary Condition (FOC)**
At any local extremum (maximum or minimum), the first derivative equals zero:
$$f'(Q^*) = 0$$

**Second-Order Sufficient Condition (SOC)**
The second derivative $f''(Q^*)$ classifies the stationary point:
- $f''(Q^*) < 0$: Local **maximum** (the function is concave at $Q^*$).
- $f''(Q^*) > 0$: Local **minimum** (the function is convex at $Q^*$).
- $f''(Q^*) = 0$: Inconclusive — the point may be an inflection point.

**Profit Maximization: $MR = MC$ Condition**
The profit-maximizing output for any enterprise occurs where marginal revenue equals marginal cost, which is precisely the first-order condition applied to the profit function:
$$\pi(Q) = TR(Q) - TC(Q)$$
$$\frac{d\pi}{dQ} = \frac{dTR}{dQ} - \frac{dTC}{dQ} = MR - MC = 0 \implies MR = MC$$
The second-order condition for profit maximum requires the slope of marginal revenue to be less than the slope of marginal cost:
$$\frac{d^2\pi}{dQ^2} = \frac{dMR}{dQ} - \frac{dMC}{dQ} < 0$$

**Worked Numerical Example: Profit Maximization**
A monopolistic firm in Nepal's carbonated beverages market faces:
$$TR(Q) = 100Q - 2Q^2 \implies P = 100 - 2Q$$
$$TC(Q) = 50 + 10Q + Q^2$$
**Step 1**: Derive the profit function:
$$\pi(Q) = TR - TC = (100Q - 2Q^2) - (50 + 10Q + Q^2) = -3Q^2 + 90Q - 50$$
**Step 2**: Apply the first-order condition ($\frac{d\pi}{dQ} = 0$):
$$\frac{d\pi}{dQ} = -6Q + 90 = 0 \implies Q^* = 15$$
Equivalently, $MR = MC$:
$$MR = 100 - 4Q = 10 + 2Q = MC \implies 90 = 6Q \implies Q^* = 15$$
**Step 3**: Confirm the second-order condition:
$$\frac{d^2\pi}{dQ^2} = -6 < 0 \implies Q^* = 15 \text{ is a global maximum.}$$
**Step 4**: Calculate optimal price, revenue, cost, and profit:
$$P^* = 100 - 2(15) = 100 - 30 = \$70$$
$$TR^* = 70 \times 15 = \$1,050, \quad TC^* = 50 + 10(15) + (15)^2 = 50 + 150 + 225 = \$425$$
$$\pi^* = 1050 - 425 = \$625$$
Maximum profit of \\$625 is achieved at an output of $15$ units priced at \\$70 each.

## Elasticity of Demand and the Derivative

Point price elasticity of demand uses the derivative to measure proportional responsiveness precisely at a specific point on the demand curve, rather than across a finite arc:
$$E_d = \frac{dQ}{dP} \cdot \frac{P}{Q}$$
Since demand curves are downward-sloping, $\frac{dQ}{dP} < 0$, so $E_d < 0$. For convenience, the **absolute value** $|E_d|$ is used for classification:
- $|E_d| > 1$: **Elastic demand** — quantity is highly sensitive to price changes.
- $|E_d| = 1$: **Unitary elasticity** — percentage changes in quantity and price are equal.
- $|E_d| < 1$: **Inelastic demand** — quantity is relatively insensitive to price changes.

**Elasticity and Marginal Revenue Relationship**
Differentiating $TR = P \cdot Q$ using the product rule with $P = P(Q)$:
$$MR = \frac{d(PQ)}{dQ} = P + Q\frac{dP}{dQ} = P\left(1 + \frac{Q}{P}\frac{dP}{dQ}\right) = P\left(1 - \frac{1}{|E_d|}\right)$$

**Curvature and the Second Derivative**
The second derivative $f''(x)$ measures the curvature of a function:
- $f''(x) > 0$: The curve is **convex** (concave upward) — marginal returns are increasing.
- $f''(x) < 0$: The curve is **concave** (concave downward) — marginal returns are decreasing.

For the profit-maximizing firm, the second-order condition $\pi''(Q^*) < 0$ ensures the revenue curve is more concave than the cost curve at the optimum.

**Worked Numerical Example: Point Elasticity via Derivative**
Given a demand function $Q = 100 - 4P$, calculate the point elasticity when $P = 15$.
1. Find quantity demanded: $Q = 100 - 4(15) = 100 - 60 = 40$.
2. Compute derivative: $\frac{dQ}{dP} = -4$.
3. Apply point elasticity formula:
$$E_d = \frac{dQ}{dP} \cdot \frac{P}{Q} = (-4) \times \frac{15}{40} = -4 \times 0.375 = -1.5$$
So $|E_d| = 1.5 > 1$: demand is **elastic** at $P = 15$, meaning a $1\%$ price increase causes a $1.5\%$ decline in quantity demanded. The firm can increase total revenue by cutting price.

## Quick revision

- The limit $\lim_{x \to a} f(x)$ describes the value approached by $f(x)$ as $x$ tends to $a$; the derivative is defined as the limit of the difference quotient: $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$.
- Core differentiation rules: Power rule $\frac{d}{dx}x^n = nx^{n-1}$; Product rule $(fg)' = f'g + fg'$; Quotient rule $\frac{d}{dx}\frac{f}{g} = \frac{f'g - fg'}{g^2}$; Chain rule $(f \circ g)' = f'(g) \cdot g'$.
- Marginal revenue from inverse demand $P = a - bQ$: $MR = a - 2bQ$. The MR curve has the same intercept but twice the slope of the demand curve.
- The average cost is minimized where $MC = ATC$; below this output $MC < ATC$ (ATC falling), above it $MC > ATC$ (ATC rising).
- Profit maximum occurs at $MR = MC$ (FOC) with $\frac{dMR}{dQ} - \frac{dMC}{dQ} < 0$ (SOC).
- Classify stationary points via the second derivative: local maximum when $f''(Q^*) < 0$; local minimum when $f''(Q^*) > 0$.
- Point price elasticity: $E_d = \frac{dQ}{dP} \cdot \frac{P}{Q}$; elastic ($|E_d| > 1$) means a price cut raises TR; inelastic ($|E_d| < 1$) means a price cut lowers TR.
- $MR = P(1 - 1/|E_d|)$: maximum revenue occurs where $MR = 0 \iff |E_d| = 1$.

## Answer-writing outlines

- **10-Mark Question: Derive the Profit-Maximizing Output Using Differential Calculus, and Classify the Stationary Point with the Second Derivative Test**
  - **Introduction**: Define the profit function $\pi(Q) = TR(Q) - TC(Q)$ and state the economic significance of the optimum.
  - **First-Order Condition**:
    - Differentiate $\pi(Q)$ with respect to $Q$ and set equal to zero.
    - Show that $\frac{d\pi}{dQ} = MR - MC = 0 \implies MR = MC$.
  - **Numerical Derivation**:
    - Present $TR = 100Q - 2Q^2$ and $TC = 50 + 10Q + Q^2$.
    - Compute $MR = 100 - 4Q$ and $MC = 10 + 2Q$.
    - Equate $MR = MC$: solve $Q^* = 15$.
    - Calculate $P^* = 70$, $TR^* = 1050$, $TC^* = 425$, $\pi^* = 625$.
  - **Second-Order Condition**:
    - Compute $\frac{d^2\pi}{dQ^2} = -6 < 0$; confirm global maximum.
  - **Conclusion**: Explain why operating where $MR > MC$ means additional units add to profit and where $MR < MC$ means cutting output improves profit.

- **5-Mark Question: Explain Point Price Elasticity of Demand Using the Derivative, and Discuss Its Relationship with Total Revenue and Pricing Strategy**
  - **Definition**: State $E_d = \frac{dQ}{dP} \cdot \frac{P}{Q}$ and explain each component.
  - **Numerical Example**: For $Q = 100 - 4P$ at $P = 15$, derive $E_d = -1.5$ step by step.
  - **Revenue Implications**:
    - Elastic region ($|E_d| > 1$): $MR > 0$, so price reductions raise total revenue.
    - Unitary ($|E_d| = 1$): $MR = 0$, revenue at its maximum.
    - Inelastic region ($|E_d| < 1$): $MR < 0$, price increases raise total revenue.
  - **Pricing Recommendation**: A profit-maximizing firm should never price in the inelastic region because a price increase simultaneously raises revenue and reduces cost (by reducing output demanded).

## Practice questions

1. For the function $f(x) = 4x^3 - 15x^2 + 12x + 7$, find all stationary points, classify each using the second derivative test, and state whether each represents a local maximum or minimum.
2. A firm's total revenue and total cost functions are $TR = 80Q - Q^2$ and $TC = 15 + 10Q + 0.5Q^2$. Using differential calculus, find the profit-maximizing output, the optimal price, and the maximum profit.
3. The demand function for a branded clothing line is $P = 200 - 3Q$. Derive the marginal revenue function and find the output that maximizes total revenue. At this output, verify that price elasticity of demand is unitary.
4. Given $TC = 2Q^3 - 12Q^2 + 30Q + 60$, derive expressions for marginal cost and average total cost. Find the output at which average total cost is minimized and verify that $MC = ATC$ at this output.
5. The demand equation facing a monopolist is $Q = 90 - 3P$. At what price is the price elasticity of demand equal to $-1$? What is the relationship between this price and the revenue-maximizing price?
