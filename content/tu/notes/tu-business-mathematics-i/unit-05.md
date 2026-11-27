This unit develops the mathematical foundations of financial decision-making. Students analyze arithmetic and geometric sequences and series to model installment plans and growth patterns; apply simple, compound, and continuously compounded interest formulas; evaluate asset depreciation using straight-line and reducing-balance methods; discount project cash flows using net present value and internal rate of return criteria; compute present and future values of ordinary annuities and annuities-due for loan repayment and sinking fund planning; and determine the fair market price of coupon bonds from yield-to-maturity relationships.

| Term | Meaning |
| --- | --- |
| Arithmetic Sequence | A sequence in which each term differs from the previous by a fixed constant value called the common difference ($d$). |
| Geometric Sequence | A sequence in which each successive term is obtained by multiplying the preceding term by a fixed constant called the common ratio ($r$). |
| Future Value ($FV$) | The accumulated worth of a present sum or stream of payments at a specified future date, after incorporating compounding interest. |
| Present Value ($PV$) | The current monetary worth of a future sum or cash flow stream, discounted at an appropriate required rate of return. |
| Compound Interest | Interest calculated on both the original principal and the previously accumulated interest, producing exponential monetary growth over time. |
| Annuity | A regular, equal series of financial payments or receipts at uniform time intervals (monthly, quarterly, or annually). |
| Net Present Value ($NPV$) | The algebraic sum of all discounted project cash flows, used as a primary investment appraisal decision criterion. |
| Internal Rate of Return ($IRR$) | The discount rate at which the net present value of all project cash flows equals exactly zero; the break-even cost of capital. |
| Coupon Bond | A fixed-income financial debt security that pays periodic interest (coupon) payments and returns face value at maturity. |
| Sinking Fund | A systematic savings plan in which equal regular deposits accumulate, with interest, to meet a future lump-sum financial obligation. |

## Arithmetic Sequences and Series

An **arithmetic sequence** is a structured mathematical sequence $a_1, a_2, a_3, \dots, a_n$ in which successive terms differ by the same fixed constant quantity:
$$a_n = a_1 + (n-1)d$$
Where:
- $a_1$ is the first term.
- $d$ is the **common difference** ($d = a_n - a_{n-1}$).
- $n$ is the term position number.

**Sum of an Arithmetic Series**
The cumulative sum $S_n$ of the first $n$ terms of an arithmetic sequence (the **arithmetic series**) is derived by writing the sum forwards and backwards simultaneously and adding:
$$S_n = \frac{n}{2}(a_1 + a_n) = \frac{n}{2}[2a_1 + (n-1)d]$$

**Business Application: Graduated Salary Increments**
A corporate manager at a Kathmandu-based consulting firm earns NPR $45,000$ per month in Year 1 and receives a fixed annual increment of NPR $3,000$ each subsequent year.
- Monthly salary in Year 10: $a_{10} = 45000 + (10-1) \times 3000 = 45000 + 27000 = \text{NPR } 72,000$
- Total salary payable across all 10 years:
$$S_{10} = \frac{10}{2}(45000 + 72000) = 5 \times 117000 = \text{NPR } 585,000 \text{ per month-equivalent}$$

## Geometric Sequences and Series

A **geometric sequence** is a sequence $a_1, a_2, a_3, \dots, a_n$ in which each term is obtained by multiplying the preceding term by a fixed constant multiplier:
$$a_n = a_1 \cdot r^{n-1}$$
Where:
- $a_1$ is the first term.
- $r$ is the **common ratio** ($r = a_n / a_{n-1}$).

**Sum of a Finite Geometric Series**
$$S_n = a_1 \cdot \frac{1 - r^n}{1 - r} \quad (r \neq 1)$$

**Sum of an Infinite Geometric Series**
When $|r| < 1$, successive terms diminish toward zero, and the infinite geometric series converges to a finite sum:
$$S_{\infty} = \frac{a_1}{1 - r}$$

**Business Application: Perpetual Dividend Valuation**
A publicly listed Nepali corporate entity pays an annual dividend of NPR $1,000$ this year, growing by $5\%$ each year. At a discount rate of $12\%$ per annum, the total present value of all future dividends (perpetual geometric series) is:
$$PV = \frac{D_1}{k - g} = \frac{1000}{0.12 - 0.05} = \frac{1000}{0.07} = \text{NPR } 14,285.71$$

