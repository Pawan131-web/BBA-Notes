## Unit overview
The Time Value of Money (TVM) is the foundational concept underpinning all modern financial valuation, capital budgeting, and asset pricing. The core premise posits that a rupee received today is worth more than a rupee to be received in the future due to its earning capacity through reinvestment, purchasing power erosion from inflation, and uncertainty of future collection. This unit provides rigorous mathematical foundations and practical models for compounding and discounting cash flows. It explores single lump sums, ordinary annuities, annuities due, infinite perpetuities, uneven cash flow streams, non-annual compounding periods with Effective Annual Rates (EAR), and fully amortized loan repayment schedules.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Time Value of Money | The principle that money available at the present time is worth more than the identical sum in the future. |
| Compounding | The mathematical process of accumulating interest upon interest over successive time periods. |
| Discounting | The reverse process of compounding used to determine the present worth of future cash inflows. |
| Annuity | A series of equal, regular payments occurring at fixed intervals over a specified duration. |
| Ordinary Annuity | An annuity whose scheduled cash flows occur at the end of each payment period. |
| Annuity Due | An annuity whose scheduled cash flows occur at the beginning of each payment period. |
| Perpetuity | An infinite stream of equal cash flows that continues indefinitely without maturity. |
| Effective Annual Rate (EAR) | The true annual interest rate earned or paid reflecting the effect of intra-year compounding. |

## Present Value Fundamentals
Present Value (PV) measures the current monetary worth of a future sum of money or stream of cash flows, discounted at a specific interest rate (often called the discount rate or opportunity cost of capital).

![Time Value of Money: Compounding and Discounting](/notes-media/tu-fundamentals-of-finance/unit-05/fig-01-timeline-cash-flows.svg)

The mathematical formula for the Present Value of a single future cash flow is:

$$PV = \frac{FV_n}{(1 + i)^n} = FV_n \times (1 + i)^{-n}$$

Where:
- $PV$ = Present Value
- $FV_n$ = Future Value at the end of period $n$
- $i$ = Periodic discount rate (opportunity cost)
- $n$ = Number of discounting periods

> **Remember:** As the discount rate ($i$) increases or the time horizon ($n$) lengthens, the Present Value of a future cash inflow decreases exponentially.

## Future Value of Single Cash Flows
Future Value (FV) measures the nominal amount to which a current investment will grow over a specified time horizon when compounded at a given periodic interest rate.

The mathematical formula for Future Value is:

$$FV_n = PV \times (1 + i)^n$$

Where $(1 + i)^n$ is termed the Future Value Interest Factor ($FVIF_{i, n}$).

**Worked Example: Future and Present Value of Lump Sum**
> **Example:** An investor in Pokhara deposits NPR 250,000 in a fixed deposit account earning an annual interest rate of $8\%$ compounded annually for 5 years.
>
> **Step-by-step calculation:**
> 1. Calculate Future Value ($FV_5$):
>    $$FV_5 = 250,000 \times (1 + 0.08)^5 = 250,000 \times 1.469328 = \text{NPR } 367,332$$
> 2. Verify Present Value ($PV$):
>    $$PV = \frac{367,332}{(1 + 0.08)^5} = \frac{367,332}{1.469328} = \text{NPR } 250,000$$
> The initial deposit of NPR 250,000 grows to NPR 367,332 after 5 years.

## Annuities: Ordinary Annuity and Annuity Due
An annuity consists of equal periodic cash payments ($PMT$) occurring at fixed intervals for a designated number of periods ($n$).

| Characteristic | Ordinary Annuity (Deferred Annuity) | Annuity Due |
| :--- | :--- | :--- |
| **Cash Flow Timing** | End of each period ($t = 1, 2, \dots, n$) | Beginning of each period ($t = 0, 1, \dots, n-1$) |
| **Common Examples** | Mortgage payments, bond coupon payments | Apartment rent, insurance premiums, equipment leases |
| **Future Value Formula** | $FVA_n = PMT \left[\frac{(1+i)^n - 1}{i}\right]$ | $FVA_{\text{due}} = FVA_n \times (1 + i)$ |
| **Present Value Formula** | $PVA_n = PMT \left[\frac{1 - (1+i)^{-n}}{i}\right]$ | $PVA_{\text{due}} = PVA_n \times (1 + i)$ |
| **Comparative Value** | Lower value due to one less period of compounding | Higher value ($1 + i$ times greater than ordinary) |

> **Mnemonic:** Remember annuity timing using **END-O / BEG-D**: **End** = **O**rdinary annuity; **Beg**inning = Annuity **D**ue.

