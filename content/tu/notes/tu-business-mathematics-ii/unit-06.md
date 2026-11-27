## Unit Overview
Unit 6 examines Difference Equations and discrete-time dynamic economic models. While differential equations model continuous real-time changes, many economic processes occur in discrete time intervals—such as annual agricultural harvest cycles, quarterly corporate earnings announcements, or monthly banking interest settlements. In discrete time analysis, the rate of change is modeled using difference equations. This unit covers the classification of difference equations, solutions of first-order homogeneous and nonhomogeneous difference equations, discrete time-path trajectories, dynamic stability criteria, the celebrated Cobweb Model of agricultural price fluctuations, and lagged Keynesian macroeconomic multiplier models.

## Introduction to Difference Equations
A **difference equation** expresses a mathematical relationship between the values of an economic variable $y$ at discrete time periods $t, t-1, t-2, \dots$:
$$y_t = f(y_{t-1}, y_{t-2}, \dots, t)$$
- **Order of a Difference Equation:** The difference between the highest and lowest time subscripts appearing in the equation.
  - First-order: Involves a single period lag. Example: $y_t + a y_{t-1} = c$ (Order = $t - (t-1) = 1$).
  - Second-order: Involves a two-period lag. Example: $y_t + a y_{t-1} + b y_{t-2} = c$ (Order = $t - (t-2) = 2$).
- **Linear First-Order Difference Equation with Constant Coefficients:**
  The general form is:
$$y_t + a y_{t-1} = c$$
  where $a$ and $c$ are constant real parameters ($a \ne 0$).

![Cobweb Model](/notes-media/tu-business-mathematics-ii/unit-06/fig-01-cobweb-model.svg)

## Solution of Homogeneous First-Order Difference Equations
When the constant term $c = 0$, the equation is **homogeneous**:
$$y_t + a y_{t-1} = 0 \implies y_t = -a y_{t-1}$$
- By successive recursive back-substitution:
  - For $t = 1$: $y_1 = (-a) y_0$
  - For $t = 2$: $y_2 = (-a) y_1 = (-a)(-a) y_0 = (-a)^2 y_0$
  - For period $t$:
$$y_t = A (-a)^t = y_0 (-a)^t$$
where $y_0$ is the initial value at $t = 0$.

- **Worked Example:**
  Solve $y_t - 3 y_{t-1} = 0$ with initial condition $y_0 = 5$.
- **Step-by-Step Solution:**
  1. Rewrite: $y_t = 3 y_{t-1}$
  2. The general solution is $y_t = y_0 (3)^t$
  3. Substitute $y_0 = 5$: $y_t = 5 (3)^t$

## Solution of Nonhomogeneous First-Order Difference Equations
When $c \ne 0$, the equation is **nonhomogeneous**:
$$y_t + a y_{t-1} = c$$
The complete general solution consists of the sum of two components:
$$y_t = y_c + y_p$$
where $y_c$ is the **complementary solution** and $y_p$ is the **particular solution**.

![Difference Equations Time Paths](/notes-media/tu-business-mathematics-ii/unit-06/fig-02-difference-equations-timepath.svg)

1. **Particular Solution ($y_p$ - Intertemporal Equilibrium):**
   Assume a stationary constant equilibrium where $y_t = y_{t-1} = y^*$:
$$y^* + a y^* = c \implies y^*(1 + a) = c \implies y_p = \frac{c}{1 + a} \quad (a \ne -1)$$
   *(If $a = -1$, the trial solution is $y_p = c t$).*
2. **Complementary Solution ($y_c$):**
   The solution to the reduced homogeneous equation $y_t + a y_{t-1} = 0$:
$$y_c = A (-a)^t$$
3. **General Solution:**
$$y_t = A (-a)^t + \frac{c}{1 + a}$$
4. **Determining Constant $A$ using Initial Condition $y(0) = y_0$:**
   At $t = 0$:
$$y_0 = A (-a)^0 + y_p = A(1) + y_p \implies A = y_0 - y_p = y_0 - \frac{c}{1 + a}$$
5. **Final Time Path Formula:**
$$y_t = \left(y_0 - \frac{c}{1 + a}\right) (-a)^t + \frac{c}{1 + a}$$

#### Dynamic Stability Criteria in Discrete Time
The dynamic behavior of $y_t$ depends entirely on the base $b = -a$:

| Value of Base $b = -a$ | Nature of Time Path | Dynamic Stability |
| :--- | :--- | :--- |
| $b > 1$ | Monotonic expansion | **Divergent** (Explosive instability) |
| $b = 1$ | Stationary constant | Stable baseline |
| $0 < b < 1$ | Monotonic decay | **Convergent** (Asymptotically stable) |
| $b = 0$ | Immediate jump to equilibrium | Stable |
| $-1 < b < 0$ | Damped oscillation (alternating signs) | **Convergent** (Oscillatory stability) |
| $b = -1$ | Uniform constant oscillations | Cycle (Undamped) |
| $b < -1$ | Explosive oscillation (alternating signs) | **Divergent** (Explosive instability) |

> **Mnemonic:** For discrete dynamic stability, remember **"Inside the Unit Circle"**: The system is stable if and only if $|b| < 1$, where $b = -a$.

## Economic Applications of First-Order Difference Equations and Cobweb Model

| Cobweb Stability Condition | Slope Comparison | Price Trajectory Over Time |
| :--- | :--- | :--- |
| **Convergent (Damped)** | $d < b$ (Supply steeper than Demand) | Inward spiral toward $P^*$ |
| **Continuous (Perpetual)**| $d = b$ (Slopes equal in magnitude) | Stable closed perpetual loop |
| **Divergent (Explosive)** | $d > b$ (Demand steeper than Supply) | Outward spiral away from $P^*$ |


#### 1. The Cobweb Model (Agricultural Price Cycles)
In agricultural production, planting decisions must be made months prior to harvest, creating a biological production lag:
- **Demand (Current Price):** $Q_{dt} = a - b P_t \quad (a, b > 0)$
- **Supply (Lagged Price):** $Q_{st} = -c + d P_{t-1} \quad (c, d > 0)$
- **Market Clearing Condition:** $Q_{dt} = Q_{st}$ in every period $t$:
$$a - b P_t = -c + d P_{t-1}$$
$$-b P_t - d P_{t-1} = -(a + c) \implies b P_t + d P_{t-1} = a + c$$
Dividing by $b$:
$$P_t + \left(\frac{d}{b}\right) P_{t-1} = \frac{a + c}{b}$$
This is a standard first-order nonhomogeneous difference equation where $a_1 = \frac{d}{b}$ and $c_1 = \frac{a + c}{b}$.
- **Equilibrium Price ($P^*$):**
$$P^* = \frac{c_1}{1 + a_1} = \frac{\frac{a + c}{b}}{1 + \frac{d}{b}} = \frac{a + c}{b + d}$$
- **Time Path Solution:**
$$P_t = (P_0 - P^*) \left(-\frac{d}{b}\right)^t + P^*$$

#### Stability Analysis of Cobweb Model
Because the base is negative $\left(-\frac{d}{b}\right)$, the time path **always oscillates**:
1. **Damped (Convergent) Oscillation:** If $\frac{d}{b} < 1 \implies d < b$ (Supply curve is steeper than demand curve). The cobweb spirals inward to $P^*$.
2. **Explosive (Divergent) Oscillation:** If $\frac{d}{b} > 1 \implies d > b$ (Demand curve is steeper than supply curve). The cobweb spirals outward away from $P^*$.
3. **Continuous (Uniform) Oscillation:** If $d = b$. The price oscillates perpetually in a closed cycle.

#### 2. Lagged Keynesian Macroeconomic Multiplier Model
- National Income: $Y_t = C_t + I_0 + G_0$
- Lagged Consumption: $C_t = a + c Y_{t-1} \quad (0 < c < 1)$
Substituting consumption into national income:
$$Y_t = a + c Y_{t-1} + I_0 + G_0 \implies Y_t - c Y_{t-1} = a + I_0 + G_0$$
- **Equilibrium Income ($Y^*$):**
$$Y^* = \frac{a + I_0 + G_0}{1 - c}$$
- **Time Path:**
$$Y_t = (Y_0 - Y^*) c^t + Y^*$$
Since the marginal propensity to consume satisfies $0 < c < 1$, $c^t \to 0$ monotonically as $t \to \infty$. Therefore, national income converges smoothly and stably to the Keynesian equilibrium.

## Key Terms
- **Difference Equation:** An equation relating a variable at period $t$ to its values at previous periods $t-1, t-2$.
- **Complementary Solution ($y_c$):** The solution to the reduced homogeneous difference equation.
- **Particular Solution ($y_p$):** The constant intertemporal equilibrium state satisfying the difference equation.
- **Cobweb Model:** An economic model illustrating oscillatory price behavior in markets with production lags.
- **Damped Oscillation:** Fluctuations that diminish in amplitude over time, converging to equilibrium ($|b| < 1$).
- **Explosive Oscillation:** Fluctuations that magnify in amplitude over time, diverging from equilibrium ($|b| > 1$).

