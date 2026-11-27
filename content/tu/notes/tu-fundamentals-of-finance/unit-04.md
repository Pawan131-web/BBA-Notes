## Unit overview
Interest rates represent the rental price of money and serve as the essential pricing mechanism allocating scarce capital across an economy. In corporate finance, interest rates determine the cost of debt financing, hurdle rates for capital budgeting investments, and asset valuation discount factors. This unit examines the core economic forces governing the cost of money and breaks down nominal interest rates into risk-free and risk premium components. Furthermore, it analyzes the term structure of interest rates through yield curve shapes, investigates classical term structure theories, and evaluates the impact of macroeconomic policy variables including central bank monetary policy, fiscal deficits, and foreign exchange movements.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Cost of Money | The interest rate or rate of return required by providers of capital to part with liquidity. |
| Real Risk-Free Rate ($r^*$) | The base interest rate on a completely risk-free security in an economy with zero expected inflation. |
| Inflation Premium (IP) | An extra return demanded by investors to compensate for the expected erosion of purchasing power. |
| Default Risk Premium (DRP) | Compensation required by lenders for the risk that the borrower may fail to pay scheduled interest or principal. |
| Liquidity Premium (LP) | An additional return required on securities that cannot be converted into cash quickly at fair market value. |
| Maturity Risk Premium (MRP) | A premium that compensates lenders for the price volatility and risk inherent in long-term debt securities. |
| Yield Curve | A graphical curve plotting the yields of default-free bonds against their respective terms to maturity. |
| Expectations Theory | The hypothesis stating that the shape of the yield curve depends entirely on investors' expectations of future interest rates. |

## Cost of Money and Capital Allocation
In a free-market economy, capital is allocated through a price rationing mechanism known as the cost of money. Borrowers demand capital to finance profitable production opportunities, while savers supply capital by deferring present consumption.

Four fundamental economic factors determine the general level and cost of money in an economy:
1. **Production Opportunities:** The returns available within an economy from investing in productive assets (e.g., machinery, factories, software). When economic growth is robust, firms compete aggressively for capital, bidding interest rates upward.
2. **Time Preferences for Consumption:** The relative preference of consumers for current spending versus future deferred consumption. If consumers strongly prefer current consumption, higher interest rates must be offered to incentivize saving.
3. **Risk:** The probability that an investment will fail to generate anticipated returns. Higher investment risk requires higher expected yields to attract capital.
4. **Inflation:** The rate at which general price levels rise over time. Lenders demand higher nominal interest rates to preserve the future purchasing power of deferred income.

> **Remember:** The cost of money represents an equilibrium price where aggregate capital supply equals aggregate capital demand in financial markets.

## Determinants of Market Interest Rates
The quoted or nominal interest rate ($r$) on any debt security is determined by adding specific risk premiums to the real risk-free rate.

![Determinants of Nominal Market Interest Rate](/notes-media/tu-fundamentals-of-finance/unit-04/fig-01-interest-rate-components.svg)

The general equation for the nominal market interest rate on a debt instrument is:

$$r = r^* + IP + DRP + LP + MRP$$

