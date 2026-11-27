## Unit overview
Hypothesis testing is the cornerstone of inferential statistics, providing an objective mathematical procedure to test managerial claims against empirical sample data. Rather than relying on intuition or descriptive averages, business leaders use hypothesis testing to determine whether observed differences reflect genuine population effects or mere random sampling fluctuation. This unit presents the standard six-step hypothesis testing framework, defines Type I and Type II errors, and explores the operational formulation of critical regions and p-values. Students master Z-tests for single means, two independent means, single proportions, and two proportions, accompanied by computational procedures in Microsoft Excel.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Null Hypothesis ($H_0$) | The default hypothesis asserting no significant difference, no effect, or status quo equality ($=, \le, \ge$). |
| Alternative Hypothesis ($H_1$) | The research hypothesis stating a genuine difference or relationship ($\neq, <, >$). |
| Level of Significance ($\alpha$) | The probability of committing a Type I error by rejecting a true null hypothesis, commonly set at 0.05 or 0.01. |
| Type I Error | The error made when a true null hypothesis is erroneously rejected (a false positive). |
| Type II Error ($\beta$) | The error made when a false null hypothesis is failed to be rejected (a false negative). |
| Critical Region | The set of sample statistic values leading to the mathematical rejection of the null hypothesis. |
| Critical Value | The threshold boundary value separating the acceptance region from the rejection region. |
| P-Value | The exact probability of obtaining a test statistic as extreme as the observed sample value assuming $H_0$ is true. |

## Steps in Statistical Hypothesis Testing
Statistical testing follows a disciplined, objective six-step sequential workflow to avoid cognitive bias and ensure rigorous scientific conclusions.

> **Mnemonic:** Remember the six testing steps using **HAC-CDC**: **H**ypotheses statement, **A**lpha level, **C**hoose test statistic, **C**ritical region, **D**ecision computation, and **C**onclusion.

The six sequential steps are:
1. **Formulate Hypotheses:** State the null hypothesis ($H_0$) and alternative hypothesis ($H_1$). The equality sign must always reside in the null hypothesis ($=, \le, \ge$).
2. **Select Significance Level ($\alpha$):** Choose the acceptable risk threshold for Type I error, typically $\alpha = 0.05$ (5%) or $\alpha = 0.01$ (1%).
3. **Select Test Statistic:** Identify the appropriate test distribution (Z-test for large samples $n \ge 30$, t-test for small samples $n < 30$ with unknown $\sigma$).
4. **Determine Critical Region and Boundary:** Find critical values from standard tables based on the directional nature of $H_1$ (one-tailed or two-tailed).
5. **Compute the Test Statistic:** Calculate the observed numerical value of $Z_{\text{cal}}$ or $t_{\text{cal}}$ using sample data.
6. **State Statistical Decision and Managerial Conclusion:** If the test statistic falls into the critical region, reject $H_0$; otherwise, do not reject $H_0$. Translate the mathematical finding into practical business language.

## Level of Significance and Errors in Testing
Because statistical decisions rely on sample data rather than complete populations, researchers face two inherent risks of decision error.

![Statistical Hypothesis Testing Decision Matrix](/notes-media/tu-business-statistics/unit-09/fig-01-hypothesis-testing-errors.svg)

1. **Type I Error ($\alpha$):** Rejecting a null hypothesis when it is actually true. The probability of this error is $\alpha$, also called the significance level or producer's risk.
2. **Type II Error ($\beta$):** Failing to reject a null hypothesis when it is actually false. The probability of this error is $\beta$, also called consumer's risk.

The statistical power of a test is defined as:

$$\text{Power of the Test} = 1 - \beta = P(\text{Reject } H_0 \text{ when } H_0 \text{ is false})$$

High power indicates a strong ability to detect genuine operational improvements or quality defects. For any fixed sample size $n$, lowering $\alpha$ inevitably increases $\beta$. The only method to simultaneously reduce both error risks is to increase the sample size $n$.

## Critical Region and Decision Rules
The sampling distribution of a test statistic is partitioned into two mutually exclusive zones:
- **Acceptance / Non-Rejection Region:** The range of values consistent with random sampling variability under $H_0$. Area equals $1 - \alpha$.
- **Critical / Rejection Region:** The extreme tails representing outcomes so improbable under $H_0$ that the null hypothesis is rejected. Total area equals $\alpha$.

