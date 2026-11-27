## Unit overview
Short-term non-routine decision making represents one of the most critical responsibilities of executive management. When evaluating non-standard operational alternatives—such as whether to manufacture a sub-assembly component in-house or outsource to a third party, whether to accept a one-off discounted export order, or whether to eliminate an apparently unprofitable product department—traditional historical accounting figures can be dangerously misleading. This unit establishes the foundational principles of differential and relevant cost analysis. It differentiates future incremental revenues and costs from historical sunk costs and committed overheads. Furthermore, it details quantitative decision models for: (1) dropping or continuing product lines, (2) accepting or rejecting special orders below normal selling prices, and (3) make-or-buy outsourcing decisions under idle and full capacity scenarios.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Relevant Cost | An expected future cost that differs among the alternative courses of action being evaluated. |
| Sunk Cost | A historical cost that has already been incurred in the past and cannot be altered by any present or future decision. |
| Committed Cost | An unavoidable future fixed expenditure arising from past contractual or physical commitments (e.g., long-term building lease). |
| Avoidable Cost | An expenditure that can be eliminated or avoided if a specific operational alternative is chosen. |
| Unavoidable Cost | A cost that will persist regardless of which decision alternative is selected. |
| Opportunity Cost | The monetary economic benefit sacrificed or foregone by choosing one alternative course of action over the next best option. |
| Differential Cost | The mathematical difference in total costs between any two viable business alternatives ($TC_A - TC_B$). |
| Make or Buy Decision | An operational choice between manufacturing a component in-house or purchasing it from an external vendor. |

## Relevant Information and Relevant Cost Concepts
Not all accounting costs are meaningful for decision-making. In evaluating managerial choices, only **Relevant Costs** should be factored into the decision framework.

![Relevant Cost Decision Filter](/notes-media/tu-cost-and-management-accounting/unit-09/fig-01-relevant-costing-filter.svg)

A cost is considered relevant if and only if it satisfies **two simultaneous criteria**:
1. **It must be a Future Cost:** Historical past costs can never be altered by any current decision.
2. **It must Differ Between Alternatives:** If an expenditure will be incurred in the identical amount under both Option A and Option B, it cancels out mathematically and is irrelevant.

> **Rule:** Relevant costs are future, differential cash flows. If an expenditure does not alter future cash flows, ignore it completely.

## Irrelevant Costs: Sunk Costs and Committed Costs
Including irrelevant costs in managerial calculations distorts profitability and leads to catastrophic decision errors:

1. **Sunk Costs:**
   - Expenditures that have already occurred in historical periods.
   - *Classic Example:* The book value of old factory machinery or past R&D software design expenses. Even if a machine was purchased last month for NPR 2,000,000 and is now obsolete, that historical expenditure is sunk and completely irrelevant to whether management should replace it today.
2. **Committed Costs:**
   - Unavoidable future expenses resulting from long-term legal contracts or structural corporate architecture.
   - *Example:* A 5-year non-cancelable warehouse lease contract. Whether a product line is expanded, curtailed, or eliminated, the lease payment must be paid.
3. **Allocated General Overheads:**
   - Central corporate overheads (e.g., corporate legal retainers, head office building rent) allocated arbitrarily to operating departments. Dropping a department will not reduce corporate head office rent; therefore, allocated central overhead is irrelevant.

## Avoidable and Unavoidable Costs
For product discontinuance and department closure decisions, costs must be segregated based on escapability:

| Cost Type | Definition and Operational Behavior | Decision Relevance |
| :--- | :--- | :--- |
| **Avoidable Cost** | Costs that will cease immediately if a product line or department is discontinued (e.g., direct materials, department worker wages, specific equipment lease). | **Completely Relevant:** Savings achieved by dropping the line. |
| **Unavoidable Cost** | General joint costs that will continue unchanged even if the department is shut down (e.g., factory building rent, corporate audit fees). | **Completely Irrelevant:** Cannot be avoided; absorbed by remaining lines. |

> **Mnemonic:** Remember cost relevance using **FA-SU**: **F**uture and **A**voidable = Relevant; **S**unk and **U**navoidable = Irrelevant.

## Opportunity Cost in Decision-Making
An **Opportunity Cost** represents the potential economic benefit foregone when selecting one alternative precludes enjoying the benefits of the next best alternative.

- Opportunity costs do *not* involve actual physical cash outlays recorded by bookkeeping clerks; hence, they never appear on formal historical income statements.
- However, in managerial decision-making, opportunity costs are **100% relevant**.
- *Example:* If in-house manufacturing of a component requires using factory space that could otherwise be leased to an external logistics tenant for NPR 200,000 annually, that NPR 200,000 rental income represents a relevant opportunity cost of making the component in-house.

