## Unit overview
The Cost of Capital represents the overall hurdle rate an enterprise must earn on its operational capital investments to satisfy the return expectations of its diverse capital providers. In corporate finance, calculating the Weighted Average Cost of Capital (WACC) is critical for capital budgeting project acceptance, corporate enterprise valuation, and capital structure optimization. This unit evaluates the component costs of long-term capital sources: after-tax debt, preferred stock, internally generated retained earnings, and newly issued common stock with underwriting flotation costs. It develops the complete WACC equation and analyzes internal and external factors influencing capital costs alongside the Marginal Cost of Capital (MCC) schedule.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Cost of Capital | The minimum required rate of return an enterprise must earn on existing assets to maintain market firm value. |
| Capital Component | One of the specific long-term financing sources utilized by a firm (debt, preferred stock, common equity). |
| After-Tax Cost of Debt | The relevant cost of new debt financing adjusted for the corporate income tax shield ($r_d[1 - T]$). |
| Cost of Retained Earnings ($r_s$) | The opportunity cost of return demanded by common shareholders on internal funds reinvested in the firm. |
| Flotation Cost ($F$) | The percentage issuance fee paid to investment bankers, legal underwriters, and auditors when issuing new securities. |
| WACC | The weighted average of the individual component costs of debt, preferred stock, and common equity. |
| Target Capital Structure | The planned optimal percentage mix of debt, preferred stock, and common equity that minimizes WACC. |
| Marginal Cost of Capital (MCC) | The weighted average cost of raising each additional rupee of newly raised capital. |

## Component Cost of Debt
The component cost of debt ($r_{dT}$) is the after-tax interest rate the firm pays on new debt financing. Because interest payments are an allowable tax-deductible expense under Nepalese corporate tax law, the government effectively subsidizes corporate borrowing:

![Weighted Average Cost of Capital (WACC) Architecture](/notes-media/tu-fundamentals-of-finance/unit-08/fig-01-wacc-capital-pie.svg)

$$r_{dT} = r_d(1 - T)$$

Where:
- $r_d$ = Before-tax cost of debt (Yield to Maturity on new bond issues or bank loan interest rate)
- $T$ = Marginal corporate tax rate (standardly 25% for general companies and 30% for commercial banks in Nepal)
- $(1 - T)$ = Tax adjustment factor

If flotation costs are incurred on bond issuance, the net proceeds ($NP$) per bond are used to solve for the before-tax yield $r_d$.

> **Example:** A commercial company in Kathmandu issues a new 5-year debenture at par with an annual coupon rate of $10\%$ ($r_d = 10\%$). The corporate income tax rate is $25\%$.
> $$r_{dT} = 10\% \times (1 - 0.25) = 10\% \times 0.75 = 7.50\%$$
> Even though the bank receives $10\%$, the firm's true economic cost is only $7.50\%$.

## Component Cost of Preferred Stock
Preferred stock dividends are paid out of net income *after* corporate income taxes have already been calculated. Consequently, preferred dividends provide zero tax shield benefits.

The component cost of preferred stock ($r_p$) is calculated as:

$$r_p = \frac{D_p}{P_n} = \frac{D_p}{P_0(1 - F)}$$

Where:
- $D_p$ = Fixed annual preferred dividend per share
- $P_n$ = Net proceeds per share received from the preferred stock issuance
- $P_0$ = Gross market price or par value per share
- $F$ = Percentage flotation cost

> **Example:** A firm issues NPR 100 par value preferred stock paying an $8.5\%$ dividend ($D_p = \text{NPR } 8.50$). Underwriting flotation fees are $4\%$ ($F = 0.04$).
> $$P_n = 100 \times (1 - 0.04) = \text{NPR } 96.00$$
> $$r_p = \frac{8.50}{96.00} = 0.08854 = 8.85\%$$

## Cost of Retained Earnings and CAPM
Retained earnings represent internal equity capital generated from operating profits that management chooses to reinvest rather than distribute as cash dividends. Retained earnings are *not free capital*; they carry an opportunity cost equal to the rate of return shareholders could have earned on alternative investments of comparable risk.

Three primary analytical methodologies are utilized to estimate the cost of retained earnings ($r_s$):

**1. Capital Asset Pricing Model (CAPM) Approach**
$$r_s = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RPM)b_i$$

