This unit establishes the mathematical foundations of linear algebra and coordinate geometry applied to business decisions. Students examine linear equations, slopes, and intercepts; formulate market demand and supply curves to solve for equilibrium prices; quantify price elasticity of demand; construct consumer budget and production cost constraints; and apply the ordinary least squares (OLS) method for sales forecasting and time series trend estimation.

| Term | Meaning |
| --- | --- |
| Linear Function | An algebraic equation of degree one where the dependent variable changes at a constant rate relative to the independent variable ($y = mx + c$). |
| Slope (Gradient) | The ratio of vertical change ($\Delta y$) to horizontal change ($\Delta x$), measuring the marginal rate of change along a line. |
| Demand Function | A mathematical relationship expressing quantity demanded as a decreasing function of product price ($Q_d = a - bP$). |
| Supply Function | A mathematical relationship expressing quantity supplied as an increasing function of product price ($Q_s = -c + dP$). |
| Elasticity of Demand | A dimensionless ratio quantifying the proportional responsiveness of quantity demanded to a proportional change in price. |
| Budget Constraint | A linear equation defining all combinations of goods affordable given fixed consumer income and prevailing market prices ($P_x X + P_y Y = M$). |
| Least Squares Method | A mathematical optimization technique that finds the best-fitting trend line by minimizing the sum of squared vertical residuals ($\sum e_i^2$). |
| Secular Trend | The smooth, long-term directional movement of a time series variable over an extended horizon. |

## Linear Functions and Slope-Intercept Form

A linear function represents the simplest functional relationship between an independent variable $x$ and a dependent variable $y$. In Cartesian coordinate geometry, a straight line is characterized by a constant rate of change, denoted as the slope or gradient $m$:
$$m = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}$$

**Forms of Linear Equations**
The general form of a linear equation in two variables is:
$$Ax + By + C = 0 \quad (B \neq 0)$$

In business analysis, the **slope-intercept form** is the most widely utilized:
$$y = mx + c$$
Where:
- $m$ denotes the marginal rate of change (e.g., marginal production cost or unit contribution).
- $c$ represents the vertical $y$-intercept (the value of $y$ when $x = 0$, often representing fixed setup overhead).

When two coordinate points $(x_1, y_1)$ and $(x_2, y_2)$ are known from empirical enterprise records (such as production output and associated total operating expenses), the **point-slope formula** determines the explicit linear equation:
$$y - y_1 = m(x - x_1) \implies y - y_1 = \left(\frac{y_2 - y_1}{x_2 - x_1}\right)(x - x_1)$$

| Equation Form | Algebraic Expression | Key Business Interpretation |
| --- | --- | --- |
| Slope-Intercept Form | $y = mx + c$ | Direct separation of marginal cost ($m$) and fixed overhead cost ($c$). |
| Point-Slope Form | $y - y_1 = m(x - x_1)$ | Deriving cost functions from observed batch production runs. |
| General Form | $Ax + By + C = 0$ | Formulating joint input constraints and multi-variable capacity lines. |
| Intercept Form | $\frac{x}{a} + \frac{y}{b} = 1$ | Evaluating maximum purchase capacity on coordinate axes ($x$-intercept $a$, $y$-intercept $b$). |

## Market Applications: Demand, Supply, and Equilibrium

In microeconomic market modeling, demand and supply curves are frequently formalized as linear relationships over realistic operational ranges.

**1. Linear Demand Function**
Because buyers reduce purchases at higher market prices, the demand curve exhibits a negative slope:
$$Q_d = a - bP \quad (a > 0, b > 0)$$
Alternatively, the **inverse demand function** expresses price as a function of output volume:
$$P = \frac{a}{b} - \frac{1}{b}Q_d$$

**2. Linear Supply Function**
Because competitive producers expand manufacturing when unit selling prices rise, the supply curve exhibits a positive slope:
$$Q_s = -c + dP \quad (d > 0)$$
Where the price intercept $P_0 = c/d$ indicates the threshold reservation price below which producers supply zero units.

**3. Market Equilibrium**
Market clearance occurs at the unique price-quantity pair $(P^*, Q^*)$ where quantity demanded precisely equals quantity supplied:
$$Q_d = Q_s \implies a - bP^* = -c + dP^* \implies P^* = \frac{a + c}{b + d}$$
Substituting $P^*$ back into either behavioral equation yields equilibrium market volume $Q^*$.

![Linear market equilibrium with supply and demand curves](/notes-media/tu-business-mathematics-i/unit-01/fig-01-linear-market-model.svg)

