## Unit overview
Financial planning and forecasting form the strategic bridge connecting a firm's long-term corporate vision with its operational budgeting and external capital acquisition. Without rigorous financial forecasting, businesses risk rapid insolvency during growth periods due to cash starvation—a phenomenon known as overtrading. In this unit, we examine the architecture of strategic and operating plans, develop comprehensive cash budgets, master the percent-of-sales forecasting method, construct pro forma financial statements, and derive External Funds Needed (EFN) both through analytical equations and pro forma financial schedules.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Financial Planning** | The systematic process of formulating financial policies and estimating future capital requirements to accomplish enterprise goals. |
| **Sales Forecast** | The foundational revenue projection of expected unit and rupee sales over a planning horizon, driving all departmental budgets. |
| **Pro Forma Statements** | Forward-looking financial statements (income statement and balance sheet) projecting financial position under assumed operating conditions. |
| **Percent-of-Sales Method** | A forecasting technique that assumes operational balance sheet items vary directly in proportion to sales changes. |
| **Spontaneous Liabilities** | Liabilities such as accounts payable and accrued wages that naturally expand or contract alongside changes in sales volume. |
| **External Funds Needed (EFN)** | The additional external debt or equity capital a firm must secure to support its projected sales growth. |
| **Retention Ratio (RR)** | The proportion of net profit retained within the business after dividend distributions ($1 - \text{Payout Ratio}$). |
| **Cash Budget** | A detailed summary schedule of projected cash receipts, disbursements, and net cash positions over specified monthly or quarterly intervals. |

![The Strategic Financial Planning Hierarchy](/notes-media/tu-financial-management/unit-02/fig-02-planning-hierarchy.svg)

## Strategic Financial Planning and Corporate Objectives
Strategic financial planning translates corporate strategy into quantifiable monetary benchmarks. It establishes a multi-year blueprint (typically spanning 3 to 5 years) that outlines how the firm will allocate capital, manage debt capacity, enter new markets, and reward shareholders.

**1. Strategic Long-Term Goals:** Focuses on enterprise expansion, target market share, required returns on invested capital, and sustainable debt-to-equity ratios.

**2. Alignment with Shareholder Wealth:** Ensures that proposed capital outlays and acquisitions generate returns exceeding the cost of capital ($r > k$), preventing value destruction.

**3. Sensitivity and Scenario Analysis:** Tests corporate resilience across multiple macroeconomic scenarios—such as interest rate spikes, inflation shifts, or regulatory changes by Nepal Rastra Bank.

## Operating Plans, Cash Budgeting, and Working Capital Cycles
Operating plans provide the short-term tactical implementation of strategic goals, covering a single operating fiscal year. They break down corporate plans into production schedules, marketing budgets, material procurement schedules, and human resource allocations.

**The Cash Budget:**
The cash budget is the most critical tactical tool in short-term financial management. Unlike an accrual-based income statement, it tracks only actual cash inflows and outflows:
- **Cash Receipts:** Cash sales, collections from accounts receivable, asset disposals, and loan proceeds.
- **Cash Disbursements:** Raw material payments, cash wages, administrative overheads, capital expenditures, tax payments, and loan interest.
- **Net Cash Flow and Financing Decision:** If net cash flow creates an end-of-month cash surplus above minimum liquidity reserves, funds are swept into interest-bearing marketable securities. If a cash deficit occurs, short-term bank overdraft credit must be arranged.

| Budget Period (NPR) | Month 1 (Baishakh) | Month 2 (Jestha) | Month 3 (Ashadh) |
| :--- | :--- | :--- | :--- |
| **Beginning Cash Balance** | 500,000 | 350,000 | 200,000 |
| **Total Cash Receipts** | 1,800,000 | 2,100,000 | 2,600,000 |
| **Total Cash Available** | 2,300,000 | 2,450,000 | 2,800,000 |
| **Total Cash Disbursements** | 1,950,000 | 2,250,000 | 2,400,000 |
| **Ending Cash Balance** | 350,000 | 200,000 | 400,000 |
| **Target Minimum Cash** | 300,000 | 300,000 | 300,000 |
| **Surplus / (Deficit - Borrowing Needed)** | 50,000 | (100,000) | 100,000 |

## Percent-of-Sales Forecasting Method
The percent-of-sales method is based on the economic premise that many balance sheet items are tied directly to operational volume. When sales expand, the firm automatically requires more inventory to stock shelves, higher trade receivables to finance credit sales, and more cash in operating tills.

