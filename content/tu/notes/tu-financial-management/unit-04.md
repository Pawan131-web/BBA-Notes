## Unit overview
Capital budgeting is the corporate process of evaluating, selecting, and committing substantial long-term financial resources to projects whose cash benefits extend beyond one fiscal year. Because capital outlays are massive, irreversible, and determine the firm's strategic growth for decades, capital budgeting decisions are the most crucial decisions made by corporate management. In this unit, we master cash flow estimation, analyze non-discounted criteria like the Payback Period, evaluate modern Discounted Cash Flow (DCF) techniques—chiefly Net Present Value (NPV), Internal Rate of Return (IRR), and Profitability Index (PI)—and resolve mutually exclusive project conflicts under capital rationing.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Capital Budgeting** | The systematic decision process of allocating long-term corporate funds to major capital investment projects. |
| **Incremental Cash Flow** | The additional after-tax operating cash inflow or outflow generated directly by accepting an investment proposal. |
| **Sunk Cost** | A cash outlay that has already occurred and cannot be recovered; it must be completely ignored in capital budgeting. |
| **Opportunity Cost** | The cash flow that could be realized from the next best alternative use of an owned asset if the proposed project is rejected. |
| **Net Present Value (NPV)** | The sum of the present values of all future project cash inflows minus the initial investment outlay. |
| **Internal Rate of Return (IRR)** | The discount rate that equates the present value of future cash inflows with the initial investment outlay ($\text{NPV} = 0$). |
| **Profitability Index (PI)** | The ratio of the present value of future project cash inflows to the initial project outlay. |
| **Capital Rationing** | A financial condition where management places an upper monetary ceiling on the total capital outlays that can be invested. |

![Capital Budgeting Decision Techniques](/notes-media/tu-financial-management/unit-04/fig-04-techniques.svg)

## Cash Flow Estimation and Incremental Cash Flows
The foundation of reliable capital budgeting is the accurate estimation of relevant after-tax cash flows, not accounting net profits.

**1. Relevant Cash Flows Only:** Include only incremental cash flows—cash flows that change as a direct result of accepting the project:
$$\text{Project Cash Flow} = \text{Firm Cash Flow with Project} - \text{Firm Cash Flow without Project}$$

**2. Principles of Cash Flow Estimation:**
- **Ignore Sunk Costs:** Money already spent on feasibility studies, past engineering consultants, or prior market surveys cannot be recovered and must be excluded.
- **Include Opportunity Costs:** If an existing warehouse owned by the firm is utilized for the project, the foregone rental income it could have generated on the open market must be charged as an annual cash outflow.
- **Include Working Capital Requirements:** Projects typically require an initial investment in additional inventory and receivables ($\Delta \text{NWC}$), which is fully recovered at the end of project life.
- **Account for Externalities (Cannibalization):** If launching a new model reduces sales of an existing product line, the lost gross margin must be deducted from project cash inflows.
- **Exclude Financing Costs:** Interest charges on bank loans are excluded from operating cash flows because they are incorporated into the cost of capital ($k$) used to discount the cash flows.

**3. Operating Cash Flow (OCF) Formula:**
$$\text{OCF} = (\text{Revenues} - \text{Operating Costs}) \times (1 - T) + (\text{Depreciation} \times T)$$
Where:
- $T$ = Corporate marginal income tax rate
- $\text{Depreciation} \times T$ represents the **depreciation tax shield**—the tax savings realized because depreciation is a tax-deductible non-cash expense.

## Payback Period (PBP) and Discounted Payback Period (DPBP)
The Payback Period is the traditional rule evaluating how many years are required to recover the initial capital outlay from project cash inflows:

**1. Constant Cash Inflows:**
$$\text{PBP} = \frac{\text{Initial Investment Outlay } (I_0)}{\text{Annual Cash Inflow } (CF)}$$

**2. Unequal Cash Inflows:** Cash inflows are accumulated cumulatively until the initial investment is recovered:
$$\text{PBP} = A + \frac{B}{C}$$
Where $A$ is the last period with a negative cumulative cash flow, $B$ is the unrecovered cost at the start of year $A+1$, and $C$ is the total cash inflow during year $A+1$.

**3. Discounted Payback Period (DPBP):** Solves the time-value defect of PBP by discounting each cash flow at the project cost of capital before computing the recovery horizon.

