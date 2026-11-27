## Unit overview
Statistical estimation provides the mathematical bridge between sample observations and unknown population parameters. In business decision-making, managers rarely have access to complete census records and must rely on sample statistics to infer true population values such as average customer expenditure or market share. This unit examines the theoretical criteria governing good estimators—consistency, unbiasedness, efficiency, and sufficiency—and develops both point and interval estimation techniques. Students master the construction of confidence intervals for population means and proportions alongside the scientific determination of optimal sample sizes.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Parameter | A numerical summary characteristic of a complete population, denoted by Greek symbols such as $\mu$ or $\sigma$. |
| Statistic | A descriptive measure computed from sample data, denoted by Roman letters such as $\bar{x}$ or $s$. |
| Estimator | A specific sample statistic or mathematical rule used to estimate an unknown population parameter. |
| Estimate | The specific numerical value obtained when an estimator is calculated from concrete sample data. |
| Unbiasedness | The mathematical property where the expected value of the estimator equals the true population parameter. |
| Efficiency | The property where an unbiased estimator achieves the lowest possible sampling variance among competing estimators. |
| Consistency | The property where the estimator converges closer to the true parameter as sample size approaches infinity. |
| Sufficiency | The property where an estimator utilizes all relevant sample information regarding the parameter. |
| Margin of Error | The maximum expected difference between the sample estimate and the true parameter at a stated confidence level. |

## Properties of Good Estimators and Consistency
Statistical estimation theory establishes formal quality criteria to evaluate whether a sample statistic reliably approximates a population parameter. When selecting among candidate estimators, statisticians evaluate four fundamental criteria: consistency, unbiasedness, efficiency, and sufficiency.

![Properties of Good Statistical Estimators](/notes-media/tu-business-statistics/unit-08/fig-01-estimator-properties.svg)

An estimator $T_n = t(X_1, X_2, \dots, X_n)$ is defined as a consistent estimator of parameter $\theta$ if it converges in probability to $\theta$ as the sample size $n$ increases indefinitely. Formally:

$$\lim_{n \to \infty} P(|T_n - \theta| < \epsilon) = 1 \quad \text{for every } \epsilon > 0$$

Consistency ensures that acquiring larger datasets reduces the sampling error toward zero. A sufficient operational condition for consistency requires both that the bias approaches zero and the variance of the estimator approaches zero as sample size grows:

$$\lim_{n \to \infty} E(T_n) = \theta \quad \text{and} \quad \lim_{n \to \infty} \text{Var}(T_n) = 0$$

For example, the sample mean $\bar{x}$ has variance $\text{Var}(\bar{x}) = \frac{\sigma^2}{n}$. As $n \to \infty$, the variance approaches zero, establishing that $\bar{x}$ is a consistent estimator of the population mean $\mu$.

> **Mnemonic:** Remember the four criteria of a good estimator using the word **CUES**: **C**onsistency, **U**nbiasedness, **E**fficiency, and **S**ufficiency.

## Unbiasedness in Statistical Estimation
An estimator $T$ is termed an unbiased estimator of parameter $\theta$ if its mathematical expectation across all possible random samples equals the true parameter value:

$$E(T) = \theta$$

When $E(T) \neq \theta$, the estimator exhibits systematic error known as bias, defined as:

$$\text{Bias}(T) = E(T) - \theta$$

If $E(T) > \theta$, the estimator is positively biased, consistently overestimating the parameter. If $E(T) < \theta$, it is negatively biased.

**Unbiasedness of the Sample Mean:**
Let $X_1, X_2, \dots, X_n$ be an independent random sample from a population with mean $\mu$. The expectation of the sample mean is:

$$E(\bar{x}) = E\left(\frac{1}{n}\sum_{i=1}^n X_i\right) = \frac{1}{n} \sum_{i=1}^n E(X_i) = \frac{1}{n} (n\mu) = \mu$$

Thus, the sample mean $\bar{x}$ is strictly unbiased for the population mean $\mu$.

**Degrees of Freedom and Sample Variance:**
When estimating the population variance $\sigma^2$, using divisor $n$ yields a biased estimator:

$$E\left(\frac{1}{n}\sum_{i=1}^n (X_i - \bar{x})^2\right) = \frac{n-1}{n}\sigma^2 \neq \sigma^2$$