**Worked Numerical Example: Market Equilibrium**
A manufacturing cooperative in Biratnagar operates in a regional agro-industrial market where weekly market demand and supply curves are given by:
$$Q_d = 120 - 3P$$
$$Q_s = -20 + 4P$$
Equating demand and supply:
$$120 - 3P = -20 + 4P \implies 7P = 140 \implies P^* = 20$$
Substituting $P^* = 20$ into the demand function:
$$Q^* = 120 - 3(20) = 120 - 60 = 60 \text{ units}$$
Verification via supply equation:
$$Q_s = -20 + 4(20) = -20 + 80 = 60 \text{ units}$$
The unique equilibrium market price is \\$20 per unit, yielding an equilibrium output volume of $60$ units.

## Elasticity of Demand and Revenue Implications

The price elasticity of demand ($E_d$) measures the sensitivity of consumers to changes in product price. In point form along a linear demand curve $Q = a - bP$, the price elasticity of demand is defined as:
$$E_d = -\frac{\% \Delta Q}{\% \Delta P} = -\frac{dQ}{dP} \cdot \frac{P}{Q}$$
Because $\frac{dQ}{dP} = -b$, the point elasticity formula simplifies to:
$$E_d = b \cdot \frac{P}{Q}$$

**Elasticity Variations Along a Linear Demand Curve**
Although the slope $-b$ of a straight-line demand curve is strictly constant throughout its length, its price elasticity varies continuously from infinity at the vertical price intercept to zero at the horizontal quantity intercept:
- **Upper Segment ($P > \frac{a}{2b}$)**: $|E_d| > 1$ (Elastic demand). Price cuts increase total revenue ($TR = P \times Q$).
- **Midpoint ($P = \frac{a}{2b}, Q = \frac{a}{2}$)**: $|E_d| = 1$ (Unitary elasticity). Total revenue attains its global mathematical maximum.
- **Lower Segment ($P < \frac{a}{2b}$)**: $|E_d| < 1$ (Inelastic demand). Price increases expand total revenue.

**Worked Numerical Example: Elasticity Calculation**
Using the previous equilibrium price $P^* = 20$ and volume $Q^* = 60$ for demand equation $Q = 120 - 3P$:
$$E_d = 3 \times \frac{20}{60} = 3 \times \frac{1}{3} = 1.0$$
At market equilibrium, demand is exactly **unitary elastic** ($E_d = 1.0$), confirming that the enterprise is currently operating at the total revenue maximizing price point.

## Budget Constraints and Feasible Sets

A consumer or enterprise faces financial constraints that limit total expenditure across available alternatives. When purchasing two primary inputs or consumption goods $X$ and $Y$ with unit prices $P_x$ and $P_y$, total expenditure cannot exceed the available budget allocation $M$:
$$P_x X + P_y Y \le M$$

When the entire budget is exhausted, the boundary of the feasible consumption set is the **Budget Line**:
$$P_x X + P_y Y = M \implies Y = \frac{M}{P_y} - \left(\frac{P_x}{P_y}\right)X$$

**Geometric Properties of the Budget Line**
- **Vertical Intercept**: $\frac{M}{P_y}$ (maximum units of $Y$ purchased if zero $X$ is acquired).
- **Horizontal Intercept**: $\frac{M}{P_x}$ (maximum units of $X$ purchased if zero $Y$ is acquired).
- **Slope**: $-\frac{P_x}{P_y}$ (the economic price ratio or marginal rate of market transformation).

**Worked Numerical Example: Corporate Input Allocation**
A logistics firm in Hetauda allocates an operating budget $M = 1,200$ per day to hire warehouse labor hours ($X$) at $P_x = 40$ per hour and automated fleet transport hours ($Y$) at $P_y = 60$ per hour.
The budget equation is:
$$40X + 60Y = 1200$$
Dividing by $60$:
$$Y = 20 - \frac{2}{3}X$$
- If the firm utilizes zero labor ($X = 0$), it secures $Y = 20$ fleet hours.
- If the firm utilizes zero fleet transport ($Y = 0$), it purchases $X = \frac{1200}{40} = 30$ labor hours.
- The slope $-\frac{2}{3}$ indicates that acquiring $3$ additional labor hours requires sacrificing $2$ fleet transport hours.

## Least Square Method for Linear Estimation