| Evaluation Metric | Payback Period (PBP) | Discounted Payback (DPBP) | Net Present Value (NPV) |
| :--- | :--- | :--- | :--- |
| **Accounts for Time Value?** | No | Yes | Yes |
| **Considers All Cash Flows?**| No (ignores flows after payback)| No (ignores flows after payback)| Yes (entire project lifespan) |
| **Decision Benchmark** | Arbitrary management cutoff | Arbitrary management cutoff | Objective ($\text{NPV} > 0$) |
| **Measure of Return** | Time horizon (Years) | Time horizon (Years) | Absolute monetary wealth (NPR) |

## Net Present Value (NPV) Decision Rule and Project Evaluation
Net Present Value is universally considered the theoretical gold standard of capital budgeting. It measures the net addition to shareholder wealth in present rupee terms:

$$\text{NPV} = \sum_{t=1}^n \frac{CF_t}{(1 + k)^t} - I_0$$

Where:
- $CF_t$ = Net after-tax cash inflow in period $t$
- $k$ = Risk-adjusted cost of capital (hurdle rate)
- $I_0$ = Initial cash outlay at period $t = 0$
- $n$ = Project economic life

**Decision Criteria:**
- **Accept Project:** If $\text{NPV} > 0$ (Project return exceeds capital cost; increases shareholder wealth).
- **Reject Project:** If $\text{NPV} < 0$ (Project return is less than capital cost; destroys shareholder wealth).
- **Indifferent:** If $\text{NPV} = 0$ (Project return exactly earns the required hurdle rate).

![NPV Profile and Cost of Capital Interaction](/notes-media/tu-financial-management/unit-04/fig-04-npv-profile.svg)

## Internal Rate of Return (IRR) and Modified IRR (MIRR)
The Internal Rate of Return is the discount rate that equates the present value of future cash inflows with the initial capital outlay, forcing project NPV to zero:

$$\sum_{t=1}^n \frac{CF_t}{(1 + \text{IRR})^t} - I_0 = 0$$

**Decision Rule:**
- If $\text{IRR} > k$ (cost of capital), **Accept**.
- If $\text{IRR} < k$, **Reject**.

**Flaws of Traditional IRR and the MIRR Solution:**
1. **Unrealistic Reinvestment Rate Assumption:** Traditional IRR assumes that interim cash inflows are reinvested at the project's internal rate of return ($\text{IRR}$), which is unrealistically high for superior projects. NPV realistically assumes reinvestment at the cost of capital ($k$).
2. **Multiple IRRs:** Non-normal cash flow patterns (e.g., negative cash flows during later mine reclamation or factory overhaul) produce multiple mathematical roots (multiple IRRs).
3. **Modified IRR (MIRR):** Reinvests all intermediate cash inflows at the cost of capital $k$ up to the terminal year to find the Terminal Value ($TV$), then solves for the discount rate:
$$I_0 = \frac{TV}{(1 + \text{MIRR})^n} \implies \text{MIRR} = \left(\frac{TV}{I_0}\right)^{1/n} - 1$$

## Profitability Index (PI) Evaluation and Capital Rationing
The Profitability Index (or Benefit-Cost Ratio) measures the relative present value generated per rupee of initial capital invested:

$$\text{PI} = \frac{\sum_{t=1}^n \frac{CF_t}{(1 + k)^t}}{I_0} = \frac{\text{PV of Cash Inflows}}{I_0}$$

Notice the relationship with NPV:
$$\text{NPV} = \text{PV of Cash Inflows} - I_0 \implies \text{PI} = 1 + \frac{\text{NPV}}{I_0}$$

**Decision Rule:**
- Accept if $\text{PI} > 1.0$ (Corresponds to $\text{NPV} > 0$).
- Reject if $\text{PI} < 1.0$ (Corresponds to $\text{NPV} < 0$).

**Capital Rationing Application:**
When management faces a strict budget ceiling (e.g., total capital outlays cannot exceed NPR 50,000,000), independent projects should be ranked by **Profitability Index (PI)** rather than pure NPV to maximize total wealth generated per rupee of rationed capital.