To correct for this negative bias, Bessel's correction divides the sum of squared deviations by degrees of freedom $n - 1$:

$$s^2 = \frac{1}{n - 1}\sum_{i=1}^n (X_i - \bar{x})^2, \quad \text{so that } E(s^2) = \sigma^2$$

## Efficiency and Minimum Variance
Efficiency measures the dispersion of an estimator around the parameter. If $T_1$ and $T_2$ are two unbiased estimators of the same parameter $\theta$, $T_1$ is deemed more efficient than $T_2$ if its variance is smaller:

$$\text{Var}(T_1) < \text{Var}(T_2)$$

The relative efficiency of $T_1$ compared to $T_2$ is expressed as the ratio of their sampling variances:

$$\text{Relative Efficiency} = \frac{\text{Var}(T_2)}{\text{Var}(T_1)}$$

An unbiased estimator that attains the lowest theoretical variance among all possible unbiased estimators is termed the Minimum Variance Unbiased Estimator (MVUE) or Best Linear Unbiased Estimator (BLUE).

| Estimator Comparison | Expected Value | Sampling Variance | Efficiency Ranking |
| :--- | :--- | :--- | :--- |
| Sample Mean ($\bar{x}$) | $E(\bar{x}) = \mu$ | $\frac{\sigma^2}{n}$ | Highly Efficient (MVUE in normal distribution) |
| Sample Median ($M_d$) | $E(M_d) = \mu$ | $\frac{\pi \sigma^2}{2n} \approx 1.57 \frac{\sigma^2}{n}$ | Lower Efficiency (Variance is 57% higher) |

> **Key point:** In a normal population, the sample mean is substantially more efficient than the sample median because its sampling variance is 36.3% smaller, requiring fewer observations to reach the same precision.

## Sufficiency of Estimators
An estimator is said to be sufficient if it condenses and exhausts all the information contained within the sample data relevant to the parameter being estimated. Once a sufficient statistic is computed, no other aspect of the original sample provides additional knowledge regarding the parameter.

Formally, by the Fisher-Neyman Factorization Theorem, a statistic $T = t(X)$ is sufficient for parameter $\theta$ if the joint probability distribution (or likelihood function) can be factored into two multiplicative components:

$$L(x_1, x_2, \dots, x_n; \theta) = g(t(x), \theta) \cdot h(x_1, x_2, \dots, x_n)$$

where $g(t(x), \theta)$ depends on the sample only through the statistic $t(x)$ and parameter $\theta$, while $h(x)$ depends solely on the sample data without involving $\theta$.

> **Example:** In random sampling from a normal distribution with unknown mean $\mu$ and known variance $\sigma^2$, the sample mean $\bar{x}$ is a sufficient statistic because the likelihood function factors cleanly through $\bar{x}$. Recording every raw data observation yields no extra information beyond knowing $\bar{x}$.

## Point Estimation
Point estimation involves calculating a single numerical value from sample data to serve as the best guess for the unknown parameter.

While point estimators are simple to communicate, they carry an inherent limitation: a point estimate provides zero indication of its reliability or sampling precision. The probability that a continuous point estimator exactly equals the true population parameter is virtually zero ($P(\hat{\theta} = \theta) = 0$).

Common point estimators include:
1. Sample mean $\bar{x} = \frac{\sum x}{n}$ for population mean $\mu$.
2. Sample proportion $\hat{p} = \frac{x}{n}$ for population proportion $p$.
3. Sample variance $s^2 = \frac{\sum (x - \bar{x})^2}{n - 1}$ for population variance $\sigma^2$.

## Interval Estimates and Margin of Error
To overcome the limitation of point estimation, statisticians construct interval estimates. An interval estimate specifies a range of values within which the unknown parameter is believed to lie with a specified level of confidence ($1 - \alpha$).

![Structure of a Confidence Interval and Margin of Error](/notes-media/tu-business-statistics/unit-08/fig-02-confidence-interval-margin-error.svg)

Every confidence interval follows the universal structural formula:

$$\text{Confidence Interval} = \text{Point Estimate} \pm \text{Margin of Error}$$

$$\text{Margin of Error } (E) = \text{Critical Value} \times \text{Standard Error}$$