## Decision-Making for Dropping or Continuing Product Lines
When a multi-product firm reviews departmental financial statements, it frequently discovers a product line reporting an overall net accounting loss. Management must not make the naive mistake of automatically terminating the line.

**The Decision Rule:**
- **Continue the Product Line if:** Its Contribution Margin is positive ($CM > 0$) and exceeds its specific avoidable fixed costs ($CM > \text{Avoidable Fixed Costs}$).
- **Drop the Product Line if:** Its Contribution Margin is negative, or if its contribution margin fails to cover its specific avoidable fixed costs ($CM < \text{Avoidable Fixed Costs}$).

If a department generates NPR 300,000 in contribution margin while incurring only NPR 100,000 in specific avoidable fixed costs, closing the department will cause overall company profit to drop by NPR 200,000 because unavoidable general overheads (e.g., factory rent) will simply be redistributed onto remaining healthy products.

## Decision-Making for Special Orders and Price Concessions
Enterprises frequently receive non-routine, one-off purchase inquiries from foreign exporters or institutional bulk buyers offering a price substantially below the regular retail selling price.

**Conditions for Accepting a Special Order:**
1. The company must possess **idle (excess) plant capacity** so that regular sales are not displaced.
2. The discounted special offer price must exceed the **incremental (variable) cost** of producing the units ($P_{\text{special}} > V_u$).
3. The special order will not destroy regular domestic market pricing or brand prestige (e.g., export to a segregated geographic market).
4. No additional fixed costs are triggered (or special price exceeds variable cost plus avoidable specific fixed tooling).

**Decision Formula:**
$$\text{Net Financial Benefit} = \text{Special Order Units} \times (P_{\text{special}} - V_u) - \text{Additional Specific Fixed Tooling}$$

## Make or Buy Decisions and Outsourcing Analysis
A Make or Buy evaluation compares the internal avoidable cost of fabricating a component in-house with the external supplier purchase price.

![Make or Buy Decision Analysis Architecture](/notes-media/tu-cost-and-management-accounting/unit-09/fig-02-make-or-buy-decision-tree.svg)

**1. Cost Comparison Under Idle Capacity (No Alternative Use)**
When factory machines and workers are idle, fixed factory overhead will continue regardless. The relevant in-house cost includes **only variable manufacturing costs plus specific avoidable fixed costs**:

$$\text{Relevant Cost to Make} = \text{Direct Materials} + \text{Direct Labour} + \text{Variable Factory Overhead} + \text{Specific Avoidable Fixed Costs}$$

- If $\text{Relevant Cost to Make} < \text{Supplier Purchase Price} \implies$ **MAKE In-House**
- If $\text{Relevant Cost to Make} > \text{Supplier Purchase Price} \implies$ **BUY Outside**

**2. Cost Comparison Under Full Capacity (Alternative Use Exists)**
When the factory is operating at full capacity, producing the component internally displaces another profitable product or prevents leasing out factory floor space.

$$\text{Total Relevant Cost to Make} = \text{Variable Manufacturing Cost} + \text{Specific Fixed Costs} + \mathbf{\text{Opportunity Cost of Capacity}}$$

**Worked Example: Comprehensive Make or Buy Decision**
> **Example:** A motorcycle assembly plant in Pokhara requires 10,000 units of a brake assembly annually. The current internal manufacturing cost per unit is:
> - Direct Materials = NPR 120; Direct Labour = NPR 80; Variable Overhead = NPR 40
> - Fixed Overhead (Allocated general factory rent) = NPR 60 (Total cost = NPR 300)
> An auto components supplier in Butwal offers to supply the brake assembly at NPR 260 per unit.
>
> **Step-by-step calculation:**
> 1. Case A: Factory has idle capacity (no alternative use for facilities):
>    - Relevant cost to Make = $\text{DM} + \text{DL} + \text{Var Overhead} = 120 + 80 + 40 = \text{NPR } 240$ per unit.
>    *(The allocated fixed overhead of NPR 60 is unavoidable and irrelevant).*
>    - External Purchase Price = NPR 260 per unit.
>    - Cost advantage of Making = $260 - 240 = \text{NPR } 20$ per unit (Total saving = NPR 200,000).
>    *Decision:* **MAKE in-house.** Even though total cost (NPR 300) exceeds buy price (NPR 260), making saves NPR 200,000 of cash outflows.
> 2. Case B: Factory capacity can be rented to a third party for NPR 350,000 annually:
>    - Opportunity cost per unit = $350,000 / 10,000 = \text{NPR } 35$ per unit.
>    - Total relevant cost to Make = $240 + 35 = \text{NPR } 275$ per unit.
>    - External Purchase Price = NPR 260 per unit.
>    - Cost advantage of Buying = $275 - 260 = \text{NPR } 15$ per unit (Total saving = NPR 150,000).
>    *Decision:* **BUY from supplier** and lease out the vacant factory space.

