## Unit overview
Raw materials represent the largest single cost component in manufacturing enterprises, frequently constituting 50% to 70% of total product cost. Effective material accounting and inventory control ensure uninterrupted factory production while minimizing carrying costs, ordering charges, and obsolescence risks. This unit examines the economic motives and objectives of holding material inventories. It establishes the mathematical Economic Order Quantity (EOQ) optimization model under basic and price discount conditions. It formulates quantitative stock control thresholds—including Reorder, Minimum, Maximum, and Danger levels. Furthermore, it analyzes the perpetual inventory system utilizing bin cards and stores ledgers, details selective inventory techniques such as ABC and VED classifications, and explores the operational philosophy of Just-in-Time (JIT) inventory management.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Material Control | The systematic regulation of purchasing, storing, and consuming production materials to minimize waste. |
| Ordering Cost ($O$) | The clerical and logistical expense incurred to place and receive a single inventory replenishment order. |
| Carrying Cost ($C$) | The ongoing cost of holding inventory in stock (warehousing, insurance, handling, opportunity cost of capital). |
| Economic Order Quantity (EOQ) | The mathematically optimal order quantity that minimizes the sum of total ordering and carrying costs. |
| Reorder Level (ROL) | The predetermined inventory level that automatically triggers the placement of a fresh replenishment order. |
| Perpetual Inventory System | A continuous method of recording stores receipts and issues to maintain real-time physical balance records. |
| ABC Analysis | A selective inventory technique classifying items by annual rupee usage into high (A), moderate (B), and low (C) categories. |
| Just-in-Time (JIT) | A lean production philosophy aiming for zero warehouse inventory by receiving materials exactly as needed. |

## Inventory Holding Objectives and Motives
Enterprises hold raw materials, work-in-progress, and finished goods inventories to satisfy three primary economic motives:

1. **Transaction Motive:** To facilitate smooth, day-to-day manufacturing operations without suffering stockouts due to normal production delays or delivery lead times.
2. **Precautionary Motive:** To create a safety buffer guarding against unexpected surges in material consumption or unforeseen supplier disruptions (such as highway blockades, border delays, or monsoon transport bottlenecks in Nepal).
3. **Speculative Motive:** To capitalize on anticipated future price inflation or bulk purchase quantity discounts offered by suppliers.

**Core Objectives of Material Control:**
- Ensure continuous, uninterrupted material availability to prevent expensive factory downtime.
- Avoid over-stocking to prevent excessive working capital lockup, storage costs, and material obsolescence.
- Secure high-quality raw materials at the lowest possible purchase cost.
- Maintain accurate real-time inventory records to prevent pilferage, theft, and unauthorized usage.

> **Remember:** Holding too much inventory destroys profitability through high carrying costs, while holding too little risks factory shutdown and customer loss.

## Economic Order Quantity (EOQ) Models
The Economic Order Quantity (EOQ) model determines the exact batch order size that minimizes total inventory costs.

![Economic Order Quantity (EOQ) Cost Trade-Off](/notes-media/tu-cost-and-management-accounting/unit-03/fig-01-eoq-cost-tradeoff.svg)

The total inventory cost comprises two opposing cost curves:
1. **Total Ordering Cost (TOC):** Decreases as order quantity ($Q$) expands:
   $$\text{TOC} = \left(\frac{A}{Q}\right) \times O$$
2. **Total Carrying Cost (TCC):** Increases linearly as order quantity ($Q$) expands:
   $$\text{TCC} = \left(\frac{Q}{2}\right) \times C$$

Where:
- $A$ = Annual requirement / demand in units
- $Q$ = Order quantity per batch
- $O$ = Ordering cost per order
- $C$ = Carrying / holding cost per unit per year ($C = \text{Unit Purchase Price} \times \text{Carrying } \%$)

At the optimal EOQ point, Total Ordering Cost equals Total Carrying Cost:

$$\left(\frac{A}{Q}\right) O = \left(\frac{Q}{2}\right) C \implies Q^2 = \frac{2AO}{C}$$

$$\text{EOQ} = \sqrt{\frac{2AO}{C}}$$

$$\text{Total Inventory Cost (TIC) at EOQ} = \sqrt{2AOC}$$

> **Mnemonic:** Remember the EOQ formula using **Root-2-AOC**: Square **root** of **2** $\times$ **A**nnual demand $\times$ **O**rdering cost divided by **C**arrying cost.

**Worked Example: EOQ and Total Cost Calculation**
> **Example:** A noodle manufacturing plant in Butwal uses 18,000 kg of refined flour annually. The cost of placing each order is NPR 500, and the annual carrying cost is NPR 5 per kg.
>
> **Step-by-step calculation:**
> 1. Calculate Economic Order Quantity (EOQ):
>    $$\text{EOQ} = \sqrt{\frac{2 \times 18,000 \times 500}{5}} = \sqrt{\frac{18,000,000}{5}} = \sqrt{3,600,000} = 1,900 \text{ kg (approx 1,897.37)}$$
>    *(Exact: $\sqrt{3,600,000} = 1,897.37 \approx 1,897$ kg; let $Q = 1,897.37$ kg)*
> 2. Number of orders per year:
>    $$N = \frac{A}{\text{EOQ}} = \frac{18,000}{1,897.37} = 9.49 \approx 9.5 \text{ orders}$$
> 3. Total Inventory Cost at EOQ:
>    $$\text{TIC} = \sqrt{2 \times 18,000 \times 500 \times 5} = \sqrt{90,000,000} = \text{NPR } 9,486.83$$

## Stock Level Setting: Reorder, Minimum, Maximum, and Danger Levels
To guide storekeepers when to reorder and how much stock to hold, management establishes standardized stock levels:

![Stock Level Control Framework](/notes-media/tu-cost-and-management-accounting/unit-03/fig-02-stock-levels.svg)

1. **Reorder Level (ROL):** The stock level that signals storekeepers to issue an order requisition:
   $$\text{Reorder Level} = \text{Maximum Consumption} \times \text{Maximum Lead Time}$$
   *(Alternatively: $\text{ROL} = \text{Safety Stock} + [\text{Normal Usage} \times \text{Normal Lead Time}]$)*

2. **Minimum Stock Level (Safety Buffer):** The lowest quantity below which physical stock should not fall:
   $$\text{Minimum Level} = \text{Reorder Level} - (\text{Normal Consumption} \times \text{Normal Lead Time})$$

3. **Maximum Stock Level:** The ceiling above which inventory should never rise to prevent overstocking:
   $$\text{Maximum Level} = \text{ROL} + \text{ROQ} - (\text{Minimum Consumption} \times \text{Minimum Lead Time})$$
   *(Where $\text{ROQ}$ is the Reorder Quantity, usually equal to EOQ)*

4. **Danger Level:** The emergency threshold below which special priority purchasing must be initiated:
   $$\text{Danger Level} = \text{Average Consumption} \times \text{Emergency Lead Time}$$

5. **Average Stock Level:**
   $$\text{Average Stock Level} = \text{Minimum Level} + \frac{\text{ROQ}}{2} \quad \text{or} \quad \frac{\text{Minimum Level} + \text{Maximum Level}}{2}$$

