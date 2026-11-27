## Unit overview
Insurance companies and pension funds serve as vital non-bank financial intermediaries that specialize in risk pooling, risk transfer, and long-term contractual savings mobilization. This unit explores the organizational principles of insurance enterprises, examining life and general insurance contracts, actuarial valuation models, and the mathematical determination of annuity fair values. In addition, students examine the asset-liability matching strategies essential for preserving solvency across long-duration liabilities.

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Insurance Company | A financial intermediary that pools premiums from policyholders to pay claims upon specified contingent events. |
| Actuarial Science | The discipline that applies mathematical and statistical methods to assess risk in insurance and finance. |
| Annuity | A contract that provides a series of periodic payments over an agreed horizon or for the lifetime of the annuitant. |
| Underwriting Risk | The risk that actual claim losses will exceed the premiums collected and loss reserves established. |
| Asset-Liability Matching (ALM) | Coordinating maturities and cash flows of assets with liabilities to eliminate interest rate and liquidity risks. |

## Concept and Types of Insurance Companies: Life Insurance Categories
Insurance companies operate on the law of large numbers: by pooling independent risk exposures across thousands of individuals or business firms, the insurer can accurately predict aggregate claim losses and charge an actuarially fair premium.

![Classification and Types of Insurance Companies](/notes-media/tu-financial-markets-and-services/unit-06/fig-06-insurance-types-flow.svg)

**Classification of Insurance:**
1. **Life Insurance:** Contracts that pay a death benefit upon the demise of the insured or an endowment benefit upon surviving the policy tenure.
   - **Term Life Insurance:** Pure protection for a specified period (e.g., 10, 20 years) with no cash savings value. If the insured survives the term, no payout occurs.
   - **Whole Life Insurance:** Permanent coverage for the entire lifetime of the insured combined with a contractual cash value savings component.
   - **Endowment Policies:** Combines death protection with contractual savings; pays the sum assured either upon death during the term or upon policy maturity.
   - **Unit-Linked Insurance Plans (ULIPs):** Hybrid policies where part of the premium provides life cover and the remainder is invested in capital market funds chosen by the policyholder.
2. **General (Non-Life / Property & Casualty) Insurance:** Protection against financial loss from damage to property, liability claims, motor vehicle accidents, fire, transit, and marine perils.

| Insurance Category | Policy Horizon | Cash Value Component | Primary Risk Underwritten |
| :--- | :--- | :--- | :--- |
| **Term Life** | 5 to 30 years | None (pure risk cover) | Mortality risk |
| **Endowment Life** | 10 to 25 years | Yes (accumulates contractual sum) | Mortality and longevity savings |
| **Health / Medical** | Annual renewable | None | Morbidity and hospitalization costs |
| **Motor & Property** | Annual renewable | None | Physical property damage and third-party liability |

> **Key point:** In life insurance, claims are predictable over decades using actuarial mortality tables, enabling life insurers to invest heavily in long-term infrastructure and government bonds. Non-life insurance claims are erratic and short-term, requiring high liquidity buffers.

## The Fair Value of an Annuity Policy and Valuation Mathematics
An annuity represents an agreement where an individual pays a lump sum (or periodic premiums) in exchange for contractual regular payouts beginning either immediately (immediate annuity) or after a specified deferral period (deferred annuity).

> **Formula:** The fair present value of an ordinary annuity paying periodic payment $ for $ periods at discount rate $ is calculated as:
PV = PMT \times \left[ \frac{1 - (1 + r)^{-n}}{r} \right]
For a perpetual annuity (life annuity assumed to pay indefinitely), the present value simplifies to:
PV_{\infty} = \frac{PMT}{r}

| Symbol | Definition | Unit / Meaning |
| :--- | :--- | :--- |
| $ | Fair Present Value of Annuity | Total single premium required today |
| $ | Periodic Annuity Payout | Cash paid each period (annual or monthly) |
| $ | Actuarial Discount Rate | Compounded expected investment yield |
| $ | Total Number of Payout Periods | Duration of contractual annuity payments |

> **Example:** Worked example of annuity policy pricing:
A client purchases a retirement annuity that promises to pay NPR 200,000 at the end of each year for 15 years. The insurer expects an annual yield of 8% on its bond investment portfolio.
Step 1: Identify variables:
 = \text{NPR } 200,000$,  = 0.08$,  = 15$.
Step 2: Calculate the annuity present value factor:
PVIFA_{8\%, 15} = \frac{1 - (1 + 0.08)^{-15}}{0.08} = \frac{1 - (1.08)^{-15}}{0.08} = \frac{1 - 0.31524}{0.08} = \frac{0.68476}{0.08} = 8.5595
Step 3: Calculate the fair present value ($):
PV = 200,000 \times 8.5595 = \text{NPR } 1,711,900
The actuarially fair price (single premium) for this retirement policy is NPR 1,711,900.

