## Unit overview
Common equity represents ownership capital and the fundamental risk-bearing claims in a corporate enterprise. Valuing common stock involves forecasting uncertain future cash flows and discounting them at an equity cost of capital that reflects operating and market risks. This unit examines the defining legal and financial characteristics of common stock, including control rights, voting procedures, and preemptive protections. It develops the classical Dividend Discount Model (DDM) across three growth configurations: the zero-growth perpetuity model, the Gordon constant growth model, and the multi-stage supernormal non-constant growth framework. Finally, it analyzes preferred stock as a hybrid security and presents mathematical valuation models for perpetual preferred shares.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Common Stock | An equity security representing residual ownership, voting power, and pro-rata share of corporate profits. |
| Preemptive Right | A legal provision granting existing shareholders the right of first refusal to purchase newly issued shares. |
| Dividend Discount Model (DDM) | An equity valuation method asserting that a stock's intrinsic value equals the present value of expected future dividends. |
| Gordon Growth Model | A constant dividend growth model calculating stock value as $P_0 = D_1 / (r_s - g)$. |
| Supernormal Growth | A temporary period of above-average dividend expansion followed by stable long-term constant growth. |
| Horizon (Terminal) Value | The expected market price of a stock at the end of its supernormal growth period ($P_N$). |
| Preferred Stock | A hybrid equity security offering a fixed periodic dividend and seniority over common stock in liquidation. |
| Cumulative Preferred Stock | Preferred shares requiring all skipped dividends in arrears to be paid before any common dividends. |

## Common Stock Features and Shareholder Rights
Common stockholders are the residual owners of the corporate entity; they assume the ultimate risk of business failure but enjoy unlimited profit potential.

![Common Stock vs. Preferred Stock Structure](/notes-media/tu-fundamentals-of-finance/unit-07/fig-02-common-vs-preferred-stock.svg)

Key characteristics and shareholder rights include:
1. **Residual Claim on Income and Assets:** Common shareholders are paid only after bondholders, bank lenders, suppliers, and preferred stockholders are fully satisfied.
2. **Voting Power and Corporate Governance:** Common shareholders elect the corporate Board of Directors (BOD) and vote on major decisions (mergers, liquidations, charter amendments). Voting occurs via:
   - *Majority (Straight) Voting:* Each share grants one vote per open director seat; a 51% majority controls all board seats.
   - *Cumulative Voting:* Allows shareholders to multiply their total shares by the number of open seats and cast all votes for a single candidate, protecting minority shareholder representation.
3. **Preemptive Right:** Grants existing shareholders the right to purchase new share issuances in proportion to their current ownership percentage, preventing involuntary ownership dilution and wealth transfer.
4. **Limited Liability:** In the event of corporate bankruptcy, shareholders cannot lose more than their initial capital investment.

| Dimension | Common Stock | Preferred Stock | Corporate Debt / Bond |
| :--- | :--- | :--- | :--- |
| **Claim on Assets** | Residual (Last priority) | Senior to common, subordinate to debt | First priority (Senior claim) |
| **Cash Inflow Type** | Discretionary dividends | Fixed contractual dividend | Fixed contractual interest ($INT$) |
| **Tax Treatment** | Non-tax-deductible payout | Non-tax-deductible payout | Tax-deductible expense for issuer |
| **Voting Rights** | Full voting control | Generally non-voting | Zero voting rights |
| **Maturity** | Perpetual (No maturity) | Usually perpetual | Fixed stated maturity date ($N$) |

> **Remember:** Common dividends are declared at the discretion of the Board of Directors and do not represent a legal liability until formally declared.

## Dividend Discount Models: Zero Growth Model
The fundamental premise of the Dividend Discount Model (DDM) is that the intrinsic value of a share of common stock ($P_0$) equals the present value of all expected future cash dividends paid over an infinite investment horizon:

$$P_0 = \sum_{t=1}^{\infty} \frac{D_t}{(1 + r_s)^t}$$

