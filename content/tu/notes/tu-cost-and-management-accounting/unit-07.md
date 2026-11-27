## Unit overview
Profit planning and Cost-Volume-Profit (CVP) analysis represent the analytical core of managerial decision-making, exploring the interrelationships between selling prices, sales volume, production costs, and net corporate profitability. A central controversy in cost accounting revolves around the treatment of fixed factory overhead: whether it should be capitalized into product inventory under full absorption costing or expensed immediately as a period cost under variable (direct) costing. This unit compares absorption costing with variable costing and explains the mathematical reconciliation of differing net profit figures. Furthermore, it formulates the mechanics of CVP analysis, calculates the Contribution Margin and Profit-Volume (P/V) ratio, evaluates break-even points under single and multiple product situations, and analyzes the Margin of Safety.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Absorption Costing | A costing method that treats all manufacturing costs (variable and fixed) as product inventoriable costs. |
| Variable Costing | A costing method that treats only variable manufacturing costs as product costs, expensing fixed overheads in full. |
| Contribution Margin (CM) | The excess of sales revenue over all variable production and operating expenses ($S - V$). |
| Profit-Volume (P/V) Ratio | The percentage ratio of contribution margin to sales revenue ($[CM / \text{Sales}] \times 100$). |
| Break-Even Point (BEP) | The level of sales volume at which total revenues exactly equal total costs, resulting in zero profit and zero loss. |
| Margin of Safety (MOS) | The excess of actual or budgeted sales over the break-even sales volume ($S_{\text{actual}} - S_{\text{BEP}}$). |
| Fixed Factory Overhead | Manufacturing facility expenses (rent, supervisor salaries, depreciation) that remain constant regardless of output. |
| Profit Reconciliation | The mathematical explanation reconciling net profit differences between absorption and variable costing based on inventory changes. |

## Variable Costing versus Absorption Costing
The fundamental conceptual division between **Absorption Costing** (Full Costing) and **Variable Costing** (Marginal Costing) centers on the treatment of Fixed Factory Overhead:

![Absorption Costing vs. Variable Costing Architecture](/notes-media/tu-cost-and-management-accounting/unit-07/fig-01-absorption-vs-variable.svg)

| Cost Element | Absorption Costing (External GAAP / NFRS) | Variable Costing (Internal Managerial) |
| :--- | :--- | :--- |
| **Direct Materials & Direct Labour** | Product Cost (Capitalized in Inventory) | Product Cost (Capitalized in Inventory) |
| **Variable Factory Overhead** | Product Cost (Capitalized in Inventory) | Product Cost (Capitalized in Inventory) |
| **Fixed Factory Overhead** | **Product Cost** (Attached to unit via POHR) | **Period Cost** (Expensed 100% on Income Stmt) |
| **Selling & Administration Expenses** | Period Cost (Expensed immediately) | Period Cost (Expensed immediately) |
| **Inventory Valuation** | Higher value (Includes fixed overhead) | Lower value (Excludes fixed overhead) |
| **Income Statement Format** | Traditional Gross Profit format | Contribution Margin format |

> **Remember:** Variable costing cannot be manipulated by building up unsold inventory in warehouses because all fixed factory costs are charged against the current period's profit.

## Reconciliation of Profit Under Variable and Absorption Costing
When production and sales volumes differ, net profits under the two methods diverge because fixed overhead is either trapped inside ending inventory or released from beginning inventory:

**The Core Inventory Relationships:**
1. **When Production = Sales ($\Delta \text{Inventory} = 0$):**
   $$\text{Absorption Profit} = \text{Variable Profit}$$
   All fixed overhead incurred during the period is matched against current sales in both methods.
2. **When Production > Sales (Inventory Expands, $\text{Closing} > \text{Opening}$):**
   $$\text{Absorption Profit} > \text{Variable Profit}$$
   A portion of fixed factory overhead is deferred to future periods inside ending inventory on the Balance Sheet under absorption costing.
3. **When Production < Sales (Inventory Contracts, $\text{Closing} < \text{Opening}$):**
   $$\text{Absorption Profit} < \text{Variable Profit}$$
   Prior period fixed overhead trapped in beginning inventory is released into current COGS under absorption costing.