**1. Spontaneous Assets ($A^*$):** Current assets (cash, debtors, inventory) that naturally increase in direct proportion to sales. Fixed assets also increase proportionally if the firm is currently operating at 100% full production capacity.

**2. Spontaneous Liabilities ($L^*$):** Short-term liabilities that rise automatically with sales, primarily accounts payable (suppliers deliver more goods on credit) and accrued wages/taxes. Notes payable and long-term debt are non-spontaneous; they require deliberate financing decisions.

**3. Net Profit Margin ($M$) and Retention Ratio ($RR$):** Express the firm's capacity to generate internal equity financing from projected sales revenue ($S_1$):

$$\text{Retained Earnings Addition} = S_1 \times M \times RR$$

Where:
- $S_1$ = Projected total sales for the coming period
- $M = \frac{\text{Net Income}}{\text{Sales}}$
- $RR = 1 - \frac{\text{Dividends}}{\text{Net Income}}$

## Preparation of Forecasted Financial Statements (Pro Forma)
Pro forma financial statements allow financial managers to visualize the complete balance sheet and income statement of the future firm before committing resources.

**Step 1: Forecast the Income Statement:** Project sales volume $S_1$. Apply historical cost of goods sold (COGS) and operating expense percentages to derive projected Earnings Before Interest and Taxes (EBIT). Compute projected interest expenses based on current debt levels, deduct income taxes, and apply the dividend payout ratio to calculate retained earnings.

**Step 2: Forecast the Balance Sheet:**
- Project spontaneous assets ($A^*$) as a percentage of $S_1$.
- Keep existing net fixed assets constant if excess capacity exists; otherwise, add planned capital expenditures.
- Project spontaneous liabilities ($L^*$) as a percentage of $S_1$.
- Keep notes payable, long-term bonds, and common stock at their existing levels.
- Add projected addition to retained earnings to the beginning retained earnings balance.

**Step 3: Determine the Discrepancy (Financing Plug):** Sum total projected assets and compare with total projected liabilities and equity. Because assets must balance with liabilities plus equity:

$$\text{Discrepancy (Plug)} = \text{Total Projected Assets} - (\text{Total Projected Liabilities} + \text{Projected Equity})$$

A positive discrepancy represents the External Funds Needed (EFN) that must be borrowed or raised via equity shares.

![External Funds Needed (EFN) Dynamics](/notes-media/tu-financial-management/unit-02/fig-02-efn-dynamics.svg)

## External Funds Needed (EFN) Formula and Financing Feedback
The EFN equation provides an exact closed-form algebraic calculation of required external financing:

$$\text{EFN} = \left(\frac{A^*}{S_0}\right)\Delta S - \left(\frac{L^*}{S_0}\right)\Delta S - (M \times S_1 \times RR)$$

Where:
- $A^*$ = Assets that increase spontaneously with sales
- $L^*$ = Liabilities that increase spontaneously with sales
- $S_0$ = Current period sales
- $S_1$ = Projected period sales
- $\Delta S = S_1 - S_0$ (Incremental sales change)
- $M$ = Net profit margin ($\text{Net Income} / S_0$)
- $RR$ = Retention ratio ($1 - \text{Dividend Payout Ratio}$)

**Comprehensive Worked Numerical Example:**
> **Example:** Annapurna Manufacturing Pvt. Ltd. reported the following financial position at the close of 2025:
> - Current Sales ($S_0$): NPR 40,000,000
> - Projected Sales for 2026 ($S_1$): NPR 50,000,000
> - Spontaneous Assets ($A^*$): NPR 24,000,000 (Firm operating at full capacity)
> - Spontaneous Liabilities ($L^*$): NPR 6,000,000
> - Net Profit Margin ($M$): $8\%$ ($0.08$)
> - Dividend Payout Ratio: $40\%$ ($0.40$), hence Retention Ratio ($RR$) = $1 - 0.40 = 0.60$ ($60\%$).
> 
> Let us calculate the External Funds Needed (EFN) for 2026:
> 
> **Step 1: Calculate Incremental Sales:**
> 
> $$\Delta S = 50,000,000 - 40,000,000 = \text{NPR } 10,000,000$$
> 
> **Step 2: Calculate Spontaneous Asset Increase:**
> 
> $$\left(\frac{A^*}{S_0}\right)\Delta S = \left(\frac{24,000,000}{40,000,000}\right) \times 10,000,000 = 0.60 \times 10,000,000 = \text{NPR } 6,000,000$$
> 
> **Step 3: Calculate Spontaneous Liability Increase:**
> 
> $$\left(\frac{L^*}{S_0}\right)\Delta S = \left(\frac{6,000,000}{40,000,000}\right) \times 10,000,000 = 0.15 \times 10,000,000 = \text{NPR } 1,500,000$$
> 
> **Step 4: Calculate Internal Retained Earnings Addition:**
> 
> $$M \times S_1 \times RR = 0.08 \times 50,000,000 \times 0.60 = \text{NPR } 2,400,000$$
> 
> **Step 5: Compute EFN:**
> 
> $$\text{EFN} = 6,000,000 - 1,500,000 - 2,400,000 = \text{NPR } 2,100,000$$
> 
> Annapurna Manufacturing must raise NPR 2,100,000 in external bank loans, commercial debentures, or new equity to fund its expansion.

