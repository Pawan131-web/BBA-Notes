## Unit overview
Inventory management is the foundational operations discipline dedicated to determining the optimal stock levels, replenishment timing, and order quantities required to support continuous production and customer fulfillment while minimizing total carrying and ordering costs. This unit explores the multi-faceted role of inventories as buffers against supply chain volatility, seasonal spikes, and transit disruptions. Students examine the distinction between independent and dependent demand, analyze the four classic inventory cost categories, and evaluate continuous fixed-order-quantity (Q-systems) versus periodic fixed-time-period (P-systems) review models. Furthermore, the unit details the mathematical derivation of the classical Economic Order Quantity (EOQ) model, safety stock calculations under stochastic lead times, and selective inventory control techniques such as ABC, VED, and FSN analysis.

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Inventory** | Any idle physical stock of raw materials, work-in-progress (WIP), finished goods, or maintenance supplies held by an enterprise for future use or commercial sale. |
| **Holding (Carrying) Cost ($H$)** | The total cost associated with storing inventory over time, including capital interest cost, warehousing rent, insurance, handling, obsolescence, and shrinkage. |
| **Ordering (Setup) Cost ($S$)** | The fixed administrative cost incurred every time an order is placed with a supplier (or a machine line is retooled), independent of order size. |
| **Shortage (Stockout) Cost** | The financial penalty and loss of customer goodwill suffered when requested stock is unavailable to fulfill demand. |
| **Economic Order Quantity (EOQ)** | The optimal order batch size ($Q^*$) that mathematically minimizes the sum of annual inventory ordering and holding costs. |
| **Reorder Point (ROP)** | The predetermined inventory level at which a new replenishment order must be placed: $\text{ROP} = (\text{Daily Demand} \times \text{Lead Time}) + \text{Safety Stock}$. |
| **Safety Stock ($SS$)** | Buffer inventory held to protect against unexpected demand surges or supplier delivery delays during lead time. |
| **ABC Analysis** | An inventory classification technique based on Pareto's Principle ($80/20$ rule) dividing items into Class A (high monetary value), Class B (moderate value), and Class C (low value). |

## Concept and Strategic Role of Inventory Management
Inventories are both an operational necessity and a financial burden. For a typical manufacturing enterprise in Nepal, inventory represents between $20\%$ and $50\%$ of total corporate assets.

![EOQ Cost Minimization Curve](/notes-media/tu-operations-management/unit-04/fig-04-inventory-costs.svg)

**1. Types of Inventories Across the Supply Chain:**
- **Raw Materials & Purchased Parts:** Unprocessed inputs purchased from external vendors waiting to enter the manufacturing transformation process.
- **Work-in-Progress (WIP):** Semi-finished goods, components, and assemblies currently sitting on the factory floor between operational workstations.
- **Finished Goods:** Completed products stored in central factory warehouses or regional retail distribution hubs ready for customer shipment.
- **Maintenance, Repair, and Operating Supplies (MRO):** Machine spare parts, lubricants, cutting tools, and cleaning materials that support plant operations without becoming part of the physical product.

**2. Strategic Motives for Holding Inventory:**
- **Decoupling Operations:** Isolating sequential workstations so that a temporary machine breakdown in Department A does not immediately idle Department B.
- **Anticipating Seasonal Demand:** Accumulating stock ahead of known demand surges (e.g., breweries and beverage companies building inventory before Dashain and Tihar in Nepal).
- **Taking Advantage of Quantity Discounts:** Purchasing in large truckload batches to negotiate lower unit prices from bulk suppliers.
- **Hedging Against Price Inflation and Currency Fluctuations:** Pre-purchasing imported raw materials ahead of anticipated tariff increases or foreign exchange devaluation.

## Importance of Inventory, Cost Structures, and Dependent Demand
Balancing inventory requires analyzing four opposing cost categories and distinguishing demand dynamics.

**1. The Four Fundamental Inventory Cost Structures:**
- **Purchase / Item Cost ($C$):** The direct unit price paid to external suppliers or the direct factory manufacturing cost per unit.
- **Ordering / Setup Cost ($S$):** The fixed cost incurred per purchase order (clerical paperwork, electronic data interchange, vendor vetting, freight documentation) or per factory setup (changing machine dies, cleaning pipes).
- **Holding / Carrying Cost ($H$):** The expense of storing inventory over time, typically expressed as a percentage ($I$) of unit price ($H = I \times C$):
  - *Opportunity Cost of Capital:* Interest paid on borrowed bank funds tied up in idle stock ($10\% - 15\%$).
  - *Storage & Warehousing:* Floor space rent, security, climate control, and refrigeration power bills.
  - *Risk Costs:* Spoilage, expiration, breakage, pilferage, and design obsolescence.