| Feature | Arithmetic Series | Geometric Series |
| --- | --- | --- |
| Pattern of change | Constant absolute difference ($+d$ each period). | Constant proportional multiplier ($\times r$ each period). |
| $n$-th term formula | $a_n = a_1 + (n-1)d$ | $a_n = a_1 r^{n-1}$ |
| Sum formula | $S_n = \frac{n}{2}[2a_1 + (n-1)d]$ | $S_n = a_1 \frac{1 - r^n}{1 - r}$ |
| Financial example | Salary with fixed annual increment. | Investment growing at constant interest rate. |
| Infinite convergence | Diverges ($S_{\infty} \to \infty$ when $d \neq 0$). | Converges when $\vert r \vert < 1$ ($S_{\infty} = \frac{a_1}{1-r}$). |

## Compound Interest and Annual Percentage Rates

**Simple Interest** accrues only on the original principal $P$:
$$I = P \cdot r \cdot t, \quad A = P(1 + rt)$$

**Compound Interest** generates interest on both the accumulated principal and all previously earned interest, producing geometric growth. When interest is compounded $m$ times per year at annual nominal rate $r$ over $t$ years, the future accumulated value is:
$$A = P\left(1 + \frac{r}{m}\right)^{mt}$$

| Compounding Frequency | $m$ Value | Effective Annual Rate ($r_{eff}$) |
| --- | --- | --- |
| Annually | $1$ | $r$ |
| Semi-annually | $2$ | $\left(1 + \frac{r}{2}\right)^2 - 1$ |
| Quarterly | $4$ | $\left(1 + \frac{r}{4}\right)^4 - 1$ |
| Monthly | $12$ | $\left(1 + \frac{r}{12}\right)^{12} - 1$ |
| Continuously | $\infty$ | $e^r - 1$ |

**Effective Annual Rate (EAR)** standardizes comparisons across different compounding frequencies:
$$r_{eff} = \left(1 + \frac{r}{m}\right)^m - 1$$
When compounding is continuous ($m \to \infty$), the future value formula becomes:
$$A = P e^{rt}$$

**Worked Numerical Example: Semi-Annual Compounding**
A depositor invests NPR $100,000$ in a commercial bank fixed deposit account at a nominal annual interest rate of $10\%$, compounded semi-annually ($m = 2$), for $3$ years ($t = 3$, so $mt = 6$ compounding periods).
$$A = 100000 \left(1 + \frac{0.10}{2}\right)^{6} = 100000 \times (1.05)^6$$
Computing $(1.05)^6$:
$$1.05^2 = 1.1025 \implies 1.05^4 = 1.21550625 \implies 1.05^6 = 1.34009564$$
$$A = 100000 \times 1.34009564 = \text{NPR } 134,009.56$$
The depositor accumulates NPR $134,009.56$ after three years; the total interest earned is NPR $34,009.56$.

## Depreciation Methods and Asset Devaluation

Capital assets (machinery, vehicles, office equipment) lose value over time due to physical wear, technological obsolescence, and market devaluation. Depreciation accounting systematically allocates an asset's cost over its useful life.

**1. Straight-Line Depreciation (SLD)**
The asset loses the same fixed absolute amount each period:
$$\text{Annual Depreciation} = D = \frac{C - S}{n}$$
$$\text{Book Value at Year } t = C - t \cdot D$$
Where $C$ is the original acquisition cost, $S$ is the estimated salvage (residual) value, and $n$ is the economic useful life in years.

**2. Reducing-Balance (Diminishing Value) Depreciation**
The asset loses the same fixed percentage of its current book value each period, forming a geometric decay sequence:
$$B_t = C (1 - d)^t$$
Where $d$ is the constant annual depreciation rate and $B_t$ is the book value at the end of year $t$. The annual depreciation expense falls progressively each period.

To determine the depreciation rate that reduces value from $C$ to target residual $S$ over $n$ years:
$$d = 1 - \left(\frac{S}{C}\right)^{1/n}$$

**Worked Numerical Example: Depreciation Comparison**
A logistics enterprise acquires a refrigerated delivery truck for NPR $800,000$. Expected useful life is $5$ years; estimated salvage value is NPR $80,000$.

