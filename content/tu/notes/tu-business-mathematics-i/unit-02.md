This unit investigates systems of simultaneous linear equations and their central applications in commercial decision-making and macroeconomic modeling. Students analyze algebraic and matrix methods for solving linear systems; determine multi-market equilibria across interrelated goods; perform corporate break-even and safety-margin evaluations; measure economic welfare using consumer and producer surplus; and solve simultaneous goods-and-money equilibrium using the Hicksian IS-LM framework.

| Term | Meaning |
| --- | --- |
| Simultaneous Equations | A finite set of two or more algebraic equations containing shared variables whose values satisfy all equations concurrently. |
| Elimination Method | An algebraic technique solving simultaneous equations by multiplying equations by constants to cancel one variable upon addition or subtraction. |
| Cramer's Rule | A linear algebra theorem expressing the unique solution of a system of linear equations in terms of determinants of square coefficient matrices. |
| Break-Even Point | The operational sales volume where aggregate revenue exactly equals total costs, yielding zero economic profit ($\pi = 0$). |
| Contribution Margin | The excess of unit sales price over unit variable cost ($P - v$), representing funds available to cover fixed overhead. |
| Consumer Surplus | The monetary gain obtained by consumers when the price they pay is lower than the maximum price they were willing to pay. |
| Producer Surplus | The economic benefit realized by suppliers when the market price received exceeds the minimum marginal cost required to produce the good. |
| IS-LM Model | A macroeconomic model integrating the goods market (Investment-Savings, IS) and the money market (Liquidity-Money, LM) to determine equilibrium interest rates and national income. |

## Simultaneous Linear Equations and Matrix Methods

A system of two linear equations in two unknown variables $x$ and $y$ takes the standard form:
$$a_1 x + b_1 y = c_1$$
$$a_2 x + b_2 y = c_2$$

Geometrically, the solution $(x^*, y^*)$ represents the point of intersection between two straight lines in a two-dimensional Cartesian plane. Depending on the coefficients, three outcomes can arise:
- **Unique Solution**: The lines intersect at exactly one coordinate point (the coefficient determinant $D = a_1 b_2 - a_2 b_1 \neq 0$).
- **No Solution (Inconsistent)**: The lines are strictly parallel with identical slopes ($m_1 = m_2$) but different intercepts ($c_1 \neq c_2$).
- **Infinitely Many Solutions (Dependent)**: The two equations represent the identical collinear line ($D = 0$ and proportional constants).

**Solution Techniques**
1. **Method of Elimination**: Scale one or both equations by integer multipliers so that the numerical coefficients of one unknown variable match, then add or subtract to isolate the remaining variable.
2. **Method of Substitution**: Express one variable in terms of the other from the first equation and substitute it into the second equation.
3. **Matrix Inversion and Cramer's Rule**: In matrix form, the system is expressed as $AX = B$:
$$\begin{pmatrix} a_1 & b_1 \\ a_2 & b_2 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$$
The coefficient determinant is:
$$D = |A| = a_1 b_2 - a_2 b_1$$
Provided $D \neq 0$, Cramer's determinants replacing variable columns with vector $B$ are:
$$D_x = \begin{vmatrix} c_1 & b_1 \\ c_2 & b_2 \end{vmatrix} = c_1 b_2 - c_2 b_1, \quad D_y = \begin{vmatrix} a_1 & c_1 \\ a_2 & c_2 \end{vmatrix} = a_1 c_2 - a_2 c_1$$
The unique solution coordinates are given by:
$$x^* = \frac{D_x}{D}, \quad y^* = \frac{D_y}{D}$$

**Worked Numerical Example: System Solution via Cramer's Rule**
Solve the linear system representing market clearing conditions:
$$2P + 3Q = 100$$
$$P - 2Q = 15$$
Constructing the determinant matrices:
$$D = \begin{vmatrix} 2 & 3 \\ 1 & -2 \end{vmatrix} = (2)(-2) - (1)(3) = -4 - 3 = -7$$
$$D_P = \begin{vmatrix} 100 & 3 \\ 15 & -2 \end{vmatrix} = (100)(-2) - (15)(3) = -200 - 45 = -245$$
$$D_Q = \begin{vmatrix} 2 & 100 \\ 1 & 15 \end{vmatrix} = (2)(15) - (1)(100) = 30 - 100 = -70$$
Applying Cramer's rule:
$$P^* = \frac{D_P}{D} = \frac{-245}{-7} = 35$$
$$Q^* = \frac{D_Q}{D} = \frac{-70}{-7} = 10$$
The unique solution is $P^* = 35$ and $Q^* = 10$.