## Beyond the Syllabus
1. **Qualitative and Strategic Factors in Outsourcing:** Supplier reliability, intellectual property theft, dependency risk, product defect rates, and employee morale.
2. **Theory of Constraints (TOC) and Throughput Accounting:** Maximizing Throughput Contribution per unit of the binding bottleneck resource ($\text{Throughput} = [\text{Price} - \text{Direct Materials}] / \text{Bottleneck Time}$).
3. **Linear Programming for Product Mix:** Optimizing production profit under simultaneous constraints of direct labor hours, machine capacity, and raw material availability.

## Quick Revision Box
- Relevant costs are expected future costs that differ between alternatives.
- Sunk costs are past historical expenditures; always ignore in decision-making.
- Committed fixed overheads and allocated corporate charges are unavoidable and irrelevant.
- Opportunity cost represents the financial benefit foregone from the next best option; 100% relevant.
- Drop a product line only if its Contribution Margin fails to cover its specific avoidable fixed costs.
- Special orders should be accepted if offer price exceeds variable cost ($P > V$) under idle capacity.
- Make or Buy compares internal variable manufacturing cost (+ opportunity cost) against supplier purchase price.
- Strategic non-financial factors (quality, reliability, trade secrets) must complement cost numbers.

## Exam-Style Questions
### Short questions
1. Define a Relevant Cost and state its two essential characteristics.
2. What is a Sunk Cost? Give one industrial example.
3. Define an Opportunity Cost and explain why it is relevant in decision-making.
4. Distinguish between avoidable and unavoidable costs.
5. What is the decision rule for accepting a special order below regular market price?
6. When should management decide to drop an unprofitable product line?

### 5-mark questions
1. A company has 5,000 units of obsolete inventory that originally cost NPR 200,000. It can be sold as scrap for NPR 40,000 or re-machined at a cost of NPR 50,000 and sold for NPR 100,000. Which option should management select? Explain which costs are sunk.
2. Differentiate between Relevant Costs and Irrelevant Costs across future nature, differential behavior, and book value examples.
3. A manufacturing company has spare capacity. It receives a special export order for 2,000 units at NPR 80 per unit. Normal selling price is NPR 120, variable manufacturing cost is NPR 65, and normal fixed overhead rate is NPR 25. Should the special order be accepted? Calculate the net financial benefit.
4. Explain the strategic and non-cost qualitative factors that must be evaluated before finalizing a Make or Buy outsourcing decision.

### 10-mark questions
1. Explain the complete theoretical and mathematical framework of relevant cost analysis for short-term managerial decision-making. Detail the concepts of incremental costs, sunk costs, and opportunity costs. Provide structured decision criteria for: (a) Special orders, (b) Make or buy choices, and (c) Dropping product lines.
2. Himalayan Electronics manufactures printed circuit boards. It currently produces 20,000 power modules in-house at the following unit cost:
   - Direct Materials = NPR 150; Direct Labour = NPR 100; Variable Factory Overhead = NPR 50
   - Supervisor Salary (Specific Avoidable Fixed Cost) = NPR 30; Allocated Factory Rent = NPR 70 (Total unit cost = NPR 400)
   An electronic supplier in Birgunj offers to supply the module for NPR 340 per unit.
   - Case A: If facilities remain idle, should the company make or buy?
   - Case B: If the released factory floor can be used to manufacture a new smart speaker generating NPR 900,000 in contribution margin, should the company make or buy?
   Provide detailed differential cost statements and advise management.

## Model Answers
**Question: A furniture workshop currently operates at 70% capacity producing 7,000 tables annually. Selling price is NPR 2,000, variable manufacturing cost is NPR 1,200, and fixed factory overhead is NPR 3,500,000 (NPR 500 per table). An international NGO offers to buy 2,000 tables for a rural school project at a discounted price of NPR 1,500 per table. The order will not affect regular domestic sales. Should the workshop accept the special order? Calculate the net financial impact. (5 marks)**