## Beyond the Syllabus
In modern macroeconomic forecasting, first-order difference equations are generalized into high-dimensional **Vector Autoregressive (VAR)** models and **Dynamic Stochastic General Equilibrium (DSGE)** systems. Central banks (such as Nepal Rastra Bank and the US Federal Reserve) use second- and higher-order difference equations to simulate policy rate impacts on quarterly GDP growth and inflation expectations.

## Quick Revision Box
- Difference equations model economic dynamics in discrete time periods ($t = 0, 1, 2, \dots$).
- The order equals the difference between highest and lowest time subscripts ($t - (t-1) = 1$).
- A homogeneous equation $y_t + a y_{t-1} = 0$ has general solution $y_t = y_0 (-a)^t$.
- The particular solution of $y_t + a y_{t-1} = c$ is the stationary equilibrium $y_p = \frac{c}{1 + a}$ (for $a \ne -1$).
- General solution time path: $y_t = (y_0 - y_p)(-a)^t + y_p$.
- If base $(-a) > 0$, the time path is monotonic; if $(-a) < 0$, it oscillates between positive and negative signs.
- Dynamic stability requires $|-a| < 1$; deviations vanish as $t \to \infty$.
- The Cobweb model assumes unlagged demand and lagged agricultural supply.
- The Cobweb price path is $P_t = (P_0 - P^*)(-\frac{d}{b})^t + P^*$.
- Cobweb stability requires $d < b$, meaning supply slope exceeds demand slope for convergent dampening.

## Exam-Style Questions

### Short Questions
1. Define the order of a difference equation. Give an example of a first-order equation.
2. What is the complementary function of the difference equation $y_t - 0.6 y_{t-1} = 4$?
3. State the condition required for a discrete time path to display oscillatory behavior.
4. What is the particular solution of $y_t + 0.5 y_{t-1} = 30$?
5. State the stability condition for the Cobweb model in terms of the slopes of demand and supply.
6. If $y_t = (10)( -1.2 )^t + 50$, determine whether the time path is convergent or divergent.

### 5-Mark Questions
1. Solve the first-order difference equation $y_t - 0.4 y_{t-1} = 12$ with initial condition $y_0 = 30$. Find the equilibrium value and analyze dynamic stability.
2. Solve the homogeneous difference equation $y_t + 2 y_{t-1} = 0$ given $y_0 = 4$. Sketch the time path for $t = 0, 1, 2, 3$.
3. Explain why agricultural markets are particularly vulnerable to cobweb cycles compared to industrial manufacturing markets.
4. Given the lagged Keynesian model $Y_t = C_t + I_0$, where $C_t = 20 + 0.8 Y_{t-1}$ and $I_0 = 40$. Find the equilibrium income and the time path equation for $Y_t$ if $Y_0 = 200$.

### 10-Mark Questions
1. In an agricultural market, demand and supply functions are given by:
   $$Q_{dt} = 100 - 2 P_t \quad \text{and} \quad Q_{st} = -20 + 3 P_{t-1}$$
   The market clears in each discrete period ($Q_{dt} = Q_{st}$).
   a) Formulate the first-order difference equation for price $P_t$.
   b) Compute the stationary equilibrium price $P^*$.
   c) Solve for the complete time path $P_t$ given initial price $P_0 = 28$.
   d) Compute the actual numerical market prices for periods $t = 1, 2, 3, 4$.
   e) Is the market dynamically stable? Explain the geometric trajectory of the cobweb.
2. Critically analyze discrete dynamic economic systems. Contrast first-order differential equations with first-order difference equations in modeling market adjustment. Explain the four distinct dynamic trajectories in difference equations based on the value of root $b$, and discuss how governmental buffer-stock policies can stabilize explosive cobweb cycles.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Solve the difference equation $y_t + 0.6 y_{t-1} = 32$ with initial condition $y_0 = 25$. Determine the equilibrium value and describe the nature of the time path.

**Answer:**
This is a first-order linear nonhomogeneous difference equation of the form:
$$y_t + a y_{t-1} = c$$
where $a = 0.6$ and $c = 32$.

**Step 1: Compute Particular Solution ($y_p$ - Equilibrium):**
$$y_p = \frac{c}{1 + a} = \frac{32}{1 + 0.6} = \frac{32}{1.6} = 20$$

**Step 2: Compute Complementary Function ($y_c$):**
$$y_c = A (-a)^t = A (-0.6)^t$$

**Step 3: Formulate General Solution:**
$$y_t = A (-0.6)^t + 20$$