## Asset Portfolio Management and Investment Strategies
Because life insurers and pension funds have contractually predictable liabilities extending 20 to 40 years into the future, their asset management strategies focus on immunization and duration matching.

![Asset-Liability Duration Matching in Insurance Portfolios](/notes-media/tu-financial-markets-and-services/unit-06/fig-06-asset-liability-matching.svg)

Key Investment Objectives:
- **Capital Preservation:** Ensuring that invested assets are protected against principal loss to honor long-term death and pension obligations.
- **Yield Maximization within Regulatory Limits:** Under Nepal Insurance Authority (Beema Samiti / Nepal Bima Pradhikaran) directives, insurers must maintain minimum investment quotas in sovereign securities (Treasury bonds), commercial bank fixed deposits, and listed corporate debentures before allocating smaller portions into equity shares.
- **Duration Immunization:** Balancing asset duration ($) and liability duration ($) so that changes in market interest rates have offsetting effects on asset values and liability present values:
D_A \approx D_L

## Liability Structure and Underwriting Reserves of Insurance Companies
The liability side of an insurance company balance sheet is dominated by technical provisions and policy reserves rather than borrowed money:
1. **Mathematical / Life Policy Reserves:** Actuarial estimates of the present value of future claim obligations minus the present value of future net premiums receivable.
2. **Unearned Premium Reserves (UPR):** In general insurance, premiums collected in advance for policies whose coverage periods extend into the subsequent financial year.
3. **Incurred But Not Reported (IBNR) Reserves:** Provisions held to cover losses that have already occurred during the policy year but have not yet been formally reported or adjusted by the claim date.

> **Mnemonic:** Remember the 4 essential criteria for insurable risk with **C-A-L-M**: **C**alculable probability, **A**ccidental / fortuitous loss, **L**arge number of independent exposures, and **M**onetary measurability of damages.

## Beyond the Syllabus
1. **Catastrophe Bonds (Cat Bonds):** Insurance-linked securities (ILS) that transfer catastrophic natural disaster risks directly to capital market bond investors.
2. **Parametric Insurance:** Policies that automatically pay pre-agreed payouts when an objective parameter is breached (such as an earthquake measuring 7.5 on the Richter scale) without waiting for protracted manual loss adjustments.
3. **Reinsurance Capacity Constraints:** How domestic Nepali insurers manage retention limits by ceding mega-infrastructure risks to global reinsurers.
4. **Solvency II Risk-Based Capital (RBC):** Modern regulatory frameworks requiring capital reserves based on quantitative stress testing of market, credit, and operational risks.

## Quick Revision Box
- Insurance companies pool risks across policyholders using the law of large numbers.
- Life insurance types: Term (pure protection), Whole Life (permanent + cash value), Endowment (savings + protection), ULIP (investment linked).
- General insurance protects property, motor, fire, and casualty on annual renewable terms.
- Fair value of ordinary annuity:  = PMT \times [(1 - (1 + r)^{-n}) / r]$.
- Perpetual annuity valuation:  = PMT / r$.
- Asset portfolio management emphasizes asset-liability matching (ALM) and duration immunization.
- Core insurance liabilities: Mathematical Policy Reserves, Unearned Premium Reserves (UPR), and IBNR reserves.
- Regulatory oversight in Nepal is executed by Nepal Insurance Authority (Bima Pradhikaran).

## Exam-Style Questions
### Short questions
1. Define an annuity and distinguish between immediate and deferred annuities.
2. What is the fundamental difference between term life and endowment insurance?
3. State the formula for the present value of an ordinary annuity.
4. What is meant by Incurred But Not Reported (IBNR) reserves?
5. Define the concept of asset-liability duration matching.
6. What is the role of the Nepal Insurance Authority (Bima Pradhikaran)?

### 5-mark questions
1. Explain the different types of life insurance policies, detailing their protection and savings features.
2. Discuss the importance of asset-liability management (ALM) for life insurance companies and pension funds.
3. Calculate the fair present value of a 10-year annual annuity paying NPR 150,000 per year at a discount rate of 7%.
4. Explain the key components of an insurance company liability structure, focusing on technical provisions.

### 10-mark questions
1. Define insurance companies and categorize the major types of life and non-life insurance products. Critically examine how insurance companies structure their asset portfolios to match long-term liabilities while maintaining regulatory solvency.
2. What is an annuity policy? Derive and explain the formula for the fair present value of an ordinary annuity. Solve a comprehensive numerical example demonstrating annuity pricing, and discuss how changing interest rate environments impact an insurer solvency.