Where $r_s$ is the equity investor's required rate of return.

![Dividend Discount Models (DDM) Framework](/notes-media/tu-fundamentals-of-finance/unit-07/fig-01-stock-dividend-growth-models.svg)

**The Zero Growth Model ($g = 0$):**
If a company's earnings and dividends are expected to remain completely constant into perpetuity ($D_1 = D_2 = \dots = D$), the stream behaves as a level perpetuity:

$$P_0 = \frac{D}{r_s}$$

Where:
- $P_0$ = Intrinsic value of the stock today
- $D$ = Fixed annual dividend per share
- $r_s$ = Required rate of return on common stock

> **Example:** A mature utility company in Nepal pays a constant annual dividend of NPR 35 per share. If equity investors require a $14\%$ rate of return, the intrinsic price of the stock is:
> $$P_0 = \frac{35}{0.14} = \text{NPR } 250.00$$

## Normal (Constant) Growth Gordon Model
For established corporations operating in expanding economies, dividends typically grow at a steady annual rate ($g$) driven by retained earnings reinvestment.

The **Gordon Constant Growth Model** calculates intrinsic stock value as:

$$P_0 = \frac{D_1}{r_s - g} = \frac{D_0(1 + g)}{r_s - g}$$

Where:
- $D_0$ = Most recent dividend just paid (historical)
- $D_1$ = Expected dividend at the end of Year 1 ($D_0 \times [1 + g]$)
- $r_s$ = Required rate of return on equity ($r_s > g$)
- $g$ = Constant long-term dividend growth rate

The expected rate of return under constant growth decomposes into:

$$r_s = \frac{D_1}{P_0} + g = \text{Dividend Yield} + \text{Capital Gains Yield}$$

Where:
- $\text{Dividend Yield} = D_1 / P_0$
- $\text{Capital Gains Yield} = g$ (stock price grows at the exact same rate as dividends)

> **Mnemonic:** Remember the two components of stock return using **DY-CG**: Expected Return = **D**ividend **Y**ield + **C**apital **G**ains yield ($g$).

**Worked Example: Gordon Constant Growth Model**
> **Example:** Everest Bank recently paid a dividend ($D_0$) of NPR 20 per share. Dividends are projected to grow indefinitely at a constant rate of $6\%$ per year. If investors require an $11\%$ return:
>
> **Step-by-step calculation:**
> 1. Compute the expected dividend next year ($D_1$):
>    $$D_1 = D_0(1 + g) = 20 \times (1 + 0.06) = \text{NPR } 21.20$$
> 2. Calculate the intrinsic value ($P_0$):
>    $$P_0 = \frac{D_1}{r_s - g} = \frac{21.20}{0.11 - 0.06} = \frac{21.20}{0.05} = \text{NPR } 424.00$$
> 3. Verify Return Breakdown:
>    $$\text{Dividend Yield} = \frac{21.20}{424.00} = 5.0\%$$
>    $$\text{Capital Gains Yield} = g = 6.0\%$$
>    $$\text{Total Return} = 5.0\% + 6.0\% = 11.0\% = r_s$$

## Non-Constant (Supernormal) Growth Model
Fast-growing firms (such as tech start-ups, newly commissioned hydropower projects, or pharmaceuticals) frequently experience a temporary period of supernormal (above-average) growth, followed by transition into normal long-term growth.

The intrinsic value of a non-constant growth stock is computed in two distinct phases:

$$P_0 = \text{PV of Dividends During Supernormal Growth} + \text{PV of Horizon (Terminal) Value}$$

$$P_0 = \sum_{t=1}^N \frac{D_t}{(1 + r_s)^t} + \frac{P_N}{(1 + r_s)^N}$$

Where the Horizon Price at the end of Year $N$ ($P_N$) is calculated using the Gordon model:

$$P_N = \frac{D_{N+1}}{r_s - g_n} = \frac{D_N(1 + g_n)}{r_s - g_n}$$