Under **Straight-Line Depreciation**:
$$D = \frac{800000 - 80000}{5} = \frac{720000}{5} = \text{NPR } 144,000 \text{ per year}$$
Book value at end of Year 3: $B_3 = 800000 - 3(144000) = 800000 - 432000 = \text{NPR } 368,000$.

Under **Reducing-Balance Depreciation** (using the same final target $S = 80,000$):
$$d = 1 - \left(\frac{80000}{800000}\right)^{1/5} = 1 - (0.1)^{0.2} = 1 - 0.6310 = 0.3690 \approx 36.9\%$$
Book value at end of Year 3: $B_3 = 800000 \times (1 - 0.369)^3 = 800000 \times (0.631)^3 = 800000 \times 0.2514 = \text{NPR } 201,120$.

## Net Present Value and Investment Appraisal

The **Net Present Value (NPV)** method discounts all future project cash flows back to their current present monetary value using an appropriate required rate of return (cost of capital or hurdle rate $k$):
$$NPV = \sum_{t=0}^{n} \frac{CF_t}{(1+k)^t} = CF_0 + \frac{CF_1}{(1+k)} + \frac{CF_2}{(1+k)^2} + \dots + \frac{CF_n}{(1+k)^n}$$
Where $CF_0$ is the initial capital investment outlay (a negative cash outflow) and $CF_1, \dots, CF_n$ represent net annual operating cash inflows.

**Decision Criteria:**
- If $NPV > 0$: The project generates value exceeding its financing cost; **Accept** the investment.
- If $NPV < 0$: The project destroys shareholder value at the required return; **Reject** the investment.
- If $NPV = 0$: The project exactly breaks even at the hurdle rate.

**Worked Numerical Example: Capital Investment Appraisal**
A small manufacturing company evaluates establishing a new processing facility with the following projected cash flows:

| Year ($t$) | Cash Flow ($CF_t$, NPR) |
| --- | --- |
| $0$ (initial outlay) | $-50,000$ |
| $1$ | $+20,000$ |
| $2$ | $+25,000$ |
| $3$ | $+25,000$ |

The firm's cost of capital is $k = 10\%$ per annum.
$$NPV = -50000 + \frac{20000}{(1.10)^1} + \frac{25000}{(1.10)^2} + \frac{25000}{(1.10)^3}$$
$$NPV = -50000 + \frac{20000}{1.1} + \frac{25000}{1.21} + \frac{25000}{1.331}$$
$$NPV = -50000 + 18181.82 + 20661.16 + 18782.87$$
$$NPV = -50000 + 57625.85 = +\text{NPR } 7,625.85$$
Since $NPV = +7,625.85 > 0$, the enterprise **should accept** the investment proposal.

## Internal Rate of Return and Project Selection

The **Internal Rate of Return (IRR)** is the unique discount rate $r^*$ at which the net present value of the project's cash flows equals exactly zero:
$$NPV = \sum_{t=0}^{n} \frac{CF_t}{(1 + r^*)^t} = 0$$
The IRR represents the project's inherent profitability: it is the maximum financing cost the enterprise can afford while still breaking even on the investment.

**Decision Criteria:**
- If $IRR > \text{Cost of Capital } (k)$: The project earns more than its financing cost; **Accept**.
- If $IRR < k$: The project earns less than its financing cost; **Reject**.

Since IRR generally cannot be solved analytically in closed form for multi-period projects, it is estimated using **linear interpolation between two trial rates**:
$$IRR \approx r_1 + \frac{NPV_1}{NPV_1 - NPV_2} \times (r_2 - r_1)$$
Where $r_1$ gives a positive $NPV_1$ and $r_2$ gives a negative $NPV_2$.

**Worked Numerical Example: IRR by Interpolation**
Using the same project cash flows ($CF_0 = -50,000$; $CF_1 = 20,000$; $CF_2 = 25,000$; $CF_3 = 25,000$):
- At $k = 10\%$: $NPV_1 = +7,625.85$ (computed above).
- At $k = 20\%$:
$$NPV_2 = -50000 + \frac{20000}{1.20} + \frac{25000}{1.44} + \frac{25000}{1.728}$$
$$NPV_2 = -50000 + 16666.67 + 17361.11 + 14467.59 = -50000 + 48495.37 = -\text{NPR }1,504.63$$
Applying the interpolation formula:
$$IRR \approx 10\% + \frac{7625.85}{7625.85 - (-1504.63)} \times (20\% - 10\%) = 10\% + \frac{7625.85}{9130.48} \times 10\%$$
$$IRR \approx 10\% + 0.8352 \times 10\% = 10\% + 8.35\% = 18.35\%$$
Since $IRR = 18.35\% > k = 10\%$, the investment project is financially viable and should be accepted.