- **Stockout / Shortage Cost:** Lost profit margins, rush expediting airfreight fees, production stoppages, and irreparable damage to brand reputation.

**2. Dependent vs. Independent Demand:**
- **Independent Demand:** Demand for finished products influenced strictly by external market forces and consumer purchasing behavior. It cannot be calculated directly; it must be forecasted statistically (e.g., consumer demand for ready-to-wear jackets).
- **Dependent Demand:** Demand for sub-assemblies, components, and raw materials derived mathematically from the production schedule of the parent finished item (e.g., the demand for zippers, buttons, and lining fabric is derived directly from the number of jackets scheduled to be produced). Dependent demand is managed via Material Requirements Planning (MRP) systems.

## Independent Demand and Continuous Inventory Review Systems
Independent demand inventory systems determine when to reorder and how much to reorder.

![Inventory Sawtooth Cycle and Reorder Point](/notes-media/tu-operations-management/unit-04/fig-04-eoq-sawtooth.svg)

**1. Continuous Review (Fixed-Order-Quantity / Q-System):**
- In a continuous review system, the inventory position is monitored continuously after every single transaction.
- When the inventory drops to or below a predetermined **Reorder Point (ROP)**, a fixed replenishment batch of size $Q$ (typically the EOQ) is ordered.
- *Advantage:* Lower required safety stock buffers due to constant monitoring; rapid response to demand surges.
- *Disadvantage:* Higher clerical and computerized tracking costs (requires real-time barcode or RFID scanning).

**2. Selective Inventory Control Techniques:**

| Technique | Classification Basis | Categorization & Control Strategy |
| :--- | :--- | :--- |
| **ABC Analysis** | Annual Monetary Usage Value ($\text{Usage} \times \text{Cost}$) | **Class A ($70-80\%$ value, $10-20\%$ items):** Tight daily control, low safety stock **Class B ($15-20\%$ value, $30\%$ items):** Moderate periodic control **Class C ($5-10\%$ value, $50\%$ items):** Simple two-bin control, high buffer |
| **VED Analysis** | Criticality to Production Operation | **Vital (V):** Essential; stockout halts factory **Essential (E):** Causes severe slowdown **Desirable (D):** Non-critical operating supplies |
| **FSN Analysis** | Movement / Consumption Speed | **Fast-moving (F):** High turnover, frequent orders **Slow-moving (S):** Moderate turnover **Non-moving (N):** Dead stock to be liquidated |

## Periodic Review Systems and Basic Economic Order Quantity Model
In contrast to continuous tracking, the Periodic Review System (Fixed-Time-Period / P-System) checks inventory levels at fixed, equal calendar intervals (e.g., every Monday or on the 1st of every month). At each review interval $P$, an order is placed for a variable quantity sufficient to bring the inventory position up to a target maximum level $T$.

**1. Derivation of the Classical Basic EOQ Model:**
The basic EOQ model assumes constant deterministic demand ($D$), fixed lead time ($L$), instantaneous receipt of order, no quantity discounts, and zero permitted stockouts.
- Total Annual Ordering Cost:
  $$\text{Annual Ordering Cost} = \left(\frac{D}{Q}\right) \times S$$
- Total Annual Holding Cost:
  $$\text{Annual Holding Cost} = \left(\frac{Q}{2}\right) \times H$$
- Total Annual Inventory Cost ($TC$):
  $$TC = \left(\frac{D}{Q}\right)S + \left(\frac{Q}{2}\right)H$$
To find the minimum total cost point, we differentiate $TC$ with respect to $Q$ and set it to zero:
$$\frac{d(TC)}{dQ} = -\frac{DS}{Q^2} + \frac{H}{2} = 0 \implies \frac{DS}{Q^2} = \frac{H}{2}$$
$$Q^2 = \frac{2DS}{H} \implies Q^* = \sqrt{\frac{2DS}{H}}$$

