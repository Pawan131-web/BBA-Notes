## Unit overview
Bonds are foundational fixed-income financial instruments utilized by sovereign governments, municipal authorities, and corporate enterprises to raise long-term debt capital. In corporate finance, bond valuation establishes the theoretical intrinsic price of a debt security based on the present value of contractual cash flows promised to investors. This unit explores foundational bond characteristics, covenants, and indenture provisions. It establishes mathematical pricing models for perpetual debentures, annual coupon bonds, and semi-annual coupon debt instruments. Furthermore, it details yield metrics—including Yield to Maturity (YTM), Yield to Call (YTC), Current Yield, and Capital Gains Yield—and critically evaluates the trade-offs between interest rate price risk and reinvestment rate risk.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Bond | A long-term promissory debt contract under which a borrower agrees to make periodic interest and principal payments. |
| Par Value (Face Value) | The stated nominal face amount of the bond (conventionally NPR 1,000 in Nepal) repaid at maturity. |
| Coupon Payment ($INT$) | The fixed periodic rupee interest paid to the bondholder, calculated as Coupon Rate $\times$ Par Value. |
| Yield to Maturity (YTM) | The internal rate of return expected on a bond held to its final maturity date. |
| Yield to Call (YTC) | The expected rate of return on a callable bond assuming it is redeemed by the issuer on the earliest call date. |
| Current Yield | The ratio of the annual coupon interest payment to the current market price of the bond. |
| Price Risk (Interest Rate Risk) | The risk that bond market prices will decline when market interest rates rise. |
| Reinvestment Rate Risk | The risk that periodic cash coupons must be reinvested at lower interest rates when market yields decline. |

## Bond Characteristics and Terminology
A corporate bond is governed by a legally binding trust indenture executed between the issuing corporation and a trustee representing bondholders.

Key bond characteristics include:
1. **Par Value ($M$):** The nominal face value printed on the certificate, representing principal debt to be repaid at maturity (standardly NPR 1,000 in Nepal).
2. **Coupon Interest Rate ($c$):** The stated contractual annual interest rate. The annual coupon payment is:
   $$INT = M \times c$$
3. **Maturity Date ($N$):** The contractual date on which the issuer must repay the par value principal.
4. **Call Provision:** Grants the issuer the contractual right to redeem ("call") the bonds prior to maturity, usually paying a call premium above par value. Companies exercise call options when market interest rates decline to refinance high-cost debt.
5. **Sinking Fund Provision:** Requires the issuer to systematically retire a predetermined percentage of the bond issue each year before maturity, reducing default risk.
6. **Protective Covenants:** Restrictions specified in the indenture, such as limitations on executive dividends, minimum liquidity ratios, and restrictions on issuing senior debt.

> **Remember:** A bond's coupon rate is fixed at issuance, but the market's required rate of return ($r_d$) fluctuates continuously based on macroeconomic interest rate movements.

## Valuation of Perpetual Bonds
A perpetual bond (also called a consol) is a fixed-income debt instrument with no specified maturity date. The issuer promises to pay a level coupon payment ($INT$) forever without repaying principal.

The valuation formula for a perpetual bond is derived as an infinite perpetuity:

$$V_b = \sum_{t=1}^{\infty} \frac{INT}{(1 + r_d)^t} = \frac{INT}{r_d}$$

Where:
- $V_b$ = Intrinsic value of the perpetual bond
- $INT$ = Annual coupon payment ($M \times c$)
- $r_d$ = Market's required rate of return on the bond

> **Example:** A corporate consol bond has a par value of NPR 1,000 and pays an annual coupon rate of $9\%$ ($INT = \text{NPR } 90$). If the required market yield is $10\%$, the value is:
> $$V_b = \frac{90}{0.10} = \text{NPR } 900$$
> If the required yield falls to $7.5\%$, the value rises:
> $$V_b = \frac{90}{0.075} = \text{NPR } 1,200$$

## Coupon Bonds Valuation and Pricing
The market value of a standard coupon bond equals the present value of its future cash flows: the stream of periodic coupon payments (an annuity) plus the lump-sum par value repaid at maturity.

![Coupon Bond Cash Flow Structure](/notes-media/tu-fundamentals-of-finance/unit-06/fig-02-bond-cash-flow-structure.svg)

**Annual Coupon Bond Valuation Formula**
$$V_b = INT \times \left[\frac{1 - (1 + r_d)^{-N}}{r_d}\right] + \frac{M}{(1 + r_d)^N} = INT \times (PVIFA_{r_d, N}) + M \times (PVIF_{r_d, N})$$

**Semi-Annual Coupon Bond Valuation Formula**
Most international corporate bonds and development bonds pay interest semi-annually. In such cases:
- Semi-annual coupon payment: $INT / 2$
- Periodic market discount rate: $r_d / 2$
- Total compounding periods: $2 \times N$