**Comprehensive Worked Numerical Example:**
> **Example:** Everest Logistics is evaluating a fleet modernization project requiring an initial outlay of NPR 10,000,000. The cost of capital ($k$) is $10\%$. Projected after-tax operating cash inflows are:
> - Year 1: NPR 3,000,000
> - Year 2: NPR 4,000,000
> - Year 3: NPR 4,000,000
> - Year 4: NPR 3,000,000
> 
> Let us calculate PBP, NPV, and PI:
> 
> **Step 1: Calculate Payback Period (PBP):**
> - Year 1 Cash Inflow: NPR 3,000,000 (Cumulative: NPR 3,000,000)
> - Year 2 Cash Inflow: NPR 4,000,000 (Cumulative: NPR 7,000,000)
> - Unrecovered cost after Year 2: $10,000,000 - 7,000,000 = \text{NPR } 3,000,000$
> - Year 3 Cash Inflow: NPR 4,000,000
> 
> $$\text{PBP} = 2 + \frac{3,000,000}{4,000,000} = 2.75 \text{ years (2 years, 9 months)}$$
> 
> **Step 2: Calculate Present Value of Cash Inflows at $10\%$:**
> - PV Year 1: $\frac{3,000,000}{(1.10)^1} = \frac{3,000,000}{1.1000} = \text{NPR } 2,727,273$
> - PV Year 2: $\frac{4,000,000}{(1.10)^2} = \frac{4,000,000}{1.2100} = \text{NPR } 3,305,785$
> - PV Year 3: $\frac{4,000,000}{(1.10)^3} = \frac{4,000,000}{1.3310} = \text{NPR } 3,005,259$
> - PV Year 4: $\frac{3,000,000}{(1.10)^4} = \frac{3,000,000}{1.4641} = \text{NPR } 2,048,972$
> - Total Present Value ($\text{PV}$) = $2,727,273 + 3,305,785 + 3,005,259 + 2,048,972 = \text{NPR } 11,087,289$
> 
> **Step 3: Calculate Net Present Value (NPV):**
> 
> $$\text{NPV} = 11,087,289 - 10,000,000 = +\text{NPR } 1,087,289$$
> 
> Since $\text{NPV} > 0$, the project is highly acceptable and adds NPR 1,087,289 to shareholder wealth.
> 
> **Step 4: Calculate Profitability Index (PI):**
> 
> $$\text{PI} = \frac{11,087,289}{10,000,000} = 1.1087 \approx 1.11$$
> 
> Since $\text{PI} > 1.0$, the project is confirmed acceptable.

> **Mnemonic:** Remember why NPV beats IRR using **R-M-S**: Realistic **R**einvestment rate at cost of capital, No **M**ultiple rates, True monetary **S**ize/wealth measurement.

## Beyond the Syllabus
1. **Real Options Analysis:** Incorporates managerial flexibility to expand, abandon, or delay capital investments based on evolving market conditions, valuing options via the Black-Scholes or binomial models.
2. **Equivalent Annual Annuity (EAA):** Used to evaluate mutually exclusive projects with unequal economic lives by converting each project's NPV into a constant annual annuity.
3. **Environmental and Carbon Tax Shields:** Incorporates clean energy subsidies and carbon penalty avoidance into capital expenditure cash flow profiles for hydropower and solar developers in Nepal.

## Quick Revision Box
1. Capital budgeting commits large capital outlays to long-term multi-year projects.
2. Only incremental, after-tax operating cash flows are relevant in capital budgeting.
3. Sunk costs are historical and must be excluded; opportunity costs must be included.
4. Depreciation creates a tax shield equal to $\text{Depreciation} \times \text{Tax Rate}$.
5. The payback period measures the recovery horizon but ignores the time value of money.
6. Discounted payback accounts for discounting but ignores cash flows beyond the cutoff point.
7. NPV discounts all cash inflows at the cost of capital and subtracts the initial outlay.
8. A project with positive NPV directly increases the market value of shareholder equity.
9. IRR is the discount rate yielding an NPV of zero; accept if $\text{IRR} > k$.
10. In mutually exclusive project conflicts, NPV is theoretically superior to IRR.

## Exam-Style Questions
### Short questions
1. Define capital budgeting and give two reasons why it is important.
2. What is an incremental cash flow?
3. Why are sunk costs excluded from capital budgeting analysis?
4. Define Net Present Value (NPV) and state its decision rule.
5. What is the fundamental difference between NPV and IRR regarding the reinvestment rate assumption?
6. Define Profitability Index (PI). When is it used?

### 5-mark questions
1. Explain the concept of the depreciation tax shield and illustrate how it affects project operating cash flows.
2. Compare and contrast the Payback Period method with the Net Present Value method.
3. A project costs NPR 4,000,000 and generates annual cash inflows of NPR 1,500,000 for 4 years. The cost of capital is $12\%$. Calculate NPV and determine whether the project should be accepted.
4. Discuss the concept of capital rationing and explain how the Profitability Index helps in project selection under budget constraints.