**Worked Example: Two-Stage Non-Constant Growth Valuation**
> **Example:** A tech enterprise in Kathmandu just paid a dividend of NPR 15 ($D_0 = 15$). It anticipates rapid dividend expansion of $20\%$ per year for 2 years ($g_s = 20\%$, $N = 2$), after which growth stabilizes to a permanent constant rate of $5\%$ ($g_n = 5\%$). The required rate of return is $15\%$.
>
> **Step 1: Forecast Dividends During Supernormal Period:**
> - Year 1: $D_1 = 15 \times (1.20) = \text{NPR } 18.00$
> - Year 2: $D_2 = 18 \times (1.20) = \text{NPR } 21.60$
>
> **Step 2: Forecast Year 3 Dividend (First Normal Year):**
> - Year 3: $D_3 = D_2 \times (1 + g_n) = 21.60 \times (1.05) = \text{NPR } 22.68$
>
> **Step 3: Calculate Horizon Value at Year 2 ($P_2$):**
> $$P_2 = \frac{D_3}{r_s - g_n} = \frac{22.68}{0.15 - 0.05} = \frac{22.68}{0.10} = \text{NPR } 226.80$$
>
> **Step 4: Discount All Cash Flows to Year 0:**
> - PV of $D_1$: $18.00 / (1.15)^1 = \text{NPR } 15.65$
> - PV of $D_2$: $21.60 / (1.15)^2 = 21.60 / 1.3225 = \text{NPR } 16.33$
> - PV of $P_2$: $226.80 / (1.15)^2 = 226.80 / 1.3225 = \text{NPR } 171.49$
>
> **Step 5: Sum the Present Values:**
> $$P_0 = 15.65 + 16.33 + 171.49 = \text{NPR } 203.47$$
> The intrinsic value of the share is NPR 203.47.

## Preferred Stock Characteristics and Valuation
Preferred stock is termed a **hybrid security** because it blends characteristics of corporate bonds with common equity:
- *Bond-like features:* Stated fixed dividend rate ($D_p$), no management voting power, and senior liquidation claim over common equity.
- *Equity-like features:* Treated as equity on the balance sheet, dividends are not legally binding until declared, and failure to pay dividends does not trigger immediate legal bankruptcy.

**Valuation of Perpetual Preferred Stock**
Most preferred stock issues are perpetual (possess no stated maturity date). The valuation model is identical to a level perpetuity:

$$V_p = \frac{D_p}{r_p}$$

Where:
- $V_p$ = Intrinsic value of preferred stock
- $D_p$ = Fixed annual dividend per share (Stated $\% \times \text{Par Value}$)
- $r_p$ = Required rate of return on preferred stock

If given the current market price ($P_p$), the expected rate of return on preferred stock is:

$$r_p = \frac{D_p}{P_p}$$

> **Example:** A commercial bank issues $8\%$ preferred stock with a par value of NPR 100 ($D_p = \text{NPR } 8.00$). If similar-risk preferred stock yields $10\%$, the intrinsic value is:
> $$V_p = \frac{8.00}{0.10} = \text{NPR } 80.00$$

## Beyond the Syllabus
1. **Free Cash Flow to Firm (FCFF) Model:** Valuation method used for non-dividend paying growth stocks, discounting operating cash flows after reinvestment.
2. **Price-to-Earnings (P/E) Relative Valuation:** Market multiple approach where stock price is estimated as $\text{Forecasted EPS} \times \text{Benchmark P/E Ratio}$.
3. **Dual-Class Share Structures:** Modern corporate structures where founders hold super-voting shares (e.g., 10 votes per share) to maintain control while public shares carry 1 vote.