In quantitative business research and managerial economics, decision makers estimate empirical linear relationships between sales, advertising, or production costs using sample historical observations. The **Method of Least Squares** identifies the optimal trend line:
$$y = a + bx$$
by minimizing the sum of squared vertical deviations between actual observed values ($y_i$) and fitted model estimates ($\hat{y}_i$):
$$\text{Minimize } S = \sum_{i=1}^n e_i^2 = \sum_{i=1}^n (y_i - \hat{y}_i)^2 = \sum_{i=1}^n (y_i - a - bx_i)^2$$

Differentiating $S$ with respect to parameters $a$ and $b$ and setting first-order partial derivatives to zero yields the classical **Normal Equations**:
$$\sum y = na + b \sum x$$
$$\sum xy = a \sum x + b \sum x^2$$

Solving these simultaneous normal equations produces direct computational formulas for the slope $b$ and intercept $a$:
$$b = \frac{n \sum xy - (\sum x)(\sum y)}{n \sum x^2 - (\sum x)^2}$$
$$a = \bar{y} - b\bar{x} = \frac{\sum y}{n} - b\left(\frac{\sum x}{n}\right)$$

**Worked Numerical Example: Sales Estimation via OLS**
A distributor records annual sales revenues ($y$, in million NPR) across five consecutive operating years ($x = 1, 2, 3, 4, 5$):

| Year ($x$) | Sales ($y$) | $x^2$ | $xy$ | Fitted Trend ($\hat{y} = 7.9 + 3.7x$) | Residual ($e = y - \hat{y}$) |
| --- | --- | --- | --- | --- | --- |
| 1 | 12 | 1 | 12 | 11.6 | $+0.4$ |
| 2 | 15 | 4 | 30 | 15.3 | $-0.3$ |
| 3 | 19 | 9 | 57 | 19.0 | $0.0$ |
| 4 | 22 | 16 | 88 | 22.7 | $-0.7$ |
| 5 | 27 | 25 | 135 | 26.4 | $+0.6$ |
| **Sum: 15** | **Sum: 95** | **Sum: 55** | **Sum: 322** | **Sum: 95.0** | **Sum: 0.0** |

Applying the regression formulas with $n = 5$:
$$b = \frac{5(322) - (15)(95)}{5(55) - (15)^2} = \frac{1610 - 1425}{275 - 225} = \frac{185}{50} = 3.7$$
$$a = \frac{95}{5} - 3.7\left(\frac{15}{5}\right) = 19 - 3.7(3) = 19 - 11.1 = 7.9$$
The fitted least squares regression line is:
$$\hat{y} = 7.9 + 3.7x$$
**Forecast for Year 6 ($x = 6$):**
$$\hat{y}_6 = 7.9 + 3.7(6) = 7.9 + 22.2 = 30.1 \text{ million NPR}$$

## Time Series Analysis and Trend Forecasting

A time series is a chronological sequence of numerical observations recorded at uniform time intervals (weekly, monthly, quarterly, or annually). Understanding the underlying statistical movements allows enterprises to plan production scheduling, raw material procurement, and working capital requirements.

**The Four Components of Time Series**
1. **Secular Trend ($T$)**: The long-term, underlying direction of the data series over decades, driven by population growth, technological progress, and macroeconomic development.
2. **Seasonal Variation ($S$)**: Regular, periodic fluctuations that repeat within a single calendar year (e.g., heightened retail sales during Dashain and Tihar in Nepal, or increased cold beverage consumption during summer months).
3. **Cyclical Fluctuations ($C$)**: Wave-like oscillations around the secular trend associated with macroeconomic business cycles (expansion, peak, contraction, trough) spanning $3$ to $10$ years.
4. **Irregular/Random Variations ($I$)**: Unpredictable, erratic shocks caused by natural catastrophes, earthquakes, pandemics, political strikes, or sudden regulatory shifts.

**Time Series Composition Models**
- **Additive Model**: $Y_t = T_t + S_t + C_t + I_t$ (applicable when seasonal swings remain constant in absolute magnitude regardless of trend level).
- **Multiplicative Model**: $Y_t = T_t \times S_t \times C_t \times I_t$ (applicable when seasonal swings increase proportionally as trend volume expands).

When calculating linear trend lines across odd numbers of time periods ($n = 2k + 1$), assigning the origin $x = 0$ to the middle year simplifies calculations because $\sum x = 0$, reducing normal equations to $a = \frac{\sum y}{n}$ and $b = \frac{\sum xy}{\sum x^2}$.

## Quick revision