**Model Answer:**
Given data:
- Normal capacity = 10,000 tables; Current production = 7,000 tables
- Available spare idle capacity = $10,000 - 7,000 = 3,000 \text{ tables}$
- Special order quantity = 2,000 tables (well within 3,000 spare capacity)
- Special order price ($P_{\text{special}}$) = NPR 1,500
- Variable cost per table ($V$) = NPR 1,200
- Fixed overhead = NPR 3,500,000 (Committed and unavoidable)

Step 1: Relevant Cost Analysis:
Because the workshop possesses idle capacity and regular domestic sales are unaffected:
- Fixed factory overhead of NPR 3,500,000 is sunk/committed and will be incurred regardless; it is **irrelevant**.
- The only relevant cost is the incremental variable cost of NPR 1,200 per table.

Step 2: Compute Incremental Contribution Margin:
$$\text{Unit Incremental Contribution} = P_{\text{special}} - V = 1,500 - 1,200 = \text{NPR } 300 \text{ per table}$$

Step 3: Compute Total Net Financial Gain:
$$\text{Total Incremental Profit} = 2,000 \text{ tables} \times 300 = \text{NPR } 600,000$$

Conclusion: The workshop should **ACCEPT the special order**. Doing so generates an additional net profit of NPR 600,000 without increasing fixed overhead or displacing regular retail customers.

**Question: Explain the complete theoretical architecture of short-term non-routine decision making using relevant cost analysis. Detail the Make or Buy evaluation methodology under both idle and full capacity situations. Solve a complete Make or Buy problem showing financial calculations and qualitative considerations. (10 marks)**

**Model Answer:**
1. Theoretical Architecture of Relevant Cost Analysis:
Managerial accounting separates decision analysis from routine financial accounting. Historical accounting costs reflect past stewardship, whereas decision-making requires evaluating future incremental alternatives:
- **Relevant Costs:** Expected future cash flows that differ among alternative choices.
- **Sunk Costs:** Historical past expenditures that cannot be modified; must be eliminated from decision models.
- **Opportunity Costs:** The monetary value of the next best foregone alternative; mandatory in economic evaluations.

2. Make or Buy Evaluation Methodology:
- **Idle Capacity Scenario:**
  - Relevant cost of making in-house includes strictly variable manufacturing costs (materials, labor, variable overhead) plus avoidable specific fixed costs.
  - Allocated general factory rent and administrative overhead are unavoidable and irrelevant.
  - Decision: Make if $\text{Variable Cost} + \text{Avoidable Fixed Cost} < \text{Supplier Purchase Price}$.
- **Full Capacity Scenario (Opportunity Cost Present):**
  - If facilities can be deployed to manufacture alternative products or leased to outside parties, the foregone contribution margin represents an opportunity cost.
  - Decision: Make only if $\text{Variable Cost} + \text{Specific Fixed Cost} + \text{Opportunity Cost} < \text{Supplier Price}$.

3. Comprehensive Numerical Application:
A machinery firm requires 5,000 units of a component. In-house unit cost is:
- Direct Materials = NPR 200; Direct Labour = NPR 150; Variable Overhead = NPR 50
- Allocated General Fixed Overhead = NPR 100 (Total unit cost = NPR 500)
- External vendor quoted price = NPR 440 per unit.
- Evaluation:
  - Relevant cost to make in-house = $200 + 150 + 50 = \text{NPR } 400$ per unit.
  - External buy price = NPR 440 per unit.
  - Differential cost savings from making = $440 - 400 = \text{NPR } 40$ per unit (Total saving = NPR 200,000).
  - Decision: **MAKE in-house**. Even though total accounting cost (NPR 500) exceeds buy price (NPR 440), making in-house saves NPR 200,000 because the NPR 100 allocated overhead will continue even if outsourced.

4. Qualitative Strategic Considerations:
Financial calculations must be weighed against strategic risks:
- Vendor reliability in meeting strict delivery schedules.
- Component quality consistency and defect rates.
- Risk of supplier price exploitation once in-house production tooling is decommissioned.
- Protecting proprietary trade engineering designs.

## Common Mistakes to Avoid
- Including sunk historical costs (such as past equipment book values) in decision evaluations.
- Treating allocated general corporate overheads as avoidable costs when evaluating whether to drop a product line.
- Naively comparing full absorption unit cost with supplier purchase price in Make or Buy decisions under idle capacity.
- Forgetting to include opportunity costs when factory facilities can be deployed for alternative profitable uses.
- Ignoring qualitative risks (vendor delivery reliability, component quality, proprietary trade secrets) in outsourcing decisions.