**Step 4: Apply Initial Condition $y_0 = 25$:**
$$25 = A (-0.6)^0 + 20 \implies 25 = A(1) + 20 \implies A = 5$$

**Step 5: Final Time Path:**
$$y_t = 5 (-0.6)^t + 20$$

**Trajectory Analysis:**
- Since the base $b = -0.6$ is **negative**, the time path exhibits **oscillatory fluctuations** (alternating above and below 20).
- Since $|b| = |-0.6| = 0.6 < 1$, the amplitude of oscillations decreases over time.
- The time path is **damped oscillatory and dynamically convergent** to the equilibrium value of $20$.

#### Model Answer 2 (10 Marks)
**Question:** In an agricultural commodity market, the demand and supply equations are:
$$Q_{dt} = 80 - 4 P_t \quad \text{and} \quad Q_{st} = -10 + 2 P_{t-1}$$
Assuming market equilibrium in every discrete period:
1. Derive the difference equation for price $P_t$.
2. Determine the intertemporal equilibrium price $P^*$.
3. Find the general solution for $P_t$ given initial price $P_0 = 18$.
4. Calculate prices for $t = 1, 2, 3$.
5. Determine whether the market is dynamically stable and sketch the trajectory.

**Answer:**
#### 1. Derivation of Difference Equation
Market clearing dictates $Q_{dt} = Q_{st}$:
$$80 - 4 P_t = -10 + 2 P_{t-1}$$
$$-4 P_t - 2 P_{t-1} = -90$$
Dividing through by $-4$:
$$P_t + 0.5 P_{t-1} = 22.5$$
This is a first-order nonhomogeneous difference equation with $a = 0.5$ and $c = 22.5$.

---

#### 2. Intertemporal Equilibrium Price $P^*$
At constant stationary equilibrium ($P_t = P_{t-1} = P^*$):
$$P^* + 0.5 P^* = 22.5 \implies 1.5 P^* = 22.5$$
$$P^* = \frac{22.5}{1.5} = \text{Rs. } 15$$
Alternatively:
$$80 - 4P^* = -10 + 2P^* \implies 6P^* = 90 \implies P^* = \text{Rs. } 15$$

---

#### 3. General Solution Time Path
- Complementary solution: $P_c = A (-a)^t = A (-0.5)^t$.
- Time path equation:
$$P_t = A (-0.5)^t + 15$$
- Apply initial condition $P(0) = 18$:
$$18 = A (-0.5)^0 + 15 \implies 18 = A + 15 \implies A = 3$$
- The **exact time path** is:
$$P_t = 3 (-0.5)^t + 15$$

---

#### 4. Numerical Calculation of Prices for Periods $t = 1, 2, 3$
- **For $t = 1$:**
$$P_1 = 3 (-0.5)^1 + 15 = 3(-0.5) + 15 = -1.5 + 15 = \text{Rs. } 13.50$$
- **For $t = 2$:**
$$P_2 = 3 (-0.5)^2 + 15 = 3(0.25) + 15 = 0.75 + 15 = \text{Rs. } 15.75$$
- **For $t = 3$:**
$$P_3 = 3 (-0.5)^3 + 15 = 3(-0.125) + 15 = -0.375 + 15 = \text{Rs. } 14.625$$

---

#### 5. Dynamic Stability Analysis
- The sequence of prices over time is:
  - $t = 0$: Rs. 18.00 (above equilibrium by +3.00)
  - $t = 1$: Rs. 13.50 (below equilibrium by -1.50)
  - $t = 2$: Rs. 15.75 (above equilibrium by +0.75)
  - $t = 3$: Rs. 14.625 (below equilibrium by -0.375)
- The price oscillates alternately above and below $P^* = 15$.
- Because $|-0.5| = 0.5 < 1$, the deviation halves in each successive period:
$$\lim_{t \to \infty} (-0.5)^t = 0 \implies \lim_{t \to \infty} P_t = 15$$
- In the Cobweb diagram, the price-quantity path spirals **inward toward equilibrium**. The market is **dynamically stable (damped oscillation)**.

## Common Mistakes to Avoid
- Confusing continuous time (differential equations with $e^{kt}$) with discrete time (difference equations with $b^t$).
- Forgetting that negative roots in difference equations ($b < 0$) cause oscillatory behavior, which does not happen in first-order differential equations.
- Assuming stability requires $b > 0$; discrete dynamic stability requires $|b| < 1$, regardless of whether $b$ is positive or negative.
- Forgetting the negative sign in the base: $y_t + a y_{t-1} = c$ has base $b = -a$.
