## Unit overview
Overheads represent the aggregate of all indirect production expenditures—indirect materials, indirect labor, and indirect expenses—that cannot be conveniently traced directly to specific product units. In modern capital-intensive and automated manufacturing facilities, overhead costs constitute an expanding share of total production cost. Accurately tracking, allocating, apportioning, and absorbing overheads into cost units is critical for scientific pricing and inventory valuation. This unit examines the structural classification of overheads by element, function, and behavior. It details the operational mechanics of overhead cost allocation and primary and secondary departmental apportionment. Furthermore, it formulates methods for calculating predetermined overhead absorption rates based on production volume, direct labor hours, and machine hours, and analyzes the treatment of under-absorption and over-absorption.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Overhead Cost | The aggregate of indirect materials, indirect labor, and indirect expenses incurred across the enterprise. |
| Cost Allocation | The direct, whole assignment of an identifiable overhead cost item to a specific department or cost center. |
| Cost Apportionment | The pro-rata distribution of common, shared overhead expenses across departments on an equitable basis. |
| Primary Distribution | The initial assignment of overhead expenses to both production and service departments. |
| Secondary Distribution | The re-apportionment of service department costs (e.g., canteen, boiler house) to production departments. |
| Overhead Absorption | The process of charging departmental factory overheads to individual product units or jobs. |
| Predetermined Overhead Rate | An estimated rate calculated before the accounting period: $\text{Budgeted Overhead} / \text{Budgeted Activity Base}$. |
| Under / Over Absorption | The difference between actual overhead incurred and overhead absorbed into production using standard rates. |

## Overhead Classification by Element, Function, and Behavior
Overhead costs represent the non-direct foundation of modern manufacturing operations and are classified across three distinct dimensions:

![Overhead Accounting Flow: Allocation, Apportionment, and Absorption](/notes-media/tu-cost-and-management-accounting/unit-05/fig-01-overhead-stages.svg)

1. **Classification by Element:**
   - **Indirect Materials:** Consumable supplies not physically incorporated into finished goods (e.g., machinery lubricants, cleaning rags, grease).
   - **Indirect Labour:** Wages paid to employees who support manufacturing without fabricating physical parts (e.g., factory gate security, plant maintenance mechanics, shop-floor foremen).
   - **Indirect Expenses:** General operational factory costs (e.g., factory lighting, building insurance, machinery depreciation, factory water rates).
2. **Classification by Function:**
   - Factory (Works) Overheads: Incurred inside the factory production zone.
   - Office and Administrative Overheads: Incurred in general corporate governance.
   - Selling and Distribution Overheads: Incurred in securing sales and transporting finished goods.
3. **Classification by Behavior:**
   - Fixed Overheads: Constant in total regardless of output (e.g., factory rent).
   - Variable Overheads: Fluctuate proportionately with production volume (e.g., electric motive power, consumable supplies).
   - Semi-Variable Overheads: Mixed costs containing fixed and variable components (e.g., maintenance).

## Overhead Cost Allocation
**Cost Allocation** refers to the direct, whole assignment of an entire overhead cost item to a specific department or cost center, without dividing or estimating:

- Applies when an expenditure is incurred exclusively for the benefit of a single identifiable department.
- *Examples:*
  - Salary of the canteen supervisor $\to$ Allocated 100% to the Canteen Department.
  - Depreciation of CNC drilling machines $\to$ Allocated 100% to the Machining Department.
  - Consumable cutting oil $\to$ Allocated 100% to the Lathe Workshop.

> **Rule:** If an overhead item belongs entirely to one department, it is **allocated**; if it is shared among multiple departments, it must be **apportioned**.

## Overhead Cost Apportionment: Primary and Secondary Distribution
When overheads benefit multiple departments jointly, they must be apportioned on an equitable, logical basis.

![Overhead Apportionment Bases Matrix](/notes-media/tu-cost-and-management-accounting/unit-05/fig-02-apportionment-bases.svg)

**1. Primary Distribution of Overhead**
Assigns general factory overhead expenses to both production departments (e.g., Cutting, Assembly) and service departments (e.g., Maintenance, Stores, Canteen):

| Overhead Expense Item | Most Equitable Basis of Apportionment |
| :--- | :--- |
| **Factory Rent, Rates, and Building Insurance** | Floor area occupied (Square feet / meters) |
| **Canteen, Welfare, and First Aid Costs** | Number of employees / workers in each department |
| **Machinery Depreciation and Plant Insurance** | Capital book value of plant and machinery |
| **Electric Motive Power** | Horsepower of machines $\times$ Machine hours ($HP \times MH$) |
| **Factory Lighting and Air Conditioning** | Number of light points or floor area |
| **Stores Management and Material Handling** | Number of material requisitions or value of materials consumed |