## Multi-Market Equilibrium and Two-Commodity Models

In realistic economies, products are rarely isolated; demand and supply for one commodity depend on prices of substitute or complementary commodities (cross-price effects). For two related commodities ($Good_1$ and $Good_2$), market demand and supply equations reflect joint interaction:
$$Q_{d1} = a_0 - a_1 P_1 + a_2 P_2, \quad Q_{s1} = -c_0 + c_1 P_1$$
$$Q_{d2} = b_0 + b_1 P_1 - b_2 P_2, \quad Q_{s2} = -d_0 + d_2 P_2$$
Where positive cross-price coefficients ($a_2 > 0, b_1 > 0$) reflect substitute goods (such as tea and coffee, or bus and air travel in Nepal).

Simultaneous market clearance requires:
$$Q_{d1} = Q_{s1} \quad \text{and} \quad Q_{d2} = Q_{s2}$$
This generates two simultaneous equations in two unknown prices $P_1$ and $P_2$:
$$(a_1 + c_1)P_1 - a_2 P_2 = a_0 + c_0$$
$$-b_1 P_1 + (b_2 + d_2)P_2 = b_0 + d_0$$
Solving this simultaneous system determines the general equilibrium price vector $(P_1^*, P_2^*)$ that clears both commodity markets concurrently.

| Market Structure | Single-Market Model | Multi-Market Model |
| --- | --- | --- |
| Focus | Isolated commodity in partial equilibrium. | Interdependent commodities in joint equilibrium. |
| Price Interactions | Assumes other goods' prices are held fixed ($ceteris\ paribus$). | Incorporates cross-price demand elasticities directly. |
| Solution Complexity | Single linear equation in one unknown. | Simultaneous linear system in multiple unknown prices. |
| Managerial Value | Tactical pricing for standalone single-product lines. | Strategic pricing for complementary or competing product portfolios. |

## Break-Even Points and Contribution Margin Analysis

Break-even analysis investigates the functional relationships between sales volume, production operating costs, and operational net profit.

**Cost and Revenue Structure**
- **Total Revenue ($TR$)**: $TR = P \times Q$, where $P$ is the constant unit selling price.
- **Total Cost ($TC$)**: $TC = FC + VC = FC + vQ$, where $FC$ represents fixed overhead costs (rent, administrative salaries, depreciation) and $v$ represents constant variable cost per unit (raw materials, direct labor).
- **Total Profit ($\pi$)**: $\pi = TR - TC = P \cdot Q - (FC + v \cdot Q) = (P - v)Q - FC$.

**Derivation of the Break-Even Volume**
At the break-even volume ($Q_{BE}$), profit is zero ($TR = TC$):
$$(P - v)Q_{BE} - FC = 0 \implies Q_{BE} = \frac{FC}{P - v}$$
The denominator $(P - v)$ is the **Unit Contribution Margin ($CM$)**, indicating how much revenue from each unit sold contributes toward liquidating fixed costs.

The **Contribution Margin Ratio ($CMR$)** is:
$$CMR = \frac{P - v}{P} = 1 - \frac{v}{P}$$
The **Break-Even Sales Revenue ($S_{BE}$)** is:
$$S_{BE} = P \times Q_{BE} = \frac{FC}{1 - (v / P)} = \frac{FC}{CMR}$$

**Target Profit and Margin of Safety**
To attain a targeted pre-tax operating profit $\pi_{target}$:
$$Q_{target} = \frac{FC + \pi_{target}}{P - v}$$
The **Margin of Safety ($MOS$)** measures the buffer between actual sales volume $Q_{actual}$ and break-even volume $Q_{BE}$:
$$MOS = Q_{actual} - Q_{BE}, \quad MOS\% = \left(\frac{Q_{actual} - Q_{BE}}{Q_{actual}}\right) \times 100\%$$

