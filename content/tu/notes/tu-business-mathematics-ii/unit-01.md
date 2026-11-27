## Unit Overview
Unit 1 establishes integral calculus as the reverse operation of differentiation and explores its extensive applications in business, finance, and managerial economics. Integration enables managers to reconstruct total economic functions (Total Revenue, Total Cost, Total Profit) from their marginal rates of change. This unit covers indefinite and definite integrals, fundamental theorems of calculus, integration techniques (standard forms, algebraic substitution, and integration by parts), and applied economic surplus models (Consumer Surplus and Producer Surplus).

## Concept of Integration
**Integration** is the mathematical process of finding the anti-derivative or primitive of a given function. If the derivative of $F(x)$ with respect to $x$ is $f(x)$, then the indefinite integral of $f(x)$ is $F(x) + C$:
$$\frac{d}{dx}[F(x)] = f(x) \implies \int f(x) \, dx = F(x) + C$$
where $C$ represents the arbitrary **constant of integration**, reflecting the family of functions that share the identical derivative.

![Integration Concepts](/notes-media/tu-business-mathematics-ii/unit-01/fig-01-integration-concept.svg)

- **Definite Integral as Area:** A definite integral has lower and upper limits ($a$ and $b$) and represents the signed net area bounded by the curve $y = f(x)$, the $x$-axis, and the vertical lines $x = a$ and $x = b$:
$$\int_{a}^{b} f(x) \, dx = [F(x)]_{a}^{b} = F(b) - F(a)$$

## Techniques of Integration - Standard Form
Standard integration rules stem directly from the inversion of standard differentiation formulas:
1. **Power Rule:**
$$\int x^n \, dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1)$$
2. **Constant Multiple Rule:**
$$\int k \cdot f(x) \, dx = k \int f(x) \, dx$$
3. **Sum and Difference Rule:**
$$\int [f(x) \pm g(x)] \, dx = \int f(x) \, dx \pm \int g(x) \, dx$$
4. **Logarithmic Reciprocal Rule ($n = -1$):**
$$\int \frac{1}{x} \, dx = \ln(x) + C$$

| Differentiation Rule | Integration Formula (Anti-derivative) | Business Application |
| :--- | :--- | :--- |
| $\frac{d}{dx}(x^n) = n x^{n-1}$ | $\int x^n \, dx = \frac{x^{n+1}}{n+1} + C$ ($n \ne -1$) | Deriving Total Cost $TC(Q)$ from $MC(Q) = aQ$ |
| $\frac{d}{dx}(\ln x) = \frac{1}{x}$ | $\int \frac{1}{x} \, dx = \ln(x) + C$ | Elasticity and growth models |
| $\frac{d}{dx}(e^{kx}) = k e^{kx}$ | $\int e^{kx} \, dx = \frac{1}{k} e^{kx} + C$ | Continuous compounding & investment streams |
| $\frac{d}{dx}(a^x) = a^x \ln a$ | $\int a^x \, dx = \frac{a^x}{\ln a} + C$ | Capital depreciation and asset valuation |

> **Mnemonic:** When choosing techniques of integration, remember **"S-P-S"**: **S**tandard power rule first, then **P**arts (for products), else **S**ubstitution (for composite functions).

## Integration by Substitution Method
The method of substitution (or $u$-substitution) is the integral calculus counterpart of the chain rule in differentiation.

![Integration Techniques](/notes-media/tu-business-mathematics-ii/unit-01/fig-02-integration-techniques.svg)

- **Rule:** If an integrand contains a composite function multiplied by the derivative of its inner function, let $u = g(x)$ such that $du = g'(x) \, dx$:
$$\int f(g(x)) g'(x) \, dx = \int f(u) \, du$$
- **Operational Procedure:**
  1. Identify an appropriate candidate for $u$ (typically an expression inside parentheses, roots, or denominators).
  2. Differentiate $u$ to find $du = g'(x) \, dx$.
  3. Rewrite the entire integrand strictly in terms of $u$ and $du$.
  4. Evaluate the resulting simpler integral.
  5. Substitute back the original variable $x$.