$$V_b = \frac{INT}{2} \times \left[\frac{1 - (1 + r_d/2)^{-2N}}{r_d/2}\right] + \frac{M}{(1 + r_d/2)^{2N}}$$

**Bond Pricing Relationships**
| Condition | Coupon Rate vs. Required Yield | Bond Selling Status | Bond Price Relative to Par |
| :--- | :--- | :--- | :--- |
| **Par Bond** | $\text{Coupon Rate} = r_d$ | Sells at Par | $V_b = M$ (e.g., NPR 1,000) |
| **Discount Bond** | $\text{Coupon Rate} < r_d$ | Sells at Discount | $V_b < M$ (e.g., NPR 920) |
| **Premium Bond** | $\text{Coupon Rate} > r_d$ | Sells at Premium | $V_b > M$ (e.g., NPR 1,080) |

> **Mnemonic:** Remember bond pricing relationships using **CPR**: **C**oupon > $r_d$ = **P**remium; Coupon = $r_d$ = Pa**r**; Coupon < $r_d$ = Discount.

## Bond Yield Calculations: Yield to Maturity (YTM)
The Yield to Maturity (YTM) is the discount rate that equates the present value of all contractual future cash flows to the bond's current market price ($P_0$):

$$P_0 = \sum_{t=1}^N \frac{INT}{(1 + YTM)^t} + \frac{M}{(1 + YTM)^N}$$

Because solving for YTM algebraically is impossible when $N > 2$, financial analysts use financial calculators, Excel (`=RATE()`), or the standard **Approximation Formula**:

$$\text{Approximate YTM} \approx \frac{INT + \frac{M - P_0}{N}}{\frac{M + 2P_0}{3}} \quad \text{or} \quad \frac{INT + \frac{M - P_0}{N}}{\frac{M + P_0}{2}}$$

**Worked Example: Bond Valuation and YTM Calculation**
> **Example:** A 10-year, NPR 1,000 par value bond carries an $8\%$ annual coupon ($INT = \text{NPR } 80$) and is currently trading in the secondary market at NPR 880. Compute the approximate YTM.
>
> **Step-by-step calculation:**
> 1. Identify variables: $M = 1,000$, $P_0 = 880$, $INT = 80$, $N = 10$.
> 2. Calculate numerator (Annual Cash Flow + Amortized Discount):
>    $$\text{Numerator} = 80 + \frac{1,000 - 880}{10} = 80 + \frac{120}{10} = 80 + 12 = 92$$
> 3. Calculate denominator (Average Capital Invested):
>    $$\text{Denominator} = \frac{1,000 + 2(880)}{3} = \frac{1,000 + 1,760}{3} = \frac{2,760}{3} = 920$$
>    *(Or using $(M + P_0)/2 = (1,000 + 880)/2 = 940$)*
> 4. Compute Approximate YTM:
>    $$\text{Approx YTM} = \frac{92}{920} = 0.100 = 10.00\%$$
>    *(Using 940 gives: $92 / 940 = 9.79\%$)*
> Because the bond sells at a discount (NPR 880 < NPR 1,000), the YTM ($10.00\%$) exceeds the coupon rate ($8.00\%$).

## Yield to Call (YTC)
If a bond includes a call provision and market interest rates decline significantly, the issuing firm will likely call the bond on the first call date ($N_c$) and pay the call price ($CP = M + \text{Call Premium}$).

The Yield to Call (YTC) is the expected rate of return earned if held until called:

$$P_0 = \sum_{t=1}^{N_c} \frac{INT}{(1 + YTC)^t} + \frac{CP}{(1 + YTC)^{N_c}}$$

Approximation formula for YTC:

$$\text{Approximate YTC} \approx \frac{INT + \frac{CP - P_0}{N_c}}{\frac{CP + 2P_0}{3}}$$

> **Rule:** An investor should expect to earn YTC rather than YTM whenever a callable bond sells at a significant premium ($P_0 > CP$) and interest rates have fallen.

## Current Yield and Capital Gains Yield
A bond investor's total expected annual return consists of two distinct components:

$$\text{Total Return (YTM)} = \text{Current Yield} + \text{Capital Gains Yield}$$

**1. Current Yield (CY):**
Measures the annual cash income return generated by the coupon relative to the purchase price:

$$\text{Current Yield} = \frac{INT}{P_0}$$

**2. Capital Gains Yield (CGY):**
Measures the anticipated rate of price appreciation or depreciation over the holding period:

$$\text{Capital Gains Yield} = \frac{P_1 - P_0}{P_0} = \text{YTM} - \text{Current Yield}$$