**Worked Example: Present Value of Ordinary Annuity vs. Annuity Due**
> **Example:** A small enterprise in Lalitpur commits to lease payments of NPR 60,000 per year for 4 years at an annual interest rate of $10\%$.
>
> **Step-by-step calculation:**
> 1. Present Value of Ordinary Annuity ($PVA_4$):
>    $$PVA_4 = 60,000 \times \left[\frac{1 - (1.10)^{-4}}{0.10}\right] = 60,000 \times \left[\frac{1 - 0.683013}{0.10}\right] = 60,000 \times 3.16987 = \text{NPR } 190,192.20$$
> 2. Present Value of Annuity Due ($PVA_{\text{due}}$):
>    $$PVA_{\text{due}} = PVA_4 \times (1 + i) = 190,192.20 \times 1.10 = \text{NPR } 209,211.42$$
> An annuity due has a higher present value because payments are received earlier.

## Perpetuities and Growing Perpetuities
A perpetuity is an annuity with an infinite lifespan ($n \to \infty$).

**1. Constant Perpetuity:**
The Present Value of a level perpetuity paying $PMT$ at the end of each period is:

$$PV = \frac{PMT}{i}$$

**2. Growing Perpetuity (Gordon Model Framework):**
If the periodic cash flow grows at a constant growth rate $g$ per period, where the discount rate exceeds growth ($i > g$):

$$PV = \frac{PMT_1}{i - g}$$

Where $PMT_1$ represents the cash payment expected at the end of period 1.

> **Example:** A philanthropic endowment in Kathmandu promises to disburse a perpetual annual scholarship of NPR 120,000. If the opportunity cost of capital is $8\%$, the lump sum required today is:
> $$PV = \frac{120,000}{0.08} = \text{NPR } 1,500,000$$

## Uneven Cash Flows and Stream Valuation
Most real-world capital projects and corporate equity investments generate uneven (non-constant) cash flow streams rather than clean annuities.

The Present Value of an uneven cash flow stream is the sum of the individual discounted cash flows:

$$PV = \sum_{t=1}^n \frac{CF_t}{(1 + i)^t} = \frac{CF_1}{(1+i)^1} + \frac{CF_2}{(1+i)^2} + \dots + \frac{CF_n}{(1+i)^n}$$

**Worked Example: Valuation of Uneven Cash Flow Stream**
> **Example:** An IT outsourcing firm expects net cash inflows of NPR 100,000 in Year 1, NPR 150,000 in Year 2, and NPR 200,000 in Year 3. The discount rate is $12\%$.
>
> **Step-by-step calculation:**
> 1. PV of Year 1:
>    $$PV_1 = \frac{100,000}{(1.12)^1} = \frac{100,000}{1.12} = \text{NPR } 89,285.71$$
> 2. PV of Year 2:
>    $$PV_2 = \frac{150,000}{(1.12)^2} = \frac{150,000}{1.2544} = \text{NPR } 119,579.08$$
> 3. PV of Year 3:
>    $$PV_3 = \frac{200,000}{(1.12)^3} = \frac{200,000}{1.404928} = \text{NPR } 142,356.05$$
> 4. Total Present Value:
>    $$PV = 89,285.71 + 119,579.08 + 142,356.05 = \text{NPR } 351,220.84$$

## Compounding Periods and Effective Annual Rates
When interest is compounded more frequently than once a year (semi-annually, quarterly, monthly, or daily), the nominal annual interest rate ($i_{\text{nom}}$) understates the true annual yield.

Let:
- $i_{\text{nom}}$ = Quoted or nominal annual percentage rate
- $m$ = Number of compounding intervals per year
- $n$ = Number of years

The periodic rate is $i_{\text{per}} = i_{\text{nom}} / m$, and the total compounding periods are $N = m \times n$.
The Future Value equation becomes:

$$FV_n = PV \times \left(1 + \frac{i_{\text{nom}}}{m}\right)^{m \times n}$$

The **Effective Annual Rate (EAR)** expresses the true compounded annual interest rate:

$$EAR = \left(1 + \frac{i_{\text{nom}}}{m}\right)^m - 1$$

> **Example:** A commercial bank quotes an annual interest rate of $12\%$. Compare annual, semi-annual, and monthly compounding EAR:
> 1. Annual ($m = 1$): $EAR = (1 + 0.12/1)^1 - 1 = 12.00\%$
> 2. Semi-annual ($m = 2$): $EAR = (1 + 0.12/2)^2 - 1 = (1.06)^2 - 1 = 12.36\%$
> 3. Monthly ($m = 12$): $EAR = (1 + 0.12/12)^{12} - 1 = (1.01)^{12} - 1 = 1.126825 - 1 = 12.68\%$
> More frequent intra-year compounding generates a higher effective annual yield.

## Amortization Schedules and Loan Repayment
An amortized loan is repaid in equal periodic installments over a designated duration, with each payment containing an interest component and a principal reduction component.