**2. Secondary Distribution of Overhead**
Service departments do not manufacture physical products; their sole purpose is supporting production departments. Therefore, all accumulated service department costs must be re-apportioned to production departments using:
- **Direct Re-distribution Method:** Service costs are transferred only to production departments, ignoring reciprocal inter-service work.
- **Step-Ladder Method:** Service departments are closed sequentially based on service hierarchy.
- **Repeated Distribution / Simultaneous Equation Method:** Accounts for reciprocal services (e.g., Canteen serves Maintenance workers while Maintenance repairs Canteen equipment).

**Worked Example: Primary Apportionment Table**
> **Example:** A manufacturing company in Lalitpur has two production departments ($P_1, P_2$) and one service department ($S_1$). Factory Rent is NPR 60,000, and Canteen Expenses are NPR 40,000.
> - Floor Area: $P_1 = 3,000$ sq ft, $P_2 = 2,000$ sq ft, $S_1 = 1,000$ sq ft (Total = 6,000 sq ft; Ratio = 3:2:1)
> - Employees: $P_1 = 40$, $P_2 = 30$, $S_1 = 10$ (Total = 80; Ratio = 4:3:1)

| Overhead Item | Basis of Apportionment | Total (NPR) | Production $P_1$ (NPR) | Production $P_2$ (NPR) | Service $S_1$ (NPR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Factory Rent** | Floor Area (3:2:1) | $60,000$ | $30,000$ | $20,000$ | $10,000$ |
| **Canteen Expense** | Employees (4:3:1) | $40,000$ | $20,000$ | $15,000$ | $5,000$ |
| **Total Overhead** | — | **$100,000$** | **$50,000$** | **$35,000$** | **$15,000$** |

## Overhead Absorption Based on Production Volume
**Overhead Absorption** (or recovery) is the final phase of overhead accounting: charging departmental overheads into the unit cost of individual products or jobs.

The **Production Unit Method** calculates an overhead rate per physical unit of output:

$$\text{Overhead Absorption Rate per Unit} = \frac{\text{Budgeted Overhead Costs}}{\text{Budgeted Production Units}}$$

$$\text{Overhead Absorbed} = \text{Actual Units Produced} \times \text{Absorption Rate per Unit}$$

- *Suitability:* Only appropriate in single-product factories or uniform continuous process industries (e.g., cement manufacturing, brick kilns). It is completely misleading in multi-product job-order machine shops where products require varying amounts of factory attention.

## Overhead Absorption Based on Direct Labour Hours
In labor-intensive manufacturing environments where production velocity is determined primarily by the speed and skill of human manual workers, overheads are absorbed based on **Direct Labour Hours (DLH)**:

$$\text{Direct Labour Hour Rate} = \frac{\text{Budgeted Overhead Costs}}{\text{Budgeted Direct Labour Hours}}$$

$$\text{Overhead Absorbed} = \text{Actual Direct Labour Hours Worked on Job} \times \text{Labour Hour Rate}$$

- *Advantages:* Labor hours reflect the true time elapsed during production. Unlike direct wages percentages, labor hours are unaffected by overtime wage premiums or inflation.

## Overhead Absorption Based on Machine Hours and Predetermined Rates
In modern automated, robotized, and capital-intensive factories, production output is governed by machinery velocity rather than human labor. The **Machine Hour Rate (MHR)** is the most accurate and widely used absorption basis:

$$\text{Machine Hour Rate (MHR)} = \frac{\text{Budgeted Departmental Factory Overhead}}{\text{Budgeted Productive Machine Hours}}$$

$$\text{Overhead Absorbed into Job} = \text{Actual Machine Hours Spent on Job} \times \text{MHR}$$

**Predetermined Overhead Rate (POHR) and Under/Over-Absorption**
Because actual overheads and actual machine hours are not known until the end of the fiscal year, companies calculate a **Predetermined Overhead Rate (POHR)** before the year begins:

$$\text{POHR} = \frac{\text{Budgeted Overhead for the Year}}{\text{Budgeted Activity Base (Machine Hours)}}$$

During the year, overhead is charged to production jobs using POHR:
$$\text{Overhead Absorbed} = \text{Actual Activity Incurred} \times \text{POHR}$$

At the end of the accounting period, actual overhead incurred is compared against overhead absorbed:

$$\text{Under / Over Absorption} = \text{Actual Overhead Incurred} - \text{Overhead Absorbed}$$

- **Under-Absorption (Actual > Absorbed):** Insufficient overhead was charged to products, creating an unrecovered cost deficit.
- **Over-Absorption (Actual < Absorbed):** More overhead was charged to products than actually spent, creating a surplus.

> **Mnemonic:** Remember absorption status using **AAU**: If **A**ctual exceeds **A**bsorbed $\to$ **U**nder-absorbed.

**Accounting Treatment of Under/Over-Absorption:**
1. *Supplementary Rate Method:* If the variance is substantial due to forecasting errors, a supplementary rate adjusts inventory values and COGS retroactively.
2. *Write-off to Costing P&L:* If the variance is minor or due to abnormal downtime/waste, it is transferred directly to the Costing Profit and Loss Account.
3. *Carry Forward to Next Year:* Permitted only in seasonal cyclical industries.

**Worked Example: Predetermined Rate and Absorption Analysis**
> **Example:** A metal fabrication plant in Pokhara budgets annual factory overheads of NPR 1,200,000 based on 24,000 budgeted machine hours.
> During the year, the factory operated 22,000 actual machine hours, and actual overhead expenses totaled NPR 1,150,000.
>
> **Step-by-step calculation:**
> 1. Calculate Predetermined Machine Hour Rate (POHR):
>    $$\text{POHR} = \frac{\text{NPR } 1,200,000}{24,000 \text{ hours}} = \text{NPR } 50.00 \text{ per machine hour}$$
> 2. Calculate Overhead Absorbed during the year:
>    $$\text{Overhead Absorbed} = 22,000 \text{ actual hours} \times 50.00 = \text{NPR } 1,100,000$$
> 3. Compute Under/Over-Absorption:
>    $$\text{Under-Absorption} = \text{Actual Incurred} - \text{Overhead Absorbed} = 1,150,000 - 1,100,000 = \text{NPR } 50,000 \text{ (Under-absorbed)}$$
> The factory under-absorbed NPR 50,000 of overhead due to operating 2,000 hours below budgeted capacity.

## Beyond the Syllabus
1. **Activity-Based Costing (ABC):** Replaces single plant-wide or departmental machine hour rates with multi-stage cost driver rates (e.g., setup hours, inspection batches).
2. **Comprehensive Machine Hour Rate:** Includes the direct wages of the specialized machine operator alongside indirect running expenses.
3. **Capacity Utilization Analysis:** Decomposing overhead variances into expenditure variances, idle capacity variances, and efficiency variances.

## Quick Revision Box
- Overheads are the aggregate of indirect materials, indirect labor, and indirect expenses.
- Three stages of overhead accounting: allocation, apportionment, and absorption.
- Cost allocation assigns whole overheads to a specific single department.
- Cost apportionment shares common expenses across departments on equitable bases.
- Common apportionment bases: Rent on floor area; Canteen on employee count; Depreciation on machine value.
- Secondary distribution re-allocates service department costs to production departments.
- Machine Hour Rate (MHR) is ideal for capital-intensive, automated factories.
- Predetermined rate: $\text{POHR} = \text{Budgeted Overhead} / \text{Budgeted Base}$.
- Under-absorption occurs when Actual Overhead Incurred exceeds Overhead Absorbed.

## Exam-Style Questions
### Short questions
1. Define overhead cost and give two examples.
2. Distinguish between cost allocation and cost apportionment.
3. What is the most equitable basis for apportioning factory rent and canteen expenses?
4. What is secondary distribution of overhead?
5. State the formula for the Machine Hour Rate (MHR).
6. Distinguish between under-absorption and over-absorption of overhead.

### 5-mark questions
1. Explain the three sequential stages of overhead accounting: Allocation, Apportionment, and Absorption.
2. List five common factory overhead expenses and state the most equitable basis of apportionment for each with reasons.
3. A manufacturing department has budgeted overheads of NPR 450,000 and 15,000 budgeted direct labor hours. During the year, actual hours worked were 14,000, and actual overhead incurred was NPR 430,000. Calculate POHR, overhead absorbed, and under/over-absorption.
4. Compare Direct Labour Hour Rate with Machine Hour Rate as methods of overhead absorption. Under what conditions is each preferred?

### 10-mark questions
1. Explain the complete theoretical and practical framework of overhead accounting. Detail primary and secondary distribution methods, explain why service department costs must be absorbed by production units, and evaluate the methods used for secondary re-distribution.
2. What is a Predetermined Overhead Absorption Rate? Why is it calculated before the accounting period begins? Explain the concepts of under-absorption and over-absorption with formulas and numerical examples, and detail the three accounting treatments for disposing of under- or over-absorbed overhead at year end.

## Model Answers
**Question: A manufacturing company estimated its annual factory overhead at NPR 800,000 based on a budgeted activity level of 20,000 machine hours. At the end of the fiscal year, records reveal that the factory actually operated 19,000 machine hours and incurred actual overheads of NPR 780,000. Calculate: (a) The Predetermined Machine Hour Rate, (b) The overhead absorbed into production, and (c) The amount of under-absorption or over-absorption. (5 marks)**

**Model Answer:**
Given data:
- Budgeted overhead = NPR 800,000
- Budgeted machine hours = 20,000 hours
- Actual machine hours = 19,000 hours
- Actual overhead incurred = NPR 780,000

Step 1: Compute Predetermined Machine Hour Rate (POHR):
$$\text{POHR} = \frac{\text{Budgeted Overhead}}{\text{Budgeted Machine Hours}} = \frac{800,000}{20,000} = \text{NPR } 40.00 \text{ per machine hour}$$

Step 2: Compute Overhead Absorbed:
$$\text{Overhead Absorbed} = \text{Actual Machine Hours} \times \text{POHR} = 19,000 \times 40.00 = \text{NPR } 760,000$$

Step 3: Compute Under/Over-Absorption:
$$\text{Under-Absorption} = \text{Actual Overhead Incurred} - \text{Overhead Absorbed}$$
$$\text{Under-Absorption} = 780,000 - 760,000 = \text{NPR } 20,000 \text{ (Under-absorbed)}$$

Conclusion: The overhead was under-absorbed by NPR 20,000 because production operated 1,000 machine hours below budgeted capacity, recovering only NPR 760,000 against NPR 780,000 spent.

**Question: Explain the complete operational and mathematical framework of overhead accounting in a multi-department manufacturing enterprise. Detail the bases used for primary apportionment, contrast allocation with apportionment, and analyze the causes and accounting treatments for under- and over-absorbed factory overhead. (10 marks)**

**Model Answer:**
1. Operational Architecture of Overhead Accounting:
Overhead accounting involves a systematic three-stage progression:
- **Allocation:** Directly charging whole overhead expenses to specific cost centers (e.g., specialized machine repair parts to the machining shop).
- **Apportionment:** Pro-rata sharing of common factory expenditures across both production and service departments using logical benefit-received criteria.
- **Absorption:** Recovering accumulated production department overheads into individual finished goods units using predetermined absorption rates.

2. Primary Apportionment Bases:
Common factory costs must be distributed based on equitable cost drivers:
- Factory rent, rates, heating, and air conditioning: Apportioned on **Floor Area** occupied.
- Canteen, safety welfare, and personnel administration: Apportioned on **Number of Employees**.
- Plant depreciation, machinery insurance, and maintenance: Apportioned on **Asset Capital Book Value**.
- Electric motive power: Apportioned on **Machine Horsepower $\times$ Running Hours ($HP \times MH$)**.
- Factory lighting: Apportioned on **Number of Light Points** or floor area.

3. Predetermined Overhead Rates and Absorption Dynamics:
To avoid delaying product cost calculations until year-end financial closing, cost accountants calculate a Predetermined Overhead Rate (POHR):
$$\text{POHR} = \frac{\text{Budgeted Annual Overhead}}{\text{Budgeted Capacity Base (DLH or MH)}}$$
Overhead absorbed during the year is calculated as $\text{Actual Hours Worked} \times \text{POHR}$.

4. Causes of Under / Over Absorption:
- **Actual Overhead Discrepancies:** Paying higher or lower prices for factory power, indirect supplies, or supervisory salaries than budgeted.
- **Volume / Capacity Discrepancies:** Operating fewer or more machine hours than budgeted due to seasonal demand shifts, strikes, or supply chain bottlenecks.

5. Accounting Disposal of Variances:
- **Supplementary Rate:** Applied when variances are large due to miscalculated budgets or major price changes; adjusts WIP, Finished Goods, and COGS proportionally.
- **Write-off to Costing P&L:** Standard treatment when variances are small or result from abnormal operational inefficiencies; charged directly against annual profit.
- **Carry Forward:** Retained on the Balance Sheet as a suspense item only in seasonal industries where off-peak under-absorption balances peak over-absorption.

## Common Mistakes to Avoid
- Confusing allocation (100% direct assignment) with apportionment (pro-rata distribution of shared costs).
- Apportioning factory rent based on the number of workers instead of floor area.
- Using direct wages as an absorption base in highly automated capital-intensive factories instead of machine hours.
- Forgetting to multiply actual hours by the predetermined overhead rate when calculating absorbed overhead.
- Classifying under-absorption as a credit or gain; under-absorption is an unrecovered cost deficit.
