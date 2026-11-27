## Unit overview
Capital structure and leverage examine how a firm finances its overall operations and growth through different combinations of debt and equity, and how fixed operational and financing costs magnify business returns and risks. In this unit, we separate total corporate risk into business risk and financial risk. We define and calculate the Degree of Operating Leverage (DOL), Degree of Financial Leverage (DFL), and Degree of Combined Leverage (DCL). We master Cost-Volume-Profit (CVP) break-even analysis in units and revenue, and critically evaluate the landmark capital structure theories—from traditional Net Income and Net Operating Income approaches to the Modigliani-Miller theorems with and without corporate taxes.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Capital Structure** | The permanent mix of long-term financing representing debt, preferred stock, and common equity. |
| **Business Risk** | The underlying uncertainty inherent in firm operations and earnings before interest and taxes (EBIT), independent of debt. |
| **Financial Risk** | The additional volatility of net income and earnings per share (EPS) imposed on common shareholders due to fixed debt interest charges. |
| **Operating Leverage** | The extent to which a firm uses fixed operating costs in its production structure to magnify EBIT changes relative to sales changes. |
| **Financial Leverage** | The use of fixed financing cost securities (debt, debentures) to magnify EPS changes relative to EBIT changes. |
| **Degree of Combined Leverage (DCL)** | The total magnification factor of earnings per share resulting from a percentage change in top-line sales revenue. |
| **Break-Even Point (BEP)** | The operational sales level at which total revenues exactly equal total operating costs ($\text{EBIT} = 0$). |
| **Modigliani-Miller (MM) Theorem** | The proposition stating that under perfect capital markets, enterprise value is independent of capital structure. |

![The Leverage Framework in Corporate Finance](/notes-media/tu-financial-management/unit-05/fig-05-leverage-framework.svg)

## Business Risk and Operating Uncertainty
Business risk is the fundamental operational risk faced by a firm's common stockholders if the company had zero debt in its capital structure. It measures the potential variability and unpredictability of operating profits (EBIT):

**Key Determinants of Business Risk:**
1. **Demand Variability:** Firms with stable customer demand (e.g., electricity utilities, salt producers) face low business risk compared to luxury consumer goods or cyclical construction sectors.
2. **Sales Price Variability:** Firms with strong pricing power and brand monopolies face lower business risk than firms operating in price-volatile commodity markets.
3. **Input Cost Volatility:** Rapid fluctuations in raw material or labor costs elevate business risk unless costs can be passed directly to buyers.
4. **Product Obsolescence:** Fast-evolving technology sectors experience rapid inventory obsolescence and elevated business uncertainty.
5. **Operating Cost Structure:** High fixed operating costs relative to variable costs directly compound business risk through operating leverage.

## Financial Risk and Debt Obligations
Financial risk is the additional risk placed on common shareholders when the firm decides to finance a portion of its assets with debt or other fixed-cost securities:

**Key Characteristics of Financial Risk:**
- **Fixed Financial Obligations:** Debt carries contractually enforceable interest and principal repayments that must be paid regardless of whether the company earns an operating profit.
- **Amplified EPS Volatility:** During prosperous periods, earnings exceeding the low interest rate accrue entirely to equity holders, propelling EPS upward. During sales slumps, fixed interest charges consume operating profits, driving EPS into severe losses.
- **Bankruptcy and Distress Costs:** If operating profits fall below interest obligations, the firm defaults, facing liquidation, receiver fees, and loss of commercial reputation.

| Dimension | Business Risk | Financial Risk |
| :--- | :--- | :--- |
| **Origin** | Inherent in the nature of operations, markets, and cost structures | Arises entirely from discretionary management financing decisions |
| **Measurement** | Variance of Operating Income / EBIT | Variance of Net Income and Earnings Per Share (EPS) |
| **Determinants** | Fixed operating costs, sales demand, pricing power, competition | Debt-to-Equity ratio, interest rates, debenture coupon commitments |
| **Mitigation** | Flexible labor contracts, outsourcing, product diversification | Lowering debt ratios, issuing equity, restructuring debt maturities |

## Operating Leverage and Degree of Operating Leverage (DOL)
Operating leverage reflects the presence of fixed operating costs in a firm's revenue-cost structure. When fixed costs are high, any percentage change in sales volume produces a disproportionately larger percentage change in operating profit (EBIT).

