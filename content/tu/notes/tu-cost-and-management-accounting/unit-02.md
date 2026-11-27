## Unit overview
Understanding the nature, classification, and behavioral patterns of production and operating costs is foundational to managerial accounting. In modern industrial enterprises, effective budgeting, inventory valuation, and pricing require categorizing costs along functional, behavioral, and managerial control lines. This unit examines the functional classification of costs across manufacturing, administrative, and marketing operations. It analyzes behavioral reactions—fixed, variable, and mixed semi-variable costs—and contrasts product inventoriable costs with period expenses. Furthermore, it outlines the comprehensive architecture of the production Cost Sheet and provides mathematical methods for segregating semi-variable mixed costs using the High-Low two-point technique and the Method of Least Squares linear regression.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Cost | The monetary measurement of economic resources sacrificed to achieve a specific objective or product. |
| Fixed Cost (FC) | A cost that remains constant in total amount across a relevant range of output regardless of production volume. |
| Variable Cost (VC) | A cost that changes directly, linearly, and proportionately in total amount with changes in production volume. |
| Semi-Variable Cost | A mixed cost containing both a baseline fixed cost and a volume-dependent variable component ($Y = a + bX$). |
| Product Cost | An inventoriable cost incurred to manufacture a product that attaches to inventory units until sold. |
| Period Cost | An expense not directly linked to production that is charged against revenues in the accounting period incurred. |
| Prime Cost | The aggregate of all direct production expenditures: Direct Materials + Direct Labour + Direct Expenses. |
| Cost Segregation | The mathematical separation of mixed costs into their distinct fixed and variable cost components. |

## Classification of Costs by Function
Functional cost classification groups expenditures according to the organizational purpose or operational activity for which they were incurred:

1. **Manufacturing (Production) Costs:** All expenditures directly associated with fabricating finished goods inside the factory. Includes direct materials, factory worker wages, factory electricity, machinery depreciation, and plant supervisor salaries.
2. **Administration Costs:** Expenses incurred for general management, executive direction, legal compliance, and secretarial control (e.g., corporate office rent, executive salaries, audit fees, accounting department software).
3. **Selling Costs:** Expenditures dedicated to stimulating customer demand, securing sales contracts, and marketing products (e.g., advertising campaigns, sales representative commissions, showroom expenses).
4. **Distribution Costs:** Expenses incurred to transport finished goods from the factory warehouse to customer premises (e.g., delivery truck fuel, delivery driver wages, warehouse handling charges).
5. **Research and Development (R&D) Costs:** Investments in discovering new product formulas, improving technical engineering, and designing prototypes.

> **Remember:** Functional classification helps departmental heads monitor budget performance and assigns accountability to functional executives.

## Classification of Costs by Behavior: Fixed, Variable, and Semi-Variable
Cost behavior describes how an expenditure reacts as the level of business activity or production volume expands or contracts.

![Cost Classification by Behavior: Fixed, Variable, and Semi-Variable](/notes-media/tu-cost-and-management-accounting/unit-02/fig-01-cost-behavior-types.svg)

| Cost Behavior Category | Total Cost Reaction to Rising Volume | Unit Cost Reaction to Rising Volume | Standard Industrial Examples |
| :--- | :--- | :--- | :--- |
| **Fixed Cost (FC)** | Remains completely constant ($FC$) | Decreases steadily ($FC / Q$) | Factory building rent, annual insurance, plant manager salary |
| **Variable Cost (VC)** | Increases proportionately ($b \times Q$) | Remains completely constant ($b$) | Raw materials, piece-rate wages, direct production packaging |
| **Semi-Variable Cost** | Increases, but less than proportionately | Decreases, but not down to zero | Factory electricity, equipment maintenance, telephone bills |

> **Mnemonic:** Remember cost behavior rules using **TU-VC / TU-FC**:
> - **Total** VC varies; **Unit** VC is fixed.
> - **Total** FC is fixed; **Unit** FC varies.