- For a **discount bond**, price increases toward par over time $\implies \text{CGY} > 0$.
- For a **premium bond**, price amortizes downward toward par over time $\implies \text{CGY} < 0$.
- For a **par bond**, price remains at par $\implies \text{CGY} = 0$, so $\text{YTM} = \text{Current Yield}$.

## Price Risk and Reinvestment Rate Risk
Bond investors face two opposing risks driven by market interest rate fluctuations:

![Bond Price and Yield Relationship: Convexity](/notes-media/tu-fundamentals-of-finance/unit-06/fig-01-bond-price-yield-curve.svg)

| Risk Dimension | Price Risk (Interest Rate Risk) | Reinvestment Rate Risk |
| :--- | :--- | :--- |
| **Definition** | The risk that rising interest rates will cause bond market values to drop. | The risk that falling interest rates will force cash coupons to be reinvested at lower yields. |
| **Cause** | Market interest rates rise ($r_d \uparrow$). | Market interest rates fall ($r_d \downarrow$). |
| **Bonds Most Vulnerable** | Long-term bonds and low/zero-coupon bonds. | Short-term bonds and high-coupon callable bonds. |
| **Mitigation Strategy** | Hold bonds to final maturity or shorten portfolio duration. | Lengthen bond maturities and invest in zero-coupon bonds. |

**Bond Convexity**
As depicted in the graph, bond prices exhibit a curved (convex) relationship with yield. When interest rates drop by 1%, bond prices rise by more than they fall when interest rates rise by 1%. This asymmetric property benefits bondholders.

## Beyond the Syllabus
1. **Macaulay Duration and Modified Duration:** The weighted average maturity of a bond's cash flows, serving as the exact measure of price sensitivity to interest rate shifts.
2. **Zero-Coupon Deep Discount Bonds:** Bonds that pay zero periodic coupons and sell at a steep discount to par value (e.g., NPR 350 for NPR 1,000 par), eliminating reinvestment rate risk.
3. **Credit Rating Agencies (ICRA Nepal / CARE Nepal):** Independent rating bodies assessing corporate debenture default risk (e.g., AAA, AA, BBB, C).

## Quick Revision Box
- Bond intrinsic value is the present value of contractual coupon annuity plus par value lump sum.
- When required yield equals coupon rate, bond sells at par ($V_b = M$).
- When required yield exceeds coupon rate, bond sells at a discount ($V_b < M$).
- When required yield is below coupon rate, bond sells at a premium ($V_b > M$).
- For semi-annual bonds: halve the coupon ($INT/2$), halve the discount rate ($r_d/2$), and double the periods ($2N$).
- Total bond yield consists of Current Yield plus Capital Gains Yield: $\text{YTM} = \text{CY} + \text{CGY}$.
- Yield to Call (YTC) replaces maturity with call date and par value with call price.
- Long-term bonds carry high price risk; short-term bonds carry high reinvestment rate risk.

## Exam-Style Questions
### Short questions
1. Define a bond and list three core characteristics specified in a bond indenture.
2. What is a call provision and under what market conditions will an issuer exercise it?
3. State the valuation formula for a perpetual bond.
4. Contrast Current Yield with Yield to Maturity.
5. Why does a bond price drop when market interest rates rise?
6. Distinguish between interest rate price risk and reinvestment rate risk.

### 5-mark questions
1. A 5-year, NPR 1,000 par value bond carries an annual coupon rate of $10\%$. Calculate the value of the bond if the required market yield is: (a) $8\%$, (b) $10\%$, and (c) $12\%$.
2. Explain the concept of Yield to Maturity (YTM). A 6-year bond with a face value of NPR 1,000 and a $9\%$ coupon rate currently sells for NPR 940. Calculate the approximate YTM.
3. Differentiate between price risk and reinvestment rate risk. Explain which types of bonds are most vulnerable to each.
4. Describe the semi-annual bond valuation procedure and calculate the price of an 8-year, NPR 1,000 par bond paying $10\%$ semi-annual coupons when required yield is $12\%$.

### 10-mark questions
1. Explain the comprehensive framework of bond valuation. Provide the mathematical models for annual and semi-annual coupon bonds. Graph and analyze the inverse relationship between market interest rates and bond prices, explaining discount, par, and premium conditions.
2. What is Yield to Maturity (YTM) and Yield to Call (YTC)? Compare the two yield measures in detail. Given a 10-year, $10\%$ coupon, NPR 1,000 par bond selling at NPR 1,120 callable in 4 years at NPR 1,050, compute approximate YTM and YTC, and discuss which return investors should expect.

## Model Answers
**Question: A 5-year Nepal Development Bond has a par value of NPR 1,000 and pays an annual coupon rate of 9%. If the required rate of return on similar-risk debt is 11%, calculate the current intrinsic value of the bond. (5 marks)**