## Annuities, Debt Repayments, and Sinking Funds

An **annuity** is a contractual series of equal periodic financial payments $PMT$ made at regular intervals (monthly mortgage repayments, quarterly insurance premiums, or annual pension contributions). There are two primary categories:
- **Ordinary Annuity**: Payments occur at the **end** of each period.
- **Annuity-Due**: Payments occur at the **beginning** of each period.

**Future Value of an Ordinary Annuity**
The total accumulated fund value after $n$ periods at interest rate $i$ per period:
$$FV = PMT \cdot \frac{(1+i)^n - 1}{i}$$
The factor $\frac{(1+i)^n - 1}{i}$ is called the **Future Value Annuity Factor (FVAF)**.

**Present Value of an Ordinary Annuity**
The current lump-sum equivalent of a stream of future equal payments, discounted at rate $i$:
$$PV = PMT \cdot \frac{1 - (1+i)^{-n}}{i}$$
The factor $\frac{1 - (1+i)^{-n}}{i}$ is called the **Present Value Annuity Factor (PVAF)**.

**Mortgage / Loan Repayment**
Given a loan $PV$, annual interest rate $r$ compounded monthly ($i = r/12$), and $n$ monthly installments, the equal monthly repayment ($PMT$) is:
$$PMT = \frac{PV \cdot i}{1 - (1+i)^{-n}}$$

**Sinking Fund Payment**
To accumulate a target sum $FV$ at the end of $n$ periods at periodic interest rate $i$, the equal periodic deposit required is:
$$PMT = \frac{FV \cdot i}{(1+i)^n - 1}$$

**Worked Numerical Example: Future Value of an Annuity**
A young professional deposits NPR $5,000$ at the end of every year into a retirement savings account earning $8\%$ per annum compounded annually for $5$ years.
$$FV = 5000 \times \frac{(1.08)^5 - 1}{0.08}$$
Computing $(1.08)^5 = 1.46933$:
$$FV = 5000 \times \frac{1.46933 - 1}{0.08} = 5000 \times \frac{0.46933}{0.08} = 5000 \times 5.8666 = \text{NPR } 29,333.00$$
After five years of disciplined annual deposits, the retirement fund accumulates to NPR $29,333$.

## Bonds and Interest Rate Relationships

A **coupon bond** is a government or corporate fixed-income debt security characterized by:
- **Face (Par) Value ($F$)**: The nominal amount repaid to the bondholder at maturity.
- **Coupon Rate ($c$)**: The fixed annual interest payment rate; annual coupon = $c \times F$.
- **Maturity ($n$)**: The time remaining until the bond principal is fully repaid.
- **Market Yield-to-Maturity ($y$)**: The prevailing required rate of return demanded by investors, determined by current capital market conditions.

**Bond Pricing Formula**
A bond's fair market price is the present value of its future coupon payments (an annuity stream) plus the present value of its terminal par value repayment:
$$P = \sum_{t=1}^{n} \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n} = C \cdot PVAF(y, n) + F \cdot (1+y)^{-n}$$
Where $C = c \times F$ is the annual coupon cash payment.

**Bond Price and Yield Inverse Relationship**
A fundamental and inverse relationship exists between bond market prices and prevailing interest rates (yields):
- When market yield $y$ **rises above** coupon rate $c$: The bond trades at a **discount** ($P < F$). Investors require the extra return compensation through capital appreciation.
- When market yield $y$ **falls below** coupon rate $c$: The bond trades at a **premium** ($P > F$). Investors pay an excess price, expecting lower future income streams.
- When market yield $y$ **equals** coupon rate $c$: The bond trades exactly **at par** ($P = F$).

