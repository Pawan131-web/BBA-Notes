## Unit Overview
Unit 5 explores First-Order Differential Equations and continuous-time economic dynamics. Static economic models determine equilibrium values at a single point in time, but reveal nothing about whether an economy actually converges toward equilibrium. Differential equations describe the continuous time paths of economic variables such as prices, national income, inventory stock, and population growth. This unit covers classification of differential equations by order and degree, separable variable techniques, the integrating factor method for first-order linear differential equations, exact differential equations, and continuous dynamic market price adjustment.

## Introduction to Differential Equations
A **differential equation** is a mathematical equation that relates an unknown function $y = f(t)$ to one or more of its derivatives:
$$F\left(t, y, \frac{dy}{dt}, \frac{d^2y}{dt^2}, \dots, \frac{d^ny}{dt^n}\right) = 0$$
- In business economics, the independent variable is typically continuous **time ($t$)**, and the dependent variable $y(t)$ represents an economic metric such as market price $P(t)$, capital stock $K(t)$, or national output $Y(t)$.
- **General vs. Particular Solution:**
  - *General Solution:* Contains arbitrary constants of integration ($C$), representing the infinite family of curves satisfying the differential relationship.
  - *Particular Solution:* Obtained when specific **initial conditions** (e.g., $y(0) = y_0$ at $t = 0$) are applied to determine exact values for the constants.

![Differential Equations](/notes-media/tu-business-mathematics-ii/unit-05/fig-01-differential-equations-growth.svg)

## Order and Degree of Differential Equations
Differential equations are categorized according to two fundamental structural metrics:
- **Order:** The order of a differential equation is the order of the **highest derivative** appearing anywhere in the equation.
  - First-order: Contains $\frac{dy}{dt}$. Example: $\frac{dy}{dt} + 3y = 8$.
  - Second-order: Contains $\frac{d^2y}{dt^2}$. Example: $\frac{d^2y}{dt^2} + 4\frac{dy}{dt} + 5y = 0$.

## Degree of Differential Equations and Classification
- **Degree:** The degree of a differential equation is the **highest algebraic exponent (power)** of the highest-order derivative, after the equation has been cleared of fractions and radicals involving derivatives.
  - Example: $\left(\frac{dy}{dt}\right)^3 + 4y = e^t$ has Order 1 and Degree 3.
  - Example: $\frac{d^2y}{dt^2} + 5\left(\frac{dy}{dt}\right)^4 + y = 0$ has Order 2 and Degree 1 (since the highest derivative $\frac{d^2y}{dt^2}$ is raised to power 1).

| Differential Equation | Highest Derivative | Exponent of Highest Derivative | Order | Degree |
| :--- | :--- | :--- | :--- | :--- |
| $\frac{dy}{dt} + 5y = 10$ | $\frac{dy}{dt}$ | 1 | **1** | **1** |
| $\left(\frac{dy}{dt}\right)^2 + y = t$ | $\frac{dy}{dt}$ | 2 | **1** | **2** |
| $\frac{d^2y}{dt^2} + 3\left(\frac{dy}{dt}\right)^5 = 0$ | $\frac{d^2y}{dt^2}$ | 1 | **2** | **1** |
| $\left[1 + \left(\frac{dy}{dt}\right)^2\right]^{3/2} = 5 \frac{d^2y}{dt^2}$ | $\frac{d^2y}{dt^2}$ | 2 (after squaring) | **2** | **2** |

> **Mnemonic:** Remember the classification rule: **Order** is the derivative rank; **Degree** is its algebraic bank (power).

## Solution of First-Order Differential Equations

| Differential Equation Type | Standard Mathematical Form | Solution Technique |
| :--- | :--- | :--- |
| **Separable Variables** | $\frac{dy}{dt} = g(t) h(y)$ | $\int \frac{1}{h(y)} dy = \int g(t) dt + C$ |
| **Linear First-Order** | $\frac{dy}{dt} + P(t)y = Q(t)$ | Integrating Factor $IF = e^{\int P dt}$ |
| **Homogeneous Linear** | $\frac{dy}{dt} + a y = 0$ | Exponential solution $y(t) = y_0 e^{-at}$ |
| **Exact Differential** | $M dt + N dy = 0$ with $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial t}$ | Potential function integration $\int M dt + \dots = C$ |

1. **Variable Separable Method:**
   Applicable when an equation can be factored such that all terms involving $y$ appear with $dy$, and all terms involving $t$ appear with $dt$:
$$\frac{dy}{dt} = g(t) h(y) \implies \frac{1}{h(y)} \, dy = g(t) \, dt$$
   Integrate both sides directly:
$$\int \frac{1}{h(y)} \, dy = \int g(t) \, dt + C$$

- **Worked Example (Continuous Unlimited Growth):**
  If the rate of population growth is directly proportional to current population $N(t)$, solve $\frac{dN}{dt} = r N$ given initial population $N(0) = N_0$.
- **Step-by-Step Solution:**
  1. Separate variables: $\frac{1}{N} \, dN = r \, dt$
  2. Integrate both sides:
$$\int \frac{1}{N} \, dN = \int r \, dt \implies \ln N = r t + c$$
  3. Exponentiate: $N(t) = e^{rt + c} = e^c e^{rt} = C e^{rt}$
  4. Apply initial condition $N(0) = N_0$:
$$N_0 = C e^{r(0)} = C \implies N(t) = N_0 e^{rt}$$

## First-Order Linear Differential Equations and Economic Dynamics

![Integrating Factor](/notes-media/tu-business-mathematics-ii/unit-05/fig-02-integrating-factor-method.svg)

A first-order linear differential equation has the standard form:
$$\frac{dy}{dt} + P(t) y = Q(t)$$
where $P(t)$ and $Q(t)$ are continuous functions of time.

#### The Integrating Factor (IF) Method
1. Calculate the **Integrating Factor ($IF$)**:
$$IF = e^{\int P(t) \, dt}$$
2. Multiply the entire standard differential equation by $IF$:
$$e^{\int P dt} \frac{dy}{dt} + P(t) e^{\int P dt} y = Q(t) e^{\int P dt}$$
3. The left side contracts into the derivative of a product:
$$\frac{d}{dt} [y \cdot IF] = Q(t) \cdot IF$$
4. Integrate both sides with respect to $t$:
$$y(t) \cdot IF = \int [Q(t) \cdot IF] \, dt + C$$
$$y(t) = e^{-\int P dt} \left[ \int Q(t) e^{\int P dt} \, dt + C \right]$$

#### Market Price Dynamics and Intertemporal Stability
Consider a single-commodity competitive market:
- Demand: $Q_d = a - bP \quad (a, b > 0)$
- Supply: $Q_s = -c + dP \quad (c, d > 0)$
- **Price Adjustment Hypothesis:** The rate of price change is proportional to excess demand $(Q_d - Q_s)$:
$$\frac{dP}{dt} = k(Q_d - Q_s) \quad (k > 0)$$
Substituting demand and supply equations:
$$\frac{dP}{dt} = k[(a - bP) - (-c + dP)] = k[(a + c) - (b + d)P]$$
$$\frac{dP}{dt} + k(b + d)P = k(a + c)$$
This is a standard first-order linear differential equation with constant coefficients:
- $P(t) = k(b + d)$ and $Q(t) = k(a + c)$.
- The **intertemporal equilibrium price** $P^*$ occurs where $\frac{dP}{dt} = 0$:
$$P^* = \frac{a + c}{b + d}$$
- **Time Path Solution:**
$$P(t) = (P_0 - P^*) e^{-k(b + d)t} + P^*$$
where $P_0$ is the initial price at $t = 0$.

#### Dynamic Stability Condition
- Since $k > 0$, $b > 0$, and $d > 0$, the exponent $-k(b + d)$ is strictly negative.
- As $t \to \infty$, $e^{-k(b + d)t} \to 0$, causing $P(t) \to P^*$.
- Therefore, the competitive market price adjustment is **dynamically stable**, converging smoothly toward equilibrium price $P^*$.

## Key Terms
- **Differential Equation:** An equation containing an unknown function and its derivatives.
- **Order:** The rank of the highest derivative present in the equation.
- **Degree:** The algebraic power of the highest derivative after rationalization.
- **Integrating Factor ($IF$):** Multiplying function $e^{\int P dt}$ transforming linear equations into exact derivatives.
- **Dynamic Stability:** The property whereby an economic time path converges to equilibrium as time approaches infinity ($t \to \infty$).
- **Excess Demand:** The difference between quantity demanded and quantity supplied ($Q_d - Q_s$).

## Beyond the Syllabus
In modern macroeconomic theory, systems of simultaneous differential equations are analyzed using **Phase Diagrams** and eigenvalues to identify **Saddle-Path Stability**. In the famous Blanchard-Kahn framework, forward-looking financial market prices (e.g., exchange rates, bond yields) jump discontinuously onto a unique stable saddle path, resolving expectations-driven currency overshooting (Dornbusch Overshooting Model).