**Worked Example: Setting Stock Control Levels**
> **Example:** A machinery assembly firm in Pokhara provides the following data for Component X:
> - Normal usage: 300 units/day; Minimum usage: 200 units/day; Maximum usage: 400 units/day
> - Reorder period (Lead time): 10 to 15 days; Emergency delivery period: 4 days
> - Reorder Quantity (EOQ): 5,000 units
>
> **Step-by-step calculation:**
> 1. Reorder Level (ROL):
>    $$\text{ROL} = \text{Max Usage} \times \text{Max Lead Time} = 400 \times 15 = 6,000 \text{ units}$$
> 2. Minimum Stock Level:
>    $$\text{Normal Lead Time} = \frac{10 + 15}{2} = 12.5 \text{ days}$$
>    $$\text{Min Level} = \text{ROL} - (\text{Normal Usage} \times \text{Normal Lead Time}) = 6,000 - (300 \times 12.5) = 6,000 - 3,750 = 2,250 \text{ units}$$
> 3. Maximum Stock Level:
>    $$\text{Max Level} = \text{ROL} + \text{ROQ} - (\text{Min Usage} \times \text{Min Lead Time}) = 6,000 + 5,000 - (200 \times 10) = 11,000 - 2,000 = 9,000 \text{ units}$$
> 4. Danger Level:
>    $$\text{Danger Level} = 300 \times 4 = 1,200 \text{ units}$$

## Perpetual Inventory System and Bin Cards
A **Perpetual Inventory System** is a method of recording stores balances after every single receipt and issue, providing an up-to-the-minute book record of physical stock.

The perpetual system relies on two vital documentation tools:
1. **Bin Card:** A quantitative card attached to each physical storage rack or bin in the warehouse. Maintained by the physical storekeeper, recording *only quantities* (Receipts, Issues, and Balance) without rupee valuations.
2. **Stores Ledger:** A formal financial ledger maintained in the Cost Accounting department. Records *both quantities and monetary values* (Rates, Total NPR amounts) using pricing methods (FIFO, LIFO, Weighted Average).

| Comparison Attribute | Bin Card | Stores Ledger |
| :--- | :--- | :--- |
| **Location Maintained** | Physically inside the warehouse bin | Maintained in the Cost Accounting office |
| **Responsible Person** | Warehouse Storekeeper | Cost Accounting Clerk |
| **Contents Recorded** | Physical quantities only | Physical quantities and monetary values |
| **Timing of Posting** | Recorded instantly upon receipt/issue | Recorded after accounting documentation processing |

**Continuous Stock Verification:** Instead of shutting down the entire factory once a year for annual stocktaking, continuous verification audits a sample of bins daily. Discrepancies between bin cards and stores ledgers are investigated immediately.

## Selective Inventory Control: ABC Analysis and VED Analysis
In a manufacturing plant holding thousands of distinct components, managing every item with identical scrutiny is economically inefficient. Selective control focuses executive attention where monetary value or criticality is concentrated.

**1. ABC Analysis (Pareto Principle / 80-20 Rule)**
Classifies material inventory based on **Annual Monetary Consumption Value**:

| Category | % of Total Physical Inventory Items | % of Total Annual Rupee Consumption Value | Managerial Control Strategy |
| :--- | :--- | :--- | :--- |
| **A Items** | $10\%–15\%$ (Few items) | $70\%–80\%$ (Massive value) | Rigorous continuous monitoring, senior manager approval, low safety stock |
| **B Items** | $20\%–30\%$ (Moderate) | $15\%–25\%$ (Moderate value) | Standardized periodic reviews, normal EOQ control |
| **C Items** | $50\%–70\%$ (Bulk items) | $5\%–10\%$ (Low value) | Simple rule-of-thumb control, large batch orders, decentralized reordering |

**2. VED Analysis**
Classifies components based on **Criticality to Production Continuity**:
- **Vital (V):** Absence of the item causes immediate, catastrophic plant shutdown. High safety buffer maintained regardless of cost.
- **Essential (E):** Shortage causes serious operational disruption within hours or days.
- **Desirable (D):** Absence causes minor inconvenience without halting manufacturing lines.

## Just-in-Time (JIT) Inventory System
Developed pioneered by Toyota, **Just-in-Time (JIT)** is a lean pull-production philosophy under which raw materials are delivered by certified suppliers directly to the production line only when needed, virtually eliminating warehouse storage.