The standard error represents the standard deviation of the estimator's sampling distribution, while the critical value depends on the chosen confidence coefficient and the distribution model (Z or t).

| Confidence Level ($1 - \alpha$) | Significance Level ($\alpha$) | Two-Tailed Critical Value ($Z_{\alpha/2}$) |
| :--- | :--- | :--- |
| 90% | 0.10 | 1.645 |
| 95% | 0.05 | 1.960 |
| 98% | 0.02 | 2.326 |
| 99% | 0.01 | 2.576 |

## Confidence Intervals for Means and Proportions
The exact formulation of a confidence interval depends on the parameter under study and whether the population variance is known or unknown.

**Case 1: Confidence Interval for Population Mean ($\sigma$ Known)**
When sampling from a normal population or with a large sample ($n \ge 30$) with known $\sigma$:

$$\bar{x} - Z_{\alpha/2} \frac{\sigma}{\sqrt{n}} \le \mu \le \bar{x} + Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$

**Case 2: Confidence Interval for Population Mean ($\sigma$ Unknown, Small Sample)**
When $n < 30$ and the population is normal, student's t-distribution with $df = n - 1$ degrees of freedom is applied:

$$\bar{x} - t_{\alpha/2, n-1} \frac{s}{\sqrt{n}} \le \mu \le \bar{x} + t_{\alpha/2, n-1} \frac{s}{\sqrt{n}}$$

**Case 3: Confidence Interval for Population Proportion**
For qualitative attributes with large samples ($np \ge 5$ and $n(1-p) \ge 5$):

$$\hat{p} \pm Z_{\alpha/2} \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

> **Example:** A commercial bank in Kathmandu audits an independent random sample of $n = 64$ savings account balances. The sample average balance is $\bar{x} = \text{NPR } 45,000$ with a known population standard deviation $\sigma = \text{NPR } 6,000$. Construct a 95% confidence interval for the true average balance of all depositors.
>
> **Step-by-step solution:**
> 1. Identify given values: $\bar{x} = 45,000$, $\sigma = 6,000$, $n = 64$, Confidence Level = 95%.
> 2. Critical value: For 95% confidence, $Z_{0.025} = 1.96$.
> 3. Calculate Standard Error:
>    $$\text{SE} = \frac{\sigma}{\sqrt{n}} = \frac{6000}{\sqrt{64}} = \frac{6000}{8} = 750$$
> 4. Calculate Margin of Error ($E$):
>    $$E = Z_{\alpha/2} \times \text{SE} = 1.96 \times 750 = 1,470$$
> 5. Determine Confidence Limits:
>    $$\text{Lower Limit} = 45,000 - 1,470 = 43,530$$
>    $$\text{Upper Limit} = 45,000 + 1,470 = 46,470$$
>
> Thus, management can state with 95% confidence that the true mean balance of all savings accounts lies between NPR 43,530 and NPR 46,470.

## Sample Size Determination
Determining an adequate sample size is an essential planning task in statistical surveys. An undersized sample yields wide confidence intervals with inadequate precision, while an oversized sample expends excessive financial and administrative resources.

**Formula for Estimating Mean:**
Setting the margin of error equation $E = Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$ and solving algebraically for $n$:

$$n = \frac{Z_{\alpha/2}^2 \cdot \sigma^2}{E^2} = \left(\frac{Z_{\alpha/2} \cdot \sigma}{E}\right)^2$$

**Formula for Estimating Proportion:**
Setting $E = Z_{\alpha/2} \sqrt{\frac{p(1-p)}{n}}$ and solving for $n$:

$$n = \frac{Z_{\alpha/2}^2 \cdot p(1 - p)}{E^2}$$

> **Remember:** When the population proportion $p$ is unknown, adopt the conservative planning value $p = 0.50$. This maximizes the product $p(1 - p) = 0.25$, yielding the safest and largest necessary sample size.

> **Example:** An FMCG distributor in Pokhara wants to estimate the mean monthly retail expenditure on beverages within a margin of error of $E = \text{NPR } 500$ at a 99% confidence level. Historical data indicates that the standard deviation is $\sigma = \text{NPR } 2,500$. What sample size of retail stores should be surveyed?
>
> **Step-by-step calculation:**
> 1. Parameters: $E = 500$, $\sigma = 2,500$, Confidence = 99% $\rightarrow Z_{0.005} = 2.576$.
> 2. Plug values into formula:
>    $$n = \left(\frac{2.576 \times 2500}{500}\right)^2 = (2.576 \times 5)^2 = (12.88)^2 = 165.89$$
> 3. Always round fractional sample sizes upward to the next whole integer to preserve the specified precision:
>    $$n = 166 \text{ stores}$$

