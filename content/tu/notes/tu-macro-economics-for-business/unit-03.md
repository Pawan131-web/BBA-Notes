## Unit Overview
Unit 3 compares Classical and Keynesian Theories of Employment—the foundational theoretical debate that defined modern macroeconomic policy. Prior to the Great Depression of 1929, Classical economists held that competitive free markets naturally adjust toward full employment via flexible prices, wages, and interest rates, anchored by Say's Law of Markets. John Maynard Keynes overturned this orthodoxy in 1936, proving that capitalist economies can remain stuck in prolonged underemployment equilibrium due to deficient Effective Demand. This unit explores Say's Law, Classical wage-price flexibility, Keynes's Principle of Effective Demand, the Consumption Function, the Marginal Propensity to Consume (MPC), autonomous versus induced investment, and the Investment Multiplier.

## Say's Law of Markets
Formulated by French classical economist Jean-Baptiste Say, **Say's Law of Markets** asserts that **"Supply creates its own demand"**:
- **Core Proposition:** In the process of producing goods and services, firms generate an equivalent amount of factor income (wages to workers, rent to landlords, interest to capitalists, and profits to entrepreneurs).
- **The Classical Logic:**
$$\text{Value of Output Produced} \equiv \text{Total Factor Income Generated} \equiv \text{Total Spending Power}$$
  Every commodity brought to market creates the purchasing power necessary to buy it. Therefore, aggregate general overproduction and prolonged involuntary unemployment are theoretically impossible.
- **Role of the Rate of Interest:** If households save a portion of their income ($S$), this leakage does not cause underconsumption because the flexible rate of interest in the loanable funds market automatically channels all savings into productive business investment ($I$):
$$S(r) = I(r)$$

![Classical vs Keynesian](/notes-media/tu-macro-economics-for-business/unit-03/fig-01-classical-vs-keynesian.svg)

## Classical Wage-Price Flexibility and Full Employment
The Classical economists (Adam Smith, David Ricardo, A.C. Pigou) believed that capitalist economies possess automatic self-correcting mechanisms:
1. **Labor Market Adjustment:**
   - Demand for labor is a downward-sloping function of real wage: $D_L = f(W/P)$.
   - Supply of labor is an upward-sloping function of real wage: $S_L = g(W/P)$.
   - If unemployment emerges ($S_L > D_L$), competitive bidding among unemployed workers drives nominal wages downward.
   - Falling real wages ($W/P$) incentivize profit-maximizing firms to hire more workers until full employment is restored.
2. **Pigou's Prescription:** General wage cuts are the natural cure for unemployment.
3. **Classical Dichotomy and Neutrality of Money:**
   - Real economic variables (output, employment, real wages) are determined exclusively by physical resource endowments and technology.
   - Money is merely a "veil" acting as a medium of exchange; changes in money supply affect only nominal prices, leaving real output unchanged (Quantity Theory of Money: $M V = P Y$).

| Dimension | Classical Doctrine | Keynesian Revolution |
| :--- | :--- | :--- |
| **Employment Level** | Automatic full employment | Equilibrium at underemployment is normal |
| **Adjustment Engine** | Flexible wages, prices, and interest rates | Shifts in aggregate output and employment |
| **Say's Law** | Upheld: "Supply creates its own demand" | Rejected: Demand creates its own supply |
| **Labor Market** | Unemployment caused by wage rigidities | Unemployment caused by deficient effective demand |
| **Role of Government** | Laissez-faire; balanced budgets | Active fiscal policy and public investment |

> **Mnemonic:** Remember the Keynesian critique with **"D-I-R-T"**: **D**eficient demand, **I**nvoluntary unemployment, **R**igid wages downward, and **T**reasury fiscal stimulus.

## Keynes's Principle of Effective Demand
In *The General Theory of Employment, Interest and Money* (1936), John Maynard Keynes demolished the Classical self-adjustment dogma:
- **Effective Demand:** The level of aggregate demand that is backed by purchasing power and actually realized at the intersection of Aggregate Demand ($AD$) and Aggregate Supply ($AS$).
- **The Keynesian Cross:**
  - **Aggregate Supply Price ($AS$):** The total monetary proceeds that all entrepreneurs in an economy must expect to receive from the sale of output associated with employing $N$ workers to make that employment worthwhile.
  - **Aggregate Demand Price ($AD$):** The total monetary proceeds that entrepreneurs actually expect to receive from the sale of output resulting from employing $N$ workers.
  - **Equilibrium Point:** Effective demand occurs where $AD = AS$. If this intersection occurs below the full-employment level of labor ($N_f$), the economy remains trapped in **involuntary underemployment equilibrium**.
