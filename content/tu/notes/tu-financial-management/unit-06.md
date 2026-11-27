## Unit overview
Current assets management (working capital management) focuses on the day-to-day administration of a firm's short-term liquid resources—specifically cash, marketable securities, inventories, and accounts receivable—and the financing arrangements required to support them. In this unit, we explore the trade-off between profitability and liquidity across conservative, aggressive, and maturity-matching financing policies. We master inventory optimization using the Economic Order Quantity (EOQ) model and reorder levels, apply the Baumol cash balance model to optimize corporate liquidity, and analyze credit terms, credit screening, and receivables aging schedules.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Gross Working Capital** | The total monetary value of all current assets held by a firm on its balance sheet. |
| **Net Working Capital (NWC)** | Current assets minus current liabilities, representing the operational liquidity margin funded by long-term capital. |
| **Operating Cycle** | The total duration in days from purchasing raw materials to receiving cash from customer sales. |
| **Cash Conversion Cycle (CCC)**| Operating cycle minus the accounts payable deferral period, measuring the net days cash is tied up in working capital. |
| **Baumol Model** | A mathematical cash management model determining the optimal cash balance that minimizes transaction and opportunity holding costs. |
| **Economic Order Quantity (EOQ)** | The optimal order batch size that minimizes the combined annual ordering and carrying costs of inventory. |
| **Reorder Point (ROP)** | The inventory level at which a new order must be placed to prevent stockouts during supplier lead time. |
| **Credit Terms (e.g., 2/10 net 30)**| Contractual terms offering a cash discount for prompt payment within a specified period (e.g., 2% discount within 10 days, full payment due in 30 days). |

![Working Capital Financing Strategies](/notes-media/tu-financial-management/unit-06/fig-06-working-capital-strategies.svg)

## Working Capital Policies and Financing Strategies
The primary objective of working capital management is to maintain a balance between profitability and liquidity risk:

**1. The Profitability-Liquidity Trade-Off:**
- **High Working Capital (Conservative):** Abundant cash reserves and large inventories prevent production halts and immediate debt settlement, but idle assets yield zero return, lowering Return on Equity (ROE).
- **Lean Working Capital (Aggressive):** Minimal cash and inventory boost asset turnover and ROE, but expose the company to stockouts, lost sales, and short-term insolvency.

**2. Alternative Financing Policies:**
- **Conservative Approach:** The firm finances all fixed assets, all permanent current assets, and part of temporary seasonal current assets with long-term debt and equity. It relies on short-term bank credit only during extreme peak demand, minimizing refinancing risk at the expense of higher interest costs.
- **Hedging / Maturity Matching Approach:** Each asset is financed with a debt instrument possessing an identical maturity. Permanent assets (fixed assets and permanent base current assets) are funded with long-term capital; fluctuating seasonal current assets are funded with short-term bank borrowings.
- **Aggressive Approach:** The firm finances all seasonal current assets and a substantial portion of permanent current assets with cheap, short-term debt. While short-term interest rates are generally lower than long-term rates (boosting profitability), the firm faces intense refinancing and interest-rate rollover risk.

| Strategy | Financing Mix | Liquidity Risk | Profitability (ROE) |
| :--- | :--- | :--- | :--- |
| **Conservative** | Predominantly long-term capital | Very Low | Lower (High long-term interest cost) |
| **Maturity Matching** | Permanent via long-term, Seasonal via short-term | Moderate | Balanced |
| **Aggressive** | Heavy short-term debt for permanent assets | High | Higher (Low short-term interest cost) |

## Cash Management Objectives and the Baumol Model
Cash is a non-earning asset. The goal of cash management is to minimize cash holdings while maintaining enough liquidity to pay suppliers, meet payrolls, and capitalize on sudden trade discounts.

**The Baumol Cash Balance Model:**
William Baumol adapted the inventory EOQ model to cash management. A firm requires total annual cash disbursements ($T$), incurs a fixed administrative transaction cost ($F$) each time marketable securities are sold for cash, and faces an opportunity holding cost ($k$) of holding non-interest-bearing cash:

$$\text{Total Cost of Cash} = \left(\frac{T}{C}\right)F + \left(\frac{C}{2}\right)k$$

Where:
- $T$ = Total cash needed over the planning period
- $F$ = Fixed transaction cost per sale of securities
- $C$ = Cash transfer amount (cash replenishment lot size)
- $k$ = Opportunity cost of capital (interest rate on marketable securities)