## Classification of Costs by Controllability
For effective managerial accountability and Responsibility Accounting, costs are classified based on the influence of specific managers:

1. **Controllable Costs:** Expenditures that can be directly influenced, authorized, or altered by a specific manager within a given time horizon. For instance, a factory shop-floor supervisor can control direct material wastage, worker overtime hours, and consumable supplies.
2. **Uncontrollable Costs:** Expenditures that cannot be altered or decided by a specific department head because authority resides at a higher executive level. For instance, property insurance premiums and factory building rent cannot be controlled by a shop-floor foreman.

## Period Costs versus Product Costs
The timing of when costs are recognized on corporate financial statements determines their classification into product or period costs:

1. **Product Costs (Inventoriable Costs):**
   - Incurred directly or indirectly in the physical manufacture of products.
   - Capitalized as asset values in inventory accounts (Raw Materials, WIP, Finished Goods) on the Balance Sheet until the goods are sold.
   - When sold, they are matched against sales revenue as Cost of Goods Sold (COGS) on the Income Statement.
   - *Components:* Direct Materials, Direct Labour, and Factory Overhead.

2. **Period Costs (Non-Manufacturing Expenses):**
   - Associated with the passage of time rather than physical manufacturing output.
   - Expensed immediately in full on the Income Statement in the accounting period during which they were incurred.
   - *Components:* Office administration expenses, marketing salaries, showroom rent, and advertising.

## Product Cost Components and Cost Sheet Structure
The Cost Sheet is a standardized operational accounting statement designed to accumulate, summarize, and ascertain total production cost and selling price per unit.

![Cost Sheet Hierarchy and Product Cost Accumulation](/notes-media/tu-cost-and-management-accounting/unit-02/fig-02-cost-sheet-hierarchy.svg)

The mathematical sequence of cost accumulation in a Cost Sheet is:

1. **Prime Cost:**
   $$\text{Prime Cost} = \text{Direct Materials Consumed} + \text{Direct Labour} + \text{Direct Expenses}$$
   *(Where $\text{Materials Consumed} = \text{Opening Raw Materials} + \text{Purchases} - \text{Closing Raw Materials}$)*
2. **Works Cost (Factory Cost):**
   $$\text{Works Cost} = \text{Prime Cost} + \text{Factory Overheads} + \text{Opening WIP} - \text{Closing WIP}$$
3. **Cost of Production:**
   $$\text{Cost of Production} = \text{Works Cost} + \text{Office \& Administrative Overheads}$$
4. **Cost of Goods Sold (COGS):**
   $$\text{COGS} = \text{Cost of Production} + \text{Opening Finished Goods} - \text{Closing Finished Goods}$$
5. **Total Cost (Cost of Sales):**
   $$\text{Total Cost of Sales} = \text{COGS} + \text{Selling \& Distribution Overheads}$$
6. **Sales Value:**
   $$\text{Sales} = \text{Total Cost of Sales} + \text{Profit (or } - \text{Loss)}$$

## Cost Segregation Methods: Two-Point (High-Low) Method
Semi-variable mixed costs ($Y$) follow the general linear equation:

$$Y = a + bX$$

Where:
- $Y$ = Total mixed semi-variable cost
- $a$ = Total fixed cost component
- $b$ = Variable cost per unit of activity
- $X$ = Level of production activity (units, machine hours, or labor hours)

The **High-Low Method** isolates $b$ and $a$ by selecting the periods with the highest and lowest activity levels:

**Step 1: Compute Variable Cost Per Unit ($b$):**
$$b = \frac{\text{Cost at Highest Activity} - \text{Cost at Lowest Activity}}{\text{Highest Activity Level} - \text{Lowest Activity Level}} = \frac{\Delta \text{Cost}}{\Delta \text{Activity}}$$

**Step 2: Compute Total Fixed Cost ($a$):**
$$a = \text{Total Cost at High Point} - (b \times \text{High Activity Level})$$