- **Keynes's Refutation of Wage Cuts:** Reducing nominal wages decreases workers' purchasing power, depressing aggregate consumer spending ($C$) and deepening the recession.

![Keynesian Consumption](/notes-media/tu-macro-economics-for-business/unit-03/fig-02-effective-demand-consumption.svg)

## Consumption and Investment Functions

| Investment Category | Primary Determinant | Sensitivity to Current Income | Graphical Representation |
| :--- | :--- | :--- | :--- |
| **Autonomous Investment ($I_0$)** | Policy decisions, public welfare, technology | Completely insensitive (Zero slope) | Horizontal line parallel to income axis |
| **Induced Investment ($I_i$)** | Current income, sales volume, profit expectations | Highly sensitive (Positive slope) | Upward-sloping line ($I = I_0 + dY$) |


#### 1. The Consumption Function
Keynes formulated the **Psychological Law of Consumption**: When income rises, consumption increases, but by less than the full increase in income.
- **Linear Consumption Function:**
$$C = a + b Y_d$$
  where:
  - $a > 0$: **Autonomous Consumption** (spending that occurs even if income is zero, financed by dissaving or borrowing).
  - $b$: **Marginal Propensity to Consume (MPC)**: The ratio of change in consumption to change in income:
$$b = MPC = \frac{\Delta C}{\Delta Y} \quad (0 < MPC < 1)$$
  - $Y_d$: Disposable income ($Y - T$).
- **Average Propensity to Consume (APC):**
$$APC = \frac{C}{Y} = \frac{a}{Y} + b$$
  As income increases, APC declines continuously ($APC > MPC$).

#### 2. The Saving Function
Saving is the unconsumed portion of income ($S = Y - C$):
$$S = -a + (1 - b) Y_d$$
where $(1 - b) = MPS = \frac{\Delta S}{\Delta Y}$ is the **Marginal Propensity to Save**.
- **Fundamental Identity:**
$$MPC + MPS = 1 \quad \text{and} \quad APC + APS = 1$$

#### 3. The Investment Multiplier ($k$)
Keynes demonstrated that an initial change in autonomous investment spending generates a multiplied expansion in total national income:
$$k = \frac{\Delta Y}{\Delta I} = \frac{1}{1 - MPC} = \frac{1}{MPS}$$
The higher the community's MPC, the greater the multiplier effect.

#### Worked Example: Step-by-Step Solution
In an economy, the consumption function is $C = 200 + 0.75 Y$ and autonomous investment is $I_0 = 400$.
1. **Step 1:** Calculate Equilibrium National Income ($Y = C + I$):
$$Y = 200 + 0.75Y + 400$$
$$Y - 0.75Y = 600 \implies 0.25Y = 600 \implies Y^* = \frac{600}{0.25} = \text{Rs. } 2,400$$
2. **Step 2:** Calculate Equilibrium Consumption ($C^*$):
$$C^* = 200 + 0.75(2400) = 200 + 1800 = \text{Rs. } 2,000$$
3. **Step 3:** Calculate the Investment Multiplier ($k$):
$$k = \frac{1}{1 - MPC} = \frac{1}{1 - 0.75} = \frac{1}{0.25} = 4$$
4. **Step 4:** Impact of a New Investment Project of Rs. 100:
$$\Delta Y = k \times \Delta I = 4 \times 100 = \text{Rs. } 400$$
$$\text{New National Income} = 2400 + 400 = \text{Rs. } 2,800$$

## Key Terms
- **Say's Law:** The Classical doctrine that production inherently generates equivalent demand ("supply creates its own demand").
- **Effective Demand:** The realized level of aggregate spending at the point of intersection between $AD$ and $AS$.
- **Marginal Propensity to Consume (MPC):** The proportion of an additional rupee of disposable income spent on consumption.
- **Autonomous Consumption ($a$):** Baseline consumer spending independent of current income levels.
- **Investment Multiplier ($k$):** The numerical coefficient showing the multiple by which national income expands per unit increase in investment.
- **Involuntary Unemployment:** A state where willing workers cannot find jobs at prevailing market wage rates due to deficient aggregate demand.