**Worked Numerical Example: Bond Valuation**
A three-year government development bond with face value NPR $1,000$ pays an annual coupon rate of $8\%$ (annual coupon cash flow $C = 80$). The current market yield-to-maturity for comparable bonds is $6\%$.
$$P = \frac{80}{(1.06)^1} + \frac{80}{(1.06)^2} + \frac{80 + 1000}{(1.06)^3}$$
$$P = \frac{80}{1.06} + \frac{80}{1.1236} + \frac{1080}{1.191016}$$
$$P = 75.4717 + 71.1997 + 906.7889$$
$$P = \text{NPR } 1,053.46$$
Since the coupon rate $8\% > $ market yield $6\%$, the bond trades at a **premium above par** ($P = 1,053.46 > F = 1,000$), reflecting the relatively high coupon income stream compared to current market rates.

## Quick revision

- Arithmetic sequence: $a_n = a_1 + (n-1)d$; sum $S_n = \frac{n}{2}(a_1 + a_n)$. Models salary schedules with fixed annual increments.
- Geometric sequence: $a_n = a_1 r^{n-1}$; sum $S_n = a_1 \frac{1 - r^n}{1-r}$; converges to $S_\infty = \frac{a_1}{1-r}$ when $|r| < 1$.
- Compound interest future value: $A = P(1 + r/m)^{mt}$; under continuous compounding: $A = Pe^{rt}$.
- Effective annual rate: $r_{eff} = (1 + r/m)^m - 1$.
- Straight-line depreciation gives constant annual charge $D = (C-S)/n$; reducing-balance gives geometric decay $B_t = C(1-d)^t$.
- NPV discounts all project cash flows at cost of capital $k$; accept when $NPV > 0$.
- IRR is the discount rate making $NPV = 0$; accept when $IRR > k$.
- Future value of an ordinary annuity: $FV = PMT \cdot \frac{(1+i)^n - 1}{i}$.
- Bond price equals present value of coupons plus present value of face value; price and yield are inversely related.

## Answer-writing outlines

- **10-Mark Question: Explain Compound Interest, Derive the Effective Annual Rate, and Solve a Comparative Compounding Problem**
  - **Definition**: Distinguish simple interest from compound interest; explain interest-on-interest effect.
  - **General Formula**: Derive $A = P(1 + r/m)^{mt}$ from first principles using period-by-period accumulation.
  - **EAR Derivation**: Show $r_{eff} = (1 + r/m)^m - 1$ and limiting case $r_{eff} = e^r - 1$ under continuous compounding.
  - **Numerical Comparison Table**: Calculate accumulated values for $P = 10,000$, $r = 12\%$, $t = 2$ years under annual, semi-annual, quarterly, monthly, and continuous compounding.
  - **Conclusion**: Identify which investor earns the most; note that more frequent compounding benefits investors.

- **10-Mark Question: Appraise a Capital Investment Using NPV and IRR, and Explain the Decision Criteria**
  - **NPV Method**:
    - State formula and explain all variables (initial outlay, future cash flows, cost of capital).
    - Present the given project's annual cash flows in a table.
    - Discount each cash flow and sum to calculate NPV.
    - State accept/reject decision: $NPV = +7,625.85 > 0 \implies$ Accept.
  - **IRR Method**:
    - Define IRR as the break-even discount rate where $NPV = 0$.
    - Calculate $NPV$ at a second higher rate (e.g., $20\%$): $NPV_2 = -1,504.63$.
    - Apply linear interpolation: $IRR \approx 18.35\%$.
    - State accept/reject decision: $IRR = 18.35\% > k = 10\% \implies$ Accept.
  - **Comparison**: Note that NPV gives absolute monetary value creation while IRR gives a percentage return; both agree on this project.

## Practice questions

1. The first term of an arithmetic sequence is $12$ and the common difference is $7$. Find the $15$th term and the sum of the first $20$ terms.
2. A savings scheme offers $6\%$ per annum compounded quarterly. If you deposit NPR $200,000$ today, what will be the accumulated amount after $4$ years? Also compute the effective annual rate.
3. A new business vehicle costs NPR $1,500,000$ and has a useful life of $6$ years with an estimated scrap value of NPR $150,000$. Calculate annual depreciation and book value at the end of Year 4 using (a) straight-line and (b) reducing-balance methods.
4. A project requires an initial investment of NPR $120,000$ and generates net cash inflows of NPR $50,000$ per year for $3$ years. With a cost of capital of $12\%$, calculate the NPV and determine whether the project should be accepted.
5. A corporate bond with face value NPR $5,000$, coupon rate $7\%$, matures in $4$ years. If the market yield is $9\%$, what is the fair price of the bond? Explain why the bond trades at a discount.