- A straight line is defined by the slope-intercept equation $y = mx + c$, where $m$ represents marginal change and $c$ is the fixed baseline.
- Linear demand curves slope downward ($Q_d = a - bP$), whereas linear supply curves slope upward ($Q_s = -c + dP$).
- Market clearance requires $Q_d = Q_s$; solving for price gives the equilibrium market clearing rate $P^*$.
- Along a straight-line demand curve, price elasticity varies from infinity at the price intercept to zero at the quantity intercept, passing through unitary elasticity ($|E_d| = 1$) at the midpoint.
- The budget constraint equation $P_x X + P_y Y = M$ defines the consumption boundary with slope $-\frac{P_x}{P_y}$.
- The method of ordinary least squares minimizes the sum of squared vertical residuals ($\sum e_i^2$) to find the line of best fit $y = a + bx$.
- Time series data decompose into four distinct components: secular trend ($T$), seasonal variation ($S$), cyclical movement ($C$), and irregular disturbance ($I$).

## Answer-writing outlines

- **10-Mark Question: Derive the Market Equilibrium Price and Quantity Mathematically and Calculate the Point Elasticity of Demand at Equilibrium**
  - **Introduction**: Define linear demand, linear supply, and the concept of market equilibrium clearance ($Q_d = Q_s$).
  - **Mathematical Formulation**:
    - Present functional forms: $Q_d = a - bP$ and $Q_s = -c + dP$.
    - Set equations equal: $a - bP = -c + dP \implies P^* = \frac{a+c}{b+d}$.
    - Substitute $P^*$ to solve for equilibrium quantity $Q^*$.
  - **Numerical Application**:
    - Solve $Q_d = 120 - 3P$ and $Q_s = -20 + 4P$.
    - Show complete algebraic step-by-step substitution to find $P^* = 20$ and $Q^* = 60$.
  - **Point Elasticity Analysis**:
    - State formula $E_d = -\frac{dQ}{dP} \cdot \frac{P}{Q}$.
    - Evaluate derivative: $\frac{dQ}{dP} = -3$.
    - Compute $E_d = -(-3) \times \frac{20}{60} = 1.0$.
    - Discuss economic significance: total revenue is maximized at unitary elasticity.
  - **Diagram**: Sketch linear supply and demand curves crossing at $(20, 60)$.

- **10-Mark Question: Explain the Principle of Least Squares and Compute the Linear Trend Line for a 5-Year Corporate Sales Dataset**
  - **Theoretical Foundation**:
    - State the criterion of least squares: minimizing $\sum e_i^2 = \sum (y_i - a - bx_i)^2$.
    - Write out the two normal equations derived from first-order partial differentiation.
  - **Tabular Computations**:
    - Construct calculation table showing columns for $x, y, x^2, xy$, and fitted $\hat{y}$.
    - Calculate column summations accurately ($\sum x = 15, \sum y = 95, \sum x^2 = 55, \sum xy = 322$).
  - **Parameter Derivations**:
    - Solve for slope parameter $b = \frac{5(322) - 15(95)}{5(55) - 225} = \frac{185}{50} = 3.7$.
    - Solve for intercept parameter $a = 19 - 3.7(3) = 7.9$.
    - Write explicit trend equation: $\hat{y} = 7.9 + 3.7x$.
  - **Managerial Forecasting**:
    - Extrapolate trend line for Year 6: $\hat{y}_6 = 7.9 + 3.7(6) = 30.1$ million NPR.
    - Note limitations of mechanical trend extrapolation (disregards sudden economic shocks and structural industry breaks).

## Practice questions

1. A manufacturing enterprise observes that its total production cost is \\$5,000 when output is $100$ units and \\$8,000 when output is $200$ units. Assuming cost follows a linear function, determine the slope, fixed cost, and total cost equation.
2. Given market demand $Q_d = 300 - 5P$ and market supply $Q_s = -50 + 2P$, compute equilibrium price and quantity. Determine price elasticity of demand at the equilibrium point.
3. A corporate marketing department has a promotional budget of NPR $600,000$ to allocate between digital advertisements ($X$) at NPR $15,000$ per slot and print billboards ($Y$) at NPR $30,000$ per installation. Write the budget equation, identify the axes intercepts, and interpret the slope.
4. Explain the four classical components of a time series. Provide an industry-specific example from Nepal illustrating how seasonal variation differs from cyclical fluctuation.
5. Five consecutive quarterly records show advertising expenditure ($x$) and revenue ($y$) as follows: $(1, 8), (2, 11), (3, 14), (4, 18), (5, 24)$. Fit a linear least squares regression equation and forecast revenue for period $6$.