| Significance Level ($\alpha$) | Two-Tailed Critical $Z$ ($\pm Z_{\alpha/2}$) | Right-Tailed Critical $Z$ ($+Z_\alpha$) | Left-Tailed Critical $Z$ ($-Z_\alpha$) |
| :--- | :--- | :--- | :--- |
| 10% ($\alpha = 0.10$) | $\pm 1.645$ | $+1.282$ | $-1.282$ |
| 5% ($\alpha = 0.05$) | $\pm 1.960$ | $+1.645$ | $-1.645$ |
| 1% ($\alpha = 0.01$) | $\pm 2.576$ | $+2.326$ | $-2.326$ |

> **Key point:** The decision rule states: Reject $H_0$ if the calculated statistic falls into the rejection region (i.e., $|Z_{\text{cal}}| \ge Z_{\text{crit}}$).

## One-Tailed and Two-Tailed Hypothesis Tests
The directionality of the test is determined exclusively by the formulation of the alternative hypothesis ($H_1$).

![One-Tailed vs Two-Tailed Rejection Regions](/notes-media/tu-business-statistics/unit-09/fig-02-critical-regions-z.svg)

**Two-Tailed Test:**
Used when examining whether a parameter differs in either direction from a specified benchmark without prior directional assumption:
- Hypotheses: $H_0: \mu = \mu_0$ versus $H_1: \mu \neq \mu_0$
- Rejection Region: Split evenly between both tails ($\alpha/2$ on the left and $\alpha/2$ on the right).
- Rejection Rule: Reject $H_0$ if $Z_{\text{cal}} \le -Z_{\alpha/2}$ or $Z_{\text{cal}} \ge Z_{\alpha/2}$, summarized as $|Z_{\text{cal}}| \ge Z_{\alpha/2}$.

**One-Tailed Right-Tailed Test:**
Used when testing claims of increase, superiority, or exceeding a threshold:
- Hypotheses: $H_0: \mu \le \mu_0$ versus $H_1: \mu > \mu_0$
- Rejection Region: Entire area $\alpha$ concentrated in the upper right tail.
- Rejection Rule: Reject $H_0$ if $Z_{\text{cal}} \ge Z_\alpha$.

**One-Tailed Left-Tailed Test:**
Used when testing claims of reduction, cost savings, or falling below a standard:
- Hypotheses: $H_0: \mu \ge \mu_0$ versus $H_1: \mu < \mu_0$
- Rejection Region: Entire area $\alpha$ concentrated in the lower left tail.
- Rejection Rule: Reject $H_0$ if $Z_{\text{cal}} \le -Z_\alpha$.

## The P-Value Approach to Hypothesis Testing
The probability value (p-value) represents the exact probability of observing a test statistic as extreme as, or more extreme than, the sample outcome, assuming $H_0$ is strictly true.

Modern statistical software reports p-values directly, providing a universal decision criterion:
- **Decision Rule:**
  - If $\text{p-value} \le \alpha$: Reject $H_0$ (Evidence is statistically significant).
  - If $\text{p-value} > \alpha$: Do not reject $H_0$ (Insufficient evidence to reject).

> **Remember:** A small p-value provides strong evidence against the null hypothesis ("If the p-value is low, $H_0$ must go").

## Z-Test for Single Mean and Difference Between Two Means
The Z-test is applicable when the population standard deviation $\sigma$ is known or when the sample size is large ($n \ge 30$) under the Central Limit Theorem.

**1. Z-Test for Single Population Mean:**
Formula for test statistic:

$$Z_{\text{cal}} = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$$

If $\sigma$ is unknown and $n \ge 30$, sample standard deviation $s$ replaces $\sigma$:

$$Z_{\text{cal}} = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}$$