Where:
- $r$ = Quoted nominal market interest rate
- $r^*$ = Real risk-free interest rate (typically $1\%–3\%$)
- $IP$ = Inflation Premium (expected average inflation over the security's life)
- $DRP$ = Default Risk Premium
- $LP$ = Liquidity (or Marketability) Premium
- $MRP$ = Maturity Risk Premium

For a short-term riskless government security such as a 91-day Nepal Rastra Bank Treasury bill, $DRP = 0$, $LP = 0$, and $MRP \approx 0$. Thus, the nominal risk-free rate ($r_{RF}$) is:

$$r_{RF} = r^* + IP$$

> **Mnemonic:** Remember the five components of the nominal interest rate using **RID-LM**: **R**eal rate ($r^*$), **I**nflation premium ($IP$), **D**efault risk premium ($DRP$), **L**iquidity premium ($LP$), and **M**aturity risk premium ($MRP$).

**Worked Example: Determinants of Corporate Bond Yield**
| Component | Treasury Bill (91-Day) | 10-Year Nepal Govt Bond | 10-Year Corporate Bond |
| :--- | :--- | :--- | :--- |
| Real risk-free rate ($r^*$) | $2.5\%$ | $2.5\%$ | $2.5\%$ |
| Inflation Premium ($IP$) | $4.0\%$ | $5.5\%$ | $5.5\%$ |
| Default Risk Premium ($DRP$) | $0.0\%$ | $0.0\%$ | $2.2\%$ |
| Liquidity Premium ($LP$) | $0.0\%$ | $0.2\%$ | $1.0\%$ |
| Maturity Risk Premium ($MRP$) | $0.0\%$ | $1.3\%$ | $1.3\%$ |
| **Total Nominal Rate ($r$)** | **$6.5\%$** | **$9.5\%$** | **$12.5\%$** |

> **Example:** A manufacturing company in Biratnagar issues 10-year corporate debentures. The real risk-free rate is $2.5\%$, expected average annual inflation over 10 years is $5.5\%$, default risk premium is $2.2\%$, liquidity premium is $1.0\%$, and maturity risk premium is $1.3\%$.
>
> **Step-by-step calculation:**
> 1. Calculate the nominal risk-free rate:
>    $$r_{RF} = r^* + IP = 2.5\% + 5.5\% = 8.0\%$$
> 2. Calculate the corporate bond yield:
>    $$r = r^* + IP + DRP + LP + MRP = 2.5\% + 5.5\% + 2.2\% + 1.0\% + 1.3\% = 12.5\%$$
> The corporate bond must offer an annual yield of $12.5\%$ to attract institutional investors.

## Term Structure Theories
The term structure of interest rates describes the mathematical relationship between bond yields and their remaining terms to maturity, holding risk constant (usually analyzed using government securities).

Three classical theories explain the shape and behavior of the yield curve:

**1. Pure Expectations Theory**
The Pure Expectations Theory asserts that the shape of the yield curve is determined solely by financial market participants' expectations of future short-term interest rates. 
- An upward-sloping yield curve implies investors anticipate short-term interest rates will rise in the future.
- A downward-sloping (inverted) curve indicates markets expect future short-term rates to fall.
- *Core Assumption:* Investors are risk-neutral and view short-term and long-term bonds as perfect substitutes. Under this theory, $MRP = 0$.

**2. Liquidity Preference Theory**
Formulated to address the unrealistic assumptions of pure expectations, this theory states that lenders prefer short-term securities because they offer high liquidity and low price sensitivity to interest rate fluctuations.
- To induce lenders into buying long-term bonds, borrowers must pay a positive Maturity Risk Premium ($MRP > 0$).
- Because $MRP$ increases with maturity, the yield curve naturally tends to slope upward, even when expected future interest rates are flat.

**3. Market Segmentation Theory**
This theory argues that the debt market is segmented into distinct maturity sectors (e.g., short-term money market, medium-term notes, long-term bonds).
- Each maturity sector operates under independent supply and demand conditions.
- Commercial banks prefer short maturities to match their deposit liabilities; life insurance companies and pension funds prefer long maturities to match long-term retirement liabilities.
- The yield on a specific maturity depends on local supply and demand equilibria within that sector rather than expectations of future rates.

## Yield Curve Analysis and Shapes
A yield curve is constructed by plotting nominal yields of default-free Treasury securities on the vertical axis against maturity duration on the horizontal axis.

![Term Structure: Yield Curve Shapes](/notes-media/tu-fundamentals-of-finance/unit-04/fig-02-yield-curve-types.svg)

**Characteristic Yield Curve Shapes**
1. **Normal (Upward Sloping) Curve:** Short-term yields are lower than long-term yields. This is the most common curve in healthy expanding economies because long-term bonds require inflation and maturity risk compensation.
2. **Inverted (Downward Sloping) Curve:** Short-term rates exceed long-term yields. An inverted yield curve historically signals restrictive monetary policy and serves as a reliable leading indicator of impending economic recession.
3. **Flat Curve:** Yields across short, intermediate, and long maturities are approximately equal, typically occurring during economic transition phases from expansion to contraction.
4. **Humped Curve:** Intermediate rates (e.g., 3 to 7 years) are higher than both short-term and long-term rates.

## Macroeconomic Factors Influencing Interest Rates
Interest rates are sensitive to major macroeconomic policy levers and international financial flows:

1. **Central Bank Monetary Policy:** 
   In Nepal, Nepal Rastra Bank (NRB) regulates domestic liquidity through the policy repo rate, statutory liquidity ratio (SLR), and cash reserve ratio (CRR). When NRB tightens liquidity to curb inflation, interest rates across the banking sector rise.
2. **Government Fiscal Deficits:** 
   When the government spends more than tax revenues, it finances the deficit by issuing Treasury bills and development bonds. Heavy government borrowing increases the aggregate demand for loanable funds, pushing up interest rates and "crowding out" private sector investment.
3. **Foreign Trade Balance and Exchange Rates:** 
   A persistent trade deficit depreciates domestic currency. To prevent capital flight and protect currency stability, the central bank may be forced to raise domestic interest rates.
4. **General Business Cycle Conditions:** 
   During economic recessions, consumer spending and business loan demand drop, prompting interest rates to fall. During economic booms, strong credit demand pushes interest rates upward.

## Beyond the Syllabus
1. **Quantitative Easing and Yield Curve Control:** Unconventional central bank monetary operations where central banks directly purchase long-term government bonds to cap long-term yields.
2. **Negative Nominal Interest Rates:** Extreme policy stance adopted by European and Japanese central banks where commercial banks pay fees on excess central bank reserves.
3. **TIPS (Treasury Inflation-Protected Securities):** Government bonds whose principal adjusts semi-annually with CPI inflation, isolating real interest rates.

## Quick Revision Box
- The cost of money is determined by production opportunities, time preference for consumption, risk, and inflation.
- Nominal interest rate equation: $r = r^* + IP + DRP + LP + MRP$.
- Nominal risk-free rate for default-free short-term government debt: $r_{RF} = r^* + IP$.
- Pure Expectations Theory assumes investors are risk-neutral and $MRP = 0$.
- Liquidity Preference Theory states that investors demand a positive $MRP$ for holding longer-term bonds.
- Market Segmentation Theory argues that supply and demand in distinct maturity segments determine yields independently.
- An upward-sloping yield curve is normal; an inverted yield curve indicates tight liquidity and recession risk.
- Central bank monetary policy, government fiscal deficits, and trade balances directly drive market interest rate levels.

## Exam-Style Questions
### Short questions
1. Define the real risk-free rate of interest ($r^*$).
2. What is an Inflation Premium ($IP$) and how is it calculated?
3. Differentiate between Default Risk Premium ($DRP$) and Liquidity Premium ($LP$).
4. Explain what an inverted yield curve signifies to financial analysts.
5. What is the fundamental assumption of the Pure Expectations Theory?
6. How does a government fiscal deficit influence domestic interest rates?

### 5-mark questions
1. Explain the four fundamental factors that determine the cost of money in an economy.
2. Discuss the components of nominal interest rates and calculate the yield of a corporate security given risk premiums.
3. Compare and contrast Pure Expectations Theory and Liquidity Preference Theory of interest rate term structure.
4. Describe the primary shapes of the yield curve and evaluate the macroeconomic implications of each.

### 10-mark questions
1. Explain the comprehensive framework of determinants of market interest rates. Describe each risk premium in detail, and analyze how central bank monetary actions and government borrowing influence the yield curve in Nepal.
2. Discuss the term structure of interest rates in detail. Critically examine the three theories of term structure (Pure Expectations, Liquidity Preference, and Market Segmentation), and explain how financial managers use yield curve analysis for corporate debt maturity choices.

## Model Answers
**Question: The real risk-free rate is 2.0%. Inflation is expected to be 4.0% in year 1, 5.0% in year 2, and 6.0% in year 3 and thereafter. Assume a 3-year Treasury bond carries no default or liquidity risk, but has a maturity risk premium of MRP = 0.1%(t - 1) where t is the maturity in years. Calculate the nominal yield on a 3-year Treasury bond. (5 marks)**

**Model Answer:**
Given data:
- Real risk-free rate ($r^*$) = $2.0\%$
- Expected inflation: $I_1 = 4.0\%$, $I_2 = 5.0\%$, $I_3 = 6.0\%$
- Term to maturity ($t$) = 3 years

Step 1: Compute average Inflation Premium ($IP_3$) over the 3-year investment horizon:
$$IP_3 = \frac{I_1 + I_2 + I_3}{3} = \frac{4.0\% + 5.0\% + 6.0\%}{3} = \frac{15.0\%}{3} = 5.0\%$$

Step 2: Compute Maturity Risk Premium ($MRP_3$):
$$MRP_3 = 0.1\% \times (3 - 1) = 0.1\% \times 2 = 0.2\%$$

Step 3: Compute nominal yield on 3-year Treasury bond ($r_{T3}$):
Since Treasury securities carry zero default risk ($DRP = 0$) and zero liquidity risk ($LP = 0$):
$$r_{T3} = r^* + IP_3 + MRP_3$$
$$r_{T3} = 2.0\% + 5.0\% + 0.2\% = 7.20\%$$

Conclusion: The nominal market yield on the 3-year Treasury bond is $7.20\%$.

**Question: Explain the three classical theories of the term structure of interest rates. How do these theories explain why yield curves are typically upward sloping, and what information does an inverted yield curve provide to corporate treasurers? (10 marks)**

**Model Answer:**
1. Concept of Term Structure:
The term structure of interest rates explores the relationship between debt security yields and their terms to maturity. The visual manifestation of this relationship is the yield curve. Three theories attempt to explain why long-term and short-term yields differ:

2. Pure Expectations Theory:
- Asserts that long-term rates are a geometric average of expected future short-term rates.
- Assumes financial market participants are indifferent to maturity risk ($MRP = 0$).
- Under this framework, an upward-sloping yield curve simply indicates that the market expects short-term interest rates to rise in future years. Conversely, a downward-sloping curve signals expectations of falling rates.

3. Liquidity Preference Theory:
- Recognizes that investors generally prefer liquidity and safety. Long-term bonds expose holders to price fluctuations when interest rates change (price risk).
- To induce investors to tie up funds for extended periods, borrowers must offer a positive Maturity Risk Premium ($MRP > 0$).
- Because $MRP$ increases steadily with maturity, the yield curve will naturally slope upward even if expected future short-term rates are completely flat.

4. Market Segmentation Theory:
- Views each maturity segment as an insulated market governed by its own supply and demand dynamics.
- Commercial banks demand short maturities, while pension funds require long-term assets to match liabilities.
- Yield curves slope upward when demand for short-term funds is low relative to supply, while demand for long-term loanable capital is high.

5. Why the Yield Curve is Typically Upward Sloping:
In practice, the upward slope observed in normal economic environments combines expectations of steady economic growth with the compounding effect of the Liquidity Preference Theory ($MRP > 0$) and increasing long-term inflation uncertainty ($IP$).

6. Managerial Implications of an Inverted Yield Curve:
When short-term yields rise above long-term yields, an inverted curve forms. For corporate financial managers:
- It serves as a leading indicator of an economic downturn or recession.
- Financing strategy: Corporate treasurers should avoid locking in expensive short-term loans and instead lock in long-term fixed-rate debt before the economy slows.
- Working capital: Companies should tighten inventory and credit standards anticipating customer distress.

## Common Mistakes to Avoid
- Confusing the real risk-free rate ($r^*$) with the nominal risk-free rate ($r_{RF}$); $r_{RF}$ includes expected inflation.
- Using simple current inflation instead of average multi-year expected inflation when calculating the inflation premium for multi-year bonds.
- Assuming Treasury securities carry default risk; default risk premium ($DRP$) for sovereign domestic currency debt is assumed to be zero.
- Confusing price risk (higher on long-term bonds) with reinvestment rate risk (higher on short-term bonds).
- Believing an inverted yield curve means economic prosperity; it is historically a strong indicator of an impending recession.