![Loan Amortization: Principal vs. Interest Dynamics](/notes-media/tu-fundamentals-of-finance/unit-05/fig-02-amortization-breakdown.svg)

To calculate the equal annual installment ($PMT$) on a loan principal ($PV$):

$$PMT = \frac{PV}{PVIFA_{i, n}} = \frac{PV}{\left[\frac{1 - (1+i)^{-n}}{i}\right]}$$

**Worked Example: 3-Year Loan Amortization Schedule**
> **Example:** A small business borrows NPR 300,000 from a commercial bank at an annual interest rate of $10\%$ to be repaid in 3 equal annual end-of-year installments.
>
> **Step 1: Compute Annual Installment (PMT):**
> $$PVIFA_{10\%, 3} = \frac{1 - (1.10)^{-3}}{0.10} = \frac{1 - 0.751315}{0.10} = 2.48685$$
> $$PMT = \frac{300,000}{2.48685} = \text{NPR } 120,634.53$$
>
> **Step 2: Construct the Amortization Table:**

| Year | Beginning Balance (NPR) | Installment Payment (PMT) (NPR) | Interest ($10\%$) (NPR) | Principal Repaid (NPR) | Ending Balance (NPR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | $300,000.00$ | $120,634.53$ | $30,000.00$ | $90,634.53$ | $209,365.47$ |
| **2** | $209,365.47$ | $120,634.53$ | $20,936.55$ | $99,697.98$ | $109,667.49$ |
| **3** | $109,667.49$ | $120,634.53$ | $10,966.75$ | $109,667.78$ | $0.00^*$ |
| **Total**| — | **$361,903.59$** | **$61,903.30$** | **$300,000.29$** | — |

*\*Note: Difference of NPR 0.29 is due to rounding to 2 decimal places.*
As the loan progresses, the interest portion declines while principal repayment accelerates.

## Beyond the Syllabus
1. **Continuous Compounding:** In quantitative finance, compounding intervals approach infinity ($m \to \infty$), yielding $FV = PV \times e^{i \times n}$, widely used in Black-Scholes option pricing.
2. **Rule of 72:** A practical shortcut where the approximate time required to double an investment is calculated as $72 / i$.
3. **Negative Amortization:** A mortgage structure where monthly payments are smaller than accrued interest, causing outstanding principal debt to expand rather than contract.

## Quick Revision Box
- The foundational premise of TVM is that a rupee today is worth more than a rupee tomorrow.
- Single lump sum formulas: $FV = PV(1 + i)^n$ and $PV = FV / (1 + i)^n$.
- Ordinary Annuity payments occur at period end; Annuity Due payments occur at period start.
- Annuity Due relationship: $PVA_{\text{due}} = PVA_{\text{ord}} \times (1 + i)$.
- Perpetuity Present Value: $PV = PMT / i$; Growing Perpetuity: $PV = PMT_1 / (i - g)$.
- For intra-year compounding ($m$ times per year): Periodic rate = $i/m$; total periods = $n \times m$.
- Effective Annual Rate: $EAR = (1 + i_{\text{nom}} / m)^m - 1$.
- In equal-installment loan amortization, early payments are interest-heavy, while late payments are principal-heavy.

## Exam-Style Questions
### Short questions
1. Define the Time Value of Money and state two reasons why money has time value.
2. Differentiate between compounding and discounting.
3. Contrast an ordinary annuity with an annuity due.
4. What is a perpetuity? State its present value formula.
5. Why is the Effective Annual Rate (EAR) greater than the nominal rate when $m > 1$?
6. Explain the behavior of interest and principal components in an amortized loan schedule.

### 5-mark questions
1. Derive the relationship between Ordinary Annuity and Annuity Due, and calculate the Future Value of both for an annual cash flow of NPR 50,000 for 5 years at $8\%$.
2. Explain the concept of Effective Annual Rate (EAR). A bank offers $10\%$ compounded quarterly while another offers $10.2\%$ compounded annually. Which should a depositor choose?
3. Calculate the present value of an uneven cash stream: NPR 40,000 in Year 1, NPR 60,000 in Year 2, and NPR 80,000 in Year 3 at a discount rate of $10\%$.
4. Prepare an amortization schedule for a 2-year loan of NPR 200,000 at $12\%$ annual interest repaid in 2 equal end-of-year installments.

### 10-mark questions
1. Define Time Value of Money in comprehensive detail. Compare single cash flows, annuities, perpetuities, and uneven cash flows with exact mathematical formulas. Illustrate with a numerical example how compounding frequency ($m = 1, 2, 4, 12$) alters investment yields.
2. What is loan amortization? Explain the systematic methodology of calculating equal periodic loan payments. Construct a complete 3-year amortization schedule for a loan of NPR 500,000 at $12\%$ annual interest rate, and evaluate why financial institutions structure consumer credit using amortized installments.

## Model Answers
**Question: An individual wants to accumulate NPR 1,000,000 at the end of 5 years to buy a business franchise. A commercial bank pays 8% annual interest compounded annually. How much must be deposited at the end of each year as an ordinary annuity to reach this target? (5 marks)**

**Model Answer:**
Given data:
- Target Future Value of Ordinary Annuity ($FVA_5$) = NPR 1,000,000
- Annual interest rate ($i$) = $8\% = 0.08$
- Number of periods ($n$) = 5 years

Step 1: Write the Future Value of an Ordinary Annuity formula:
$$FVA_n = PMT \left[\frac{(1 + i)^n - 1}{i}\right]$$

Step 2: Calculate the Future Value Interest Factor for Annuity ($FVIFA_{8\%, 5}$):
$$FVIFA_{8\%, 5} = \frac{(1.08)^5 - 1}{0.08} = \frac{1.469328 - 1}{0.08} = \frac{0.469328}{0.08} = 5.8666$$

Step 3: Solve for the annual deposit payment ($PMT$):
$$PMT = \frac{FVA_5}{FVIFA_{8\%, 5}} = \frac{1,000,000}{5.8666} = \text{NPR } 170,456.48$$

Conclusion: The individual must deposit NPR 170,456.48 at the end of each year for 5 years to accumulate NPR 1,000,000.

**Question: Explain the complete theoretical and mathematical architecture of the Time Value of Money. Distinguish between ordinary annuities and annuities due. Then, calculate the loan payment and build a 2-year amortization schedule for a loan of NPR 200,000 at 10% annual interest repaid in equal annual installments. (10 marks)**

**Model Answer:**
1. Theoretical Architecture of Time Value of Money:
The Time Value of Money (TVM) reflects that a nominal currency unit received today possesses greater utility and economic value than the identical nominal unit received at a future date. The core foundations are:
- Opportunity Cost of Reinvestment: Capital deployed today earns interest, generating capital expansion.
- Inflation: General purchasing power declines over time, reducing the real value of future rupees.
- Uncertainty and Risk: Future receipt is contingent upon borrower solvency and macroeconomic stability.

2. Distinguishing Ordinary Annuity from Annuity Due:
- An **Ordinary Annuity** involves cash flows occurring at the *end* of each compounding interval. It is standard in corporate bonds, mortgage payments, and commercial bank loans.
- An **Annuity Due** involves cash flows occurring at the *beginning* of each interval ($t = 0, 1, \dots$). Common examples include property rental contracts and life insurance premiums.
- Because every payment in an annuity due is received one period earlier, it earns an additional period of interest:
  $$PV_{\text{due}} = PV_{\text{ordinary}} \times (1 + i)$$
  $$FV_{\text{due}} = FV_{\text{ordinary}} \times (1 + i)$$

3. Loan Amortization Problem:
Given data:
- Loan Principal ($PV$) = NPR 200,000
- Interest rate ($i$) = $10\% = 0.10$
- Number of years ($n$) = 2

Step 1: Compute the annual payment ($PMT$):
$$PVIFA_{10\%, 2} = \frac{1 - (1.10)^{-2}}{0.10} = \frac{1 - 0.826446}{0.10} = 1.735537$$
$$PMT = \frac{200,000}{1.735537} = \text{NPR } 115,238.10$$

Step 2: Construct the Amortization Schedule:

| Year | Beginning Balance (NPR) | Installment Payment (PMT) (NPR) | Interest ($10\%$) (NPR) | Principal Reduction (NPR) | Ending Balance (NPR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | $200,000.00$ | $115,238.10$ | $20,000.00$ | $95,238.10$ | $104,761.90$ |
| **2** | $104,761.90$ | $115,238.10$ | $10,476.19$ | $104,761.91$ | $0.00^*$ |
| **Total**| — | **$230,476.20$** | **$30,476.19$** | **$200,000.01$** | — |

*\*Note: Difference of NPR 0.01 is minor rounding.*

4. Analysis of Results:
In Year 1, interest is NPR 20,000 (10% of NPR 200,000), leaving NPR 95,238.10 to reduce principal. In Year 2, interest drops to NPR 10,476.19 due to the lower principal balance, allowing a higher principal repayment of NPR 104,761.91 to extinguish the debt completely.

## Common Mistakes to Avoid
- Confusing ordinary annuity formulas with annuity due formulas; remember to multiply by $(1 + i)$ for annuity due.
- Miscalculating the number of periods ($N = m \times n$) and periodic rate ($i / m$) during semi-annual or monthly compounding.
- Mixing up compounding (multiplying by $(1 + i)^n$) and discounting (dividing by $(1 + i)^n$).
- Applying perpetuity formulas to finite annuities.
- In loan amortization, calculating interest on the original loan balance rather than the declining beginning balance of each period.