> **Example:** A detergent manufacturing plant in Biratnagar claims that each package contains an average weight of $\mu = 1,000\text{ grams}$. A quality assurance team inspects a random sample of $n = 64$ packages, yielding a sample mean weight of $\bar{x} = 992\text{ grams}$ with standard deviation $s = 32\text{ grams}$. Test at the $\alpha = 0.05$ significance level whether the plant is under-filling packages.
>
> **Step-by-step solution:**
> 1. Hypotheses: $H_0: \mu \ge 1000$ (Packages meet or exceed standard) versus $H_1: \mu < 1000$ (Packages are under-filled, left-tailed test).
> 2. Significance Level: $\alpha = 0.05$.
> 3. Critical Value: For a left-tailed Z-test at $\alpha = 0.05$, $Z_{\text{crit}} = -1.645$.
> 4. Test Statistic:
>    $$\text{SE} = \frac{s}{\sqrt{n}} = \frac{32}{\sqrt{64}} = \frac{32}{8} = 4$$
>    $$Z_{\text{cal}} = \frac{992 - 1000}{4} = \frac{-8}{4} = -2.00$$
> 5. Decision: Since $Z_{\text{cal}} = -2.00 < -1.645$, the test statistic falls into the rejection region.
> 6. Conclusion: We reject $H_0$ at the 5% significance level. There is statistically significant evidence that the plant is under-filling packages.

**2. Z-Test for Difference Between Two Means:**
Used to compare two independent groups ($n_1 \ge 30, n_2 \ge 30$):

$$Z_{\text{cal}} = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}}$$

## Z-Test for Single Proportion and Two Proportions
When analyzing binary or categorical attributes (such as customer churn, defect rates, or conversion rates), proportion tests apply.

**1. Z-Test for Single Population Proportion:**
Testing $H_0: p = p_0$ versus $H_1: p \neq p_0$:

$$Z_{\text{cal}} = \frac{\hat{p} - p_0}{\sqrt{\frac{p_0(1 - p_0)}{n}}}$$

where $\hat{p} = \frac{x}{n}$ is the sample proportion and $p_0$ is the hypothesized population proportion. Notice that the denominator standard error uses the hypothesized parameter $p_0$ because calculations proceed under the assumption that $H_0$ is true.

**2. Z-Test for Difference Between Two Proportions:**
Testing equality of proportions ($H_0: p_1 = p_2$):

