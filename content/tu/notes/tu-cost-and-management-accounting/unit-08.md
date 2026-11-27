## Unit overview
Standard costing represents the preeminent quantitative control system utilized in industrial manufacturing to benchmark efficiency, evaluate executive performance, and control operational expenditures. By establishing scientifically pre-determined cost standards for raw materials, direct labor, and factory overheads, standard costing enables management by exception—focusing executive scrutiny exclusively on significant discrepancies (variances) between planned targets and actual performance. This unit examines the foundational architecture and setting of standard costs. It establishes mathematical models for decomposing total material variances into price, usage, mix, and yield components. Furthermore, it analyzes direct labor variances across rate, efficiency, and idle time, and formulates variance analysis models for variable and fixed factory overheads.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Standard Cost | A scientifically predetermined target cost establishing what a unit of product should cost under efficient conditions. |
| Variance Analysis | The quantitative measurement, decomposition, and reporting of differences between standard costs and actual costs. |
| Favorable Variance (F) | An operational result where actual cost incurred is less than the standard cost allowed ($AC < SC$). |
| Adverse Variance (A) | An operational result where actual cost incurred exceeds the standard cost allowed ($AC > SC$). |
| Material Price Variance (MPV) | The variance caused by paying a different price per unit of raw material than the standard price. |
| Material Usage Variance (MUV) | The variance caused by consuming more or less physical material quantity than standard allowances. |
| Labour Rate Variance (LRV) | The variance caused by paying a different wage rate per labor hour than standard rate benchmarks. |
| Labour Efficiency Variance (LEV) | The variance caused by taking more or fewer labor hours than allowed to complete the actual output. |

## Standard Costing Framework and Variance Analysis

> **Mnemonic:** Remember the primary variance components using **P-Q / R-E**: Material uses **P**rice and **Q**uantity (Usage); Labour uses **R**ate and **E**fficiency.

| Variance Category | Specific Variance Formula | Primary Manager Responsible | Common Operational Causes |
| :--- | :--- | :--- | :--- |
| **Material Price (MPV)** | $(SP - AP) \times AQ$ | Purchasing Manager | Market price inflation, rush orders, freight charges |
| **Material Usage (MUV)** | $(SQ - AQ) \times SP$ | Factory Supervisor | Careless handling, machine scrap, defective tooling |
| **Labour Rate (LRV)** | $(SR - AR) \times AH$ | HR / Personnel Manager | Wage rate renegotiations, overtime premiums |
| **Labour Efficiency (LEV)** | $(SH - AH) \times SR$ | Production Foremen | Worker training deficits, poor machinery maintenance |
| **Labour Idle Time (ITV)** | $\text{Idle Hours} \times SR$ | Plant Maintenance | Power blackouts, machinery breakdown (Always Adverse) |

Standard Costing is a proactive control system that compares actual manufacturing expenditures against scientifically established target standards.

![Standard Costing Variance Analysis Hierarchy](/notes-media/tu-cost-and-management-accounting/unit-08/fig-01-variance-tree-hierarchy.svg)

The standard costing control cycle operates in four continuous stages:
1. **Setting Realistic Standards:** Engineering studies, time-and-motion blueprints, and supplier market surveys establish standard quantities ($SQ$) and standard prices ($SP$).
2. **Recording Actual Costs:** The cost accounting system accumulates actual quantities consumed ($AQ$) and actual prices paid ($AP$).
3. **Computing Cost Variances:** Variances are calculated:
   $$\text{Cost Variance} = \text{Standard Cost for Actual Output } (SC) - \text{Actual Cost } (AC)$$
   - If $SC > AC \implies$ **Favorable Variance (F)** (Profit booster)
   - If $SC < AC \implies$ **Adverse / Unfavorable Variance (A)** (Cost overrun)
4. **Investigating Causes and Corrective Action:** Applying Management by Exception to identify root causes (e.g., poor machine maintenance causing material scrap) and taking corrective operational steps.

## Material Cost Variances: Material Price Variance (MPV)
The **Total Material Cost Variance (MCV)** measures the overall difference between what direct materials should have cost for the actual output produced and what they actually cost:

$$\text{MCV} = \text{Standard Cost of Material (SC)} - \text{Actual Cost of Material (AC)}$$
$$\text{MCV} = (SQ \times SP) - (AQ \times AP)$$