Where:
- $r_{RF}$ = Nominal risk-free rate (yield on Nepal government Treasury securities)
- $r_M$ = Expected return on the overall market portfolio (e.g., NEPSE Index)
- $RPM = r_M - r_{RF}$ = Market Risk Premium
- $b_i$ = Stock's beta coefficient, measuring systematic non-diversifiable market risk

**2. Discounted Cash Flow (DCF) / Dividend-Yield-Plus-Growth Approach**
Based on the Gordon Constant Growth model:

$$r_s = \frac{D_1}{P_0} + g$$

**3. Bond-Yield-Plus-Risk-Premium Approach**
$$r_s = \text{Before-Tax Cost of Debt } (r_d) + \text{Judgemental Equity Risk Premium } (3\%–5\%)$$

> **Mnemonic:** Remember the three methods to estimate internal equity cost using **CDB**: **C**APM, **D**CF (Gordon), and **B**ond yield plus risk premium.

## Cost of New Common Stock and Flotation Costs
When a corporation exhausts its internal retained earnings and must issue brand new common shares to the public (e.g., via FPO or rights issue), it incurs investment banking fees, legal drafting costs, and registration charges termed **flotation costs** ($F$).

The cost of external new equity ($r_e$) is higher than retained earnings ($r_s$) because the firm receives net proceeds ($P_0[1 - F]$) rather than full gross market price:

$$r_e = \frac{D_1}{P_0(1 - F)} + g$$

Where:
- $r_e$ = Cost of new external common stock
- $F$ = Percentage flotation cost ($0 < F < 1$)

**Flotation Cost Cost Comparison**
| Equity Source | Net Capital Received per Share | Mathematical Formula | Comparative Cost |
| :--- | :--- | :--- | :--- |
| **Retained Earnings ($r_s$)** | Full Market Price ($P_0$) | $r_s = \frac{D_1}{P_0} + g$ | Lower cost (Zero issuance fees) |
| **New Common Stock ($r_e$)** | Net Proceeds ($P_0[1 - F]$) | $r_e = \frac{D_1}{P_0(1 - F)} + g$ | Higher cost (Reduced net capital) |

> **Example:** A firm's stock sells at $P_0 = \text{NPR } 400$. Next year's dividend is $D_1 = \text{NPR } 20$, and constant growth is $g = 6\%$. Issuing new stock incurs an $8\%$ flotation cost ($F = 0.08$).
> 1. Cost of Retained Earnings ($r_s$):
>    $$r_s = \frac{20}{400} + 0.06 = 0.05 + 0.06 = 11.00\%$$
> 2. Cost of New Equity ($r_e$):
>    $$r_e = \frac{20}{400(1 - 0.08)} + 0.06 = \frac{20}{368} + 0.06 = 0.05435 + 0.06 = 11.44\%$$

## Weighted Average Cost of Capital (WACC)
A firm raises capital simultaneously from debt, preferred stock, and common equity in proportions defined by its **Target Capital Structure**.

The overall Weighted Average Cost of Capital (WACC) is calculated as:

$$WACC = w_d r_d(1 - T) + w_p r_p + w_c r_s$$

Where:
- $w_d$ = Target weight of debt in capital structure
- $w_p$ = Target weight of preferred stock
- $w_c$ = Target weight of common equity
- $w_d + w_p + w_c = 1.0$ (or $100\%$)

If new common equity must be issued, $r_e$ replaces $r_s$ in the equation.

**Worked Example: Comprehensive WACC Calculation**
> **Example:** Butwal Power Company has established the following target capital structure:
> - Debt: $30\%$ ($w_d = 0.30$), Before-tax cost $r_d = 10\%$
> - Preferred Stock: $10\%$ ($w_p = 0.10$), Cost $r_p = 9\%$
> - Common Equity: $60\%$ ($w_c = 0.60$), Cost $r_s = 14\%$
> - Corporate Income Tax Rate ($T$) = $25\%$
>
> **Step-by-step calculation:**
> 1. Calculate after-tax cost of debt:
>    $$r_{dT} = r_d(1 - T) = 10\% \times (1 - 0.25) = 7.50\%$$
> 2. Calculate individual weighted components:
>    - Debt: $0.30 \times 7.50\% = 2.25\%$
>    - Preferred Stock: $0.10 \times 9.00\% = 0.90\%$
>    - Common Equity: $0.60 \times 14.00\% = 8.40\%$
> 3. Sum component costs to obtain WACC:
>    $$WACC = 2.25\% + 0.90\% + 8.40\% = 11.55\%$$
> The firm's composite hurdle rate for average-risk capital investments is $11.55\%$.