**Worked Numerical Example: Manufacturing Break-Even Analysis**
An electronic assembly plant in Bhaktapur manufactures solar battery inverters. The facility incurs monthly fixed overhead $FC = 15,000$. Direct components and assembly labor cost $v = 25$ per unit, and the inverters retail at $P = 40$ per unit.
1. Unit contribution margin:
$$CM = P - v = 40 - 25 = \$15 \text{ per unit}$$
2. Break-even output volume:
$$Q_{BE} = \frac{15000}{15} = 1,000 \text{ units}$$
3. Break-even sales revenue:
$$S_{BE} = 1,000 \times \$40 = 40,000$$
4. Output required to earn target operating profit of \\$9,000:
$$Q_{target} = \frac{15000 + 9000}{15} = \frac{24000}{15} = 1,600 \text{ units}$$
5. If actual monthly production is $1,500$ units, the margin of safety is:
$$MOS = 1500 - 1000 = 500 \text{ units} \implies MOS\% = \frac{500}{1500} \times 100\% = 33.33\%$$

## Consumer Surplus and Welfare Evaluation

Consumer surplus measures the aggregate economic welfare gained by buyers who participate in a market. It represents the cumulative monetary difference between what consumers are willing and able to pay for successive units of output and the uniform market price they actually pay.

In a competitive market characterized by linear demand $P = P_{max} - mQ_d$, the highest reservation price for the very first infinitesimal unit is $P_{max}$ (the vertical price intercept). At competitive market equilibrium $(P^*, Q^*)$, the consumer surplus corresponds geometrically to the area of a right-angled triangle bounded above by the demand curve, below by the equilibrium price line $P^*$, and bounded vertically by the price axis:
$$CS = \frac{1}{2} \times \text{Base} \times \text{Height} = \frac{1}{2} \times Q^* \times (P_{max} - P^*)$$
In calculus notation, this integral formulation is:
$$CS = \int_0^{Q^*} (P(Q) - P^*) \, dQ$$

**Worked Numerical Example: Consumer Surplus Calculation**
Consider the earlier linear market system where demand is given by $2P + 3Q = 100$ and equilibrium price and quantity are $P^* = 35$ and $Q^* = 10$.
1. Determine the maximum willingness to pay ($P_{max}$) by setting $Q = 0$ in the demand equation:
$$2P_{max} + 3(0) = 100 \implies P_{max} = 50$$
2. Compute consumer surplus:
$$CS = \frac{1}{2} \times Q^* \times (P_{max} - P^*) = \frac{1}{2} \times 10 \times (50 - 35) = \frac{1}{2} \times 10 \times 15 = \$75$$
Buyers in this market capture \\$75 in monetary net economic surplus above their collective expenditure.

## Producer Surplus and Market Gains

Producer surplus measures the economic welfare captured by suppliers who sell goods at the uniform equilibrium market price. Because the upward-sloping supply curve reflects marginal production costs for each successive unit, any unit produced at a marginal cost below $P^*$ yields an economic rent to the supplier.

For a linear supply curve $P = P_{min} + kQ_s$, where $P_{min}$ represents the minimum threshold supply price (vertical price intercept), producer surplus is geometrically the triangular area bounded above by the equilibrium price line $P^*$, below by the supply curve, and bounded on the left by the price axis:
$$PS = \frac{1}{2} \times \text{Base} \times \text{Height} = \frac{1}{2} \times Q^* \times (P^* - P_{min})$$
In calculus notation:
$$PS = \int_0^{Q^*} (P^* - S(Q)) \, dQ$$

**Total Social Welfare**
The total economic surplus generated by market clearance is the sum of consumer and producer surplus:
$$\text{Total Economic Surplus} = CS + PS$$
Under perfect competition with no market externalities, total social welfare is maximized at market equilibrium.

**Worked Numerical Example: Producer Surplus and Total Welfare**
Using the supply equation $P - 2Q = 15$ with equilibrium coordinates $P^* = 35$ and $Q^* = 10$:
1. Determine the reservation minimum supply price ($P_{min}$) by setting $Q = 0$:
$$P_{min} - 2(0) = 15 \implies P_{min} = 15$$
2. Calculate producer surplus:
$$PS = \frac{1}{2} \times Q^* \times (P^* - P_{min}) = \frac{1}{2} \times 10 \times (35 - 15) = \frac{1}{2} \times 10 \times 20 = \$100$$
3. Compute total economic welfare:
$$\text{Total Welfare} = CS + PS = 75 + 100 = \$175$$
Suppliers gain \\$100 in producer surplus, combining with consumer surplus to yield \\$175 in total social welfare.

## The IS-LM Model of Macroeconomic Equilibrium