## Quick Revision Box
- Common equity holders possess residual claims on earnings and assets with limited liability.
- Preemptive rights protect existing shareholders from involuntary ownership dilution.
- Zero Growth DDM: $P_0 = D / r_s$ (level perpetuity).
- Constant Growth Gordon Model: $P_0 = D_1 / (r_s - g) = D_0(1 + g) / (r_s - g)$.
- Gordon model condition: Required rate of return must strictly exceed growth rate ($r_s > g$).
- Stock return components: $\text{Total Return} = \text{Dividend Yield} (D_1/P_0) + \text{Capital Gains Yield} (g)$.
- Supernormal growth valuation discounts individual dividends during fast growth and adds the discounted terminal price ($P_N$).
- Preferred stock is a hybrid security valued as a level perpetuity: $V_p = D_p / r_p$.

## Exam-Style Questions
### Short questions
1. What is the preemptive right and why is it important to common stockholders?
2. Distinguish between cumulative voting and straight (majority) voting.
3. State the Gordon Constant Growth dividend valuation formula.
4. Why must the required return ($r_s$) be strictly greater than the growth rate ($g$) in the Gordon model?
5. Define supernormal growth in equity valuation.
6. Why is preferred stock classified as a hybrid financial instrument?

### 5-mark questions
1. A company's stock currently sells for NPR 320. It just paid a dividend ($D_0$) of NPR 16 per share, and dividends are expected to grow at a constant rate of $5\%$ indefinitely. Calculate the stock's expected rate of return and break it down into Dividend Yield and Capital Gains Yield.
2. Differentiate between common stock and preferred stock across voting rights, income stability, tax treatment, and liquidation priority.
3. A firm expects to pay a dividend of NPR 25 next year ($D_1$). The required rate of return is $12\%$ and the constant dividend growth rate is $7\%$. Calculate the stock price today and the expected price in Year 3 ($P_3$).
4. Explain the valuation procedure for perpetual preferred stock. If an $8.5\%$, NPR 100 par preferred stock sells for NPR 85, what return will an investor earn?

### 10-mark questions
1. Explain the Dividend Discount Model (DDM) framework for valuing common equity. Compare the assumptions and mathematical models for Zero Growth, Constant Growth, and Supernormal Growth. Discuss the practical limitations of DDM in emerging markets like Nepal.
2. What is non-constant (supernormal) growth? Describe step by step how to value a company experiencing two-stage dividend growth. Given $D_0 = \text{NPR } 10$, $g_s = 25\%$ for 2 years, $g_n = 6\%$ thereafter, and $r_s = 14\%$, calculate the intrinsic value of the share today.

## Model Answers
**Question: Nepal Telecom recently paid an annual dividend of NPR 30 per share (D0). The dividend is expected to grow at a constant rate of 4% per year indefinitely. If the required rate of return for telecommunication stocks is 10%, calculate the intrinsic value of the stock. Also compute the expected stock price at the end of Year 4. (5 marks)**

**Model Answer:**
Given data:
- Most recent dividend ($D_0$) = NPR 30.00
- Constant growth rate ($g$) = $4\% = 0.04$
- Required rate of return ($r_s$) = $10\% = 0.10$

Step 1: Calculate expected dividend in Year 1 ($D_1$):
$$D_1 = D_0(1 + g) = 30 \times (1 + 0.04) = \text{NPR } 31.20$$

Step 2: Calculate intrinsic value today ($P_0$):
$$P_0 = \frac{D_1}{r_s - g} = \frac{31.20}{0.10 - 0.04} = \frac{31.20}{0.06} = \text{NPR } 520.00$$

Step 3: Calculate expected stock price at Year 4 ($P_4$):
Under constant growth, the stock price grows at the exact same rate as dividends ($g = 4\%$):
$$P_4 = P_0 \times (1 + g)^4 = 520 \times (1.04)^4 = 520 \times 1.169859 = \text{NPR } 608.33$$
*(Alternatively, $D_5 = D_1(1.04)^4 = 31.20 \times 1.169859 = 36.50$; $P_4 = 36.50 / 0.06 = 608.33$)*

Conclusion: The intrinsic value today is NPR 520.00, and the expected stock price in 4 years is NPR 608.33.