## Integration by Parts
Integration by parts is the integration counterpart of the product rule of differentiation.
- **Formula:** Given two differentiable functions $u$ and $v$:
$$\int u \, \frac{dv}{dx} \, dx = u v - \int v \, \frac{du}{dx} \, dx \implies \int u \, dv = u v - \int v \, du$$
- **The ILATE Selection Rule:** To pick the function for $u$ (which is differentiated), prioritize according to **ILATE**:
  - **I:** Inverse trigonometric functions
  - **L:** Logarithmic functions (e.g., $\ln x$)
  - **A:** Algebraic functions (e.g., $x^2, 3x$)
  - **T:** Trigonometric functions
  - **E:** Exponential functions (e.g., $e^{2x}$)

## Integration of Algebraic Functions
Algebraic integrals involve polynomials, rational fractions, and radical expressions. In commercial applications, production cost and revenue functions are primarily expressed as polynomials.
- **Worked Example:**
  Let marginal cost be given by $MC(Q) = 6Q^2 - 10Q + 20$. If total fixed cost ($TFC$) is Rs. 150, determine the Total Cost function $TC(Q)$ and Average Cost function $AC(Q)$.
- **Step-by-Step Solution:**
  1. Recall that $TC(Q) = \int MC(Q) \, dQ$:
$$TC(Q) = \int (6Q^2 - 10Q + 20) \, dQ = 6\left(\frac{Q^3}{3}\right) - 10\left(\frac{Q^2}{2}\right) + 20Q + C = 2Q^3 - 5Q^2 + 20Q + C$$
  2. Use the initial fixed cost condition: $TC(0) = TFC = 150$:
$$TC(0) = 2(0)^3 - 5(0)^2 + 20(0) + C = 150 \implies C = 150$$
  3. Formulate the total cost equation:
$$TC(Q) = 2Q^3 - 5Q^2 + 20Q + 150$$
  4. Average Cost function $AC(Q) = \frac{TC(Q)}{Q}$:
$$AC(Q) = 2Q^2 - 5Q + 20 + \frac{150}{Q}$$

## Integration of Logarithmic Functions
The integral of $\ln x$ cannot be evaluated by the power rule alone; it requires integration by parts.
$$\int \ln x \, dx = \int (\ln x) \cdot 1 \, dx$$
- Let $u = \ln x \implies du = \frac{1}{x} \, dx$
- Let $dv = 1 \, dx \implies v = x$
- Applying parts formula:
$$\int \ln x \, dx = x \ln x - \int x \cdot \frac{1}{x} \, dx = x \ln x - \int 1 \, dx = x \ln x - x + C = x(\ln x - 1) + C$$

## Integration of Exponential Functions and Economic Applications
Exponential functions model continuous compound growth, sales decay, and capital depreciation:
$$\int e^{kx} \, dx = \frac{1}{k} e^{kx} + C$$

| Economic Concept | Mathematical Formulation | Interpretation |
| :--- | :--- | :--- |
| **Total Revenue ($TR$)** | $TR(Q) = \int MR(Q) \, dQ$ with $TR(0) = 0$ | Accumulation of marginal revenue over sales |
| **Total Cost ($TC$)** | $TC(Q) = \int MC(Q) \, dQ + TFC$ | Sum of variable cost plus fixed overhead |
| **Consumer Surplus ($CS$)** | $CS = \int_{0}^{Q_0} [P_d(Q) - P_0] \, dQ$ | Excess utility received by buyers above price paid |
| **Producer Surplus ($PS$)** | $PS = \int_{0}^{Q_0} [P_0 - P_s(Q)] \, dQ$ | Excess revenue received by producers above marginal cost |

## Key Terms
- **Anti-derivative:** A function $F(x)$ whose derivative is the given function $f(x)$.
- **Constant of Integration ($C$):** The arbitrary constant representing the family of anti-derivatives.
- **Definite Integral:** The evaluated net area between limits $[a, b]$, yielding a real numerical value.
- **Consumer Surplus ($CS$):** The total financial gain realized by consumers paying market equilibrium price $P_0$.
- **Producer Surplus ($PS$):** The total economic earnings of producers above their minimum supply curve.
- **Integration by Parts:** Technique based on product rule: $\int u \, dv = uv - \int v \, du$.