## Quick Revision Box
- A differential equation relates an unknown function to its continuous rates of change.
- The Order is the highest derivative; the Degree is the power of that highest derivative.
- Separable variables method isolates all $y$ terms on one side and all $t$ terms on the other.
- The standard first-order linear form is $\frac{dy}{dt} + P(t)y = Q(t)$.
- The Integrating Factor formula is $IF = e^{\int P(t) dt}$.
- Multiplying by $IF$ converts the left-hand side into the exact derivative $\frac{d}{dt}[y \cdot IF]$.
- General solution formula: $y(t) = \frac{1}{IF} [\int Q(t) \cdot IF \, dt + C]$.
- In market price dynamics, $\frac{dP}{dt} = k(Q_d - Q_s)$ models price adjustments to excess demand.
- The equilibrium price is $P^* = \frac{a + c}{b + d}$.
- The market is dynamically stable if $k(b + d) > 0$, ensuring price converges to $P^*$ as $t \to \infty$.

## Exam-Style Questions

### Short Questions
1. Determine the order and degree of: $\left(\frac{d^2y}{dt^2}\right)^3 + 4\left(\frac{dy}{dt}\right)^5 + y = \sin t$.
2. State the standard form of a first-order linear differential equation and its Integrating Factor.
3. What is the fundamental difference between a general solution and a particular solution?
4. Solve the separable differential equation $\frac{dy}{dt} = 3t^2$.
5. State the condition for dynamic stability in the continuous price adjustment model $\frac{dP}{dt} = k(Q_d - Q_s)$.
6. Define an exact differential equation $M(t, y)dt + N(t, y)dy = 0$.

### 5-Mark Questions
1. Solve the first-order linear differential equation:
   $$\frac{dy}{dt} + 2y = 6 \quad \text{with initial condition } y(0) = 5$$
2. Solve the differential equation $\frac{dy}{dx} = \frac{x^2 + 1}{y^2 - 1}$ by separation of variables.
3. The rate of investment is given by $I(t) = 100 t^{1/2}$. If the initial capital stock is $K(0) = 500$, find the capital stock function $K(t)$ given that $I(t) = \frac{dK}{dt}$.
4. A market has demand $Q_d = 40 - 2P$ and supply $Q_s = -10 + 3P$. The price adjustment rate is $\frac{dP}{dt} = 0.4(Q_d - Q_s)$. Derive the differential equation for price, find the equilibrium price, and test for dynamic stability.

### 10-Mark Questions
1. Solve the following first-order linear differential equation completely:
   $$t \frac{dy}{dt} + 2y = 4t^2 \quad (t > 0) \quad \text{with initial condition } y(1) = 2$$
   a) Transform the equation into standard linear form $\frac{dy}{dt} + P(t)y = Q(t)$.
   b) Identify $P(t)$ and $Q(t)$, and calculate the Integrating Factor $IF$.
   c) Multiply through by $IF$ and integrate both sides.
   d) Formulate the general solution.
   e) Apply the initial condition $y(1) = 2$ to obtain the particular solution.
2. In a commodity market, demand and supply functions are given by:
   $$Q_d = 120 - 3P(t) \quad \text{and} \quad Q_s = -30 + 2P(t)$$
   The rate of change of price with respect to time is proportional to excess demand, with adjustment coefficient $k = 0.5$.
   a) Formulate the first-order differential equation describing price dynamics.
   b) Compute the intertemporal equilibrium price $P^*$.
   c) Solve the differential equation to find the general time path $P(t)$ given initial price $P(0) = 40$.
   d) Plot and analyze the behavior of $P(t)$ as $t \to \infty$. Is the market dynamically stable?
   e) Determine the price at time $t = 2$.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Solve the linear differential equation $\frac{dy}{dt} + 3y = 12$ given initial condition $y(0) = 7$.

**Answer:**
This is a first-order linear differential equation with constant coefficients in standard form:
$$\frac{dy}{dt} + P y = Q$$
where $P = 3$ and $Q = 12$.

**Step 1: Calculate the Integrating Factor ($IF$):**
$$IF = e^{\int P \, dt} = e^{\int 3 \, dt} = e^{3t}$$

**Step 2: Multiply equation by $IF$:**
$$e^{3t} \frac{dy}{dt} + 3 e^{3t} y = 12 e^{3t}$$
$$\frac{d}{dt} [y e^{3t}] = 12 e^{3t}$$