**Financing Feedbacks:**
When a firm raises external debt to fund EFN, the new debt triggers additional interest expenses. Higher interest expenses reduce net profit margin $M$, which in turn lowers retained earnings and increases EFN further. This recursive interaction is known as **financing feedback**, requiring iterative spreadsheet modeling for complete equilibrium.

> **Mnemonic:** Remember the EFN components with **A-L-R**: Required **A**sset expansion minus Spontaneous **L**iabilities minus Internal **R**etained earnings.

## Beyond the Syllabus
1. **Sustainable Growth Rate (SGR):** The maximum rate of sales growth a firm can sustain without raising external equity or changing its debt-to-equity ratio: $\text{SGR} = \frac{\text{ROE} \times RR}{1 - (\text{ROE} \times RR)}$.
2. **Monte Carlo Financial Simulation:** Advanced risk-management software simulates thousands of sales trajectories and interest rate paths to produce probabilistic EFN distributions.
3. **Capacity Utilization Adjustments:** When a firm operates below full capacity, fixed assets do not expand until actual sales cross full-capacity sales: $\text{Full Capacity Sales} = \frac{\text{Current Sales}}{\text{Capacity Utilization \%}}$.

## Quick Revision Box
1. Financial planning links long-term strategic vision with short-term operational budgets.
2. The cash budget manages liquidity by tracking cash collections, disbursements, and minimum bank balances.
3. The percent-of-sales method assumes operating assets and spontaneous liabilities vary directly with sales.
4. Accounts payable and accrued wages represent spontaneous financing that expands automatically with sales.
5. Notes payable, bank loans, and common stock are discretionary financing sources.
6. The retention ratio ($RR$) equals $1$ minus the dividend payout ratio.
7. External Funds Needed (EFN) equals required asset expansion minus spontaneous liabilities minus additions to retained earnings.
8. If projected sales grow faster than internal profit retention can support, EFN becomes positive.
9. Excess production capacity reduces or eliminates the need to acquire new fixed assets during moderate sales growth.
10. Financing feedbacks arise because interest on new external borrowings reduces net profit margin and internal retained earnings.

## Exam-Style Questions
### Short questions
1. What is external funds needed (EFN)?
2. Differentiate between spontaneous liabilities and discretionary financing.
3. Define retention ratio ($RR$) and state its relationship to the dividend payout ratio.
4. Why is a cash budget prepared on a cash basis rather than an accrual basis?
5. State the formula for the External Funds Needed (EFN).
6. What is meant by financial feedback in forecasting?

### 5-mark questions
1. Explain the step-by-step procedure of the percent-of-sales forecasting method.
2. Discuss the importance of cash budgeting in maintaining corporate solvency.
3. A company has current sales of NPR 20,000,000, projected sales of NPR 26,000,000, spontaneous assets of 70%, spontaneous liabilities of 20%, net profit margin of 6%, and pays out 50% dividends. Calculate EFN.
4. Explain how excess capacity in fixed assets impacts the calculation of EFN.

### 10-mark questions
1. What is financial forecasting? Describe the construction of pro forma financial statements using the percent-of-sales method. Provide a comprehensive numerical illustration showing how the external funds needed (EFN) is determined and how management can finance the resulting deficit.
2. Critically evaluate the strategic and operational dimensions of corporate financial planning. Contrast long-term strategic plans with short-term cash budgets, and analyze the implications for a fast-growing firm that neglects financial forecasting.