**2. Reorder Point (ROP) and Safety Stock:**
Under constant demand and lead time:
$$\text{ROP} = d \times L$$
Where $d = D / \text{Working Days per Year}$.
When demand varies with standard deviation $\sigma_d$, a safety stock buffer is added:
$$\text{ROP} = (d \times L) + Z \times \sigma_d \times \sqrt{L}$$
Where $Z$ is the standard normal z-score corresponding to the desired service level (e.g., $Z = 1.65$ for $95\%$ cycle service level).

**Formula Symbol Breakdown:**
| Symbol | Definition | Unit / Context |
| :--- | :--- | :--- |
| $D$ | Annual customer demand | Units per year |
| $Q^*$ | Economic Order Quantity | Units per order batch |
| $S$ | Fixed ordering or setup cost per order | NPR per order |
| $H$ | Annual inventory holding cost per unit per year | NPR per unit per year |
| $d$ | Average daily demand | Units per day |
| $L$ | Supplier lead time | Days |
| $Z$ | Standard normal service level coefficient | Z-score value |

> **Example:**
> Gorkha Brewery Ltd. in Nawalparasi packages beer into crown glass bottles. The plant has an annual demand of $1,200,000\text{ bottles}$. The procurement ordering cost is $\text{NPR } 4,500$ per order. The unit cost of a glass bottle is $\text{NPR } 15$, and the annual inventory holding cost is estimated at $20\%$ of unit value per year. The plant operates 300 days a year, and the glass factory lead time is 5 working days.
>
> *Step-by-Step Mathematical Computation:*
> 1. Determine Unit Holding Cost ($H$):
>    $$H = 20\% \times \text{NPR } 15 = \text{NPR } 3.00\text{ per bottle per year}$$
> 2. Compute Economic Order Quantity ($Q^*$):
>    $$Q^* = \sqrt{\frac{2 \times D \times S}{H}} = \sqrt{\frac{2 \times 1,200,000 \times 4,500}{3.00}} = \sqrt{\frac{10,800,000,000}{3}} = \sqrt{3,600,000,000} = 60,000\text{ bottles}$$
> 3. Calculate Optimal Number of Orders per Year ($N$):
>    $$N = \frac{D}{Q^*} = \frac{1,200,000}{60,000} = 20\text{ orders per year}$$
> 4. Calculate Total Minimum Annual Inventory Cost:
>    $$\text{Total Ordering Cost} = 20 \times 4,500 = \text{NPR } 90,000$$
>    $$\text{Total Holding Cost} = \left(\frac{60,000}{2}\right) \times 3.00 = 30,000 \times 3.00 = \text{NPR } 90,000$$
>    $$\text{Total Inventory Cost} = 90,000 + 90,000 = \text{NPR } 180,000$$
>    *(Notice that at EOQ, Annual Ordering Cost exactly equals Annual Holding Cost).*
> 5. Compute Reorder Point (ROP):
>    - Daily Demand ($d$) = $1,200,000 / 300\text{ days} = 4,000\text{ bottles/day}$.
>    $$\text{ROP} = d \times L = 4,000\text{ bottles/day} \times 5\text{ days} = 20,000\text{ bottles}$$
>    *Operational Decision:* When the stock in the warehouse drops to 20,000 bottles, a replenishment purchase order for 60,000 bottles must be issued immediately.

> **Mnemonic:** Remember the components of EOQ total cost using **D-O-H**:
> - **D** - Demand (Annual volume $D$)
> - **O** - Ordering cost per order ($S$)
> - **H** - Holding cost per unit per year ($H$)

## Beyond the Syllabus
1. **Just-in-Time (JIT) and Kanban:** Eliminating inventory holding entirely by coordinating suppliers to deliver small batches directly to the assembly line hours before use.
2. **Vendor-Managed Inventory (VMI):** Upstream suppliers monitor downstream retail inventories remotely via electronic data feeds and replenish shelves automatically.
3. **EPQ (Economic Production Quantity):** Modifying EOQ for non-instantaneous batch production where items are produced and consumed concurrently.

## Quick Revision Box
- The 4 types of inventory are raw materials, work-in-progress (WIP), finished goods, and MRO supplies.
- Independent demand is market-driven; dependent demand is derived from finished goods schedules.
- The 4 inventory costs are purchase cost, ordering cost, holding cost, and stockout cost.
- EOQ balances annual ordering cost and annual holding cost to minimize total inventory expense.
- At the EOQ point, annual holding cost mathematically equals annual ordering cost.
- Reorder Point (ROP) equals daily demand multiplied by lead time, plus safety stock.
- ABC analysis classifies inventory by annual monetary usage based on the $80/20$ Pareto rule.
- Continuous review (Q-system) monitors stock continuously; periodic review (P-system) checks at fixed intervals.