![Material Variance Graphical Matrix](/notes-media/tu-cost-and-management-accounting/unit-08/fig-02-material-variance-matrix.svg)

The **Material Price Variance (MPV)** isolates the portion of MCV caused strictly by paying a different price per unit of material than planned:

$$\text{MPV} = (\text{Standard Price} - \text{Actual Price}) \times \text{Actual Quantity} = (SP - AP) \times AQ$$

- *Causes of Adverse MPV:* Sudden market price increases, purchasing in rush small batches (losing bulk discounts), paying premium express freight, or purchasing higher-grade materials than specified.
- *Responsibility:* The Purchasing (Procurement) Manager is held accountable.

## Material Usage (Quantity) Variance (MUV)
The **Material Usage Variance (MUV)** isolates the portion of material variance caused strictly by physical consumption discrepancies:

$$\text{MUV} = (\text{Standard Quantity for Actual Output} - \text{Actual Quantity}) \times \text{Standard Price} = (SQ - AQ) \times SP$$

- *Causes of Adverse MUV:* Careless machine operation by workers, poor quality raw materials generating excess scrap, defective machinery tooling, or theft/pilferage in the factory.
- *Responsibility:* The Factory Production Supervisor is held accountable.

**Fundamental Verification Rule:**
$$\text{MCV} = \text{MPV} + \text{MUV}$$

## Material Mix Variance (MMV)
When a manufacturing recipe blends two or more distinct raw materials (e.g., mixing chemical A and chemical B in fertilizer or paint manufacturing), changing the proportion of ingredients alters total cost.

The **Material Mix Variance (MMV)** isolates the cost effect of deviating from standard recipe proportions:

$$\text{MMV} = (\text{Revised Standard Quantity} - \text{Actual Quantity}) \times \text{Standard Price} = (RSQ - AQ) \times SP$$

Where the Revised Standard Quantity ($RSQ$) recalculates total actual input weight based on standard recipe ratios:
$$RSQ = 	ext{Total Actual Quantity of All Materials} 	imes \left(\frac{	ext{Standard Quantity of Item}}{	ext{Total Standard Quantity of All Materials}}\right)$$

## Material Yield Variance (MYV)
The **Material Yield Variance (MYV)** measures the difference between actual finished production output and standard expected output from the materials consumed:

$$	ext{MYV} = (	ext{Actual Yield} - 	ext{Standard Yield for Actual Input}) 	imes 	ext{Standard Output Cost per Unit}$$

Alternatively, expressed on an input basis:
$$	ext{MYV} = (SQ - RSQ) 	imes SP$$

Verification: $	ext{MUV} = 	ext{MMV} + 	ext{MYV}$.

## Labour Cost Variances: Labour Rate Variance (LRV)
The **Total Labour Cost Variance (LCV)** measures the difference between standard labor cost allowed for actual output and actual wages paid:

$$	ext{LCV} = 	ext{Standard Labour Cost (SLC)} - 	ext{Actual Labour Cost (ALC)}$$
$$	ext{LCV} = (SH 	imes SR) - (AH 	imes AR)$$

The **Labour Rate Variance (LRV)** isolates wage rate differences:

$$	ext{LRV} = (	ext{Standard Rate} - 	ext{Actual Rate}) 	imes 	ext{Actual Hours Paid} = (SR - AR) 	imes AH$$

- *Causes of Adverse LRV:* Unplanned wage hikes, deploying high-wage skilled craftsmen on low-skill tasks, or paying emergency overtime wage premiums.
- *Responsibility:* Human Resources (Personnel) Manager and shop-floor scheduling supervisors.

## Labour Efficiency Variance (LEV)
The **Labour Efficiency Variance (LEV)** measures whether workers completed the output in more or fewer hours than standard engineering benchmarks:

$$	ext{LEV} = (	ext{Standard Hours for Actual Output} - 	ext{Actual Productive Hours}) 	imes 	ext{Standard Rate} = (SH - AH_{	ext{worked}}) 	imes SR$$

- *Causes of Adverse LEV:* Inadequate worker training, poor shop-floor lighting or ventilation, sub-standard materials jamming machines, or low worker morale.
- *Responsibility:* Production Foremen and Works Supervisors.

## Labour Idle Time Variance (ITV)
When paid working hours are lost to abnormal disruptions (power cuts, machinery breakdowns, material stockouts), this cost is isolated as the **Labour Idle Time Variance (ITV)**:

$$	ext{ITV} = 	ext{Abnormal Idle Hours} 	imes 	ext{Standard Rate}$$

- *Note:* Idle time variance is **always adverse (A)** because idle time produces zero productive output.

**Fundamental Verification Rule:**
$$	ext{LCV} = 	ext{LRV} + 	ext{LEV} + 	ext{ITV}$$

## Overhead Variance Analysis: Variable and Fixed Overheads
Overhead variance analysis evaluates spending efficiency and facility capacity utilization:

**1. Variable Overhead Variances:**
- Variable Overhead Expenditure (Spending) Variance:
  $$VOH_{	ext{exp}} = (SR_v - AR_v) 	imes AH$$
- Variable Overhead Efficiency Variance:
  $$VOH_{	ext{eff}} = (SH - AH) 	imes SR_v$$

**2. Fixed Overhead Variances:**
- Fixed Overhead Budget (Expenditure) Variance:
  $$FOH_{	ext{budget}} = 	ext{Budgeted Fixed Overhead} - 	ext{Actual Fixed Overhead}$$
- Fixed Overhead Volume Variance:
  $$FOH_{	ext{volume}} = (Actual Output - Budgeted Output) 	imes Standard Fixed Overhead Rate$$

**Worked Example: Comprehensive Material and Labour Variance Calculation**
> **Example:** A furniture plant in Hetauda manufactures wooden chairs.
> - Material Standard per chair: 4 meters of timber at NPR 150/meter ($SQ = 4, SP = 150$).
> - Labour Standard per chair: 3 hours at NPR 80/hour ($SH = 3, SR = 80$).
> During Baisakh, the plant produced 500 chairs:
> - Actual Material Consumed: 2,100 meters purchased at NPR 160/meter ($AQ = 2,100, AP = 160$).
> - Actual Labour: 1,450 hours paid at NPR 78/hour ($AH = 1,450, AR = 78$), including 50 hours of abnormal idle time due to electricity blackout.
>
> **Step-by-step calculation:**
> 1. Standard allowances for 500 chairs:
>    $$SQ = 500 	imes 4 = 2,000 	ext{ meters}; \quad SH = 500 	imes 3 = 1,500 	ext{ hours}$$
> 2. Material Variances:
>    $$	ext{MCV} = (SQ 	imes SP) - (AQ 	imes AP) = (2,000 	imes 150) - (2,100 	imes 160) = 300,000 - 336,000 = 	ext{NPR } 36,000 	ext{ (A)}$$
>    $$	ext{MPV} = (SP - AP) 	imes AQ = (150 - 160) 	imes 2,100 = -10 	imes 2,100 = 	ext{NPR } 21,000 	ext{ (A)}$$
>    $$	ext{MUV} = (SQ - AQ) 	imes SP = (2,000 - 2,100) 	imes 150 = -100 	imes 150 = 	ext{NPR } 15,000 	ext{ (A)}$$
>    *Check:* $21,000 	ext{ (A)} + 15,000 	ext{ (A)} = 36,000 	ext{ (A)}$.
> 3. Labour Variances:
>    $$	ext{LCV} = (SH 	imes SR) - (AH 	imes AR) = (1,500 	imes 80) - (1,450 	imes 78) = 120,000 - 113,100 = 	ext{NPR } 6,900 	ext{ (F)}$$
>    $$	ext{LRV} = (SR - AR) 	imes AH = (80 - 78) 	imes 1,450 = +2 	imes 1,450 = 	ext{NPR } 2,900 	ext{ (F)}$$
>    $$	ext{Actual Productive Hours Worked} = 1,450 - 50 = 1,400 	ext{ hours}$$
>    $$	ext{LEV} = (SH - AH_{	ext{worked}}) 	imes SR = (1,500 - 1,400) 	imes 80 = +100 	imes 80 = 	ext{NPR } 8,000 	ext{ (F)}$$
>    $$	ext{ITV} = 50 	ext{ idle hours} 	imes 80 = 	ext{NPR } 4,000 	ext{ (A)}$$
>    *Check:* $2,900 	ext{ (F)} + 8,000 	ext{ (F)} - 4,000 	ext{ (A)} = 	ext{NPR } 6,900 	ext{ (F)}$.