## Beyond the Syllabus
The simple Keynesian consumption function was refined by Milton Friedman's **Permanent Income Hypothesis (PIH)** and Franco Modigliani's **Life-Cycle Hypothesis (LCH)**. These modern theories demonstrate that consumer spending does not depend mechanically on current transitory income, but rather on long-term expected permanent wealth and lifecycle retirement smoothing, explaining why temporary tax cuts often yield muted multiplier impacts.

## Quick Revision Box
- Say's Law asserts that supply creates its own demand, ruling out general economic overproduction.
- Classical economics assumes flexible wages, prices, and interest rates ensure automatic full employment.
- Pigou argued that cutting nominal wages restores full employment by lowering real labor costs.
- Keynes proved that cutting wages reduces aggregate purchasing power, worsening economic depressions.
- Effective Demand is the intersection of the Aggregate Demand and Aggregate Supply schedules.
- Keynesian consumption function: $C = a + b Y_d$, where $a$ is autonomous consumption and $b$ is MPC.
- Marginal Propensity to Consume satisfies $0 < MPC < 1$; $MPC + MPS = 1$.
- The Investment Multiplier formula is $k = \frac{1}{1 - MPC} = \frac{1}{MPS}$.
- Autonomous investment is independent of income; induced investment responds to changes in sales and GDP.
- Underemployment equilibrium occurs when effective demand falls short of full-employment capacity.

## Exam-Style Questions

### Short Questions
1. State Say's Law of Markets and describe its primary implication for macroeconomic policy.
2. Differentiate between voluntary unemployment and involuntary unemployment.
3. Define the Marginal Propensity to Consume (MPC) and state its mathematical range.
4. If the Marginal Propensity to Save (MPS) is $0.2$, calculate the value of the investment multiplier.
5. What is autonomous consumption? How is it financed when income is zero?
6. State the relationship between $APC$ and $APS$.

### 5-Mark Questions
1. Explain Say's Law of Markets. Detail the classical mechanism through which interest rate flexibility ensures $S = I$.
2. Explain the concept of Effective Demand. Illustrate how the intersection of $AD$ and $AS$ determines equilibrium employment.
3. Compare the Classical and Keynesian views on wage-price flexibility during an economic depression.
4. Given the consumption function $C = 100 + 0.8 Y$, calculate equilibrium income when autonomous investment is $I = 200$. What happens to income if investment increases by Rs. 50?

### 10-Mark Questions
1. Critically examine the Classical Theory of Employment. Explain the labor market, goods market, and money market equilibria under classical assumptions, and present Keynes's comprehensive refutations of the classical doctrine.
2. Formulate the complete Keynesian model of income determination:
   a) Define the Consumption Function and state Keynes's Psychological Law of Consumption.
   b) Mathematically derive the Investment Multiplier formula from the national income equilibrium condition $Y = C + I$.
   c) Explain the transmission stages of the multiplier process showing how Rs. 100 of new investment ripples through successive spending rounds when $MPC = 0.8$.
   d) Discuss the leakages that dampen the multiplier effect in real-world economies.

## Model Answers

#### Model Answer 1 (5 Marks)
**Question:** Mathematically derive the Keynesian Investment Multiplier formula, and calculate the change in national income if investment rises by Rs. 500 million when $MPC = 0.8$.

**Answer:**
**Derivation of the Multiplier:**
In a closed two-sector economy without government, equilibrium national income is given by:
$$Y = C + I$$
Substituting the linear consumption function $C = a + b Y$ (where $b = MPC$):
$$Y = a + b Y + I$$
Gathering income terms on the left-hand side:
$$Y - b Y = a + I \implies Y(1 - b) = a + I$$
$$Y = \frac{a + I}{1 - b}$$

Taking the first difference with respect to a change in autonomous investment ($\Delta I$), holding autonomous consumption constant ($\Delta a = 0$):
$$\Delta Y = \frac{\Delta I}{1 - b}$$
Dividing both sides by $\Delta I$ yields the **Investment Multiplier ($k$)**:
$$k = \frac{\Delta Y}{\Delta I} = \frac{1}{1 - b} = \frac{1}{1 - MPC} = \frac{1}{MPS}$$

