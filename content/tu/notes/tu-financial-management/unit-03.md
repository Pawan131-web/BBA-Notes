## Unit overview
Financial statement analysis is the critical diagnostic process of evaluating a firm's historical performance, current health, and future earnings potential using published accounting statements. In this unit, students master financial ratio analysis across the four fundamental pillars: liquidity, solvency (leverage), asset activity (efficiency), and profitability. We explore the powerful DuPont identity, which decomposes Return on Equity (ROE) into operating efficiency, asset productivity, and financial leverage. Finally, we examine the practical and regulatory limitations of ratio analysis, including inflation distortions, seasonal variations, and creative accounting.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Ratio Analysis** | The mathematical comparison of relationships between two or more financial statement line items to diagnose operational performance. |
| **Liquidity Ratios** | Financial metrics measuring a firm's ability to satisfy maturing short-term debt obligations without delay. |
| **Solvency Ratios** | Financial indicators assessing long-term debt-carrying capacity, financial leverage, and bankruptcy risk. |
| **Activity Ratios** | Efficiency metrics evaluating the speed and effectiveness with which a firm converts its assets into sales revenue. |
| **DuPont Identity** | A financial framework decomposing Return on Equity (ROE) into Net Profit Margin, Asset Turnover, and the Equity Multiplier. |
| **Current Ratio** | Total current assets divided by total current liabilities, serving as the benchmark measure of working capital cushion. |
| **Days Sales Outstanding (DSO)** | The average number of days required to collect trade cash from accounts receivable. |
| **Times Interest Earned (TIE)** | Operating income (EBIT) divided by total annual interest expense, reflecting debt service coverage. |

![Core Financial Ratio Categories](/notes-media/tu-financial-management/unit-03/fig-03-ratio-categories.svg)

## Ratio Analysis: Liquidity Ratios
Liquidity ratios assess whether an enterprise holds sufficient cash and short-term liquid conversions to meet its maturing operational liabilities:

**1. Current Ratio (CR):**
$$\text{Current Ratio} = \frac{\text{Current Assets}}{\text{Current Liabilities}}$$
Where current assets include cash, marketable securities, accounts receivable, and inventories. The traditional commercial banking benchmark is $2:1$, though modern lean inventory practices allow successful operation at $1.5:1$ depending on the industry.

**2. Quick Ratio (Acid-Test Ratio):**
$$\text{Quick Ratio} = \frac{\text{Current Assets} - \text{Inventories} - \text{Prepaid Expenses}}{\text{Current Liabilities}}$$
Inventory is excluded because it is the least liquid current asset, requiring a sale and subsequent credit collection. The standard accepted benchmark is $1:1$.

**3. Cash Ratio:**
$$\text{Cash Ratio} = \frac{\text{Cash} + \text{Marketable Securities}}{\text{Current Liabilities}}$$
This provides the most stringent measure of immediate cash solvency, ignoring receivables entirely.

## Leverage and Financial Solvency Ratios
Leverage ratios evaluate the extent to which a firm uses fixed-obligation debt capital versus shareholder equity:

**1. Debt Ratio:**
$$\text{Debt Ratio} = \frac{\text{Total Debt}}{\text{Total Assets}}$$
Measures the proportion of enterprise assets financed by creditors.