## Factors Influencing Cost of Capital and MCC Schedule
The cost of capital is determined by both external economic factors beyond managerial control and internal strategic decisions:

**1. Factors the Firm Cannot Control (External):**
- *Level of Interest Rates:* When the central bank tightens liquidity and interest rates rise, the cost of all capital components increases.
- *Market Risk Premium ($RPM$):* Higher general investor risk aversion widens risk premiums, elevating required equity returns.
- *Corporate Tax Rates:* Higher income tax rates lower the after-tax cost of debt through larger interest tax shields.

**2. Factors the Firm Can Control (Internal):**
- *Capital Structure Policy:* Shifting the ratio of debt to equity alters financial risk and changes overall WACC.
- *Dividend Payout Policy:* High dividend payouts reduce internal retained earnings, forcing earlier issuance of expensive new equity.
- *Investment Selection Policy:* Investing in higher-risk divisions increases the corporate beta, raising the overall cost of capital.

![Optimal Capital Budget: MCC and IOS Intersection](/notes-media/tu-fundamentals-of-finance/unit-08/fig-02-mcc-ios-optimal-budget.svg)

**Marginal Cost of Capital (MCC) and Retained Earnings Breakpoint**
As a firm raises larger amounts of total new capital, it eventually exhausts its current year retained earnings. Beyond this **Retained Earnings Breakpoint** ($BP$), new common equity with flotation costs must be issued, causing the WACC to step upward:

$$BP_{\text{RE}} = \frac{\text{Total Retained Earnings Available}}{w_c}$$

The intersection of the upward-stepping Marginal Cost of Capital (MCC) curve with the downward-sloping Investment Opportunity Schedule (IOS) identifies the firm's **Optimal Capital Budget**.

## Beyond the Syllabus
1. **Pure Play Method for Project Beta:** Technique where a multi-business conglomerate estimates a specific division's WACC by analyzing standalone single-product peer companies.
2. **Modigliani-Miller Proposition I and II:** Foundational capital structure theorems showing that in perfect capital markets without taxes, corporate value is independent of capital structure.
3. **Adjusted Present Value (APV):** Capital budgeting framework that separates base unlevered project value from the present value of financing side effects (interest tax shields).

## Quick Revision Box
- WACC is the composite hurdle rate used to evaluate capital investments of average corporate risk.
- Debt interest is tax-deductible; after-tax cost is $r_{dT} = r_d(1 - T)$.
- Preferred stock dividends are not tax-deductible; cost is $r_p = D_p / P_n$.
- Cost of retained earnings ($r_s$) has an opportunity cost estimated via CAPM: $r_s = r_{RF} + (r_M - r_{RF})b$.
- Cost of new common equity ($r_e$) is higher than $r_s$ due to flotation costs ($F$).
- Comprehensive WACC: $WACC = w_d r_d(1 - T) + w_p r_p + w_c r_s$.
- Retained earnings breakpoint: $BP = \text{Retained Earnings} / w_c$.
- The intersection of MCC and IOS establishes the optimal capital budget.

## Exam-Style Questions
### Short questions
1. Define the Weighted Average Cost of Capital (WACC).
2. Why is the after-tax cost of debt lower than the before-tax interest rate?
3. State the Capital Asset Pricing Model (CAPM) equation for estimating equity cost.
4. Why is the cost of retained earnings not equal to zero?
5. What are flotation costs and how do they alter the cost of new common equity?
6. Define the retained earnings breakpoint.

### 5-mark questions
1. A company's before-tax cost of debt is $11\%$, marginal tax rate is $25\%$, and target debt weight is $40\%$. If the cost of equity is $15\%$ with a $60\%$ weight, calculate the firm's WACC.
2. Explain the three methods used to calculate the cost of retained earnings ($r_s$).
3. Compare the cost of retained earnings ($r_s$) with the cost of newly issued common stock ($r_e$). Illustrate why new equity is more costly.
4. Distinguish between external factors and internal factors that influence a firm's cost of capital.

### 10-mark questions
1. Explain the concept and strategic significance of the Weighted Average Cost of Capital (WACC). Discuss each component cost (debt, preferred stock, retained earnings, new equity) with formulas and tax treatments. Analyze how an increase in the corporate tax rate impacts WACC.
2. What is the Marginal Cost of Capital (MCC) schedule? Explain how the retained earnings breakpoint is determined. Graph the MCC schedule against the Investment Opportunity Schedule (IOS), and explain how corporate financial managers determine the optimal capital budget.