**Numerical Calculation:**
- Given: $\Delta I = \text{Rs. } 500 \text{ million}$, $MPC = b = 0.8$.
- Value of Multiplier $k$:
$$k = \frac{1}{1 - 0.8} = \frac{1}{0.2} = 5$$
- Total Change in National Income ($\Delta Y$):
$$\Delta Y = k \times \Delta I = 5 \times 500 = \text{Rs. } 2,500 \text{ million}$$

An initial investment expansion of Rs. 500 million leads to a five-fold cumulative expansion of Rs. 2,500 million in national output.

#### Model Answer 2 (10 Marks)
**Question:** Explain Keynes's Principle of Effective Demand. Illustrate using a Keynesian Cross diagram how underemployment equilibrium arises, and explain why market forces fail to restore full employment automatically.

**Answer:**
The **Principle of Effective Demand** is the logical foundation of Keynesian macroeconomics. It establishes that total national output and employment depend strictly on aggregate spending power, completely rejecting Say's Law.

#### 1. Components of Effective Demand
Effective Demand represents the specific point of intersection where the **Aggregate Demand Price ($AD$)** equals the **Aggregate Supply Price ($AS$)**:
1. **Aggregate Supply Function ($AS$):**
   - Represents the minimum total proceeds that all entrepreneurs must expect from the sale of output to justify employing a given volume of labor ($N$).
   - Plotted as a $45^\circ$ guideline where Total Output = Total Income ($Y = AS$).
2. **Aggregate Demand Function ($AD$):**
   - Represents the total expected expenditure by all sectors of the economy at different employment and income levels:
$$AD = C + I + G + (X - M)$$
   - Because the Marginal Propensity to Consume is less than one ($b < 1$), the $AD$ line has a slope shallower than $45^\circ$.

---

#### 2. Determination of Underemployment Equilibrium
- **Equilibrium Point ($E$):** Occurs where the $AD$ curve intersects the $45^\circ$ line ($AD = AS$). The corresponding output is $Y^*$ and employment is $N^*$.
- **Full Employment Output ($Y_f$):** The output level achieved when all willing workers are fully employed.
- **The Deflationary (Recessionary) Gap:**
  - If $Y^* < Y_f$, the economy reaches equilibrium at an **underemployment level**.
  - At full employment output $Y_f$, aggregate supply exceeds aggregate demand ($AS > AD$). Unsold inventory accumulates on shelves, prompting firms to cut production and lay off workers until output contracts to $Y^*$.
  - The shortfall between aggregate demand and full-employment output is termed the **Deflationary Gap**.

---

#### 3. Why Classical Market Forces Fail to Restore Full Employment
Classical theory claimed flexible wage cuts would eliminate unemployment. Keynes demonstrated this fails for two structural reasons:
1. **The Dual Role of Wages:**
   - A wage is simultaneously a production cost to an individual employer and purchasing power to the worker.
   - While cutting wages lowers unit costs for an isolated firm, nationwide wage cuts diminish aggregate household disposable income ($Y_d$), reducing consumer demand ($C$) and shifting the $AD$ curve downward, worsening unemployment.
2. **Downward Wage Rigidity (Sticky Wages):**
   - Workers and labor unions resist nominal wage cuts due to money illusion, long-term contracts, and concerns over relative wages compared to other occupations.
   - Prices and wages cannot adjust instantly to clear the labor market.
3. **The Liquidity Trap:**
   - In severe downturns, interest rates fall to a floor where money demand becomes perfectly elastic. Further monetary expansion cannot lower interest rates or stimulate private investment ($I$).

**Conclusion and Policy Implication:**
Because private markets cannot self-correct, the government must intervene with **expansionary fiscal policy** (public works investment $\Delta G$) to shift the $AD$ curve upward to $AD'$, closing the deflationary gap and achieving full employment.

## Common Mistakes to Avoid
- Confusing Aggregate Demand ($AD$) with Effective Demand; $AD$ is an entire schedule of expected expenditures, whereas Effective Demand is the specific equilibrium point where $AD = AS$.
- Claiming $MPC > 1$; MPC is strictly a fraction between $0$ and $1$.
- Forgetting that $MPC + MPS = 1$; if $MPC = 0.75$, then $MPS$ must equal $0.25$.
- Stating that Keynes advocated continuous deficit spending; Keynes advocated temporary deficit spending during depressions, matched by fiscal surpluses during economic booms.