**Degree of Operating Leverage (DOL) Formula:**
The sensitivity of EBIT to changes in sales is quantified by DOL:

$$\text{DOL} = \frac{\% \Delta \text{EBIT}}{\% \Delta \text{Sales}}$$

In terms of physical unit volume ($Q$), unit selling price ($P$), unit variable cost ($V$), and total fixed operating costs ($FC$):

$$\text{DOL}_Q = \frac{Q(P - V)}{Q(P - V) - FC} = \frac{\text{Sales} - \text{Total Variable Costs}}{\text{EBIT}} = \frac{\text{Contribution Margin}}{\text{EBIT}}$$

Where $\text{Contribution Margin } (CM) = \text{Sales} - \text{Variable Costs}$.

**Managerial Implications:**
- When sales approach the break-even volume, $\text{EBIT} \to 0$ and $\text{DOL} \to \infty$. Near break-even, small volume shifts produce massive swings in operating profitability.
- Highly automated factories with large depreciation charges have high fixed costs and high DOL, making them exceptionally profitable in booms but vulnerable during recessions.

## Financial Leverage and Degree of Financial Leverage (DFL)
Financial leverage measures the responsiveness of Earnings Per Share (EPS) to changes in Operating Profit (EBIT):

**Degree of Financial Leverage (DFL) Formula:**
$$\text{DFL} = \frac{\% \Delta \text{EPS}}{\% \Delta \text{EBIT}}$$

In algebraic rupee terms:

$$\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - I - \frac{PD}{1 - T}}$$

Where:
- $\text{EBIT}$ = Operating profit
- $I$ = Annual debt interest expense
- $PD$ = Preferred stock dividends
- $T$ = Corporate income tax rate

When there is no preferred stock ($PD = 0$):

$$\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - I} = \frac{\text{EBIT}}{\text{EBT}}$$

**Managerial Implications:**
- A DFL of $2.5$ means that a $10\%$ increase in operating profit will cause a $25\%$ surge in earnings per share.
- Conversely, a $10\%$ decline in operating profit will wipe out $25\%$ of shareholder EPS.

## Combined Leverage and Total Enterprise Risk (DCL)
Degree of Combined Leverage (DCL) measures the total combined risk of the firm, capturing the magnification of EPS resulting directly from top-line sales revenue shifts:

$$\text{DCL} = \frac{\% \Delta \text{EPS}}{\% \Delta \text{Sales}} = \text{DOL} \times \text{DFL}$$

Algebraically:

$$\text{DCL} = \frac{\text{Contribution Margin}}{\text{EBIT}} \times \frac{\text{EBIT}}{\text{EBIT} - I} = \frac{\text{Contribution Margin}}{\text{EBIT} - I} = \frac{Q(P - V)}{Q(P - V) - FC - I}$$

**Total Risk Management Trade-Off:**
If an enterprise already possesses high operating leverage (high DOL) due to massive automated capital equipment, management should deliberately maintain low financial leverage (low DFL) to keep overall corporate risk (DCL) within safe, manageable bounds.

![Break-Even Chart (Cost-Volume-Profit)](/notes-media/tu-financial-management/unit-05/fig-05-breakeven-chart.svg)

## Break-Even Analysis (BEP) and Cost-Volume-Profit
Break-Even Analysis determines the volume of production where total revenues equal total operating costs, resulting in zero EBIT:

$$\text{Total Revenue (TR)} = \text{Total Cost (TC)}$$

$$P \times Q = FC + (V \times Q)$$

Solving for break-even quantity ($Q_{BEP}$):

$$Q_{BEP} = \frac{FC}{P - V} = \frac{\text{Fixed Operating Costs}}{\text{Unit Contribution Margin}}$$

In rupee terms, Break-Even Sales Revenue ($S_{BEP}$):

$$S_{BEP} = \frac{FC}{\text{Contribution Margin Ratio}} = \frac{FC}{\frac{P - V}{P}} = \frac{FC}{1 - \frac{V}{P}}$$

**Cash Break-Even Point:**
Depreciation is a non-cash fixed cost. In acute liquidity crises, management calculates the Cash Break-Even Point to find the absolute minimum survival volume needed to prevent cash drainage:

$$Q_{\text{Cash BEP}} = \frac{FC - \text{Depreciation}}{P - V}$$

## Capital Structure Theories: Net Income, Net Operating Income, and Modigliani-Miller
Financial economists have debated whether debt financing creates real enterprise value or simply rearranges cash flows:

**1. Net Income (NI) Approach (David Durand):**
Argues that capital structure affects enterprise valuation. Because the cost of debt ($k_d$) is lower than the cost of equity ($k_e$) and remains constant up to moderate leverage, increasing debt in the capital structure continuously reduces WACC and increases total firm value ($V$).

**2. Net Operating Income (NOI) Approach (David Durand):**
Argues that capital structure is completely irrelevant to firm valuation. The overall cost of capital ($k_o$) and total firm value remain constant regardless of leverage, because as cheap debt is added, equity holders perceive higher financial risk and demand a proportionately higher return on equity ($k_e$), perfectly neutralizing the benefit of cheap debt.

**3. Modigliani-Miller (MM) Theorem Without Taxes (1958):**
Proves mathematically that under perfect capital markets (no taxes, no transaction costs, costless bankruptcy, and symmetric information), the market value of a firm is determined solely by its operating assets and earning power, not by how it is financed:

$$V_L = V_U$$

Where $V_L$ is the value of the levered firm and $V_U$ is the value of the unlevered firm. Arbitrage by individual investors restores equilibrium if values diverge.

**4. Modigliani-Miller (MM) Theorem With Corporate Taxes (1963):**
Recognizes that corporate tax laws permit interest payments to be deducted as an operating expense, whereas dividends are paid from after-tax earnings. This creates the **interest tax shield**:

$$\text{Annual Tax Shield} = \text{Debt} \times k_d \times T$$

$$\text{Present Value of Tax Shield} = \frac{\text{Debt} \times k_d \times T}{k_d} = \text{Debt} \times T$$

Hence, the value of the levered firm equals:

$$V_L = V_U + (\text{Debt} \times T)$$

Under MM with taxes, firm value increases monotonically with debt, suggesting a 100% debt structure—a conclusion moderated in reality by the Trade-off Theory, which balances tax shields against expected financial distress and bankruptcy costs.

**Comprehensive Worked Numerical Example:**
> **Example:** Pokhara Bottlers Ltd. manufactures mineral water bottles sold at NPR 50 per unit. Variable operating costs are NPR 30 per unit, and annual fixed operating costs are NPR 4,000,000. The company has NPR 10,000,000 of $10\%$ debentures outstanding (annual interest $I = \text{NPR } 1,000,000$). The company expects to sell 300,000 bottles this year.
> 
> Let us calculate BEP, DOL, DFL, and DCL at 300,000 units:
> 
> **Step 1: Compute Break-Even Point:**
> 
> $$Q_{BEP} = \frac{4,000,000}{50 - 30} = \frac{4,000,000}{20} = 200,000 \text{ bottles}$$
> 
> $$S_{BEP} = 200,000 \times 50 = \text{NPR } 10,000,000$$
> 
> **Step 2: Operating Profit (EBIT) at 300,000 units:**
> - Sales: $300,000 \times 50 = \text{NPR } 15,000,000$
> - Variable Costs: $300,000 \times 30 = \text{NPR } 9,000,000$
> - Contribution Margin ($CM$): $15,000,000 - 9,000,000 = \text{NPR } 6,000,000$
> - Less Fixed Costs: $\text{NPR } 4,000,000$
> - Operating Profit ($\text{EBIT}$): $\text{NPR } 2,000,000$
> 
> **Step 3: Degree of Operating Leverage (DOL):**
> 
> $$\text{DOL} = \frac{CM}{\text{EBIT}} = \frac{6,000,000}{2,000,000} = 3.00$$
> 
> A $10\%$ rise in bottle sales will increase operating profit by $30\%$.
> 
> **Step 4: Degree of Financial Leverage (DFL):**
> - Interest ($I$): $\text{NPR } 1,000,000$
> - $\text{EBT} = \text{EBIT} - I = 2,000,000 - 1,000,000 = \text{NPR } 1,000,000$
> 
> $$\text{DFL} = \frac{\text{EBIT}}{\text{EBT}} = \frac{2,000,000}{1,000,000} = 2.00$$
> 
> **Step 5: Degree of Combined Leverage (DCL):**
> 
> $$\text{DCL} = \text{DOL} \times \text{DFL} = 3.00 \times 2.00 = 6.00$$
> 
> Directly: $\text{DCL} = \frac{CM}{\text{EBT}} = \frac{6,000,000}{1,000,000} = 6.00$.
> A $10\%$ increase in sales revenue will propel shareholder EPS by $60\%$, demonstrating massive total leverage.