**Worked Example: High-Low Method**
> **Example:** A garment factory in Morang records machine hours and maintenance costs over 6 months:
> - Highest Month (Chaitra): Activity = 8,000 Machine Hours; Maintenance Cost = NPR 210,000
> - Lowest Month (Bhadra): Activity = 3,000 Machine Hours; Maintenance Cost = NPR 110,000
>
> **Step-by-step calculation:**
> 1. Calculate variable rate per machine hour ($b$):
>    $$b = \frac{210,000 - 110,000}{8,000 - 3,000} = \frac{100,000}{5,000} = \text{NPR } 20.00 \text{ per machine hour}$$
> 2. Calculate fixed cost component ($a$) using high point:
>    $$a = 210,000 - (20.00 \times 8,000) = 210,000 - 160,000 = \text{NPR } 50,000$$
>    *(Check using low point: $110,000 - [20.00 \times 3,000] = 110,000 - 60,000 = \text{NPR } 50,000$)*
> 3. Cost Equation:
>    $$Y = 50,000 + 20.00X$$
> If the factory operates 6,500 machine hours next month, estimated cost is:
> $$Y = 50,000 + (20 \times 6,500) = 50,000 + 130,000 = \text{NPR } 180,000$$

## Cost Segregation Methods: Method of Least Squares Regression
While the High-Low method utilizes only two extreme data points (ignoring all intermediate months), the **Method of Least Squares** uses every historical observation to fit a regression line that minimizes the sum of squared vertical deviations:

The normal equations for the linear system are:
1. $\sum Y = na + b\sum X$
2. $\sum XY = a\sum X + b\sum X^2$

Solving simultaneously for slope ($b$) and intercept ($a$):

$$b = \frac{n\sum XY - (\sum X)(\sum Y)}{n\sum X^2 - (\sum X)^2}$$

$$a = \frac{\sum Y - b\sum X}{n} = \bar{Y} - b\bar{X}$$

Where $n$ is the total number of historical data periods.

**Worked Example: Least Squares Cost Segregation**
> **Example:** Segregate maintenance costs over 4 quarters:

| Quarter | Units Produced ($X$) | Total Cost ($Y$) (NPR) | $X^2$ | $XY$ (NPR) |
| :--- | :--- | :--- | :--- | :--- |
| **Q1** | $1,000$ | $40,000$ | $1,000,000$ | $40,000,000$ |
| **Q2** | $2,000$ | $60,000$ | $4,000,000$ | $120,000,000$ |
| **Q3** | $3,000$ | $75,000$ | $9,000,000$ | $225,000,000$ |
| **Q4** | $4,000$ | $105,000$ | $16,000,000$ | $420,000,000$ |
| **Total** | **$\sum X = 10,000$** | **$\sum Y = 280,000$** | **$\sum X^2 = 30,000,000$** | **$\sum XY = 805,000,000$** |

> **Step-by-step calculation:**
> 1. Calculate variable cost per unit ($b$):
>    $$b = \frac{4(805,000,000) - (10,000)(280,000)}{4(30,000,000) - (10,000)^2} = \frac{3,220,000,000 - 2,800,000,000}{120,000,000 - 100,000,000}$$
>    $$b = \frac{420,000,000}{20,000,000} = \text{NPR } 21.00 \text{ per unit}$$
> 2. Calculate fixed cost component ($a$):
>    $$\bar{X} = \frac{10,000}{4} = 2,500, \quad \bar{Y} = \frac{280,000}{4} = 70,000$$
>    $$a = 70,000 - (21.00 \times 2,500) = 70,000 - 52,500 = \text{NPR } 17,500$$
> The linear regression cost formula is: $Y = 17,500 + 21.00X$.