## Beyond the Syllabus
1. **Investigation of Variances: Statistical Control Charts:** Using $\pm 2$ standard deviation control bands to filter random operational noise from systemic failures.
2. **Planning vs. Operational Variances:** Decomposing variances into realistic market revisions (planning) vs shop-floor efficiency (operational).
3. **Kaizen Costing:** Japanese philosophy of continuous monthly cost reduction targets replacing static historical standards.

## Quick Revision Box
- Standard costs are predetermined benchmarks establishing what products should cost.
- Variance = Standard Cost for actual output minus Actual Cost incurred.
- Positive result indicates Favorable (F); negative indicates Adverse (A).
- Material Cost Variance: $	ext{MCV} = 	ext{MPV} + 	ext{MUV}$.
- Material Price Variance: $	ext{MPV} = (SP - AP) 	imes AQ$; Purchasing Manager responsible.
- Material Usage Variance: $	ext{MUV} = (SQ - AQ) 	imes SP$; Production Supervisor responsible.
- Labour Cost Variance: $	ext{LCV} = 	ext{LRV} + 	ext{LEV} + 	ext{ITV}$.
- Idle Time Variance is always Adverse ($	ext{ITV} = 	ext{Idle Hours} 	imes SR$).

## Exam-Style Questions
### Short questions
1. Define Standard Costing and state its primary objective.
2. Distinguish between a favorable variance and an adverse variance.
3. State the formula for Material Price Variance (MPV).
4. State the formula for Labour Efficiency Variance (LEV).
5. Why is Labour Idle Time Variance always adverse?
6. What is the fundamental verification relationship between MCV, MPV, and MUV?

### 5-mark questions
1. Standard material required to produce 1 unit of product is 5 kg at NPR 20 per kg. During a month, 1,000 units of product were manufactured using 5,400 kg of material costing NPR 102,600. Compute: (a) Material Cost Variance, (b) Material Price Variance, and (c) Material Usage Variance.
2. Differentiate between Standard Costing and Historical Costing across timing, control mechanism, and managerial value.
3. Standard labor time for an operation is 8 hours at NPR 40 per hour. A worker completed the task in 7 hours and was paid at NPR 42 per hour. Compute LRV, LEV, and LCV.
4. Explain the causes of Material Price Variance and Material Usage Variance and assign managerial responsibility for each.

### 10-mark questions
1. Explain the complete theoretical and quantitative framework of Standard Costing. Detail the methodology for setting standards for materials and labor. Construct the complete variance tree for material and labor costs with formulas and verification checks.
2. The standard cost card for a chemical compound specifies:
   - Material A: 60 kg @ NPR 50 per kg = NPR 3,000
   - Material B: 40 kg @ NPR 80 per kg = NPR 3,200
   Standard input 100 kg produces a standard output of 90 kg finished compound (10% normal loss).
   During a period, actual production was 1,800 kg of finished compound, for which actual consumption was:
   - Material A: 1,300 kg @ NPR 48 per kg
   - Material B: 900 kg @ NPR 85 per kg
   Calculate: (a) Material Cost Variance, (b) Material Price Variance, (c) Material Usage Variance, (d) Material Mix Variance, and (e) Material Yield Variance. Verify all calculations.

## Model Answers
**Question: Standard labor hours allowed to produce 1 unit of a product is 4 hours at a standard wage rate of NPR 50 per hour. During a period, 500 units were produced. Actual labor hours paid were 2,100 hours at NPR 52 per hour. 100 hours were wasted due to an unexpected power outage. Calculate: (a) Labour Cost Variance, (b) Labour Rate Variance, (c) Labour Efficiency Variance, and (d) Labour Idle Time Variance. (5 marks)**

**Model Answer:**
Given data:
- Standard hours per unit = 4 hours
- Standard rate ($SR$) = NPR 50 per hour
- Actual output = 500 units
- Total standard hours for actual output ($SH$) = $500 	imes 4 = 2,000 	ext{ hours}$
- Actual hours paid ($AH$) = 2,100 hours
- Actual wage rate ($AR$) = NPR 52 per hour
- Abnormal idle time = 100 hours; Actual productive hours worked ($AH_{	ext{worked}}$) = $2,100 - 100 = 2,000 	ext{ hours}$