To find the Optimal Cash Transfer Size ($C^*$):

$$C^* = \sqrt{\frac{2TF}{k}}$$

$$\text{Average Cash Balance} = \frac{C^*}{2}$$

## Marketable Securities Management and Yield Selection
Marketable securities represent short-term, highly liquid interest-bearing securities that provide an interest return on temporary excess cash reserves:

**Selection Criteria for Corporate Portfolios:**
1. **Default Risk:** Corporate treasuries invest only in high-grade sovereign and financial instruments, such as Nepal Rastra Bank Treasury Bills, development bonds, and AAA commercial bank certificates of deposit (CDs).
2. **Maturity Risk:** Securities must have short maturities (30 to 180 days) to prevent capital losses if macroeconomic interest rates climb.
3. **Marketability / Liquidity:** The instrument must be traded in active secondary markets allowing instant conversion to cash without price concessions.

![Economic Order Quantity (EOQ) Cost Trade-off](/notes-media/tu-financial-management/unit-06/fig-06-eoq-tradeoff.svg)

## Inventory Control Models: Economic Order Quantity (EOQ)
Inventories (raw materials, work-in-progress, finished goods) represent a massive capital investment. The financial manager must minimize the total inventory cost, which comprises two opposing cost forces:

**1. Ordering Costs:** Costs of placing and processing orders, including procurement requisition, shipping, receiving inspection, and invoice processing. Annual ordering cost = $\left(\frac{A}{Q}\right) \times O$, which falls as order size ($Q$) grows.

**2. Carrying (Holding) Costs:** Costs of storing inventory, including warehouse rental, insurance premiums, physical security, obsolescence, deterioration, and tied-up capital cost. Annual carrying cost = $\left(\frac{Q}{2}\right) \times C$, which rises linearly with order size ($Q$).

**The EOQ Formula:**
The Economic Order Quantity ($EOQ$) is the exact order quantity that minimizes the sum of annual ordering and carrying costs, occurring where carrying costs equal ordering costs:

$$\text{EOQ} = \sqrt{\frac{2AO}{C}}$$

Where:
- $A$ = Annual consumption demand in units
- $O$ = Ordering cost per order
- $C$ = Carrying cost per unit per year

$$\text{Total Inventory Cost (TIC)} = \left(\frac{A}{Q}\right)O + \left(\frac{Q}{2}\right)C$$

At $EOQ$:
$$\text{TIC}_{\text{min}} = \sqrt{2AOC}$$

**Reorder Point (ROP) and Safety Stock:**
$$\text{ROP} = (\text{Daily Usage Rate} \times \text{Lead Time}) + \text{Safety Stock}$$
Where safety stock protects against supplier delivery delays and sudden surges in customer production orders.

## Credit Management Policies and Accounts Receivable
When an enterprise sells goods on credit, it creates accounts receivable. An effective credit management policy comprises four operational components:

**1. Credit Terms:** Specifies the credit period and cash discount offered (e.g., $2/10 \text{ net } 30$).
The approximate annual cost of foregoing a cash discount is:
$$\text{Cost of Forgoing Discount} = \frac{\text{Discount } \%}{100 - \text{Discount } \%} \times \frac{365}{\text{Total Credit Period} - \text{Discount Period}}$$

> **Example:** Under terms $2/10 \text{ net } 30$:
> $$\text{Cost} = \frac{2}{98} \times \frac{365}{30 - 10} = 0.0204 \times 18.25 = 37.24\%$$
> Failing to pay within 10 days to capture a 2% discount is equivalent to borrowing money at an exorbitant annual interest rate of $37.24\%$.

**2. Credit Standards and Evaluation (The 5 Cs of Credit):**
- **Character:** Customer's reputation and integrity in honoring debt obligations.
- **Capacity:** Cash flow capacity to service credit debts from operating earnings.
- **Capital:** Financial equity base and net worth of the buying business.
- **Collateral:** Assets pledged as security in commercial credit agreements.
- **Conditions:** Macroeconomic trends and industry demand affecting the buyer.

**3. Collection Policy:** Establishing systematic dunning procedures, reminder emails, telephone notices, credit line suspension, and legal recourse for overdue accounts.