The IS-LM model, originated by John Hicks and Alvin Hansen, formalizes John Maynard Keynes's General Theory into a solvable simultaneous linear system. It determines the simultaneous general equilibrium of national income ($Y$) and real interest rates ($r$) across two interrelated macroeconomic sectors:
1. **The Goods Market (IS Curve)**: Represents Investment ($I$) equals Savings ($S$).
2. **The Money Market (LM Curve)**: Represents Liquidity Preference ($M_d$) equals Money Supply ($M_s$).

**Derivation of the IS Function (Goods Market)**
Aggregate goods market demand in a closed economy with government expenditure is:
$$Y = C + I + G$$
- Consumption function: $C = C_0 + c Y_d$, where $c$ is the marginal propensity to consume ($0 < c < 1$) and disposable income is $Y_d = Y - T$.
- Investment function: $I = I_0 - b r$, where $I_0$ is autonomous investment and $b$ measures sensitivity to the interest rate ($r$).
- Government purchases ($G$) and lump-sum taxes ($T$) are autonomous policy constants.
Substituting behavioral relations into aggregate income:
$$Y = C_0 + c(Y - T) + I_0 - br + G$$
Rearranging to express $Y$ in terms of $r$ produces the downward-sloping **IS Curve**:
$$(1 - c)Y = (C_0 - cT + I_0 + G) - br \implies Y = \frac{A - br}{1 - c}$$
Higher interest rates dampen business capital investment, reducing aggregate equilibrium national income.

**Derivation of the LM Function (Money Market)**
The demand for real money balances ($M_d$) arises from two motives:
- Transactions and precautionary demand: $L_1 = k Y$ (increasing function of national income).
- Speculative asset demand: $L_2 = L_0 - h r$ (decreasing function of the rate of interest).
$$M_d = k Y + L_0 - h r$$
Equating real money demand with autonomous money supply fixed by the central bank ($M_s$):
$$k Y + L_0 - hr = M_s \implies k Y = (M_s - L_0) + hr \implies Y = \frac{M_s - L_0}{k} + \left(\frac{h}{k}\right)r$$
This yields the upward-sloping **LM Curve**. Higher national income expands transaction demand for money, which bids up interest rates to equilibrate with fixed money supply.

**Worked Numerical Example: Simultaneous IS-LM Equilibrium**
An economy possesses the following structural equations:
- Consumption: $C = 100 + 0.8 Y_d$, where taxes $T = 50$.
- Investment: $I = 150 - 1000r$.
- Government expenditure: $G = 140$.
- Money demand: $M_d = 0.2 Y - 500r$.
- Real money supply: $M_s = 250$.

**Step 1: Formulate the IS equation**
Disposable income is $Y_d = Y - 50$.
$$C = 100 + 0.8(Y - 50) = 100 + 0.8Y - 40 = 60 + 0.8Y$$
Substitute into goods market clearance $Y = C + I + G$:
$$Y = (60 + 0.8Y) + (150 - 1000r) + 140$$
$$Y = 350 + 0.8Y - 1000r$$
$$0.2Y = 350 - 1000r \implies Y = 1750 - 5000r \quad \text{(IS Equation)}$$

**Step 2: Formulate the LM equation**
Set money demand equal to money supply:
$$0.2Y - 500r = 250$$
$$0.2Y = 250 + 500r \implies Y = 1250 + 2500r \quad \text{(LM Equation)}$$

**Step 3: Solve the simultaneous system**
Equate national income from IS and LM curves:
$$1750 - 5000r = 1250 + 2500r$$
$$1750 - 1250 = 2500r + 5000r \implies 500 = 7500r$$
$$r^* = \frac{500}{7500} = \frac{1}{15} \approx 0.0667 \quad (\text{or } 6.67\%)$$
Substitute $r^*$ into either equation to calculate equilibrium national income:
$$Y^* = 1250 + 2500\left(\frac{1}{15}\right) = 1250 + 166.67 = 1416.67$$
Macroeconomic general equilibrium is achieved at a real interest rate of $6.67\%$ and national income of \\$1,416.67.

## Quick revision