## Beyond the Syllabus
1. **Curvilinear Cost Functions:** In advanced microeconomics, variable costs follow an S-shaped curve due to initial increasing marginal returns followed by diminishing marginal productivity.
2. **Step-Fixed (Semi-Fixed) Costs:** Expenditures that remain fixed over a narrow production bracket but jump abruptly to a higher plateau once capacity limits are breached (e.g., adding a second factory shift supervisor).
3. **Engineering Cost Estimation:** Bottom-up physical measurement of physical inputs required per unit of output based on industrial engineering time-and-motion blueprints.

## Quick Revision Box
- Costs are classified by function (manufacturing, admin, selling, distribution) and behavior (fixed, variable, mixed).
- Fixed costs stay constant in total but decrease per unit as volume expands.
- Variable costs increase linearly in total but remain constant per unit of output.
- Product costs attach to inventory on the Balance Sheet; period costs are expensed immediately.
- Cost Sheet sequence: Prime Cost $\to$ Works Cost $\to$ Cost of Production $\to$ COGS $\to$ Total Cost.
- Semi-variable costs follow the linear model $Y = a + bX$.
- High-Low Method slope: $b = \Delta \text{Cost} / \Delta \text{Activity}$; Fixed cost: $a = \text{Total Cost} - bX$.
- Least squares regression considers all data points to derive the mathematically optimal line of best fit.

## Exam-Style Questions
### Short questions
1. Define fixed cost and explain how it behaves on a per-unit basis as volume increases.
2. Define variable cost and give two examples from a manufacturing business.
3. Distinguish between product costs and period costs.
4. State the formula for Prime Cost and Works Cost.
5. What is a semi-variable cost? Give one practical example.
6. State the formula for computing variable cost per unit ($b$) under the High-Low method.

### 5-mark questions
1. Explain the classification of costs based on behavior. Graph total fixed, variable, and semi-variable costs, and discuss how unit costs react to production changes.
2. Differentiate between controllable and uncontrollable costs with relevant organizational examples.
3. The electricity cost of a manufacturing plant was NPR 160,000 for 5,000 machine hours and NPR 220,000 for 8,000 machine hours. Using the High-Low method, calculate variable cost per machine hour, total fixed cost, and estimate electricity cost at 7,000 machine hours.
4. Draw the complete structure of a manufacturing Cost Sheet, showing all accumulation stages from Prime Cost to Total Cost of Sales.

### 10-mark questions
1. Explain the various bases of cost classification in detail (by function, behavior, controllability, and period vs. product). Detail the importance of cost segregation for managerial planning, and contrast the Two-Point High-Low method with the Method of Least Squares regression.
2. A company provides the following cost and production data over five consecutive months:
   - Month 1: 2,000 units, Cost NPR 120,000
   - Month 2: 3,000 units, Cost NPR 150,000
   - Month 3: 4,000 units, Cost NPR 180,000
   - Month 4: 5,000 units, Cost NPR 220,000
   - Month 5: 6,000 units, Cost NPR 250,000
   Segregate the cost into fixed and variable components using: (a) The High-Low method, and (b) The Method of Least Squares regression. Compare the results and explain why regression is statistically superior.

## Model Answers
**Question: An enterprise records total factory maintenance costs of NPR 180,000 at 4,000 operating hours and NPR 260,000 at 8,000 operating hours. Using the High-Low method, find the variable maintenance cost per hour, the monthly fixed maintenance cost, and forecast total maintenance cost for an anticipated activity level of 6,500 hours. (5 marks)**

**Model Answer:**
Given data:
- High Point: Hours ($X_{\text{high}}$) = 8,000 hours; Cost ($Y_{\text{high}}$) = NPR 260,000
- Low Point: Hours ($X_{\text{low}}$) = 4,000 hours; Cost ($Y_{\text{low}}$) = NPR 180,000

Step 1: Compute variable maintenance cost per hour ($b$):
$$b = \frac{Y_{\text{high}} - Y_{\text{low}}}{X_{\text{high}} - X_{\text{low}}} = \frac{260,000 - 180,000}{8,000 - 4,000} = \frac{80,000}{4,000} = \text{NPR } 20.00 \text{ per hour}$$