**Model Answer:**
Given data:
- Par value ($M$) = NPR 1,000
- Annual coupon rate ($c$) = $9\%$
- Annual coupon payment ($INT$) = $1,000 \times 0.09 = \text{NPR } 90$
- Required market yield ($r_d$) = $11\% = 0.11$
- Term to maturity ($N$) = 5 years

Step 1: Write the bond valuation formula:
$$V_b = INT \times (PVIFA_{r_d, N}) + M \times (PVIF_{r_d, N})$$

Step 2: Calculate the discounting factors:
$$PVIFA_{11\%, 5} = \frac{1 - (1.11)^{-5}}{0.11} = \frac{1 - 0.593451}{0.11} = \frac{0.406549}{0.11} = 3.6959$$
$$PVIF_{11\%, 5} = (1.11)^{-5} = 0.593451$$

Step 3: Calculate the intrinsic bond price ($V_b$):
$$V_b = 90 \times 3.6959 + 1,000 \times 0.593451$$
$$V_b = 332.63 + 593.45 = \text{NPR } 926.08$$

Conclusion: Because the required market yield ($11\%$) exceeds the coupon rate ($9\%$), the bond trades at a discount price of NPR 926.08.

**Question: Explain the complete theoretical mechanics of bond pricing and yield analysis. Differentiate between Yield to Maturity, Current Yield, and Capital Gains Yield. Then, compute the approximate YTM of a 7-year, NPR 1,000 par, 8% annual coupon bond selling for NPR 910, and determine its Current Yield and Capital Gains Yield. (10 marks)**

**Model Answer:**
1. Mechanics of Bond Valuation:
A bond's market value reflects the present discounted value of two future cash flow commitments:
- The stream of periodic coupon payments ($INT$), which forms an ordinary annuity over $N$ periods.
- The return of par face value ($M$), which constitutes a single future lump sum at maturity.
- When market yield ($r_d$) equals coupon rate, price equals par ($V_b = M$).
- When $r_d > \text{coupon}$, the bond sells at a discount ($V_b < M$).
- When $r_d < \text{coupon}$, the bond sells at a premium ($V_b > M$).

2. Total Yield Breakdown:
An investor's total expected return (YTM) decomposes into:
$$\text{Total Return (YTM)} = \text{Current Yield (CY)} + \text{Capital Gains Yield (CGY)}$$
- **Current Yield ($INT / P_0$):** Measures direct cash income yield.
- **Capital Gains Yield ($[P_1 - P_0] / P_0$):** Measures annual capital appreciation as discount bonds pull toward par.

3. Numerical Problem Solution:
Given data:
- Par Value ($M$) = NPR 1,000
- Annual Coupon ($INT$) = $1,000 \times 0.08 = \text{NPR } 80$
- Current Market Price ($P_0$) = NPR 910
- Maturity ($N$) = 7 years

Step 1: Compute Approximate YTM:
$$\text{Approx YTM} \approx \frac{INT + \frac{M - P_0}{N}}{\frac{M + 2P_0}{3}}$$
$$\text{Numerator} = 80 + \frac{1,000 - 910}{7} = 80 + \frac{90}{7} = 80 + 12.857 = 92.857$$
$$\text{Denominator} = \frac{1,000 + 2(910)}{3} = \frac{1,000 + 1,820}{3} = \frac{2,820}{3} = 940$$
$$\text{Approx YTM} = \frac{92.857}{940} = 0.09878 = 9.88\%$$

Step 2: Compute Current Yield (CY):
$$\text{Current Yield} = \frac{INT}{P_0} = \frac{80}{910} = 0.08791 = 8.79\%$$

Step 3: Compute Capital Gains Yield (CGY):
$$\text{Capital Gains Yield} = \text{YTM} - \text{Current Yield} = 9.88\% - 8.79\% = 1.09\%$$

4. Diagnostic Interpretation:
The bond provides an overall expected annual return of $9.88\%$. Of this total, $8.79\%$ represents cash coupon dividend income, while $1.09\%$ represents annual price appreciation as the bond price rises from NPR 910 toward NPR 1,000 par at maturity.

## Common Mistakes to Avoid
- Forgetting to halve the coupon payment and required yield while doubling the number of periods for semi-annual bonds.
- Confusing coupon rate (fixed contract rate) with YTM (variable market-required yield).
- Calculating Current Yield using Par Value ($M$) instead of Market Price ($P_0$).
- Assuming long-term bonds have less risk; long-term bonds have much higher price volatility (price risk) than short-term bonds.
- Failing to include the lump sum par value repayment at maturity when discounting future cash flows.