## Model Answers
**Question: A manufacturing enterprise in Hetauda has a target capital structure of 40% debt and 60% common equity. The before-tax cost of debt is 12%, and the marginal tax rate is 25%. The risk-free rate is 5%, market risk premium is 6%, and the company's beta is 1.25. Calculate the firm's WACC. (5 marks)**

**Model Answer:**
Given data:
- Capital structure weights: $w_d = 0.40$, $w_c = 0.60$
- Before-tax cost of debt ($r_d$) = $12\% = 0.12$
- Corporate tax rate ($T$) = $25\% = 0.25$
- Risk-free rate ($r_{RF}$) = $5\% = 0.05$
- Market risk premium ($r_M - r_{RF}$) = $6\% = 0.06$
- Beta ($b$) = 1.25

Step 1: Compute after-tax cost of debt ($r_{dT}$):
$$r_{dT} = r_d \times (1 - T) = 12\% \times (1 - 0.25) = 12\% \times 0.75 = 9.00\%$$

Step 2: Compute cost of common equity ($r_s$) using CAPM:
$$r_s = r_{RF} + (r_M - r_{RF}) \times b = 5\% + (6\% \times 1.25) = 5\% + 7.50\% = 12.50\%$$

Step 3: Calculate the Weighted Average Cost of Capital (WACC):
$$WACC = w_d \times r_{dT} + w_c \times r_s$$
$$WACC = (0.40 \times 9.00\%) + (0.60 \times 12.50\%) = 3.60\% + 7.50\% = 11.10\%$$

Conclusion: The firm's Weighted Average Cost of Capital is $11.10\%$.

**Question: Explain the complete theoretical architecture of the Cost of Capital. Detail the computation of each component cost, explain the role of flotation costs, and show how the MCC schedule interacts with the Investment Opportunity Schedule (IOS) to select optimal corporate capital projects. (10 marks)**

**Model Answer:**
1. Theoretical Architecture of Cost of Capital:
The Cost of Capital represents the composite minimum rate of return that a firm must generate on its project investments to satisfy the blended expectations of its capital providers. It serves as:
- The discount rate in Net Present Value (NPV) project evaluations.
- The hurdle rate for Internal Rate of Return (IRR) comparisons.
- The foundation for economic value added (EVA) performance measurements.

2. Component Cost Computations:
- **Debt ($r_{dT}$):** Because interest payments are tax-deductible, debt carries the lowest capital cost:
  $$r_{dT} = r_d(1 - T)$$
- **Preferred Stock ($r_p$):** Dividends are non-deductible fixed payouts:
  $$r_p = \frac{D_p}{P_0(1 - F)}$$
- **Retained Earnings ($r_s$):** Equity capital retained internally carries an opportunity cost estimated via CAPM:
  $$r_s = r_{RF} + b(r_M - r_{RF})$$
- **New Common Equity ($r_e$):** When new shares are issued, investment banking fees ($F$) reduce net capital proceeds, elevating capital cost:
  $$r_e = \frac{D_1}{P_0(1 - F)} + g$$

3. The Weighted Average Cost of Capital (WACC):
Aggregating the components based on target capital weights:
$$WACC = w_d r_d(1 - T) + w_p r_p + w_c r_s$$

4. The Marginal Cost of Capital (MCC) and the IOS Intersection:
- The **Marginal Cost of Capital (MCC)** is the cost of raising each additional rupee of capital. Initially, WACC is low because common equity is financed through retained earnings ($r_s$).
- When retained earnings are exhausted at the Breakpoint ($BP = \text{RE} / w_c$), the firm must issue new stock with flotation costs, causing the MCC curve to step upward.
- The **Investment Opportunity Schedule (IOS)** ranks all available capital projects in descending order of their internal rate of return (IRR).
- **Decision Rule:** Corporate management accepts all investment projects where project IRR exceeds the Marginal Cost of Capital ($IRR > MCC$). The point of intersection between MCC and IOS defines the firm's Optimal Capital Budget.

## Common Mistakes to Avoid
- Applying the tax adjustment factor $(1 - T)$ to preferred stock or common equity; only debt interest receives tax deductibility.
- Treating retained earnings as free capital; retained earnings carry a significant opportunity cost.
- Using book value weights instead of target market value weights when calculating WACC.
- Using historical coupon rates instead of current marginal market yields ($r_d$) for debt cost.
- Failing to adjust for flotation costs when calculating the cost of new common stock.