## Beyond the Syllabus
- Maximum Likelihood Estimation (MLE): A powerful alternative to least squares that chooses parameter values maximizing the probability of observing the given sample.
- Cramer-Rao Lower Bound (CRLB): A mathematical theorem establishing the theoretical minimum variance achievable by any unbiased estimator.
- Finite Population Correction (FPC): The multiplier $\sqrt{\frac{N - n}{N - 1}}$ applied to standard errors when sampling exceeds 5% of a finite population of size $N$.
- Bootstrap Resampling: A modern computational technique that estimates standard errors and confidence intervals by repeatedly resampling with replacement from the observed dataset.

## Quick Revision Box
- An estimator is a mathematical rule; an estimate is the specific numerical value computed from sample data.
- The four desirable properties of an estimator are Consistency, Unbiasedness, Efficiency, and Sufficiency.
- An estimator is unbiased if its mathematical expected value equals the true population parameter ($E(T) = \theta$).
- Bessel's correction divides by $n-1$ instead of $n$ to make the sample variance $s^2$ an unbiased estimator of $\sigma^2$.
- Between two unbiased estimators, the one with smaller sampling variance is more efficient.
- Point estimation provides a single value; interval estimation provides a range with an associated confidence level.
- Universal confidence interval structure: $\text{Confidence Interval} = \text{Point Estimate} \pm Z_{\alpha/2} \cdot \text{Standard Error}$.
- Two-tailed critical Z-values: 90% is 1.645, 95% is 1.960, and 99% is 2.576.
- Sample size determination formula for a mean: $n = \frac{Z^2 \sigma^2}{E^2}$; always round fractional results up.

## Exam-Style Questions
### Short questions
1. Differentiate between a point estimate and an interval estimate with examples.
2. Define unbiasedness in statistical estimation and state why $s^2$ uses divisor $n - 1$.
3. What is meant by the efficiency of an estimator? How is relative efficiency computed?
4. Explain the concept of consistency and state its mathematical condition.
5. Define margin of error and state the factors that influence its magnitude.
6. What value of $p$ is assumed when determining sample size for a proportion if no prior estimate exists, and why?

### 5-mark questions
1. Explain the four desirable properties of a good statistical estimator with clear conceptual distinctions.
2. A survey of 100 tourists in Thamel found an average daily stay expenditure of NPR 4,200 with a sample standard deviation of NPR 800. Construct a 95% confidence interval for the true mean daily expenditure.
3. Contrast the sample mean and sample median with respect to efficiency in a normally distributed population.
4. An executive wants to estimate the proportion of defective items produced in a factory within 3% margin of error at a 95% confidence level. Compute the required sample size assuming no prior knowledge of defect rates.

### 10-mark questions
1. Explain the concepts of point estimation and interval estimation. Derive the confidence interval formula for a population mean when population variance is known, and discuss how sample size and confidence level affect interval precision.
2. A retail chain with 50 outlets across Nepal plans to estimate the average customer basket value. A pilot study of 36 transactions showed a mean basket value of NPR 1,850 with standard deviation NPR 360.
   a) Construct both 90% and 99% confidence intervals for the population mean basket value and interpret the results.
   b) Determine the sample size required if management wishes to be 95% confident that the sample mean is within NPR 50 of the true population mean.

## Model Answers
**Question: A survey of 100 tourists in Thamel found an average daily stay expenditure of NPR 4,200 with a sample standard deviation of NPR 800. Construct a 95% confidence interval for the true mean daily expenditure. (5 marks)**

**Model Answer:**
Given sample data:
- Sample size ($n$) = 100 (Large sample, $n \ge 30$)
- Sample mean ($\bar{x}$) = NPR 4,200
- Sample standard deviation ($s$) = NPR 800
- Confidence level ($1 - \alpha$) = 95%, so $\alpha = 0.05$
- Two-tailed critical value: $Z_{\alpha/2} = Z_{0.025} = 1.96$