## Model Answers
**Model Answer 1 (Short Question): Differentiate between spontaneous liabilities and discretionary financing.**
Spontaneous liabilities (such as accounts payable and accrued expenses) arise automatically from day-to-day business operations; as sales increase, the firm naturally purchases more materials on credit and incurs higher payroll accruals without explicit managerial negotiation. In contrast, discretionary financing (such as bank loans, debentures, and common equity issuances) requires formal executive planning, board approvals, and debt negotiations, and does not expand automatically with sales.

**Model Answer 2 (5-mark Question): Numerical Calculation of EFN**
Given parameters:
- Current Sales ($S_0$): NPR 20,000,000
- Projected Sales ($S_1$): NPR 26,000,000
- $\Delta S$: NPR 6,000,000
- Spontaneous Asset Ratio ($A^* / S_0$): $70\% = 0.70$
- Spontaneous Liability Ratio ($L^* / S_0$): $20\% = 0.20$
- Net Profit Margin ($M$): $6\% = 0.06$
- Dividend Payout Ratio ($d$): $50\% \implies RR = 1 - 0.50 = 0.50$

Step 1: Required Asset Increase:
$$\Delta \text{Assets} = 0.70 \times 6,000,000 = \text{NPR } 4,200,000$$

Step 2: Spontaneous Liability Financing:
$$\Delta \text{Liabilities} = 0.20 \times 6,000,000 = \text{NPR } 1,200,000$$

Step 3: Retained Earnings Addition:
$$\Delta \text{RE} = 0.06 \times 26,000,000 \times 0.50 = \text{NPR } 780,000$$

Step 4: Compute EFN:
$$\text{EFN} = 4,200,000 - 1,200,000 - 780,000 = \text{NPR } 2,220,000$$

The enterprise must raise NPR 2,220,000 in external financing to fund the projected sales increase.

**Model Answer 3 (10-mark Question): Comprehensive Construction of Pro Forma Statements and EFN**
Financial forecasting is the systematic estimation of future financial outcomes based on projected sales volumes, economic conditions, and operating policies. The construction of pro forma financial statements using the percent-of-sales method involves three sequential phases:

**Phase 1: Revenue Projection and Operating Pro Forma Income Statement:**
The sales forecast ($S_1$) serves as the master driving variable. Variable costs of goods sold and operating expenses are projected as historical percentages of sales. Operating profit (EBIT) is derived, existing debt interest is subtracted, income taxes are computed, and net income is split into dividends and additions to retained earnings:

$$\Delta \text{Retained Earnings} = S_1 \times M \times (1 - \text{Payout Ratio})$$

**Phase 2: Pro Forma Balance Sheet Formulation:**
Assets that expand spontaneously with production (cash, receivables, inventories) are forecasted as a fixed proportion of $S_1$. Fixed assets expand only if capacity utilization is 100%. Spontaneous liabilities (trade payables, accrued wages) expand proportionally. Non-spontaneous liabilities (bank notes, long-term bonds) and common stock are held constant at base-year levels. Retained earnings are updated by adding the projected retained earnings addition from the pro forma income statement.

**Phase 3: Derivation and Financing of EFN:**
Because assets must equal liabilities plus equity, any excess of projected assets over projected financing yields External Funds Needed:

$$\text{EFN} = \text{Projected Assets} - (\text{Projected Liabilities} + \text{Projected Equity})$$

**Strategic Financing Options for EFN Deficits:**
1. **Short-Term Debt:** Securing bank overdrafts or lines of credit if the growth is seasonal.
2. **Long-Term Debt:** Issuing corporate debentures or term loans if the funds are deployed in long-term fixed assets.
3. **Equity Financing:** Issuing rights shares or private placements, preventing excessive debt leverage.
4. **Altering Operating Policies:** Reducing the dividend payout ratio (retaining more earnings) or tightening credit terms to lower receivables.

## Common Mistakes to Avoid
- Including notes payable or long-term debt under spontaneous liabilities; only trade payables and accruals are spontaneous.
- Calculating retained earnings using base year sales $S_0$ instead of projected future sales $S_1$.
- Assuming fixed assets always increase with sales even when the factory is running at 60% capacity.
- Confusing the cash budget with the pro forma income statement; the cash budget excludes non-cash items like depreciation.
- Overlooking the sign of EFN; a negative EFN indicates surplus cash available for debt retirement or dividends, not a deficit.