> **Mnemonic:** Remember the capital structure theories with **N-N-M**: **N**et Income (Durant), **N**et Operating Income (Durant), **M**odigliani-Miller.

## Beyond the Syllabus
1. **Trade-off Theory of Capital Structure:** The optimal debt level balances the marginal tax shield of debt against the marginal present value of financial distress and bankruptcy costs.
2. **Pecking Order Theory (Myers and Majluf):** Due to asymmetric information, firms prioritize financing internally from retained earnings first, issuing debt second, and issuing equity only as a last resort.
3. **EBIT-EPS Indifference Point:** The exact operating profit level where two alternative financing plans (e.g., all-equity vs debt-equity) yield identical earnings per share.

## Quick Revision Box
1. Business risk is operating profit variability independent of financing choice.
2. Financial risk is the additional volatility of EPS caused by contractual debt interest.
3. Operating leverage arises from fixed operating costs, measured as $\text{DOL} = \frac{\text{Contribution Margin}}{\text{EBIT}}$.
4. Financial leverage arises from fixed debt costs, measured as $\text{DFL} = \frac{\text{EBIT}}{\text{EBT}}$.
5. Combined leverage represents total risk: $\text{DCL} = \text{DOL} \times \text{DFL} = \frac{\text{Contribution Margin}}{\text{EBT}}$.
6. The break-even quantity is $Q_{BEP} = \frac{FC}{P - V}$.
7. The Net Income approach claims leverage lowers WACC and increases firm value.
8. The Net Operating Income approach claims leverage does not change WACC or firm value.
9. Modigliani-Miller without taxes proves firm value is independent of capital structure.
10. Modigliani-Miller with taxes proves that interest tax shields increase firm value: $V_L = V_U + (\text{Debt} \times T)$.

## Exam-Style Questions
### Short questions
1. Differentiate between business risk and financial risk.
2. Define operating leverage and state the formula for DOL.
3. What is the Degree of Financial Leverage (DFL)?
4. State the formula for the Degree of Combined Leverage (DCL).
5. What is the break-even point in units and sales rupees?
6. What is an interest tax shield?

### 5-mark questions
1. Explain the relationship between DOL, DFL, and DCL with an illustrative example.
2. Describe the Cost-Volume-Profit break-even chart and explain how changes in fixed costs affect the break-even point.
3. A firm sells 50,000 units at NPR 100 each. Variable cost is NPR 60 per unit, fixed costs are NPR 1,200,000, and interest is NPR 300,000. Calculate DOL, DFL, and DCL.
4. Contrast the Net Income (NI) approach with the Net Operating Income (NOI) approach to capital structure.

### 10-mark questions
1. "The choice of capital structure is a critical strategic decision that balances tax shields against financial distress costs." Critically evaluate this statement. Discuss the Modigliani-Miller theorems both with and without corporate taxes. How does the Trade-off Theory resolve the unrealistic implication of 100% debt financing?
2. Define operating and financial leverage. Using a comprehensive numerical example, calculate the Degree of Operating Leverage (DOL), Degree of Financial Leverage (DFL), and Degree of Combined Leverage (DCL). Demonstrate the exact percentage impact on EBIT and EPS when sales fluctuate by $15\%$.

## Model Answers
**Model Answer 1 (Short Question): Differentiate between business risk and financial risk.**
Business risk refers to the inherent operating uncertainty regarding a firm's future sales demand, product pricing, and operating profits (EBIT), which exists even if the firm operates with zero debt. In contrast, financial risk is the extra variability and bankruptcy hazard imposed specifically on common shareholders because management chooses to employ fixed-charge debt in its capital structure. While business risk is determined by market competition and cost structures, financial risk is determined entirely by managerial financing decisions.