Since sample size is large ($n = 100 \ge 30$), by the Central Limit Theorem the sampling distribution of $\bar{x}$ is approximately normal, and we estimate standard error using sample standard deviation $s$:

$$\text{Standard Error (SE)} = \frac{s}{\sqrt{n}} = \frac{800}{\sqrt{100}} = \frac{800}{10} = 80$$

Margin of error ($E$):

$$E = Z_{\alpha/2} \times \text{SE} = 1.96 \times 80 = 156.80$$

Confidence interval limits:

$$\text{Lower Limit} = \bar{x} - E = 4,200 - 156.80 = \text{NPR } 4,043.20$$

$$\text{Upper Limit} = \bar{x} + E = 4,200 + 156.80 = \text{NPR } 4,356.80$$

Conclusion: We are 95% confident that the true population mean daily stay expenditure for tourists visiting Thamel lies between NPR 4,043.20 and NPR 4,356.80.

**Question: Explain the concepts of point estimation and interval estimation. Derive the confidence interval formula for a population mean when population variance is known, and discuss how sample size and confidence level affect interval precision. (10 marks)**

**Model Answer:**
1. Conceptual Distinction:
Point estimation uses sample data to calculate a single numerical value that serves as the best guess for an unknown population parameter. While simple to report, a point estimate gives no measure of uncertainty or sampling reliability. In contrast, interval estimation constructs a range $[L, U]$ within which the true parameter is expected to fall with a specified probability ($1 - \alpha$).

2. Derivation of Confidence Interval Formula:
Let $X_1, X_2, \dots, X_n$ be a random sample from a normal population with mean $\mu$ and known standard deviation $\sigma$. The sample mean $\bar{x}$ is normally distributed with mean $\mu$ and standard error $\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}$. Standardizing yields the standard normal variable $Z$:

$$Z = \frac{\bar{x} - \mu}{\sigma / \sqrt{n}} \sim N(0, 1)$$

For a specified confidence level $1 - \alpha$, we select symmetric critical bounds $\pm Z_{\alpha/2}$ such that:

$$P\left(-Z_{\alpha/2} \le \frac{\bar{x} - \mu}{\sigma / \sqrt{n}} \le Z_{\alpha/2}\right) = 1 - \alpha$$

Multiplying throughout by $\frac{\sigma}{\sqrt{n}}$:

$$P\left(-Z_{\alpha/2} \frac{\sigma}{\sqrt{n}} \le \bar{x} - \mu \le Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}\right) = 1 - \alpha$$

Subtracting $\bar{x}$ from all components and multiplying by $-1$ (reversing the inequality signs):

$$P\left(\bar{x} - Z_{\alpha/2} \frac{\sigma}{\sqrt{n}} \le \mu \le \bar{x} + Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}\right) = 1 - \alpha$$

This provides the classical $(1 - \alpha)$ confidence interval bounds: $\bar{x} \pm Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$.

3. Factors Influencing Interval Precision:
The width of the confidence interval is $W = 2E = 2 Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$.
- Effect of Confidence Level ($1 - \alpha$): Higher confidence requires a larger critical value $Z_{\alpha/2}$ (e.g., $1.645 \to 1.96 \to 2.576$), which widens the interval and reduces precision. Greater certainty costs precision.
- Effect of Sample Size ($n$): Increasing $n$ reduces the standard error proportionally to $\frac{1}{\sqrt{n}}$, shrinking the interval width and increasing precision. To cut the interval width in half, sample size must be quadrupled ($4n$).

## Common Mistakes to Avoid
- Interpreting a 95% confidence interval as a 95% probability that the parameter lies inside the specific calculated numbers; the parameter is fixed, while the random interval covers it in 95% of repeated samples.
- Using the normal Z-distribution instead of Student's t-distribution when sample size is small ($n < 30$) and population standard deviation $\sigma$ is unknown.
- Using divisor $n$ instead of $n - 1$ when calculating sample variance, resulting in an underestimate of population variance.
- Rounding sample size calculations down to the nearest integer; always round up to guarantee the target margin of error.
- Forgetting that margin of error equals half the total width of a symmetric confidence interval.
- Confusing standard deviation ($\sigma$) with standard error ($\frac{\sigma}{\sqrt{n}}$) in confidence interval and sample size formulas.