## Exam-Style Questions
### Short questions
1. Define inventory in an operations system.
2. List four types of inventories held by a manufacturing plant.
3. What is the fundamental difference between independent and dependent demand?
4. State the four major cost categories associated with inventory management.
5. What is the Economic Order Quantity (EOQ)?
6. At the EOQ point, what is the mathematical relationship between annual ordering cost and holding cost?
7. Define Reorder Point (ROP).
8. Explain the basis of ABC inventory analysis.

### 5-mark questions
9. Derive mathematically the classical Economic Order Quantity (EOQ) formula.
10. Differentiate between continuous review (Q-system) and periodic review (P-system) inventory control models.
11. Describe the principles and management implications of ABC inventory classification.
12. A company faces an annual demand of 10,000 units. Ordering cost is NPR 500 per order, and unit holding cost is NPR 4 per year. Calculate the EOQ, annual ordering cost, and annual holding cost.

### 10-mark questions
13. Define inventory management. Discuss in detail the strategic importance of holding inventory, the types of inventory costs, and the mathematical mechanics of the Economic Order Quantity (EOQ) model. Provide a complete numerical illustration showing EOQ, number of orders, total costs, and reorder point.
14. "Selective inventory control allows management to focus strict supervisory control where it matters most financially." Critically analyze this statement by evaluating ABC, VED, and FSN inventory classification techniques and their integration in modern enterprise resource planning (ERP) systems.

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* What is the mathematical relationship between annual ordering cost and annual holding cost at the Economic Order Quantity (EOQ) point?
*Answer:* At the Economic Order Quantity ($Q^*$) point, the annual ordering cost mathematically equals the annual holding cost. This equality occurs because the total annual inventory cost curve reaches its absolute minimum at the intersection point where the downward-sloping ordering cost curve [$(D/Q) \times S$] crosses the upward-sloping holding cost line [$(Q/2) \times H$]. Setting the derivative of total cost with respect to $Q$ equal to zero confirms that $(D/Q^*)S = (Q^*/2)H$.

**Model Answer 2 (Short Question):**
*Question:* Distinguish between independent demand and dependent demand.
*Answer:*
- **Independent Demand:** Demand for finished products or service outputs that is influenced directly by external market forces, customer buying habits, and macroeconomic trends. It cannot be calculated from internal operations; it must be forecasted statistically (e.g., consumer market demand for motorcycles).
- **Dependent Demand:** Demand for sub-assemblies, components, raw materials, and parts that is directly derived from the production schedule of parent independent items. It is calculated deterministically via a Bill of Materials (BOM) within Material Requirements Planning (MRP) systems (e.g., demand for motorcycle tires and engines).

**Model Answer 3 (5-Mark Question):**
*Question:* Describe the principles and management implications of ABC inventory classification.
*Answer:* ABC analysis is a selective inventory management technique based on Vilfredo Pareto's Principle ($80/20$ rule), dividing inventory into three distinct classes based on annual monetary usage value ($\text{Usage Value} = \text{Annual Demand} \times \text{Unit Cost}$):
1. **Class A Items (High Value):** Represent approximately $70\%$ to $80\%$ of total inventory monetary expenditure, but account for only $10\%$ to $20\%$ of physical stock items. *Management:* Demands rigorous perpetual tracking, daily cycle counting, tight executive oversight, accurate forecasting, and minimal safety stock to minimize locked-in working capital.
2. **Class B Items (Moderate Value):** Represent about $15\%$ to $20\%$ of total monetary value and $30\%$ of total inventory items. *Management:* Subject to standard periodic review controls and moderate safety stock buffers.
3. **Class C Items (Low Value):** Represent only $5\%$ to $10\%$ of total monetary expenditure, yet comprise $50\%$ of physical items (screws, washers, labels). *Management:* Controlled via simple, low-cost two-bin systems with large bulk orders and generous safety stocks to prevent administrative stockouts.