## Model Answers
**Model Answer 1 (Short Question):**
What is the fundamental difference between term life and endowment insurance?
The fundamental difference lies in the savings and payout mechanisms:
1. **Term Life Insurance:** Provides pure financial protection for a specified period (e.g., 20 years). If the insured individual passes away during the term, the beneficiaries receive the sum assured. If the insured survives the term, the policy expires with zero maturity payout and no accumulated cash value. Premiums are low because they cover mortality risk exclusively.
2. **Endowment Insurance:** Combines life protection with a contractual savings vehicle. If the insured dies during the policy term, the full sum assured is paid to beneficiaries; however, if the insured survives to policy maturity, the full sum assured along with accumulated bonuses is paid out to the policyholder. Consequently, endowment premiums are substantially higher.

**Model Answer 2 (5-Mark Question):**
Calculate the fair present value of a 10-year annual annuity paying NPR 150,000 per year at a discount rate of 7%.
To find the fair present value (single initial premium) of an ordinary annuity, we use the present value of annuity formula:
PV = PMT \times \left[ \frac{1 - (1 + r)^{-n}}{r} \right]
**Given Data:**
- Annual Cash Payment ($) = NPR 150,000
- Annual Discount Rate ($) = \% = 0.07$
- Number of Years ($) = 10

**Step-by-Step Solution:**
1. Calculate the discount factor:
(1 + r)^{-n} = (1.07)^{-10} = \frac{1}{(1.07)^{10}} = \frac{1}{1.96715} = 0.50835
2. Calculate the present value interest factor of annuity ({7\%, 10}$):
PVIFA = \frac{1 - 0.50835}{0.07} = \frac{0.49165}{0.07} = 7.02357
3. Multiply by the annual payment:
PV = 150,000 \times 7.02357 = \text{NPR } 1,053,535.50
Thus, the actuarially fair present value of this 10-year annuity contract is NPR 1,053,535.50.

**Model Answer 3 (10-Mark Question):**
Define insurance companies and categorize the major types of life and non-life insurance products. Critically examine how insurance companies structure their asset portfolios to match long-term liabilities while maintaining regulatory solvency.
An insurance company is a specialized contractual financial intermediary that mobilizes funds through periodic premium payments from a broad pool of individuals and corporate entities, assuming contractually defined perils in exchange for compensating beneficiaries upon the occurrence of specified uncertain events.

**Classification of Insurance Products:**
1. **Life Insurance Products:**
   - *Term Insurance:* Pure risk protection without savings value; highly affordable coverage.
   - *Whole Life:* Lifelong coverage combined with gradual cash value accumulation.
   - *Endowment Policies:* Dual-purpose policies paying benefits either upon premature death or upon maturity survival.
   - *Annuities and Pension Schemes:* Payout mechanisms providing contractual periodic cash streams in post-retirement years.
2. **Non-Life (General / Property-Casualty) Insurance Products:**
   - *Property & Fire Insurance:* Compensating direct physical damage to buildings, inventory, and plants.
   - *Motor Insurance:* Comprehensive vehicle hull protection and compulsory third-party liability cover.
   - *Marine & Transit:* Insuring goods against transit perils across maritime, air, and land corridors.
   - *Health & Liability:* Shielding households from catastrophic medical expenses and corporations from professional negligence lawsuits.

**Asset Portfolio Structuring and Asset-Liability Matching (ALM):**
The operational nature of liabilities dictates the asset allocation of insurance firms:
1. **Life Insurers (Long Duration Liabilities):** Life claims and pension obligations materialize across 15 to 40 years. Consequently, life insurers invest heavily in long-maturity fixed-income instruments:
   - Long-term sovereign bonds and Treasury development bonds.
   - High-grade listed corporate debentures and infrastructure project debt.
   - Blue-chip equity shares and secured policy loans.
   - Through *Duration Matching* ( \approx D_L$), life insurers immunize their balance sheets: if market interest rates decline, the increase in asset values precisely offsets the rising present value of future pension liabilities.
2. **General Insurers (Short Duration Liabilities):** Non-life policies are renewed annually, and catastrophic claims (e.g., floods, earthquakes, major fires) can hit unexpectedly. Consequently, general insurers maintain substantial liquidity:
   - Short-term Treasury bills, commercial bank call deposits, and liquid fixed deposits.
   - High proportion of liquid marketable instruments to settle claims within days.

**Regulatory Solvency Standards:**
Under directives from regulatory authorities (such as the Nepal Insurance Authority), insurers must maintain strict Risk-Based Capital (RBC) ratios, hold adequate unearned premium reserves (UPR), and set aside statutory contingency reserves before declaring shareholder dividends.

## Common Mistakes to Avoid
- Confusing term life insurance with endowment insurance; term insurance has zero maturity payout if the policyholder survives.
- Using simple interest instead of compound discounting when calculating the fair present value of an annuity.
- Overlooking the difference between immediate annuities (payout begins in period 1) and deferred annuities (payout begins after an accumulation period).
- Assuming non-life insurers have the same asset investment horizon as life insurers; non-life insurers require much shorter-term, liquid assets.
- Forgetting to include mortality or discount rate assumptions when describing actuarial pricing models.