$$Z_{\text{cal}} = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p}(1 - \bar{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$

where $\bar{p}$ is the pooled sample proportion combining both groups:

$$\bar{p} = \frac{x_1 + x_2}{n_1 + n_2}$$

> **Example:** A digital payment provider in Kathmandu launches a cashback campaign. In Kathmandu Valley, 180 out of 400 surveyed users use the feature ($\hat{p}_1 = 0.45$). In Pokhara, 130 out of 350 surveyed users use it ($\hat{p}_2 = 0.3714$). Test at $\alpha = 0.05$ whether the adoption proportion differs between the two cities.
>
> **Step-by-step solution:**
> 1. Hypotheses: $H_0: p_1 = p_2$ versus $H_1: p_1 \neq p_2$ (Two-tailed test).
> 2. Significance level: $\alpha = 0.05 \rightarrow Z_{\text{crit}} = \pm 1.96$.
> 3. Pooled proportion ($\bar{p}$):
>    $$\bar{p} = \frac{180 + 130}{400 + 350} = \frac{310}{750} \approx 0.4133, \quad 1 - \bar{p} = 0.5867$$
> 4. Pooled standard error:
>    $$\text{SE} = \sqrt{0.4133 \times 0.5867 \times \left(\frac{1}{400} + \frac{1}{350}\right)} = \sqrt{0.2425 \times 0.005357} = \sqrt{0.001299} \approx 0.03604$$
> 5. Compute $Z_{\text{cal}}$:
>    $$Z_{\text{cal}} = \frac{0.4500 - 0.3714}{0.03604} = \frac{0.0786}{0.03604} \approx +2.18$$
> 6. Decision: $|Z_{\text{cal}}| = 2.18 > 1.96$. We reject $H_0$. Digital wallet adoption in Kathmandu is significantly higher than in Pokhara at the 5% significance level.

## Hypothesis Testing in Microsoft Excel
Microsoft Excel simplifies hypothesis testing through built-in statistical functions and the Analysis ToolPak add-in.

| Excel Function | Mathematical Purpose | Typical Formula Syntax |
| :--- | :--- | :--- |
| `NORM.S.DIST(z, TRUE)` | Computes cumulative normal probability $P(Z \le z)$. | `=NORM.S.DIST(Z_cal, TRUE)` |
| `NORM.S.INV(prob)` | Calculates standard normal critical value. | `=NORM.S.INV(1 - alpha)` |
| `Z.TEST(array, x, [sigma])` | Returns the one-tailed p-value for a single sample mean. | `=Z.TEST(A2:A65, 1000, 32)` |
| `T.TEST(array1, array2, tails, type)` | Calculates p-value for difference between two means. | `=T.TEST(B2:B50, C2:C50, 2, 3)` |

To execute two-sample hypothesis tests using the Analysis ToolPak:
1. Navigate to the **Data** tab and click **Data Analysis**.
2. Select **z-Test: Two Sample for Means**.
3. Supply Variable 1 Range, Variable 2 Range, Hypothesized Mean Difference (`0`), and known variances.
4. Excel outputs the calculated $Z$, one-tail and two-tail critical values, and exact p-values.

## Beyond the Syllabus
- Non-Parametric Tests: The Mann-Whitney U test and Wilcoxon signed-rank test used when normality assumptions fail.
- Chi-Square Test of Independence: Evaluates relationships between categorical attributes using contingency tables.
- Multiple Comparison Corrections: Bonferroni and False Discovery Rate (FDR) adjustments preventing alpha inflation when running multiple tests.
- Effect Size Indices: Cohen's $d$ measuring the practical magnitude of differences beyond statistical significance alone.

## Quick Revision Box
- The null hypothesis ($H_0$) represents the status quo and always contains an equality sign ($=, \le, \ge$).
- The alternative hypothesis ($H_1$) asserts a difference or directional claim ($\neq, <, >$).
- Type I error ($\alpha$) is rejecting a true $H_0$; Type II error ($\beta$) is failing to reject a false $H_0$.
- The power of a statistical test is $1 - \beta$, reflecting its capacity to detect real differences.
- Decision rule for critical values: Reject $H_0$ if $|Z_{\text{cal}}| \ge Z_{\alpha/2}$ for two-tailed tests.
- Decision rule for p-values: Reject $H_0$ if $\text{p-value} \le \alpha$.
- At $\alpha = 0.05$, two-tailed critical $Z = \pm 1.96$; one-tailed critical $Z = \pm 1.645$.
- Z-test is valid when sample size is large ($n \ge 30$) by the Central Limit Theorem.
- Excel function `NORM.S.DIST` converts a calculated Z-score into cumulative probability to determine p-values.

## Exam-Style Questions
### Short questions
1. Differentiate between null hypothesis and alternative hypothesis with suitable business examples.
2. Define Type I error and Type II error. Which error is directly controlled by the researcher?
3. What is the level of significance? State its standard conventional values in business research.
4. Explain the difference between a one-tailed test and a two-tailed test.
5. Define p-value. How is a statistical decision made using the p-value approach?
6. State the conditions under which a Z-test is chosen over Student's t-test for testing means.

### 5-mark questions
1. Explain the six systematic steps followed in statistical hypothesis testing.
2. A courier company claims its average delivery time in Lalitpur is 45 minutes. A sample of 36 deliveries revealed an average time of 48 minutes with a standard deviation of 9 minutes. Test the claim at the 5% level of significance.
3. Distinguish between Type I error and Type II error using a clear 2x2 decision table, and explain what is meant by the power of a test.
4. A market research agency found that 220 out of 500 consumers preferred Brand A before a promotional campaign, and 270 out of 500 preferred it after the campaign. Test at the 5% level whether the promotion significantly increased preference.

### 10-mark questions
1. Describe the theoretical foundation of hypothesis testing. Compare the classical critical value approach with the modern p-value approach, illustrating how both approaches lead to identical decisions in two-tailed and one-tailed tests.
2. A commercial bank operates branches in Kathmandu and Birgunj. Management wishes to evaluate whether average customer waiting times differ between the two cities.
   - Kathmandu sample: $n_1 = 64$, $\bar{x}_1 = 14.5\text{ minutes}$, $s_1 = 3.2\text{ minutes}$.
   - Birgunj sample: $n_2 = 49$, $\bar{x}_2 = 16.2\text{ minutes}$, $s_2 = 4.1\text{ minutes}$.
   a) Formulate the null and alternative hypotheses.
   b) Conduct a two-tailed Z-test at the $\alpha = 0.01$ level of significance and state your managerial recommendation.

## Model Answers
**Question: A courier company claims its average delivery time in Lalitpur is 45 minutes. A sample of 36 deliveries revealed an average time of 48 minutes with a standard deviation of 9 minutes. Test the claim at the 5% level of significance. (5 marks)**