**Model Answer 4 (10-Mark Question):**
*Question:* Define inventory management. Discuss in detail the strategic importance of holding inventory, the types of inventory costs, and the mathematical mechanics of the Economic Order Quantity (EOQ) model. Provide a complete numerical illustration showing EOQ, number of orders, total costs, and reorder point.
*Answer:*
Inventory management is the planning, coordinating, and controlling of physical stock levels to ensure continuous operational production and customer satisfaction while minimizing total inventory-related capital and operating expenditures.

**1. Strategic Motives for Holding Inventory:**
Enterprises maintain stock for four vital reasons:
- *Decoupling Workstations:* Isolating interdependent assembly stages against temporary machine breakdowns.
- *Handling Seasonal Volatility:* Pre-building stock ahead of peak market surges.
- *Capturing Economies of Scale:* Ordering in full truckloads to secure bulk quantity discounts.
- *Hedging Against Market Shocks:* Stockpiling imported raw materials ahead of port delays, currency depreciation, or raw material commodity inflation.

**2. The Four Inventory Cost Pillars:**
- *Item Purchase Cost ($C$):* The gross purchase price paid to suppliers.
- *Ordering Cost ($S$):* Fixed administrative, inspection, and freight documentation expense per purchase order.
- *Carrying / Holding Cost ($H$):* Capital interest, warehousing rent, refrigeration energy, insurance, and obsolescence expense per unit per year.
- *Shortage Cost:* Lost sales contribution, penalties, and damaged customer goodwill.

**3. Mathematical Derivation of EOQ:**
Total annual inventory cost ($TC$) balances ordering and holding costs:
$$TC = \left(\frac{D}{Q}\right)S + \left(\frac{Q}{2}\right)H$$
Differentiating with respect to order quantity $Q$ and equating to zero:
$$\frac{d(TC)}{dQ} = -\frac{DS}{Q^2} + \frac{H}{2} = 0 \implies Q^* = \sqrt{\frac{2DS}{H}}$$

**4. Comprehensive Numerical Illustration:**
A pharmaceutical laboratory in Birgunj uses an active chemical ingredient with the following operating parameters:
- Annual demand ($D$) = $50,000\text{ kg}$
- Ordering cost ($S$) = $\text{NPR } 2,500\text{ per order}$
- Unit purchase cost ($C$) = $\text{NPR } 200\text{ per kg}$
- Inventory holding cost ($H$) = $25\%$ of unit cost per year $= 0.25 \times 200 = \text{NPR } 50\text{ per kg/year}$
- Working days per year = $250\text{ days}$
- Supplier lead time ($L$) = $6\text{ days}$

*Step-by-Step Calculations:*
1. Economic Order Quantity ($Q^*$):
   $$Q^* = \sqrt{\frac{2 \times 50,000 \times 2,500}{50}} = \sqrt{\frac{250,000,000}{50}} = \sqrt{5,000,000} \approx 2,236.07\text{ kg (Order 2,236 kg)}$$
2. Annual Number of Orders ($N$):
   $$N = \frac{50,000}{2,236} \approx 22.36\text{ orders per year}$$
3. Annual Total Inventory Cost:
   $$\text{Ordering Cost} = 22.36 \times 2,500 = \text{NPR } 55,900$$
   $$\text{Holding Cost} = \left(\frac{2,236}{2}\right) \times 50 = 1,118 \times 50 = \text{NPR } 55,900$$
   $$\text{Total Cost} = 55,900 + 55,900 = \text{NPR } 111,800$$
4. Reorder Point (ROP):
   - Daily Demand ($d$) = $50,000 / 250 = 200\text{ kg/day}$.
   $$\text{ROP} = d \times L = 200\text{ kg/day} \times 6\text{ days} = 1,200\text{ kg}$$
   *Decision:* When chemical stock in the warehouse falls to $1,200\text{ kg}$, an order for $2,236\text{ kg}$ must be placed with the chemical supplier.

## Common Mistakes to Avoid
- Expressing holding cost ($H$) as a simple percentage without multiplying by the unit item price ($H = I \times C$).
- Confusing annual demand ($D$) with daily demand ($d$).
- Forgetting that annual ordering cost and annual holding cost are equal at the EOQ point.
- Calculating Reorder Point without multiplying daily demand by lead time.
- Classifying inventory in ABC analysis based on unit purchase price alone rather than total annual monetary usage value ($\text{Demand} \times \text{Price}$).
- Assuming that EOQ determines the reorder timing (EOQ determines *how much* to order; ROP determines *when* to order).