**Reconciliation Formula:**
$$\text{Absorption Net Profit} = \text{Variable Net Profit} + (\text{Closing Inventory Units} - \text{Opening Inventory Units}) \times \text{Fixed Overhead Rate per Unit}$$

$$\text{Difference in Profit} = (\text{Closing Inventory} - \text{Opening Inventory}) \times \text{Fixed Overhead Rate}$$

> **Mnemonic:** Remember profit behavior using **P-S-A-V**: When **P**roduction > **S**ales $\implies$ **A**bsorption profit is higher; when Sales > Production $\implies$ **V**ariable profit is higher.

## Cost-Volume-Profit (CVP) Analysis and Contribution Margin
Cost-Volume-Profit (CVP) analysis investigates how changes in variable costs, fixed costs, selling price, and sales volume interact to dictate operating income.

**1. Contribution Margin (CM):**
The financial engine of the business; the amount remaining from sales revenue to cover fixed costs and generate net profit:
- Total Contribution:
  $$CM = \text{Sales Revenue } (S) - \text{Total Variable Costs } (V)$$
- Unit Contribution Margin ($CM_u$):
  $$CM_u = P - V_u$$
  *(Where $P$ is selling price per unit and $V_u$ is variable cost per unit)*

**2. Profit-Volume (P/V) Ratio (Contribution Margin Ratio):**
Expresses contribution margin as a percentage of sales revenue:

$$P/V \text{ Ratio} = \frac{CM}{\text{Sales}} = \frac{P - V_u}{P} = \frac{\Delta \text{Profit}}{\Delta \text{Sales}}$$

The P/V ratio indicates how much contribution margin is generated by each additional rupee of sales.

## Break-Even Analysis Under Multiple Situations and Margin of Safety
The **Break-Even Point (BEP)** is the operating volume where total sales revenue equals total costs ($TR = TC$), resulting in zero net profit.

![Cost-Volume-Profit (CVP) and Break-Even Chart](/notes-media/tu-cost-and-management-accounting/unit-07/fig-02-cvp-breakeven-chart.svg)

**1. Basic Break-Even Formulas**
- In Units:
  $$BEP_{\text{units}} = \frac{\text{Total Fixed Costs } (FC)}{P - V_u} = \frac{FC}{CM_u}$$
- In Monetary Value (NPR):
  $$BEP_{\text{NPR}} = \frac{\text{Total Fixed Costs } (FC)}{P/V \text{ Ratio}} = BEP_{\text{units}} \times P$$

**2. Target Profit Analysis**
To find required sales volume to earn a desired target profit:
- Before Tax:
  $$\text{Required Sales (units)} = \frac{FC + \text{Target Profit}}{CM_u}$$
- After Tax (where $T$ is tax rate):
  $$	ext{Required Sales (units)} = \frac{FC + \left[\frac{	ext{Target Profit After Tax}}{1 - T}
ight]}{CM_u}$$

**3. Margin of Safety (MOS)**
The safety cushion between actual/budgeted sales and the break-even threshold:
$$\text{MOS (units)} = \text{Actual Sales Units} - BEP_{\text{units}}$$
$$\text{MOS (NPR)} = \text{Actual Sales NPR} - BEP_{\text{NPR}} = \frac{\text{Net Operating Profit}}{P/V \text{ Ratio}}$$
$$\text{MOS Ratio} = \frac{\text{MOS}}{\text{Actual Sales}} \times 100\%$$