**Comprehensive Worked Numerical Example:**
> **Example:** Lumbini Agro Machinery requires 10,000 units of component parts annually. Ordering cost is NPR 500 per order, and annual carrying cost per unit is NPR 25.
> 
> Let us calculate EOQ, number of orders, and minimum total inventory cost:
> 
> **Step 1: Compute EOQ:**
> 
> $$\text{EOQ} = \sqrt{\frac{2 \times 10,000 \times 500}{25}} = \sqrt{\frac{10,000,000}{25}} = \sqrt{400,000} = 632.45 \approx 632 \text{ units}$$
> 
> **Step 2: Compute Number of Orders Per Year:**
> 
> $$\text{Number of Orders} = \frac{10,000}{632.45} \approx 15.81 \text{ orders annually}$$
> 
> **Step 3: Total Annual Ordering Cost:**
> 
> $$\text{Ordering Cost} = 15.8114 \times 500 = \text{NPR } 7,906$$
> 
> **Step 4: Total Annual Carrying Cost:**
> 
> $$\text{Carrying Cost} = \frac{632.455}{2} \times 25 = 316.228 \times 25 = \text{NPR } 7,906$$
> 
> **Step 5: Minimum Total Inventory Cost:**
> 
> $$\text{TIC} = 7,906 + 7,906 = \text{NPR } 15,812$$
> 
> Notice that at EOQ, ordering cost exactly equals carrying cost ($\text{NPR } 7,906 = \text{NPR } 7,906$).

> **Mnemonic:** Remember the 5 Cs of credit evaluation with **C-C-C-C-C**: **C**haracter, **C**apacity, **C**apital, **C**ollateral, **C**onditions.

## Beyond the Syllabus
1. **Miller-Orr Cash Model:** Evaluates optimal cash management when daily cash flows fluctuate randomly between an upper control limit ($h$) and a lower return point ($z$).
2. **Just-In-Time (JIT) Inventory:** Lean manufacturing system originating at Toyota where materials arrive exactly when required in the assembly process, driving carrying costs toward zero.
3. **Factoring of Accounts Receivable:** Outsourcing the administration and collection of receivables to a specialized financial intermediary (a factor) on a recourse or non-recourse basis.

## Quick Revision Box
1. Net Working Capital equals current assets minus current liabilities.
2. The Cash Conversion Cycle measures the net duration cash is locked up in working capital operations.
3. The conservative working capital strategy emphasizes long-term debt and high liquidity cushions.
4. The aggressive working capital strategy funds permanent current assets with cheap short-term debt.
5. The Baumol model determines the optimal cash replenishment lot size: $C^* = \sqrt{\frac{2TF}{k}}$.
6. Marketable securities must exhibit near-zero default risk, high marketability, and short maturities.
7. The Economic Order Quantity (EOQ) is $\text{EOQ} = \sqrt{\frac{2AO}{C}}$.
8. At EOQ, total annual ordering costs exactly equal total annual carrying costs.
9. Credit terms of $2/10 \text{ net } 30$ carry an implicit annual borrowing cost of over $37\%$ if the discount is foregone.
10. The 5 Cs of credit are Character, Capacity, Capital, Collateral, and Conditions.

## Exam-Style Questions
### Short questions
1. Define Net Working Capital (NWC).
2. What is the Cash Conversion Cycle (CCC)?
3. Differentiate between permanent current assets and seasonal current assets.
4. State the Baumol formula for optimal cash balance.
5. What is the Economic Order Quantity (EOQ)?
6. Name the 5 Cs of credit evaluation.

### 5-mark questions
1. Compare and contrast conservative, aggressive, and maturity-matching working capital financing strategies.
2. Explain the trade-off between ordering costs and carrying costs in the EOQ inventory model.
3. A firm needs NPR 9,000,000 in cash annually. Fixed transaction cost per security sale is NPR 100, and the annual interest rate on marketable securities is $8\%$. Calculate the optimal cash transfer size ($C^*$) and average cash balance.
4. Explain how credit terms like $2/10 \text{ net } 30$ incentivize customer payments and calculate the annual cost of foregoing the discount.

### 10-mark questions
1. What is working capital management? Detail the three primary working capital financing strategies (conservative, hedging, and aggressive). Contrast their implications for enterprise liquidity, refinancing risk, and return on equity, illustrating with a comparative balance sheet framework.
2. Discuss the objectives and techniques of accounts receivable management. Detail the 5 Cs of credit evaluation, the design of credit terms, and the use of receivables aging schedules to detect bad debt exposure.