**Model Answer 2 (5-mark Question): Numerical Calculation of Leverage**
Given parameters:
- Sales: $50,000 \times 100 = \text{NPR } 5,000,000$
- Variable Costs: $50,000 \times 60 = \text{NPR } 3,000,000$
- Contribution Margin ($CM$): $5,000,000 - 3,000,000 = \text{NPR } 2,000,000$
- Fixed Costs ($FC$): NPR 1,200,000
- Operating Profit ($\text{EBIT}$): $2,000,000 - 1,200,000 = \text{NPR } 800,000$
- Interest ($I$): NPR 300,000
- $\text{EBT} = 800,000 - 300,000 = \text{NPR } 500,000$

Step 1: Compute Degree of Operating Leverage (DOL):
$$\text{DOL} = \frac{CM}{\text{EBIT}} = \frac{2,000,000}{800,000} = 2.50$$

Step 2: Compute Degree of Financial Leverage (DFL):
$$\text{DFL} = \frac{\text{EBIT}}{\text{EBT}} = \frac{800,000}{500,000} = 1.60$$

Step 3: Compute Degree of Combined Leverage (DCL):
$$\text{DCL} = \text{DOL} \times \text{DFL} = 2.50 \times 1.60 = 4.00$$
(Directly: $\text{DCL} = \frac{CM}{\text{EBT}} = \frac{2,000,000}{500,000} = 4.00$).

Interpretation: A $10\%$ increase in sales will increase operating profit by $25\%$ ($\text{DOL} \times 10\%$), and will magnify net earnings by $40\%$ ($\text{DCL} \times 10\%$).

**Model Answer 3 (10-mark Question): Modigliani-Miller Propositions and the Trade-off Theory**
Capital structure theory investigates whether an optimal blend of debt and equity exists that minimizes the cost of capital and maximizes enterprise value.

**1. Modigliani-Miller Proposition I Without Taxes (1958):**
MM proved that in perfect capital markets without taxes or transaction costs, the value of a firm is determined solely by its real productive assets, not by its capital structure mix:

$$V_L = V_U$$

If a levered firm traded at a higher value than an identical unlevered firm, rational investors would sell shares in the overvalued levered firm and replicate the leverage in their personal portfolios (homemade leverage through personal borrowing). This arbitrage process forces market values back to equality, rendering capital structure completely irrelevant.

**2. Modigliani-Miller Proposition I With Corporate Taxes (1963):**
Under real tax codes, interest paid on corporate debt is a tax-deductible expense, whereas dividends paid to equity holders are not. This tax asymmetry creates a valuable **Interest Tax Shield**:

$$\text{Annual Tax Savings} = \text{Debt} \times k_d \times T$$

$$\text{PV of Tax Shield} = \frac{\text{Debt} \times k_d \times T}{k_d} = \text{Debt} \times T$$

Therefore, the value of the levered firm becomes:

$$V_L = V_U + (\text{Debt} \times T)$$

This implies that to maximize corporate value, a firm should finance its operations almost entirely ($100\%$) with debt.

**3. The Trade-Off Theory Resolution:**
In practice, firms do not adopt 100% debt because high debt creates **Financial Distress Costs** (bankruptcy legal fees, supplier credit refusal, lost customer trust, and executive distraction). The Trade-off Theory reconciles MM theory with reality:

$$V_L = V_U + (\text{Debt} \times T) - \text{PV of Financial Distress Costs}$$

At low debt levels, the tax shield benefits dominate and enterprise value rises. As debt escalates, the probability of default surges, causing expected bankruptcy costs to outweigh the tax benefits. The **Optimal Capital Structure** occurs at the exact peak where the marginal tax benefit of additional debt equals the marginal present value of financial distress costs.

## Common Mistakes to Avoid
- Stating that DOL measures financial risk; DOL measures operating leverage and business risk.
- Using total costs instead of fixed costs in the break-even formula.
- Forgetting to deduct preferred dividends adjusted for taxes: $\frac{PD}{1 - T}$ when calculating DFL.
- Believing that MM without taxes recommends 100% debt; MM with taxes showed 100% debt theoretically, but MM without taxes proved total irrelevance ($V_L = V_U$).
- Multiplying percentages instead of degrees when computing DCL ($\text{DCL} = \text{DOL} \times \text{DFL}$).