## Beyond the Syllabus
In advanced financial engineering, integration is applied across continuous stochastic processes through **Itô Calculus** and the **Black-Scholes-Merton Partial Differential Equation**. Evaluating European stock option prices requires integrating the continuous Gaussian log-normal probability density function to derive closed-form call/put values.

## Quick Revision Box
- Integration is the inverse operation of differentiation; $\int f(x) dx = F(x) + C$.
- The power rule states $\int x^n dx = \frac{x^{n+1}}{n+1} + C$ for all $n \ne -1$.
- When $n = -1$, $\int x^{-1} dx = \ln(x) + C$.
- Substitution method: Let $u = g(x)$, transforms $\int f(g(x))g'(x)dx$ into $\int f(u)du$.
- Integration by parts follows $\int u \, dv = uv - \int v \, du$; choose $u$ using the ILATE priority.
- $\int \ln x \, dx = x\ln x - x + C$.
- $\int e^{kx} \, dx = \frac{1}{k}e^{kx} + C$.
- Total Cost equals the integral of Marginal Cost plus Total Fixed Cost: $TC = \int MC \, dQ + TFC$.
- Consumer Surplus is the definite integral of $(P_{demand} - P_0)$ from $Q = 0$ to equilibrium $Q_0$.
- Producer Surplus is the definite integral of $(P_0 - P_{supply})$ from $Q = 0$ to equilibrium $Q_0$.

## Exam-Style Questions

### Short Questions
1. Define the indefinite integral and explain the economic significance of the constant of integration $C$.
2. State the power rule of integration and explain why it is invalid for $n = -1$.
3. Evaluate $\int (4x^3 - 6x + 7) \, dx$.
4. What is the ILATE rule in integration by parts?
5. State the formula for Consumer Surplus ($CS$) at market equilibrium $(Q_0, P_0)$.
6. If marginal revenue is $MR(Q) = 50 - 4Q$, find the Total Revenue function $TR(Q)$.

### 5-Mark Questions
1. Evaluate $\int x e^{2x} \, dx$ using the method of integration by parts.
2. The marginal cost of a manufacturing firm is $MC(Q) = 3Q^2 - 12Q + 15$. If fixed cost is Rs. 200, determine the Total Cost function and the total cost of producing 5 units.
3. Evaluate $\int \frac{2x + 3}{x^2 + 3x + 8} \, dx$ using algebraic substitution.
4. The demand function for a product is $P_d = 100 - Q^2$ and the supply function is $P_s = 20 + 2Q^2$. Find the market equilibrium price and quantity, and calculate the Consumer Surplus.

### 10-Mark Questions
1. A competitive market has demand and supply functions:
   $$P_d = 80 - Q^2 \quad \text{and} \quad P_s = 20 + 2Q$$
   a) Calculate the market equilibrium quantity $Q_0$ and equilibrium price $P_0$.
   b) Graphically illustrate the equilibrium showing the regions of Consumer Surplus and Producer Surplus.
   c) Compute the exact Consumer Surplus using definite integration.
   d) Compute the exact Producer Surplus using definite integration.
   e) Determine the Total Social Welfare gain ($CS + PS$).
2. Critically analyze integration techniques in business mathematics. Compare the substitution method with integration by parts, explaining the mathematical criteria that dictate which method to employ. Provide complete step-by-step solutions for evaluating $\int x \ln(x) \, dx$ and $\int x \sqrt{2x^2 + 5} \, dx$.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Evaluate the integral $\int x e^{3x} \, dx$ using integration by parts, showing every step clearly.

**Answer:**
To evaluate $\int x e^{3x} \, dx$, we observe that the integrand is a product of an algebraic function $x$ and an exponential function $e^{3x}$. We apply the **Integration by Parts** formula:
$$\int u \, dv = u v - \int v \, du$$

**Step 1: Selection of $u$ and $dv$ using the ILATE rule:**
According to ILATE (Algebraic before Exponential):
- Let $u = x$
- Let $dv = e^{3x} \, dx$

**Step 2: Differentiating $u$ and integrating $dv$:**
- $\frac{du}{dx} = 1 \implies du = dx$
- $v = \int e^{3x} \, dx = \frac{1}{3} e^{3x}$