Key features of JIT:
- **Zero Inventory Philosophy:** Treats inventory as "muda" (waste) that conceals underlying production bottlenecks, machine breakdowns, and defects.
- **Pull Production (Kanban):** Downstream assembly operations pull parts from upstream work stations using visual Kanban authorization cards.
- **Long-Term Supplier Partnerships:** Works closely with a small number of trusted local suppliers who guarantee zero defective parts and precise hourly delivery schedules.
- **Total Quality Management (TQM):** Requires zero defects because there is no warehouse safety stock buffer to replace defective components.

## Beyond the Syllabus
1. **Backflush Costing:** Simplified costing method in JIT environments where material and production costs are not recorded until finished units are completed.
2. **FSN Analysis:** Classifies inventory based on movement velocity into Fast-moving (F), Slow-moving (S), and Non-moving (N) categories.
3. **RFID and Automated Barcoding:** Automated real-time inventory tracking using radio frequency identification tags.

## Quick Revision Box
- Raw materials represent 50% to 70% of total manufacturing cost.
- Inventory motives: transaction motive, precautionary motive, and speculative motive.
- EOQ formula: $\text{EOQ} = \sqrt{2AO / C}$; balances ordering costs with carrying costs.
- Reorder Level: $\text{ROL} = \text{Maximum Usage} \times \text{Maximum Lead Time}$.
- Minimum Level: $\text{ROL} - (\text{Normal Usage} \times \text{Normal Lead Time})$.
- Maximum Level: $\text{ROL} + \text{ROQ} - (\text{Minimum Usage} \times \text{Minimum Lead Time})$.
- Bin cards track physical quantities; stores ledgers track quantities and monetary values.
- ABC analysis classifies inventory by monetary usage (A: 70-80% value; B: 15-25%; C: 5-10%).
- JIT is a lean pull system aimed at zero inventory and continuous waste elimination.

## Exam-Style Questions
### Short questions
1. State the three motives for holding inventory.
2. Define Economic Order Quantity (EOQ) and state its formula.
3. Distinguish between ordering cost and carrying cost.
4. What is a Reorder Level and how is it calculated?
5. Differentiate between a Bin Card and a Stores Ledger.
6. What is ABC analysis of inventory control?

### 5-mark questions
1. A company requires 10,000 units of raw material annually. The purchase price is NPR 50 per unit, ordering cost is NPR 200 per order, and inventory carrying cost is $10\%$ of purchase price per year. Calculate: (a) EOQ, (b) Number of orders per year, and (c) Total Inventory Cost at EOQ.
2. Differentiate between a Bin Card and a Stores Ledger across purpose, maintainer, valuation, and posting timing.
3. Explain the procedure for setting Reorder Level, Minimum Level, and Maximum Level with appropriate formulas.
4. Describe the ABC analysis technique of selective inventory control and evaluate its managerial importance.

### 10-mark questions
1. Explain the meaning and significance of material control in manufacturing. Provide the mathematical model of the Economic Order Quantity (EOQ), graph the trade-off between ordering and carrying costs, and demonstrate what happens to total cost if order size deviates from EOQ.
2. Explain the perpetual inventory system in detail. Contrast physical bin cards with accounting stores ledgers. Given maximum consumption of 500 units/day, minimum of 200 units/day, normal of 350 units/day, lead time 12 to 18 days, emergency lead time 5 days, and EOQ of 6,000 units, compute all four stock control levels.

## Model Answers
**Question: A chemical enterprise requires 24,000 units of raw material per year. The ordering cost is NPR 600 per order. The purchase price per unit is NPR 40, and carrying cost is 15% of inventory value per year. Calculate the EOQ and the Total Inventory Cost at the EOQ. (5 marks)**

**Model Answer:**
Given data:
- Annual demand ($A$) = 24,000 units
- Ordering cost per order ($O$) = NPR 600
- Unit purchase price = NPR 40
- Carrying cost percentage = $15\%$
- Carrying cost per unit per year ($C$) = $40 \times 0.15 = \text{NPR } 6.00$