**2. Debt-to-Equity Ratio (D/E):**
$$\text{Debt-to-Equity Ratio} = \frac{\text{Total Debt}}{\text{Total Stockholders' Equity}}$$
Indicates the financial cushion provided by owners to creditors. High D/E amplifies returns during economic booms but escalates default risk during downturns.

**3. Times Interest Earned (TIE / Interest Coverage):**
$$\text{TIE} = \frac{\text{Earnings Before Interest and Taxes (EBIT)}}{\text{Interest Expense}}$$
Reflects how many times operating profits can cover annual interest payments. A TIE below $2.0$ signals acute financial distress to lenders.

## Activity, Efficiency, and Turnover Ratios
Activity ratios quantify how rapidly the company turns operational assets into cash or sales revenue:

**1. Inventory Turnover Ratio (ITR):**
$$\text{Inventory Turnover} = \frac{\text{Cost of Goods Sold (COGS)}}{\text{Average Inventory}}$$
Measures how many times inventory is sold and restocked annually.

**2. Days Sales of Inventory (DSI):**
$$\text{DSI} = \frac{365}{\text{Inventory Turnover}}$$

**3. Accounts Receivable Turnover (ART):**
$$\text{Receivables Turnover} = \frac{\text{Annual Credit Sales}}{\text{Average Accounts Receivable}}$$

**4. Days Sales Outstanding (DSO / Average Collection Period):**
$$\text{DSO} = \frac{\text{Accounts Receivable} \times 365}{\text{Annual Credit Sales}}$$
Measures credit collection discipline; DSO exceeding stated credit terms indicates lax receivables control.

**5. Total Asset Turnover (TATO):**
$$\text{Total Asset Turnover} = \frac{\text{Sales}}{\text{Total Assets}}$$
Demonstrates enterprise-wide revenue generation per rupee of asset investment.

## Profitability Ratios and Shareholder Returns
Profitability ratios measure management's ultimate efficiency in generating earnings from sales, asset utilization, and equity investments:

**1. Gross Profit Margin:**
$$\text{Gross Margin} = \frac{\text{Gross Profit}}{\text{Sales}} \times 100\%$$

**2. Operating Profit Margin:**
$$\text{Operating Margin} = \frac{\text{EBIT}}{\text{Sales}} \times 100\%$$

**3. Net Profit Margin:**
$$\text{Net Margin} = \frac{\text{Net Income}}{\text{Sales}} \times 100\%$$

**4. Return on Assets (ROA):**
$$\text{ROA} = \frac{\text{Net Income}}{\text{Total Assets}}$$

**5. Return on Equity (ROE):**
$$\text{ROE} = \frac{\text{Net Income}}{\text{Common Equity}}$$
ROE is the master metric for common equity shareholders, indicating how effectively their invested funds are compounding.

![The DuPont System of Financial Analysis](/notes-media/tu-financial-management/unit-03/fig-03-dupont-system.svg)

## DuPont System of Analysis and Decomposition of ROE
Developed by the DuPont Corporation, the DuPont system breaks down aggregate ROE into three vital operational drivers:

$$\text{ROE} = \text{Net Profit Margin} \times \text{Total Asset Turnover} \times \text{Equity Multiplier}$$

Algebraically:
$$\text{ROE} = \left(\frac{\text{Net Income}}{\text{Sales}}\right) \times \left(\frac{\text{Sales}}{\text{Total Assets}}\right) \times \left(\frac{\text{Total Assets}}{\text{Common Equity}}\right)$$

Notice that $\text{Sales}$ cancels out with $\text{Sales}$, and $\text{Total Assets}$ cancels out with $\text{Total Assets}$, returning $\frac{\text{Net Income}}{\text{Common Equity}}$.

**Managerial Insight of the DuPont Framework:**
The DuPont decomposition explains **why** a firm is performing well or poorly:
- **Net Profit Margin ($\text{NI}/\text{Sales}$):** Reflects operating expense control, raw material purchasing power, and product pricing power.
- **Total Asset Turnover ($\text{Sales}/\text{Assets}$):** Measures asset utilization efficiency—generating maximum sales volume per rupee of invested plant and inventory.
- **Equity Multiplier ($\text{Assets}/\text{Equity}$):** Measures financial leverage. Notice that:
  $$\text{Equity Multiplier} = \frac{\text{Total Assets}}{\text{Total Assets} - \text{Total Debt}} = \frac{1}{1 - \text{Debt Ratio}}$$
  By borrowing debt, management inflates the equity multiplier, magnifying ROE for shareholders—provided that return on assets exceeds the cost of debt ($r > k_d$).

**Comprehensive Worked Numerical Example:**
> **Example:** Consider Gorkha Cement Ltd. with the following annual financial figures:
> - Annual Sales: NPR 120,000,000
> - Net Income: NPR 9,600,000
> - Total Assets: NPR 80,000,000
> - Total Debt: NPR 48,000,000
> - Common Equity: NPR 32,000,000 ($\text{Total Assets} - \text{Total Debt}$)
> 
> Let us calculate the three DuPont components and verify ROE:
> 
> **Step 1: Compute Net Profit Margin:**
> 
> $$\text{Net Profit Margin} = \frac{9,600,000}{120,000,000} = 0.08 = 8.0\%$$
> 
> **Step 2: Compute Total Asset Turnover:**
> 
> $$\text{Total Asset Turnover} = \frac{120,000,000}{80,000,000} = 1.50 \text{ times}$$
> 
> **Step 3: Compute Return on Assets (ROA):**
> 
> $$\text{ROA} = 8.0\% \times 1.50 = 12.0\%$$
> 
> **Step 4: Compute Equity Multiplier:**
> 
> $$\text{Equity Multiplier} = \frac{80,000,000}{32,000,000} = 2.50$$
> 
> **Step 5: Compute Return on Equity (ROE):**
> 
> $$\text{ROE} = \text{ROA} \times \text{Equity Multiplier} = 12.0\% \times 2.50 = 30.0\%$$
> 
> Direct verification: $\text{ROE} = \frac{9,600,000}{32,000,000} = 0.30 = 30.0\%$.
> The analysis reveals that while the company generates a solid 12% return on its physical assets, its financial leverage (multiplier of 2.50) successfully magnifies shareholder returns to 30%.

## Limitations of Financial Statement Analysis
While ratios are powerful, analysts must account for serious structural limitations:

**1. Historical Cost Distortions:** Balance sheets reflect historical acquisition costs rather than current replacement values, especially regarding real estate and long-lived factory plant.

**2. Seasonal Distortions:** Companies with sharp seasonal cycles (such as agricultural processors or festival retailers in Nepal) show wildly divergent liquidity ratios depending on whether balance sheets are prepared in Ashadh or Ashwin.

**3. Accounting Policy Disparities:** Different depreciation methods (Straight-line vs Written-down value) and inventory valuation methods (FIFO vs Weighted Average) make cross-company comparisons misleading.

**4. "Window Dressing" Tactics:** Managers often temporarily pay off short-term debts immediately prior to the fiscal year-end (Ashadh 31) using short-term cash reserves, artificially inflating the reported current ratio before re-borrowing in Shrawan.

> **Mnemonic:** Remember the three DuPont pillars with **M-T-M**: Profit **M**argin, Asset **T**urnover, Equity **M**ultiplier.

## Beyond the Syllabus
1. **Extended 5-Step DuPont Model:** Breaks profit margin further into tax burden ($\text{NI}/\text{EBT}$), interest burden ($\text{EBT}/\text{EBIT}$), and operating margin ($\text{EBIT}/\text{Sales}$).
2. **Altman Z-Score:** A multivariate bankruptcy prediction model combining working capital, retained earnings, EBIT, market value of equity, and sales ratios to forecast default probabilities.
3. **Cash Flow Ratios:** Modern institutional investors prioritize Operating Cash Flow to Total Debt over traditional accrual accounting ratios to evaluate solvency during debt crises.

## Quick Revision Box
1. Financial ratios benchmark liquidity, solvency, asset efficiency, and enterprise profitability.
2. The current ratio measures general short-term liquidity, traditionally targeted at $2:1$.
3. The quick ratio excludes inventory and prepaids, targeting a benchmark of $1:1$.
4. Solvency ratios (Debt-to-Equity, TIE) assess long-term borrowing capacity and default safety.
5. Times Interest Earned (TIE) equals EBIT divided by annual interest charges.
6. Inventory turnover evaluates how efficiently working capital tied up in stock is converted into sales.
7. Days Sales Outstanding (DSO) reflects the average credit collection cycle in days.
8. The DuPont equation proves that $\text{ROE} = \text{Profit Margin} \times \text{Asset Turnover} \times \text{Equity Multiplier}$.
9. Financial leverage inflates ROE but increases downside risk during revenue declines.
10. Window dressing and differing depreciation methods limit the comparability of published ratios.

## Exam-Style Questions
### Short questions
1. Define the acid-test (quick) ratio. Why is inventory excluded from its numerator?
2. State the formula for the Times Interest Earned (TIE) ratio.
3. What does an inventory turnover ratio of $8.0$ times signify?
4. Write down the 3-step DuPont formula for Return on Equity (ROE).
5. What is the meaning of the Equity Multiplier?
6. Give two examples of "window dressing" in financial statements.

### 5-mark questions
1. Explain the DuPont system of financial analysis and discuss how management uses it to identify operational bottlenecks.
2. Compare and contrast liquidity ratios and leverage ratios with appropriate examples.
3. A company has sales of NPR 50,000,000, net income of NPR 3,000,000, total assets of NPR 25,000,000, and a debt ratio of $60\%$. Calculate ROA, Equity Multiplier, and ROE.
4. Discuss four major limitations of financial ratio analysis in evaluating business performance in Nepal.

### 10-mark questions
1. "Financial ratios are only as good as the underlying accounting data." Critically examine this statement. Provide a detailed classification of financial ratios (liquidity, leverage, activity, and profitability), defining their formulas and economic interpretation.
2. Describe the DuPont system of financial analysis in detail. Show algebraically how ROE is decomposed into three distinct components. Illustrate with a comprehensive numerical example how two firms with identical profit margins can achieve drastically different returns on equity through asset turnover and leverage strategies.

## Model Answers
**Model Answer 1 (Short Question): Why is inventory excluded from the quick ratio numerator?**
Inventory is excluded from the quick ratio numerator because it is the least liquid of all current assets. Converting inventory into cash requires two uncertain operational steps: first, finding a buyer and selling the goods, and second, collecting the cash from credit receivables. In times of sudden corporate liquidity crunches or distress, inventories cannot be liquidated rapidly without incurring severe markdowns or write-offs.

**Model Answer 2 (5-mark Question): Numerical DuPont Analysis**
Given parameters:
- Sales: NPR 50,000,000
- Net Income: NPR 3,000,000
- Total Assets: NPR 25,000,000
- Debt Ratio: $60\% = 0.60$

Step 1: Compute Profit Margin:
$$\text{Profit Margin} = \frac{3,000,000}{50,000,000} = 6.0\%$$

Step 2: Compute Total Asset Turnover:
$$\text{Asset Turnover} = \frac{50,000,000}{25,000,000} = 2.0 \text{ times}$$

Step 3: Compute ROA:
$$\text{ROA} = 6.0\% \times 2.0 = 12.0\%$$

Step 4: Compute Equity Multiplier:
$$\text{Equity Multiplier} = \frac{1}{1 - \text{Debt Ratio}} = \frac{1}{1 - 0.60} = \frac{1}{0.40} = 2.50$$

Step 5: Compute Return on Equity (ROE):
$$\text{ROE} = \text{ROA} \times \text{Equity Multiplier} = 12.0\% \times 2.50 = 30.0\%$$

**Model Answer 3 (10-mark Question): DuPont Decomposition and Strategic ROE Drivers**
The DuPont system is a comprehensive diagnostic framework that disassembles Return on Equity (ROE) into three distinct operational drivers:

$$\text{ROE} = \text{Profit Margin} \times \text{Total Asset Turnover} \times \text{Equity Multiplier}$$

$$\text{ROE} = \left(\frac{\text{Net Income}}{\text{Sales}}\right) \times \left(\frac{\text{Sales}}{\text{Assets}}\right) \times \left(\frac{\text{Assets}}{\text{Equity}}\right)$$

**1. Operational Analysis of the Three Components:**
- **Profit Margin (Operating Efficiency):** Measures how much net profit is squeezed from each rupee of sales. It reflects pricing power, production efficiency, and operating expense discipline.
- **Total Asset Turnover (Asset Utilization):** Measures the velocity with which enterprise assets produce sales volume. Supermarkets operate with low profit margins ($2\%$) but very high asset turnover ($5\times$), generating healthy overall returns.
- **Equity Multiplier (Financial Leverage):** Measures the proportion of asset base funded by debt rather than shareholder equity. An equity multiplier of $3.0$ indicates that for every NPR 1 of equity, the company deploys NPR 3 in total assets (NPR 2 funded by creditors).

**2. Numerical Demonstration of Two Divergent Strategies:**
Consider two manufacturing firms, Firm Alpha and Firm Beta, operating in the same industrial sector with identical net profit margins of $5\%$:

| Financial Metric | Firm Alpha (Lean Asset Strategy) | Firm Beta (Leveraged Strategy) |
| :--- | :--- | :--- |
| **Sales** | NPR 100,000,000 | NPR 40,000,000 |
| **Net Income (5% Margin)** | NPR 5,000,000 | NPR 2,000,000 |
| **Total Assets** | NPR 50,000,000 | NPR 40,000,000 |
| **Common Equity** | NPR 40,000,000 | NPR 10,000,000 |
| **Asset Turnover (Sales / Assets)** | $2.0\times$ | $1.0\times$ |
| **ROA (Margin × Turnover)** | $10.0\%$ | $5.0\%$ |
| **Equity Multiplier (Assets / Equity)**| $1.25$ | $4.00$ |
| **ROE (ROA × Multiplier)** | **12.5%** | **20.0%** |

**Managerial Takeaways:**
Firm Alpha generates an impressive 10% ROA through high asset turnover ($2.0\times$), keeping debt modest (multiplier of 1.25) and achieving a stable 12.5% ROE with minimal default risk. Conversely, Firm Beta has sluggish asset efficiency ($1.0\times$), but management aggressively utilizes financial debt (multiplier of 4.00) to propel ROE to 20.0%. However, Firm Beta faces elevated solvency risk during economic downturns, proving that high ROE driven purely by excessive debt leverage is far riskier than ROE driven by operational excellence.

## Common Mistakes to Avoid
- Confusing ROA with ROE; ROA measures asset efficiency regardless of financing, while ROE measures returns to equity owners.
- Using total assets in the denominator of the quick ratio; the denominator is current liabilities.
- Forgetting that the equity multiplier is $\text{Assets}/\text{Equity}$, which equals $1 / (1 - \text{Debt Ratio})$.
- Assuming that a higher current ratio is always better; an excessively high current ratio indicates unproductive idle cash and bloated inventory.
- Comparing ratios across dissimilar industries, such as comparing a capital-intensive hydropower firm with a software consultancy.