**Step 3: Applying the Integration by Parts formula:**
$$\int x e^{3x} \, dx = (x) \left(\frac{1}{3} e^{3x}\right) - \int \left(\frac{1}{3} e^{3x}\right) \, dx$$
$$= \frac{1}{3} x e^{3x} - \frac{1}{3} \int e^{3x} \, dx$$
$$= \frac{1}{3} x e^{3x} - \frac{1}{3} \left(\frac{1}{3} e^{3x}\right) + C$$
$$= \frac{1}{3} x e^{3x} - \frac{1}{9} e^{3x} + C$$
$$= \frac{1}{9} e^{3x} (3x - 1) + C$$

Where $C$ is the arbitrary constant of integration.

#### Model Answer 2 (10 Marks)
**Question:** The demand and supply functions for a consumer commodity are given by:
$$P_d = 50 - Q^2 \quad \text{and} \quad P_s = 10 + 3Q$$
where $P$ is price per unit in Rupees and $Q$ is quantity in units.
Find:
1. The market equilibrium quantity $Q_0$ and price $P_0$.
2. The Consumer Surplus ($CS$).
3. The Producer Surplus ($PS$).
4. Total Economic Surplus generated by the market.

**Answer:**
#### 1. Market Equilibrium Determination
At market equilibrium, quantity demanded equals quantity supplied ($P_d = P_s$):
$$50 - Q^2 = 10 + 3Q$$
$$Q^2 + 3Q - 40 = 0$$
Factoring the quadratic equation:
$$(Q + 8)(Q - 5) = 0$$
Since production quantity cannot be negative ($Q > 0$), we reject $Q = -8$.
Therefore, the **equilibrium quantity** is:
$$Q_0 = 5 \text{ units}$$

Substituting $Q_0 = 5$ into the supply function to obtain the **equilibrium price**:
$$P_0 = 10 + 3(5) = 10 + 15 = \text{Rs. } 25$$

---

#### 2. Calculation of Consumer Surplus ($CS$)
Consumer Surplus represents the excess utility consumers enjoy above the equilibrium price:
$$CS = \int_{0}^{Q_0} [P_d(Q) - P_0] \, dQ$$
$$CS = \int_{0}^{5} [(50 - Q^2) - 25] \, dQ = \int_{0}^{5} (25 - Q^2) \, dQ$$
Evaluating the definite integral:
$$CS = \left[ 25Q - \frac{Q^3}{3} \right]_{0}^{5}$$
$$CS = \left( 25(5) - \frac{5^3}{3} \right) - (0 - 0)$$
$$CS = 125 - \frac{125}{3} = \frac{375 - 125}{3} = \frac{250}{3} \approx \text{Rs. } 83.33$$

---

#### 3. Calculation of Producer Surplus ($PS$)
Producer Surplus represents the net revenue producers earn above their minimum marginal supply cost:
$$PS = \int_{0}^{Q_0} [P_0 - P_s(Q)] \, dQ$$
$$PS = \int_{0}^{5} [25 - (10 + 3Q)] \, dQ = \int_{0}^{5} (15 - 3Q) \, dQ$$
Evaluating the definite integral:
$$PS = \left[ 15Q - 3\left(\frac{Q^2}{2}\right) \right]_{0}^{5}$$
$$PS = \left( 15(5) - \frac{3(25)}{2} \right) - 0$$
$$PS = 75 - \frac{75}{2} = \frac{75}{2} = \text{Rs. } 37.50$$

---

#### 4. Total Economic Surplus
The total economic welfare gain to society is the sum of consumer and producer surplus:
$$\text{Total Surplus} = CS + PS = 83.33 + 37.50 = \text{Rs. } 120.83$$

## Common Mistakes to Avoid
- Forgetting the constant of integration ($+ C$) in indefinite integrals.
- Confusing limits in surplus calculations; integrals run from $Q = 0$ to $Q = Q_0$, never up to price $P_0$.
- Inverting the surplus formulas: Consumer Surplus is $\int (P_d - P_0) dQ$, while Producer Surplus is $\int (P_0 - P_s) dQ$.
- Failing to change integration limits when applying definite integration by substitution.