Step 1: Compute Total Labour Cost Variance (LCV):
$$	ext{Standard Cost} = SH 	imes SR = 2,000 	imes 50 = 	ext{NPR } 100,000$$
$$	ext{Actual Cost} = AH 	imes AR = 2,100 	imes 52 = 	ext{NPR } 109,200$$
$$	ext{LCV} = 100,000 - 109,200 = 	ext{NPR } 9,200 	ext{ (Adverse)}$$

Step 2: Compute Labour Rate Variance (LRV):
$$	ext{LRV} = (SR - AR) 	imes AH = (50 - 52) 	imes 2,100 = -2 	imes 2,100 = 	ext{NPR } 4,200 	ext{ (Adverse)}$$

Step 3: Compute Labour Efficiency Variance (LEV):
$$	ext{LEV} = (SH - AH_{	ext{worked}}) 	imes SR = (2,000 - 2,000) 	imes 50 = 0 	imes 50 = 	ext{NPR } 0.00 	ext{ (Nil)}$$

Step 4: Compute Labour Idle Time Variance (ITV):
$$	ext{ITV} = 	ext{Idle Hours} 	imes SR = 100 	imes 50 = 	ext{NPR } 5,000 	ext{ (Adverse)}$$

Verification:
$$	ext{LCV} = 	ext{LRV} + 	ext{LEV} + 	ext{ITV} = 4,200 	ext{ (A)} + 0 + 5,000 	ext{ (A)} = 	ext{NPR } 9,200 	ext{ (A)}$$

Conclusion: The total adverse labor variance of NPR 9,200 was caused by paying NPR 2/hour above standard (NPR 4,200 A) and losing 100 hours to power outages (NPR 5,000 A).

**Question: Explain the complete theoretical and quantitative architecture of Standard Costing and Variance Analysis. Detail how material and labor variances are decomposed into price/rate and usage/efficiency elements, and analyze how corporate controllers use Management by Exception to enforce accountability. (10 marks)**

**Model Answer:**
1. Theoretical Foundations of Standard Costing:
Standard Costing is a forward-looking managerial control system that establishes benchmark efficiency targets before manufacturing commences. Its primary objectives are:
- Facilitating cost control through variance analysis.
- Assisting in reliable pricing based on standard production costs.
- Promoting Management by Exception (MBE)—directing executive attention only to operations that significantly deviate from planned benchmarks.

2. Decomposition of Variances:
- **Material Variances:** Total Material Cost Variance ($MCV = [SQ 	imes SP] - [AQ 	imes AP]$) decomposes into:
  - Material Price Variance ($	ext{MPV} = [SP - AP] 	imes AQ$): Measures procurement efficiency. Controlled by the Purchasing Manager.
  - Material Usage Variance ($	ext{MUV} = [SQ - AQ] 	imes SP$): Measures physical shop-floor consumption efficiency. Controlled by the Factory Supervisor.
  - Multi-material recipes further split MUV into Material Mix Variance (MMV) and Material Yield Variance (MYV).
- **Labour Variances:** Total Labour Cost Variance ($LCV = [SH 	imes SR] - [AH 	imes AR]$) decomposes into:
  - Labour Rate Variance ($	ext{LRV} = [SR - AR] 	imes AH$): Wage rate changes and overtime premiums.
  - Labour Efficiency Variance ($	ext{LEV} = [SH - AH_{	ext{worked}}] 	imes SR$): Worker pace and productivity.
  - Labour Idle Time Variance ($	ext{ITV} = 	ext{Idle Hours} 	imes SR$): Abnormal downtime cost (always adverse).

3. Management by Exception in Practice:
Rather than reading thousands of daily transaction entries, executives review variance dashboards.
- Minor variances within statistical tolerance ($\pm 2\%$) are accepted as random normal operational noise.
- Substantial adverse variances (e.g., $15\%$ material scrap or heavy idle time) trigger immediate operational investigations, ensuring prompt remedial intervention without wasting executive time.

## Common Mistakes to Avoid
- Multiplying the price difference by Standard Quantity instead of Actual Quantity in MPV.
- In MUV, using Actual Price instead of Standard Price ($SP$).
- Calculating standard hours or quantities for budgeted output instead of actual output produced.
- Forgetting that Idle Time Variance is always adverse (A).
- Failing to verify that sub-variances sum up to total cost variance ($	ext{MCV} = 	ext{MPV} + 	ext{MUV}$; $	ext{LCV} = 	ext{LRV} + 	ext{LEV} + 	ext{ITV}$).