## Model Answers
**Model Answer 1 (Short Question): What is the Cash Conversion Cycle (CCC)?**
The Cash Conversion Cycle (CCC) measures the net time span in days that elapses between the cash outflow for purchasing raw materials and the subsequent cash inflow from collecting receivables from customer sales. It is mathematically calculated as:

$$\text{CCC} = \text{Inventory Conversion Period (DSI)} + \text{Receivables Collection Period (DSO)} - \text{Payables Deferral Period (DPO)}$$

A shorter CCC indicates superior operational liquidity and working capital efficiency, reducing external financing requirements.

**Model Answer 2 (5-mark Question): Calculation of Optimal Cash Balance using Baumol Model**
Given parameters:
- Total Annual Cash Disbursements ($T$): NPR 9,000,000
- Fixed Transaction Cost ($F$): NPR 100 per transaction
- Opportunity Cost of Capital ($k$): $8\% = 0.08$

Step 1: Calculate Optimal Cash Replenishment Size ($C^*$):
$$C^* = \sqrt{\frac{2TF}{k}} = \sqrt{\frac{2 \times 9,000,000 \times 100}{0.08}} = \sqrt{\frac{1,800,000,000}{0.08}} = \sqrt{22,500,000,000} = \text{NPR } 150,000$$

Step 2: Calculate Average Cash Balance:
$$\text{Average Cash Balance} = \frac{C^*}{2} = \frac{150,000}{2} = \text{NPR } 75,000$$

Step 3: Number of Transfers Annually:
$$\text{Number of Transfers} = \frac{T}{C^*} = \frac{9,000,000}{150,000} = 60 \text{ times per year}$$

The treasury should sell NPR 150,000 of marketable securities every 6 days ($365/60$) to minimize total cash costs.

**Model Answer 3 (10-mark Question): Strategic Working Capital Financing Policies**
Working capital management governs the relationship between a firm's short-term assets and short-term liabilities. Operating assets are categorized into:
- **Fixed Assets:** Long-term plant, machinery, and facilities.
- **Permanent Current Assets:** The baseline core cushion of inventory, cash, and receivables required to operate at minimum capacity throughout the year.
- **Temporary (Seasonal) Current Assets:** Fluctuating short-term assets required during seasonal peak demand (e.g., Dashain festival retailing in Nepal).

**1. The Hedging (Maturity-Matching) Strategy:**
- **Principle:** Every asset should be funded by debt securities whose maturity matches the asset's economic lifespan.
- **Implementation:** Fixed assets and permanent current assets are financed entirely with long-term capital (equity, debentures, long-term bank loans). Seasonal current assets are financed with short-term bank credit (overdrafts).
- **Risk-Return Trade-Off:** Achieves optimal balance. Because short-term debts are repaid when seasonal inventories are sold, interest costs are paid only when assets are in use.

**2. The Conservative Strategy:**
- **Principle:** Safety and liquidity maximization.
- **Implementation:** Long-term debt and equity finance all fixed assets, all permanent current assets, and a portion of seasonal current assets. In off-peak periods, the firm holds substantial excess cash in marketable securities.
- **Risk-Return Trade-Off:** Lowest refinancing and default risk. However, holding permanent long-term capital (which carries higher interest rates than short-term bank loans) depresses Net Profit Margin and ROE.

**3. The Aggressive Strategy:**
- **Principle:** Profitability and cost minimization.
- **Implementation:** Short-term credit finances all seasonal current assets and a substantial portion of permanent current assets.
- **Risk-Return Trade-Off:** Maximum expected ROE because short-term debt interest rates are typically lower than long-term bond rates. However, the firm faces acute interest-rate risk (if rates rise, interest expenses jump) and severe refinancing risk (banks may refuse to roll over short-term notes during credit crunches).

## Common Mistakes to Avoid
- Confusing Gross Working Capital (total current assets) with Net Working Capital ($\text{CA} - \text{CL}$).
- Using monthly demand instead of annual demand ($A$) in the EOQ formula.
- Forgetting that holding cost $C$ in EOQ is per unit per year, not total carrying cost.
- Omitting the cash discount percentage when calculating the annual cost of foregoing cash discounts.
- Believing that holding massive idle cash balances is prudent; idle cash yields zero return and reduces shareholder wealth.