**Model Answer:**
Step 1: State Hypotheses:
- Null Hypothesis ($H_0$): $\mu = 45\text{ minutes}$ (The mean delivery time is 45 minutes).
- Alternative Hypothesis ($H_1$): $\mu \neq 45\text{ minutes}$ (The mean delivery time differs from 45 minutes, two-tailed test).

Step 2: Significance Level:
- $\alpha = 0.05$.

Step 3: Test Statistic:
Since sample size $n = 36 \ge 30$, Central Limit Theorem ensures normality and we apply the Z-test:

$$\text{Standard Error (SE)} = \frac{s}{\sqrt{n}} = \frac{9}{\sqrt{36}} = \frac{9}{6} = 1.5\text{ minutes}$$

Step 4: Critical Value:
For a two-tailed test at $\alpha = 0.05$, $Z_{\text{crit}} = \pm 1.96$.

Step 5: Compute Test Statistic:

$$Z_{\text{cal}} = \frac{\bar{x} - \mu_0}{\text{SE}} = \frac{48 - 45}{1.5} = \frac{3}{1.5} = +2.00$$

Step 6: Decision and Conclusion:
Since $|Z_{\text{cal}}| = 2.00 > Z_{\text{crit}} = 1.96$, the test statistic falls into the rejection region. We reject the null hypothesis $H_0$ at the 5% level of significance. There is statistically significant evidence that the average delivery time in Lalitpur differs from the claimed 45 minutes (it is significantly longer).

**Question: Describe the theoretical foundation of hypothesis testing. Compare the classical critical value approach with the modern p-value approach, illustrating how both approaches lead to identical decisions in two-tailed and one-tailed tests. (10 marks)**

**Model Answer:**
1. Theoretical Foundation of Hypothesis Testing:
Hypothesis testing operates on the principle of proof by contradiction under probability theory. The researcher establishes a default claim called the null hypothesis ($H_0$), representing status quo or absence of effect. Assuming $H_0$ is true, the sampling distribution of the test statistic is modeled. If the observed sample outcome has an extremely low probability of occurrence under $H_0$, we reject the null hypothesis in favor of the alternative hypothesis ($H_1$).

2. Comparison of Critical Value Approach versus P-Value Approach:
- **Critical Value Approach:** Predetermines a threshold $Z_{\text{crit}}$ corresponding to chosen risk level $\alpha$. The rejection rule checks whether $|Z_{\text{cal}}| \ge Z_{\text{crit}}$. While simple for manual table lookups, it only yields a binary accept/reject decision without conveying how close the result was to the boundary.
- **P-Value Approach:** Measures the exact tail area probability beyond $Z_{\text{cal}}$. The decision rule checks whether $\text{p-value} \le \alpha$. A p-value of 0.001 demonstrates vastly stronger empirical evidence against $H_0$ than a borderline p-value of 0.048, despite both rejecting at $\alpha = 0.05$.

3. Mathematical Equivalence:
Both methodologies are mathematically identical and always produce the same decision:
- In a two-tailed test at $\alpha = 0.05$, $Z_{\text{crit}} = \pm 1.96$. If $Z_{\text{cal}} = 2.15$, $|2.15| > 1.96 \rightarrow \text{Reject } H_0$.
- Using the p-value approach for $Z = 2.15$:
  $$\text{p-value} = 2 \times P(Z \ge 2.15) = 2 \times (1 - 0.9842) = 0.0316$$
  Since $0.0316 \le 0.05$, we reject $H_0$. Both methods reach the identical conclusion.

## Common Mistakes to Avoid
- Formulating the alternative hypothesis ($H_1$) with an equality sign; strict equality must always reside in the null hypothesis ($H_0$).
- Selecting a one-tailed or two-tailed test after inspecting sample results; directionality must be specified during research design before data collection.
- Stating "accept $H_0$" instead of "fail to reject $H_0$"; failing to find sufficient evidence against $H_0$ does not mathematically prove $H_0$ is true.
- Confusing Type I error ($\alpha$) with Type II error ($\beta$).
- Using sample proportions in the denominator standard error of a single proportion test instead of the hypothesized proportion $p_0$.
- Forgetting to double the one-tail probability when calculating the p-value for a two-tailed test.