- A system of two simultaneous linear equations represents intersecting straight lines with a unique solution provided the determinant $D \neq 0$.
- Cramer's rule utilizes column determinants ($x = D_x / D, y = D_y / D$) to compute solutions without variable substitution.
- Multi-market equilibrium models account for cross-price interactions among substitute and complementary commodities.
- The operational break-even quantity is given by $Q_{BE} = \frac{FC}{P - v}$, where $(P - v)$ represents unit contribution margin.
- Consumer surplus is the triangular welfare area under the demand curve above market price: $CS = \frac{1}{2} Q^* (P_{max} - P^*)$.
- Producer surplus is the triangular area above the supply curve below market price: $PS = \frac{1}{2} Q^* (P^* - P_{min})$.
- Total economic welfare is the sum of consumer and producer surplus and is maximized at competitive equilibrium.
- The IS curve slopes downward reflecting goods market clearance ($Y = C + I + G$); the LM curve slopes upward reflecting money market clearance ($M_d = M_s$).
- Simultaneous general equilibrium occurs where the IS and LM curves intersect, determining equilibrium national income and interest rate.

## Answer-writing outlines

- **10-Mark Question: Formulate and Solve a Two-Commodity Market Equilibrium Model Using Cramer's Rule**
  - **Introduction**: Define simultaneous linear systems and discuss why multi-market modeling is essential when goods exhibit substitute or complementary cross-price effects.
  - **General Algebraic Specification**:
    - Express demand functions: $Q_{d1}(P_1, P_2)$ and $Q_{d2}(P_1, P_2)$.
    - Express supply functions: $Q_{s1}(P_1)$ and $Q_{s2}(P_2)$.
    - State clearance conditions: $Q_{d1} = Q_{s1}$ and $Q_{d2} = Q_{s2}$.
  - **Matrix Setup and Cramer's Rule**:
    - Formulate $AX = B$ matrix structure.
    - Write determinant equations $D, D_1, D_2$.
    - State Cramer's solution rules: $P_1^* = D_1 / D$, $P_2^* = D_2 / D$.
  - **Numerical Application**:
    - Step-by-step substitution of coefficient values.
    - Calculate determinant values with explicit cross-multiplication arithmetic.
    - Solve for equilibrium prices and substitute to find equilibrium quantities in both markets.
  - **Economic Conclusion**: Explain how a cost shock or tax in one market ripples into the other via cross-price effects.

- **10-Mark Question: Derive the IS and LM Equations from Fundamental Structural Relationships and Solve for Simultaneous Macroeconomic Equilibrium**
  - **Goods Market Derivation (IS)**:
    - Specify consumption function $C = C_0 + c(Y - T)$, investment function $I = I_0 - br$, and fiscal policy $G$.
    - Equate $Y = C + I + G$ and isolate $Y$ in terms of $r$.
    - Explain the downward slope (higher $r$ discourages investment).
  - **Money Market Derivation (LM)**:
    - Specify liquidity preference $M_d = kY - hr$ and exogenous money supply $M_s$.
    - Equate $M_d = M_s$ and isolate $Y$ in terms of $r$.
    - Explain the upward slope (higher income raises transaction money demand, bidding up interest rates).
  - **Simultaneous Solution**:
    - Set $Y_{IS} = Y_{LM}$.
    - Solve algebraically for equilibrium interest rate $r^*$.
    - Substitute $r^*$ to obtain equilibrium national output $Y^*$.
  - **Policy Analysis**: Briefly outline how expansionary monetary policy (shifting LM right) or fiscal stimulus (shifting IS right) alters the equilibrium coordinates.

## Practice questions

1. Solve the following simultaneous linear system using Cramer's rule:
   $$3x + 4y = 25$$
   $$2x - y = 9$$
2. A commercial publishing company produces business textbooks. Fixed monthly administrative overhead is NPR $450,000$, variable printing and binding cost per copy is NPR $350$, and each copy sells for NPR $650$. Determine the break-even sales volume in copies and in total revenue. How many copies must be sold to earn a net target profit of NPR $150,000$?
3. The linear demand curve for an organic agricultural crop is $P = 80 - 2Q$, and the linear supply curve is $P = 20 + Q$. Calculate the equilibrium price and quantity. Determine consumer surplus, producer surplus, and total social welfare.
4. Distinguish between partial equilibrium analysis and general multi-market equilibrium analysis. Under what real-world circumstances must a business manager account for cross-price interactions?
5. An economy is defined by the following behavioral equations:
   $$C = 80 + 0.75Y_d, \quad T = 40, \quad I = 140 - 800r, \quad G = 120$$
   $$M_d = 0.25Y - 400r, \quad M_s = 200$$
   Derive the algebraic equations for the IS and LM curves, and compute the equilibrium real interest rate and equilibrium national income.