**Worked Example: Comprehensive CVP Analysis**
> **Example:** A shoe manufacturer in Kathmandu sells sports shoes at NPR 1,200 per pair ($P = 1,200$). Variable cost is NPR 720 per pair ($V = 720$), and annual fixed costs are NPR 2,400,000 ($FC = 2,400,000$). Current sales are 8,000 pairs.
>
> **Step-by-step calculation:**
> 1. Calculate Unit Contribution Margin and P/V Ratio:
>    $$CM_u = 1,200 - 720 = \text{NPR } 480 \text{ per pair}$$
>    $$P/V \text{ Ratio} = \frac{480}{1,200} = 0.40 = 40.0\%$$
> 2. Calculate Break-Even Point (BEP):
>    $$BEP_{\text{units}} = \frac{2,400,000}{480} = 5,000 \text{ pairs}$$
>    $$BEP_{\text{NPR}} = 5,000 \times 1,200 = \text{NPR } 6,000,000$$
> 3. Calculate Margin of Safety (MOS) at 8,000 pairs:
>    $$\text{Actual Sales} = 8,000 \times 1,200 = \text{NPR } 9,600,000$$
>    $$\text{MOS (units)} = 8,000 - 5,000 = 3,000 \text{ pairs}$$
>    $$\text{MOS (NPR)} = 9,600,000 - 6,000,000 = \text{NPR } 3,600,000$$
>    $$\text{MOS Ratio} = \frac{3,600,000}{9,600,000} = 37.5\%$$
> 4. Required Sales to Earn Target Profit of NPR 960,000 After Tax (Tax = 25%):
>    $$\text{Target Before-Tax Profit} = \frac{960,000}{1 - 0.25} = \frac{960,000}{0.75} = \text{NPR } 1,280,000$$
>    $$\text{Required Units} = \frac{2,400,000 + 1,280,000}{480} = \frac{3,680,000}{480} = 7,666.67 \approx 7,667 \text{ pairs}$$

## Beyond the Syllabus
1. **Operating Leverage (Degree of Operating Leverage - DOL):** Sensitivity metric measuring percentage change in EBIT resulting from a 1% change in sales volume: $DOL = CM / EBIT$.
2. **Multi-Product Sales Mix Break-Even:** Calculating composite BEP for multiproduct firms using weighted average contribution margin: $WACM = \sum (CM_i \times \text{Weight}_i)$.
3. **Cash Break-Even Point:** Eliminates non-cash expenses (depreciation) from fixed costs: $\text{Cash BEP} = (\text{Fixed Cost} - \text{Depreciation}) / CM_u$.

## Quick Revision Box
- Absorption costing treats fixed factory overhead as a product cost; variable costing treats it as a period expense.
- When Production > Sales, absorption profit exceeds variable profit due to deferred fixed overhead.
- Reconciliation formula: $\text{Absorption Profit} = \text{Variable Profit} + (\Delta \text{Inventory} \times \text{Fixed Overhead Rate})$.
- Contribution Margin = $\text{Sales} - \text{Variable Costs}$; $P/V \text{ Ratio} = CM / \text{Sales}$.
- Break-Even Point: $BEP_{\text{units}} = FC / CM_u$; $BEP_{\text{NPR}} = FC / (P/V \text{ Ratio})$.
- Margin of Safety (MOS) = $\text{Actual Sales} - \text{Break-Even Sales}$.
- Target sales with tax: $\text{Units} = [FC + \text{Target Profit} / (1 - T)] / CM_u$.
- Variable costing is superior for internal management; absorption costing is required for external GAAP.

## Exam-Style Questions
### Short questions
1. Distinguish between Absorption Costing and Variable Costing.
2. What is Contribution Margin and why is it important in profit planning?
3. State the formula for the Profit-Volume (P/V) ratio.
4. Define Break-Even Point (BEP).
5. What is the Margin of Safety (MOS)?
6. Under what production and sales condition is variable costing profit higher than absorption profit?

### 5-mark questions
1. A company manufactures a single product with selling price NPR 250, variable cost NPR 150, and fixed costs NPR 500,000. Calculate: (a) P/V Ratio, (b) Break-Even Point in units and NPR, and (c) Margin of Safety if current sales are 7,000 units.
2. Explain the reasons why net profit reported under Absorption Costing differs from net profit under Variable Costing.
3. Formulate the profit reconciliation equation between Absorption and Variable Costing, and illustrate with a numerical example where closing inventory exceeds opening inventory.
4. A firm wishes to earn a profit after tax of NPR 300,000. Fixed costs are NPR 400,000, P/V ratio is $40\%$, and corporate tax rate is $25\%$. Calculate the required sales in rupees.

### 10-mark questions
1. Explain the complete theoretical concepts of Absorption Costing and Variable Costing. Prepare comparative Income Statement pro-formas under both methods, and prove why variable costing prevents artificial profit inflation through excess inventory accumulation.
2. What is Cost-Volume-Profit (CVP) analysis? State the core assumptions of CVP. Given selling price NPR 50, variable cost NPR 30, and fixed overhead NPR 200,000:
   - Calculate BEP in units and sales rupees.
   - Calculate MOS if actual sales are 15,000 units.
   - If selling price drops by $10\%$ and fixed cost rises by NPR 20,000, compute the new BEP.