**Step 3: Integrate both sides with respect to $t$:**
$$y e^{3t} = \int 12 e^{3t} \, dt + C$$
$$y e^{3t} = 12 \left(\frac{e^{3t}}{3}\right) + C = 4 e^{3t} + C$$

**Step 4: Formulate the General Solution:**
$$y(t) = 4 + C e^{-3t}$$

**Step 5: Apply Initial Condition $y(0) = 7$:**
$$7 = 4 + C e^{-3(0)} = 4 + C(1) \implies C = 3$$

**Conclusion:**
The particular solution is:
$$y(t) = 4 + 3 e^{-3t}$$
As $t \to \infty$, $e^{-3t} \to 0$, so $y(t)$ converges monotonically to the steady-state equilibrium value of $4$.

#### Model Answer 2 (10 Marks)
**Question:** Consider a competitive market with demand $Q_d = 80 - 2P$ and supply $Q_s = -20 + 3P$. The market price adjusts according to $\frac{dP}{dt} = 0.2(Q_d - Q_s)$.
If the initial price at $t = 0$ is $P(0) = 30$:
1. Determine the differential equation governing price $P(t)$.
2. Calculate the intertemporal equilibrium price $P^*$.
3. Find the exact time path $P(t)$.
4. Discuss the dynamic stability of the market.
5. Compute the market price at time $t = 1$.

**Answer:**
#### 1. Formulation of the Differential Equation
Excess demand is:
$$Q_d - Q_s = (80 - 2P) - (-20 + 3P) = 80 - 2P + 20 - 3P = 100 - 5P$$
The price adjustment mechanism is:
$$\frac{dP}{dt} = 0.2(100 - 5P) = 20 - P$$
Rearranging into standard linear form:
$$\frac{dP}{dt} + P = 20$$
Here, $P(t) = 1$ and $Q(t) = 20$.

---

#### 2. Calculation of Equilibrium Price $P^*$
At steady-state equilibrium, the price stops changing ($\frac{dP}{dt} = 0$):
$$0 + P^* = 20 \implies P^* = \text{Rs. } 20$$
Alternatively, setting $Q_d = Q_s$:
$$80 - 2P^* = -20 + 3P^* \implies 5P^* = 100 \implies P^* = \text{Rs. } 20$$

---

#### 3. Solving for the Exact Time Path $P(t)$
- **Integrating Factor ($IF$):**
$$IF = e^{\int 1 \, dt} = e^t$$
- Multiply through by $IF$:
$$e^t \frac{dP}{dt} + e^t P = 20 e^t \implies \frac{d}{dt}[P e^t] = 20 e^t$$
- Integrate both sides:
$$P e^t = \int 20 e^t \, dt + C = 20 e^t + C$$
- Divide by $e^t$:
$$P(t) = 20 + C e^{-t}$$
- Apply initial condition $P(0) = 30$:
$$30 = 20 + C e^0 \implies 30 = 20 + C \implies C = 10$$
Therefore, the **exact time path** is:
$$P(t) = 20 + 10 e^{-t}$$

---

#### 4. Dynamic Stability Analysis
- The time path consists of two components:
  1. *Particular Integral (Equilibrium):* $P^* = 20$.
  2. *Complementary Function (Deviation):* $10 e^{-t}$.
- The exponential term has a negative power ($-t$).
- As $t \to \infty$, $e^{-t} \to 0$, which implies:
$$\lim_{t \to \infty} P(t) = 20 + 10(0) = 20 = P^*$$
- Because the time path converges asymptotically to the equilibrium price regardless of initial price $P(0)$, the market is **dynamically stable**.

---

#### 5. Calculation of Price at $t = 1$
$$P(1) = 20 + 10 e^{-1} = 20 + \frac{10}{2.71828} \approx 20 + 3.68 = \text{Rs. } 23.68$$

## Common Mistakes to Avoid
- Confusing Order and Degree; Order is the highest derivative, whereas Degree is the exponent of that highest derivative.
- Forgetting to multiply the constant of integration $C$ when dividing by the Integrating Factor: $y(t) = \frac{1}{IF}\int Q \cdot IF dt + \frac{C}{IF}$.
- Reversing the excess demand subtraction ($Q_s - Q_d$ instead of $Q_d - Q_s$); price increases when demand exceeds supply.
- Assuming stability requires positive exponents; dynamic stability requires **negative** exponents ($e^{-kt}$) so deviations vanish over time.