### 10-mark questions
1. "The Net Present Value (NPV) method is theoretically superior to the Internal Rate of Return (IRR) method for evaluating mutually exclusive projects." Critically analyze this statement. Discuss the causes of conflict between NPV and IRR (scale differences, timing differences, and reinvestment rate assumptions), illustrating your answer with an NPV profile diagram.
2. Explain the complete process of cash flow estimation in capital budgeting. Detail the components of initial outlay, operating cash flows over project life, and terminal cash flow. Provide a fully worked numerical example incorporating taxes, working capital changes, and salvage values.

## Model Answers
**Model Answer 1 (Short Question): Why are sunk costs excluded from capital budgeting analysis?**
Sunk costs are historical financial expenditures that have already occurred and cannot be recovered or altered by any current or future managerial decision (e.g., money already spent on an engineering survey last year). Capital budgeting is forward-looking and evaluates only incremental cash flows—money that will flow into or out of the firm specifically as a consequence of choosing the project. Because sunk costs remain identical whether the project is accepted or rejected, including them would distort decision-making.

**Model Answer 2 (5-mark Question): Numerical Calculation of NPV**
Given parameters:
- Initial Outlay ($I_0$): NPR 4,000,000
- Annual Cash Inflow ($CF$): NPR 1,500,000 for $t = 1, 2, 3, 4$ years
- Cost of Capital ($k$): $12\% = 0.12$

Step 1: Calculate Present Value Annuity Factor ($PVIFA_{12\%, 4}$):
$$PVIFA_{k, n} = \frac{1 - (1 + k)^{-n}}{k} = \frac{1 - (1.12)^{-4}}{0.12} = \frac{1 - 0.635518}{0.12} = \frac{0.364482}{0.12} \approx 3.03735$$

Step 2: Calculate Present Value of Inflows:
$$\text{PV of Inflows} = 1,500,000 \times 3.03735 = \text{NPR } 4,556,025$$

Step 3: Calculate Net Present Value:
$$\text{NPV} = 4,556,025 - 4,000,000 = +\text{NPR } 556,025$$

Decision: Because $\text{NPV} > 0$, the project is financially viable and should be accepted, adding NPR 556,025 to shareholder wealth.

**Model Answer 3 (10-mark Question): Mutually Exclusive Conflict Between NPV and IRR**
When evaluating independent projects, NPV and IRR always yield identical accept/reject decisions. However, when projects are **mutually exclusive** (accepting Project A precludes accepting Project B), NPV and IRR rankings can conflict due to three fundamental causes:

**1. Reinvestment Rate Assumption:**
- **Traditional IRR Assumption:** Assumes intermediate cash inflows are reinvested at the project's internal rate of return ($\text{IRR}$). If a project has an IRR of $35\%$, it assumes the firm can continuously reinvest cash at $35\%$, which is unrealistic in competitive markets.
- **NPV Assumption:** Assumes cash inflows are reinvested at the firm's opportunity cost of capital ($k$). Because the cost of capital represents the actual market return on alternative investments of similar risk, the NPV reinvestment assumption is economically realistic and sound.

**2. Difference in Project Scale (Size Disparities):**
Consider a project requiring an outlay of NPR 100,000 that yields NPR 150,000 in one year ($\text{IRR} = 50\%$, $\text{NPV}$ at $10\% = \text{NPR } 36,364$). Contrast this with an alternative project requiring NPR 10,000,000 that yields NPR 13,000,000 in one year ($\text{IRR} = 30\%$, $\text{NPV}$ at $10\% = \text{NPR } 1,818,182$).
IRR ranks the first project higher ($50\% > 30\%$), but NPV correctly selects the second project because adding NPR 1,818,182 to shareholder wealth is immensely more valuable than adding NPR 36,364.

**3. Timing Differences in Cash Inflow Patterns:**
Projects with heavy cash flows arriving early have high IRRs, while projects with substantial cash flows arriving late are favored by NPV when the discount rate is low.

**Conclusion:**
In any conflict between NPV and IRR, the financial manager must always follow **Net Present Value (NPV)**. NPV measures absolute monetary wealth addition directly aligned with the ultimate objective of maximizing shareholder wealth.

## Common Mistakes to Avoid
- Deducting interest expenses from operating cash flows; interest is accounted for in the discount rate $k$.
- Including sunk costs like preliminary feasibility studies in the initial outlay.
- Forgetting that working capital invested at project inception is recovered as a cash inflow at the project's conclusion.
- Selecting projects by IRR when evaluating mutually exclusive alternatives of different sizes.
- Ignoring depreciation tax shields, which provide real cash savings equal to $\text{Depreciation} \times T$.