Step 1: Compute Economic Order Quantity (EOQ):
$$\text{EOQ} = \sqrt{\frac{2AO}{C}} = \sqrt{\frac{2 \times 24,000 \times 600}{6.00}} = \sqrt{\frac{28,800,000}{6.00}} = \sqrt{4,800,000} \approx 2,190.89 \text{ units}$$
Rounding to nearest whole unit: $\text{EOQ} \approx 2,191 \text{ units}$.

Step 2: Compute Total Inventory Cost (TIC) at EOQ:
$$\text{TIC} = \sqrt{2AOC} = \sqrt{2 \times 24,000 \times 600 \times 6.00} = \sqrt{172,800,000} = \text{NPR } 13,145.34$$
*(Check: Ordering Cost $= [24,000 / 2,191] \times 600 = \text{NPR } 6,572.34$; Carrying Cost $= [2,191 / 2] \times 6 = \text{NPR } 6,573.00$; Total $= \text{NPR } 13,145.34$)*

Conclusion: The optimal batch order size is 2,191 units, resulting in a minimized total inventory cost of NPR 13,145.34.

**Question: Explain the complete theoretical and quantitative framework of material control. Detail the setting of stock control levels, contrast bin cards with stores ledgers, and explain the ABC analysis technique. (10 marks)**

**Model Answer:**
1. Quantitative Framework of Material Control:
Material control encompasses the systematic procurement, handling, and issuance of production inputs. Setting scientific stock thresholds prevents both inventory stockouts and excessive capital lockup:
- **Reorder Level (ROL):** Triggers fresh purchasing when current stock reaches:
  $$\text{ROL} = \text{Maximum Consumption} \times \text{Maximum Lead Time}$$
- **Minimum Stock Level (Safety Stock):** Baseline protection against supplier delays:
  $$\text{Minimum Level} = \text{ROL} - (\text{Normal Consumption} \times \text{Normal Lead Time})$$
- **Maximum Stock Level:** Upper capacity bound to prevent capital waste:
  $$\text{Maximum Level} = \text{ROL} + \text{ROQ} - (\text{Minimum Consumption} \times \text{Minimum Lead Time})$$
- **Danger Level:** Emergency alert prompting express freight delivery:
  $$\text{Danger Level} = \text{Average Consumption} \times \text{Emergency Lead Time}$$

2. Perpetual Inventory System: Bin Cards vs. Stores Ledger:
- The perpetual inventory system provides continuous real-time stock balances without requiring annual factory shutdowns.
- **Bin Card:** Kept on the warehouse rack by the physical storekeeper, recording strictly physical quantities received and issued.
- **Stores Ledger:** Maintained in the Cost Accounting office, recording quantities, unit prices, and monetary inventory values.
- Continuous stocktaking verifies physical bin card balances against stores ledger figures daily.

3. ABC Analysis (Selective Inventory Control):
Applying Pareto's 80/20 rule to material inventories:
- **Category A (10% items, 70% value):** High-value critical materials. Managed using strict daily inventory audits, low safety stocks, and senior manager approval.
- **Category B (25% items, 20% value):** Moderate-value items. Managed via standard EOQ formulas and monthly reviews.
- **Category C (65% items, 10% value):** Low-value nuts, bolts, and consumables. Managed with simple visual reorder points and large batch orders to minimize administrative costs.

## Common Mistakes to Avoid
- Confusing carrying cost per unit per year ($C$) with carrying cost percentage ($C = \text{Price} \times \% $).
- In the Maximum Level formula, forgetting to subtract minimum usage during minimum lead time.
- Believing Bin Cards record rupee valuations; bin cards strictly record physical quantities.
- Misinterpreting ABC analysis as sorting items by physical quantity rather than annual monetary usage value.
- Assuming JIT inventory can be implemented without reliable suppliers and zero-defect quality control.