**Question: Explain the comprehensive theoretical framework of common stock valuation using Dividend Discount Models. Distinguish between constant growth and multi-stage non-constant growth models. Then, solve the following: A manufacturing company just paid a dividend of NPR 12 (D0). It expects supernormal dividend growth of 20% for the first 2 years, after which growth slows to a sustainable 6% indefinitely. If the market required rate of return is 12%, calculate the intrinsic value of the stock. (10 marks)**

**Model Answer:**
1. Theoretical Framework of Dividend Discount Models:
The Dividend Discount Model (DDM) values common stock by treating an equity share as an asset delivering a stream of future cash flows in the form of periodic dividends. Unlike debt securities where cash flows are contractually fixed, stock dividends depend on managerial reinvestment and profitability.

2. Constant Growth vs. Multi-Stage Non-Constant Growth:
- **Constant Growth (Gordon Model):** Assumes dividends grow at a constant rate $g$ into perpetuity. It applies accurately only to mature, blue-chip enterprises whose growth mirrors long-term GDP expansion.
- **Multi-Stage Non-Constant Growth Model:** Acknowledges corporate life-cycle realities where new enterprises experience hyper-growth due to technological advantage or capacity expansion, followed by maturity where growth slows to an economy-wide steady state.

3. Numerical Problem Solution:
Given data:
- Current dividend ($D_0$) = NPR 12.00
- Supernormal growth rate ($g_s$) = $20\% = 0.20$ for $N = 2$ years
- Stable long-term growth rate ($g_n$) = $6\% = 0.06$
- Required return ($r_s$) = $12\% = 0.12$

Step 1: Forecast Dividends During Supernormal Period:
- Year 1: $D_1 = D_0(1 + g_s) = 12.00 \times 1.20 = \text{NPR } 14.40$
- Year 2: $D_2 = D_1(1 + g_s) = 14.40 \times 1.20 = \text{NPR } 17.28$

Step 2: Forecast Year 3 Dividend (First Normal Growth Year):
- Year 3: $D_3 = D_2(1 + g_n) = 17.28 \times 1.06 = \text{NPR } 18.3168$

Step 3: Calculate Horizon Price at Year 2 ($P_2$):
$$P_2 = \frac{D_3}{r_s - g_n} = \frac{18.3168}{0.12 - 0.06} = \frac{18.3168}{0.06} = \text{NPR } 305.28$$

Step 4: Discount All Cash Flows to Year 0:
- PV of $D_1$:
  $$\frac{14.40}{(1.12)^1} = \frac{14.40}{1.12} = \text{NPR } 12.86$$
- PV of $D_2$:
  $$\frac{17.28}{(1.12)^2} = \frac{17.28}{1.2544} = \text{NPR } 13.78$$
- PV of Terminal Price ($P_2$):
  $$\frac{305.28}{(1.12)^2} = \frac{305.28}{1.2544} = \text{NPR } 243.37$$

Step 5: Calculate Intrinsic Stock Value ($P_0$):
$$P_0 = 12.86 + 13.78 + 243.37 = \text{NPR } 270.01$$

4. Diagnostic Interpretation:
The intrinsic value of the share is NPR 270.01. Of this value, NPR 26.64 ($9.9\%$) comes from immediate dividends in years 1 and 2, while NPR 243.37 ($90.1\%$) represents the discounted terminal horizon value of the enterprise.

## Common Mistakes to Avoid
- Using $D_0$ (dividend just paid) instead of $D_1$ (dividend expected next year) in the numerator of the Gordon growth model.
- Applying the constant growth model when growth rate ($g$) exceeds the required rate of return ($r_s$), producing a mathematically invalid negative price.
- In multi-stage growth, discounting the terminal price $P_N$ using $(1 + r_s)^{N+1}$ instead of $(1 + r_s)^N$.
- Forgetting that under the Gordon model, capital gains yield equals the dividend growth rate ($g$).
- Confusing preferred stock dividends (non-tax-deductible) with debt interest payments (tax-deductible).