## Model Answers
**Question: A business firm manufactures a product selling for NPR 400 per unit. Variable manufacturing cost is NPR 240 per unit, and annual fixed costs total NPR 800,000. Compute: (a) Unit Contribution Margin and P/V Ratio, (b) Break-even point in units and rupees, and (c) Sales in rupees required to earn a net profit of NPR 200,000. (5 marks)**

**Model Answer:**
Given data:
- Selling price ($P$) = NPR 400
- Variable cost ($V$) = NPR 240
- Fixed cost ($FC$) = NPR 800,000

Step 1: Compute Unit Contribution Margin ($CM_u$) and P/V Ratio:
$$CM_u = P - V = 400 - 240 = \text{NPR } 160.00 \text{ per unit}$$
$$P/V \text{ Ratio} = \frac{CM_u}{P} = \frac{160}{400} = 0.40 = 40.0\%$$

Step 2: Compute Break-Even Point (BEP):
$$BEP_{\text{units}} = \frac{FC}{CM_u} = \frac{800,000}{160} = 5,000 \text{ units}$$
$$BEP_{\text{NPR}} = 5,000 \times 400 = \text{NPR } 2,000,000$$
*(Or $800,000 / 0.40 = \text{NPR } 2,000,000$)*

Step 3: Compute Sales to Earn Target Profit of NPR 200,000:
$$\text{Required Sales (NPR)} = \frac{FC + \text{Target Profit}}{P/V \text{ Ratio}} = \frac{800,000 + 200,000}{0.40} = \frac{1,000,000}{0.40} = \text{NPR } 2,500,000$$

Conclusion: The BEP is 5,000 units (NPR 2,000,000), and generating NPR 2,500,000 in sales yields the target NPR 200,000 profit.

**Question: Explain the complete theoretical architecture of profit planning and CVP analysis. Detail the differences between Absorption Costing and Variable Costing, and explain the mathematical reconciliation of net profit between the two methodologies. (10 marks)**

**Model Answer:**
1. Theoretical Foundations of Profit Planning and CVP:
Cost-Volume-Profit analysis models the financial relationships between pricing, cost structures, and operational sales volume. It assumes:
- Costs can be cleanly segregated into linear fixed and variable elements.
- Selling price per unit remains constant across all volumes.
- Production volume equals sales volume (or inventory levels remain constant).

2. Absorption Costing vs. Variable Costing:
- **Absorption Costing:** Capitalizes fixed factory overhead into inventory. Required by external financial reporting standards (GAAP/NFRS).
  - *Weakness:* Encourages management to overproduce goods to defer fixed costs into ending inventory, artificially inflating reported net income.
- **Variable Costing:** Charges fixed factory overhead immediately to current period expenses.
  - *Managerial Strength:* Profit fluctuates strictly with sales demand rather than factory production. It enables reliable CVP analysis and pricing decisions.

3. Mathematical Profit Reconciliation:
When inventory levels change between opening and closing dates, reported profits diverge:
- Let $\Delta \text{Inventory} = \text{Closing Stock Units} - \text{Opening Stock Units}$.
- Let $FOAR$ = Fixed Overhead Absorption Rate per unit.
- Then:
  $$\text{Absorption Profit} - \text{Variable Profit} = (\text{Closing Inventory} - \text{Opening Inventory}) \times FOAR$$

4. The Three Scenarios:
- **Production = Sales:** Closing stock equals opening stock; both methods report the identical profit.
- **Production > Sales:** Closing stock exceeds opening stock; Absorption profit is higher because fixed overhead is trapped on the Balance Sheet.
- **Production < Sales:** Opening stock exceeds closing stock; Variable profit is higher because previous period fixed overhead is released into current absorption COGS.

## Common Mistakes to Avoid
- Confusing Contribution Margin ($S - V$) with Gross Profit ($S - \text{COGS}$).
- In target profit calculations, forgetting to adjust for corporate taxes when target profit is specified after tax.
- Assuming absorption costing is used for internal decision-making; variable costing is preferred for managerial decisions.
- Subtracting fixed costs when calculating the P/V ratio; P/V ratio is strictly $CM / \text{Sales}$.
- Misinterpreting Margin of Safety; high MOS indicates low operational risk and high resistance to sales downturns.