Step 2: Compute fixed maintenance cost ($a$):
Using the high point:
$$a = Y_{\text{high}} - (b \times X_{\text{high}}) = 260,000 - (20.00 \times 8,000) = 260,000 - 160,000 = \text{NPR } 100,000$$
*(Verification using low point: $180,000 - [20.00 \times 4,000] = 180,000 - 80,000 = \text{NPR } 100,000$)*

Step 3: Forecast maintenance cost at 6,500 operating hours:
$$Y = a + bX = 100,000 + (20.00 \times 6,500) = 100,000 + 130,000 = \text{NPR } 230,000$$

Conclusion: The variable rate is NPR 20 per hour, monthly fixed cost is NPR 100,000, and projected maintenance cost at 6,500 hours is NPR 230,000.

**Question: Explain the complete theoretical classification of costs in manufacturing management. Detail the architecture of a production Cost Sheet, and show how semi-variable costs are segregated using the Method of Least Squares. (10 marks)**

**Model Answer:**
1. Theoretical Bases of Cost Classification:
In managerial accounting, cost classification establishes order out of complex expenditures:
- **By Function:** Identifies where resources are deployed: Manufacturing (factory fabrication), Administration (executive leadership), and Selling/Distribution (commercial marketing).
- **By Behavior:** Analyzes how costs react to volume fluctuations. Fixed costs stay constant in total but decline per unit; variable costs rise linearly in total but stay constant per unit; semi-variable costs contain both fixed and variable elements.
- **By Timing (Period vs. Product):** Product costs are capitalized into inventory (Balance Sheet) until sold; period costs are expensed immediately on the Income Statement.
- **By Controllability:** Isolates costs influenced by specific departmental managers (controllable) from corporate-wide overhead allocations (uncontrollable).

2. Cost Sheet Architecture:
The Cost Sheet records the sequential aggregation of production costs:
$$\text{Direct Materials Consumed} + \text{Direct Wages} + \text{Direct Expenses} = \mathbf{\text{Prime Cost}}$$
$$\text{Prime Cost} + \text{Factory Overheads} + \Delta \text{WIP} = \mathbf{\text{Works Cost}}$$
$$\text{Works Cost} + \text{Administrative Overheads} = \mathbf{\text{Cost of Production}}$$
$$\text{Cost of Production} + \Delta \text{Finished Goods} = \mathbf{\text{Cost of Goods Sold (COGS)}}$$
$$\text{COGS} + \text{Selling \& Distribution Overheads} = \mathbf{\text{Total Cost of Sales}}$$
$$\text{Total Cost of Sales} + \text{Profit Margin} = \mathbf{\text{Gross Sales Revenue}}$$

3. Cost Segregation via Least Squares Regression:
Semi-variable costs follow the linear model $Y = a + bX$.
The Method of Least Squares fits the unique line that minimizes the sum of squared errors across all historical periods ($n$).
- Slope parameter ($b$):
  $$b = \frac{n\sum XY - (\sum X)(\sum Y)}{n\sum X^2 - (\sum X)^2}$$
- Intercept parameter ($a$):
  $$a = \frac{\sum Y - b\sum X}{n} = \bar{Y} - b\bar{X}$$

4. Managerial Value:
By segregating costs accurately into $a$ and $b$, corporate management can construct flexible budgets, conduct break-even Cost-Volume-Profit (CVP) analysis, and evaluate marginal special orders scientifically.

## Common Mistakes to Avoid
- Believing fixed cost per unit stays constant; unit fixed cost decreases as production volume expands.
- In the High-Low method, picking the highest and lowest cost instead of the highest and lowest activity levels.
- Confusing works cost (prime cost + factory overhead) with total cost of production (works cost + administrative overhead).
- Treating office administration expenses as product costs; administration expenses are period costs in standard financial accounting.
- Failing to adjust for opening and closing work-in-progress (WIP) when calculating Works Cost.
