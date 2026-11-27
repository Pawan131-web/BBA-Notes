## Unit overview
Probability distributions translate theoretical probability principles into functional statistical models representing the likelihood of various business outcomes. While discrete distributions model counts of successes or rare events over finite trials, continuous distributions model financial yields, operational lifetimes, and market variables along an unbroken continuum. This unit provides comprehensive coverage of discrete probability distributions (Binomial and Poisson), the continuous Standard Normal distribution and Z-score transformations, the Empirical Rule, and practical computational modeling in Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Probability Distribution** | A mathematical function or table that assigns probabilities to all possible values of a random variable. |
| **Discrete Random Variable** | A variable that can assume only isolated, countable whole numbers (e.g., number of sales closed). |
| **Continuous Random Variable** | A variable that can take on any fractional value along an unbroken numerical continuum (e.g., investment return, time). |
| **Binomial Distribution** | A discrete distribution modeling the number of successes in $n$ independent trials with constant success probability $p$. |
| **Poisson Distribution** | A discrete distribution modeling the count of rare, independent events occurring within a specified interval of time or space. |
| **Normal Distribution** | A continuous, symmetrical, bell-shaped probability distribution fully parameterized by its mean ($\mu$) and standard deviation ($\sigma$). |
| **Standard Normal Variable ($Z$)** | A transformed normal variable with a mean of zero ($\mu = 0$) and standard deviation of one ($\sigma = 1$). |
| **Empirical Rule** | The statistical principle stating that for a normal distribution, approximately 68.26% of data falls within $\mu \pm 1\sigma$, 95.44% within $\mu \pm 2\sigma$, and 99.74% within $\mu \pm 3\sigma$. |

## Discrete Probability Distributions and the Binomial Distribution

A discrete probability distribution lists each possible value of a discrete random variable $X$ alongside its corresponding probability $P(X = x)$, subject to two foundational requirements: $0 \le P(X = x) \le 1$ and $\sum P(X = x) = 1.0$.

![Comparative Matrix: Binomial vs. Poisson vs. Normal](/notes-media/tu-business-statistics/unit-06/fig-02-distribution-comparison.svg)

**1. Bernoulli Process Conditions**  
The Binomial distribution, developed by Swiss mathematician Jacob Bernoulli, models a sequence of trials satisfying four strict conditions:
1. **Fixed Number of Trials ($n$):** The experiment consists of a predetermined number of repeated trials.
2. **Dichotomous Outcomes:** Each trial results in exactly one of two mutually exclusive outcomes: "Success" (desired event) or "Failure".
3. **Constant Probability of Success ($p$):** The probability of success remains identical from trial to trial ($q = 1 - p$).
4. **Independent Trials:** The outcome of any single trial has zero statistical influence on any subsequent trial.

**2. Mathematical Probability Mass Function (PMF)**  
The probability of observing exactly $x$ successes in $n$ independent trials is:

> **Formula:**  
> $$P(X = x) = \binom{n}{x} p^x q^{n-x} = \frac{n!}{x!(n-x)!} p^x (1-p)^{n-x}$$
> Where:
> - $n$: Total number of trials.
> - $x$: Number of successful outcomes ($x = 0, 1, 2, \dots, n$).
> - $p$: Probability of success on a single trial.
> - $q = 1 - p$: Probability of failure on a single trial.
> - $\binom{n}{x} = \frac{n!}{x!(n-x)!}$: Binomial combination coefficient.

**3. Moments and Properties of the Binomial Distribution**  
- **Expected Value (Mean):**  
  $$\mu = E(X) = n \cdot p$$
- **Variance:**  
  $$\sigma^2 = \text{Var}(X) = n \cdot p \cdot q$$
- **Standard Deviation:**  
  $$\sigma = \sqrt{n \cdot p \cdot q}$$
- **Fundamental Invariance Rule:** Because $q < 1.0$, the variance of a Binomial distribution is strictly less than its mean:
  $$\sigma^2 < \mu \quad (\text{Variance } < \text{ Mean always})$$
- **Symmetry Condition:** If $p = 0.5$, the distribution is perfectly symmetrical. If $p < 0.5$, it is positively skewed; if $p > 0.5$, it is negatively skewed.

**Worked Numerical Example: Corporate Insurance Underwriting**  
A corporate insurance broker in Kathmandu contacts $n = 5$ corporate commercial clients. Historical underwriting data shows that the probability of closing a policy with any contacted firm is $p = 0.20$ (failure probability $q = 0.80$).

*Step 1: Calculate the Probability of Closing Exactly $x = 2$ Policies*  
$$P(X = 2) = \binom{5}{2} (0.20)^2 (0.80)^{5-2} = \frac{5!}{2! 3!} (0.04) (0.512) = 10 \times 0.04 \times 0.512 = 0.2048 \quad (20.48\%)$$

*Step 2: Calculate the Expected Mean Policies Closed and Dispersion*  
$$\mu = n \cdot p = 5 \times 0.20 = 1.0 \text{ policy}$$
$$\sigma^2 = n \cdot p \cdot q = 5 \times 0.20 \times 0.80 = 0.80$$
$$\sigma = \sqrt{0.80} = 0.8944 \text{ policies}$$

## The Poisson Distribution and Rare Events

Developed by French mathematician Siméon Denis Poisson, the Poisson distribution models the number of times a rare, random event occurs within a continuous, specified interval of time, distance, area, or volume.

**1. Structural Conditions for a Poisson Process**  
1. The probability of an event occurring is directly proportional to the length of the continuous interval.
2. The probability of two or more occurrences in an infinitesimally small interval is practically zero.
3. Occurrences in non-overlapping intervals are statistically independent.

**2. Limiting Form of the Binomial Distribution**  
The Poisson distribution serves as the limiting mathematical approximation of the Binomial distribution when:
- The number of trials becomes very large: $n \to \infty$.
- The probability of success becomes very small: $p \to 0$.
- The product $n \cdot p = \lambda$ remains finite and constant ($\lambda > 0$).

**3. Mathematical Probability Mass Function (PMF)**  

> **Formula:**  
> $$P(X = x) = \frac{e^{-\lambda} \lambda^x}{x!}$$
> Where:
> - $x$: Number of occurrences ($x = 0, 1, 2, 3, \dots, \infty$).
> - $\lambda$: Average rate of occurrence (mean number of events in the interval).
> - $e \approx 2.71828$: Euler's mathematical constant (base of natural logarithms).
> - $x!$: Factorial of $x$.

**4. Unique Moment Property of the Poisson Distribution**  
The defining statistical hallmark of the Poisson distribution is that its mean and variance are mathematically identical:
$$\text{Mean} = E(X) = \lambda$$
$$\text{Variance} = \text{Var}(X) = \lambda$$
$$\text{Standard Deviation} = \sigma = \sqrt{\lambda}$$

| Feature | Binomial Distribution | Poisson Distribution |
| :--- | :--- | :--- |
| **Type of Variable** | Discrete ($x = 0, 1, \dots, n$) | Discrete ($x = 0, 1, \dots, \infty$) |
| **Key Parameters** | Two parameters: $n$ and $p$ | Single parameter: $\lambda$ |
| **Mean Formula** | $\mu = np$ | $\mu = \lambda$ |
| **Variance Formula** | $\sigma^2 = npq$ | $\sigma^2 = \lambda$ |
| **Mean vs. Variance** | $\text{Mean} > \text{Variance}$ | $\text{Mean} = \text{Variance}$ |
| **Business Applications** | Quality inspection samples, voting turnout | Bank counter queue arrivals, website server crashes |

**Worked Numerical Example: Bank Counter Customer Queue Management**  
A retail branch of a commercial bank in New Road, Kathmandu, experiences an average arrival rate of $\lambda = 3$ customers per 10-minute interval during morning banking hours ($e^{-3} \approx 0.049787$).

*Step 1: Calculate the Probability of Zero Customer Arrivals in a 10-Minute Period ($x = 0$)*  
$$P(X = 0) = \frac{e^{-3} 3^0}{0!} = \frac{0.049787 \times 1}{1} = 0.0498 \quad (4.98\%)$$

*Step 2: Calculate the Probability of Exactly $x = 2$ Customer Arrivals*  
$$P(X = 2) = \frac{e^{-3} 3^2}{2!} = \frac{0.049787 \times 9}{2} = \frac{0.44808}{2} = 0.2240 \quad (22.40\%)$$

*Step 3: Calculate the Probability of At Least One Customer Arrival*  
$$P(X \ge 1) = 1 - P(X = 0) = 1 - 0.0498 = 0.9502 \quad (95.02\%)$$

## Continuous Normal Distribution and Standard Normal Z-Scores

The Normal distribution (or Gaussian distribution) is the cornerstone of modern statistical inference, risk management, and quantitative finance. Discovered by Carl Friedrich Gauss, it models continuous variables that cluster symmetrically around a central arithmetic mean.

![The Normal Distribution and Empirical 68-95-99.7 Rule](/notes-media/tu-business-statistics/unit-06/fig-01-normal-distribution-empirical.svg)

**1. Mathematical Probability Density Function (PDF)**  
For a continuous random variable $X$ defined over $-\infty < X < +\infty$:
$$f(X) = \frac{1}{\sigma \sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{X - \mu}{\sigma}\right)^2}$$
Where $\mu$ is the population mean, $\sigma$ is the standard deviation, and $\pi \approx 3.14159$.

**2. Core Properties of the Normal Distribution**  
- **Symmetrical Bell Shape:** The distribution is perfectly symmetrical around the central vertical axis passing through $X = \mu$.
- **Coincidence of Averages:** Mean, Median, and Mode are mathematically equal: $\text{Mean} = \text{Median} = \text{Mode} = \mu$.
- **Total Area Under Curve:** The total area bounded under the curve and above the horizontal axis equals exactly $1.0$ ($100\%$ probability).
- **Asymptotic Tails:** The tails of the curve extend infinitely in both directions ($-\infty$ to $+\infty$), approaching the horizontal axis asymptotically without touching it.
- **Points of Inflection:** The curvature changes from convex to concave at $X = \mu \pm \sigma$.
- **Kurtosis:** A normal distribution is mesokurtic with Pearson's moment coefficient $\beta_2 = 3$ (excess kurtosis $\gamma_2 = 0$).

**3. The Standard Normal Distribution and Z-Score Transformation**  
Because every business variable possesses its own unique mean ($\mu$) and standard deviation ($\sigma$), comparing them requires transformation into a standardized scale: the **Standard Normal Distribution ($Z$)**, where $\mu = 0$ and $\sigma = 1$.

> **Formula:**  
> The standard normal score ($Z$) measures the distance between an individual observation $X$ and the mean $\mu$ in units of standard deviation:
> $$Z = \frac{X - \mu}{\sigma}$$
> - A positive $Z$-score indicates the value lies above the mean.
> - A negative $Z$-score indicates the value lies below the mean.
> - $Z = 0$ corresponds to the exact population mean.

**4. The Empirical Rule (68-95-99.7 Rule)**  
For any normally distributed business metric:
- $\mu \pm 1\sigma$ encompasses **68.26%** of total observations (area from $Z = -1$ to $Z = +1$).
- $\mu \pm 2\sigma$ encompasses **95.44%** of total observations (area from $Z = -2$ to $Z = +2$).
- $\mu \pm 3\sigma$ encompasses **99.74%** of total observations (area from $Z = -3$ to $Z = +3$).

| Boundary Interval | Standardized Z Range | Contained Probability Area | Business Meaning |
| :---: | :---: | :---: | :--- |
| $\mu \pm 1\sigma$ | $-1.0 \le Z \le +1.0$ | **68.26%** | Normal operational variation band |
| $\mu \pm 2\sigma$ | $-2.0 \le Z \le +2.0$ | **95.44%** | Standard 95% statistical control limits |
| $\mu \pm 3\sigma$ | $-3.0 \le Z \le +3.0$ | **99.74%** | Six Sigma industrial quality limits |

**Worked Numerical Example: Bank Branch Compensation Analytics**  
Monthly officer salaries in a commercial banking network across Nepal follow a normal distribution with a mean of $\mu = \text{NPR } 45,000$ and a standard deviation of $\sigma = \text{NPR } 5,000$.

*Problem: What percentage of officers earn more than NPR 55,000? In a workforce of 500 officers, how many are expected to exceed this threshold?*  

*Step 1: Transform $X = 55,000$ into a Standard Normal Score ($Z$)*  
$$Z = \frac{X - \mu}{\sigma} = \frac{55,000 - 45,000}{5,000} = \frac{10,000}{5,000} = +2.00$$

*Step 2: Determine Probability from Standard Normal Tables*  
- Total area to the right of the mean ($Z \ge 0$) is $0.5000$.  
- The tabular area between $Z = 0$ and $Z = 2.00$ is $0.4772$.  
- The area in the upper tail ($Z > +2.00$) is:  
  $$P(X > 55,000) = P(Z > 2.00) = 0.5000 - 0.4772 = 0.0228 \quad (2.28\%)$$

*Step 3: Calculate the Expected Number of Officers*  
$$\text{Expected Officers} = N \times P(X > 55,000) = 500 \times 0.0228 = 11.4 \approx 11 \text{ officers}$$

## Statistical Distribution Modeling in Microsoft Excel

Microsoft Excel provides dedicated built-in statistical functions that automate probability density, cumulative probability, and inverse quantile calculations across discrete and continuous distributions.

**1. Binomial Distribution Functions in Excel**  
- **`=BINOM.DIST(number_s, trials, probability_s, cumulative)`**:  
  - If `cumulative` is set to `FALSE`, returns the exact point probability $P(X = x)$.  
  - If `cumulative` is set to `TRUE`, returns the cumulative probability $P(X \le x)$.  
  *Example:* `=BINOM.DIST(2, 5, 0.20, FALSE)` outputs `0.2048`.

**2. Poisson Distribution Functions in Excel**  
- **`=POISSON.DIST(x, mean, cumulative)`**:  
  - Computes Poisson point probability (`FALSE`) or cumulative probability (`TRUE`).  
  *Example:* `=POISSON.DIST(2, 3, FALSE)` outputs `0.2240`.

**3. Normal Distribution Functions in Excel**  
- **`=NORM.DIST(x, mean, standard_dev, cumulative)`**:  
  Returns the normal cumulative distribution function ($P(X \le x)$) when `cumulative` is `TRUE`.
- **`=NORM.S.DIST(z, cumulative)`**:  
  Returns the standard normal cumulative probability area to the left of a calculated $Z$-score.  
  *Example:* `=NORM.S.DIST(2.0, TRUE)` outputs `0.9772` ($1 - 0.9772 = 0.0228$).
- **`=NORM.INV(probability, mean, standard_dev)`**:  
  Inverse normal function that computes the physical cutoff value $X$ corresponding to a specified cumulative probability (e.g., finding the salary threshold for the top 5% of earners).

> **Mnemonic:**  
> Remember the **B-P-N** variance progression:  
> - **B**inomial: Variance is **B**elow mean ($\sigma^2 = npq < np$).  
> - **P**oisson: Variance is **P**recisely equal to mean ($\sigma^2 = \lambda$).  
> - **N**ormal: Mean and variance are **N**on-linked, independent parameters ($\mu$ and $\sigma^2$).

## Beyond the Syllabus

Quantitative finance and predictive data science extend introductory distributions into advanced modeling:

- **Lognormal Distribution in Stock Prices:** Because equity stock prices cannot fall below zero, financial economists model asset prices as lognormal distributions (where $\ln(X)$ is normal), underpinning the Black-Scholes options pricing formula.
- **Value at Risk (VaR) in Commercial Banking:** Using standard normal percentiles ($Z = 1.645$ for 95% confidence; $Z = 2.33$ for 99% confidence) to calculate the maximum potential financial loss an investment bank could suffer in a single trading day.
- **Student's t-Distribution for Small Samples:** When population standard deviation $\sigma$ is unknown and sample size is small ($n < 30$), Gosset's t-distribution with heavier tails replaces the standard normal curve.
- **Exponential Distribution in Queuing Systems:** Modeling the continuous service duration between Poisson arrivals in operations research.

## Quick Revision Box

- A random variable converts experimental outcomes into real numbers; discrete variables count, continuous variables measure.
- Binomial distribution: $n$ fixed trials, two outcomes, constant success $p$, independent trials; $P(x) = \binom{n}{x} p^x q^{n-x}$.
- Binomial moments: Mean $= np$, Variance $= npq$; Mean > Variance strictly.
- Poisson distribution: models rare events in continuous space/time; $P(x) = \frac{e^{-\lambda} \lambda^x}{x!}$.
- Poisson moments: Mean $= \lambda$, Variance $= \lambda$; Mean = Variance strictly.
- Normal distribution: symmetrical bell curve; Mean = Median = Mode; total area $= 1.0000$.
- Standard normal score: $Z = \frac{X - \mu}{\sigma}$; standard parameters $\mu = 0, \sigma = 1$.
- Empirical rule: 68.26% within $\mu \pm 1\sigma$; 95.44% within $\mu \pm 2\sigma$; 99.74% within $\mu \pm 3\sigma$.
- In Excel: `=BINOM.DIST(x, n, p, FALSE)` for Binomial; `=POISSON.DIST(x, \lambda, FALSE)` for Poisson.
- In Excel: `=NORM.DIST(x, \mu, \sigma, TRUE)` for Normal; `=NORM.S.DIST(z, TRUE)` for Standard Normal.

## Exam-Style Questions

### Short questions
1. State the four essential conditions of a Bernoulli process underlying the Binomial distribution.
2. In a Binomial distribution, explain why the variance must always be strictly less than the mean.
3. State the single parameter that defines the Poisson distribution and explain its moment property.
4. Under what limiting conditions does a Binomial distribution tend toward a Poisson distribution?
5. State the mathematical formula used to standardize a normal random variable $X$ into a $Z$-score.
6. According to the Empirical Rule, what percentage of observations fall within two standard deviations of the mean in a normal distribution?
7. Differentiate between a probability mass function (PMF) and a probability density function (PDF).
8. State the Microsoft Excel function used to compute cumulative normal probabilities.

### 5-mark questions
1. Compare the mathematical characteristics, parameter requirements, and business applications of the Binomial, Poisson, and Normal distributions.
2. A quality audit of 1,000 light bulbs produced by a factory in Birgunj finds that the probability of any bulb being defective is $0.05$. In a random sample of $n = 6$ bulbs, calculate the probability of finding:  
a) Exactly zero defective bulbs.  
b) Exactly one defective bulb.  
c) At least two defective bulbs.
3. The number of customer claims received daily by an insurance branch in Pokhara follows a Poisson distribution with an average of $\lambda = 2$ claims per day ($e^{-2} = 0.1353$). Calculate the probability that on a given business day, the branch receives:  
a) No claims.  
b) Exactly 3 claims.  
c) More than 2 claims.
4. The monthly consumption expenditure of BBA students in Kathmandu is normally distributed with a mean of $\mu = \text{NPR } 12,000$ and a standard deviation of $\sigma = \text{NPR } 2,000$. Find the percentage of students whose monthly expenditure is:  
a) Between NPR 10,000 and NPR 14,000.  
b) Less than NPR 9,000 (Given: area between $Z=0$ and $Z=1.5$ is $0.4332$).
5. Explain how Microsoft Excel functions are used to solve discrete and continuous probability distribution problems, detailing the exact syntax for `=BINOM.DIST`, `=POISSON.DIST`, and `=NORM.DIST`.

### 10-mark questions
1. The scores obtained by 1,000 candidates in a commercial bank management trainee examination are normally distributed with an arithmetic mean of $\mu = 65$ marks and a standard deviation of $\sigma = 10$ marks.  
a) If the minimum passing mark is set at 50, how many candidates are expected to pass the exam? (Given: area between $Z=0$ and $Z=1.5$ is $0.4332$).  
b) If the top 10% of candidates are called for an interview, what is the minimum cutoff mark required? (Given: $Z = 1.28$ corresponds to an upper tail of $0.10$).  
c) How many candidates scored between 60 and 80 marks? (Given: area for $Z=0.5$ is $0.1915$; area for $Z=1.5$ is $0.4332$).  
d) Explain the strategic advantages to HR management of utilizing standardized normal testing over raw percentage scores.
2. "The Normal distribution is the mathematical foundation of statistical quality control and risk modeling." Critically evaluate this statement. Using diagrams, explain the mathematical properties of the standard normal curve, detail the Empirical 68-95-99.7 Rule, and explain how the normal curve serves as an approximation to both Binomial and Poisson distributions.
3. Detail the computational implementation of probability distributions in corporate spreadsheets. Design an end-to-end Microsoft Excel simulation model that calculates Binomial inventory stockout risks, Poisson call center arrival staffing, and Normal investment portfolio Value at Risk (VaR).

## Model Answers

1. **Short Answer (2 Marks): Explain why variance is less than mean in a Binomial distribution.**  
In a Binomial distribution, the mean is $\mu = np$ and the variance is $\sigma^2 = npq$. Since $p$ is a probability ($0 < p < 1$), the failure probability $q = 1 - p$ must also be strictly less than 1.0. Multiplying the mean $np$ by a fraction $q < 1$ guarantees that $\sigma^2 = npq < np$, meaning variance is always smaller than the mean.

2. **Short Answer (2 Marks): State the Empirical Rule for a Normal Distribution.**  
The Empirical Rule states that for any bell-shaped normal distribution:
- Approximately **68.26%** of observations lie within one standard deviation of the mean ($\mu \pm 1\sigma$).
- Approximately **95.44%** of observations lie within two standard deviations of the mean ($\mu \pm 2\sigma$).
- Approximately **99.74%** of observations lie within three standard deviations of the mean ($\mu \pm 3\sigma$).

3. **5-Mark Answer: Insurance Claims Poisson Probabilities.**  
Given: $\lambda = 2$ claims per day ($e^{-2} = 0.1353$).

*a) Probability of No Claims ($x = 0$):*  
$$P(X = 0) = \frac{e^{-2} 2^0}{0!} = 0.1353 \times 1 = 0.1353 \quad (13.53\%)$$

*b) Probability of Exactly 3 Claims ($x = 3$):*  
$$P(X = 3) = \frac{e^{-2} 2^3}{3!} = \frac{0.1353 \times 8}{6} = \frac{1.0824}{6} = 0.1804 \quad (18.04\%)$$

*c) Probability of More Than 2 Claims ($x > 2$):*  
$$P(X > 2) = 1 - [P(X = 0) + P(X = 1) + P(X = 2)]$$
$$P(X = 1) = \frac{e^{-2} 2^1}{1!} = 0.1353 \times 2 = 0.2706$$
$$P(X = 2) = \frac{e^{-2} 2^2}{2!} = \frac{0.1353 \times 4}{2} = 0.2706$$
$$P(X \le 2) = 0.1353 + 0.2706 + 0.2706 = 0.6765$$
$$P(X > 2) = 1 - 0.6765 = 0.3235 \quad (32.35\%)$$

4. **10-Mark Answer: Bank Trainee Examination Normal Distribution Analysis.**  
Given: $N = 1,000, \mu = 65, \sigma = 10$.

**a) Candidates Expected to Pass (Pass mark = 50):**  
$$Z = \frac{X - \mu}{\sigma} = \frac{50 - 65}{10} = \frac{-15}{10} = -1.50$$
- Area from $Z = -1.50$ to $Z = 0$ is $0.4332$.  
- Area from $Z = 0$ to $+\infty$ is $0.5000$.  
$$P(X \ge 50) = 0.4332 + 0.5000 = 0.9332 \quad (93.32\%)$$
$$\text{Expected Passing Candidates} = 1,000 \times 0.9332 = 933.2 \approx 933 \text{ candidates}$$

**b) Minimum Cutoff Score for Top 10% (Interview Threshold):**  
- The upper tail area is $0.10$, meaning the area between $Z = 0$ and $Z_{\text{cutoff}}$ is $0.5000 - 0.1000 = 0.4000$.  
- From standard normal tables, this corresponds to $Z = +1.28$.  
$$Z = \frac{X - \mu}{\sigma} \Longrightarrow 1.28 = \frac{X - 65}{10} \Longrightarrow X - 65 = 12.8 \Longrightarrow X = 65 + 12.8 = 77.8 \text{ marks}$$
**Conclusion:** A candidate must score at least **77.8 marks** (or 78 marks) to qualify for the interview.

**c) Candidates Scoring Between 60 and 80 Marks:**  
For $X_1 = 60$:  
$$Z_1 = \frac{60 - 65}{10} = -0.50 \quad (\text{Area from } -0.50 \text{ to } 0 = 0.1915)$$
For $X_2 = 80$:  
$$Z_2 = \frac{80 - 65}{10} = +1.50 \quad (\text{Area from } 0 \text{ to } +1.50 = 0.4332)$$
$$P(60 \le X \le 80) = \text{Area}_1 + \text{Area}_2 = 0.1915 + 0.4332 = 0.6247 \quad (62.47\%)$$
$$\text{Expected Candidates} = 1,000 \times 0.6247 = 624.7 \approx 625 \text{ candidates}$$

**d) Strategic HR Advantages:**  
Using standardized normal $Z$-scores eliminates examiner grading variability, controls for fluctuating test difficulty across years, and establishes objective percentile cutoffs that identify top talent independently of raw score inflation.

## Common Mistakes to Avoid

- **Using Binomial Formula When Trials Are Not Independent:** Applying Binomial calculations to sampling without replacement from very small populations; if sample size exceeds 5% of population size ($n > 0.05N$), the Hypergeometric distribution must be used.
- **Assuming Mean Can Equal Variance in Binomial:** Forgetting that $q < 1.0$, which requires that $\sigma^2 < \mu$ in all valid Binomial models.
- **Confusing Time Units in Poisson Rates:** Mismatching arrival intervals (e.g., using a 1-hour arrival rate $\lambda$ to calculate 15-minute probabilities without dividing $\lambda$ by 4).
- **Calculating Normal Probabilities at Single Discrete Points:** Trying to compute $P(X = 50)$ for a continuous normal distribution; for any continuous variable, the probability of an exact single mathematical point is zero ($P(X = c) = 0$). Probabilities exist only across continuous intervals.
- **Subtracting From the Wrong Side in Normal Z Tables:** Failing to notice whether a table provides cumulative area from $-\infty$, area between $0$ and $Z$, or upper tail area, leading to inverted probability figures.
- **Forgetting Continuity Correction in Normal Approximations:** Omitting the $\pm 0.5$ continuity correction factor when approximating discrete Binomial outcomes with a continuous normal curve.
- **Setting Cumulative to FALSE in Excel for Continuous Normals:** Entering `FALSE` in `=NORM.DIST(x, \mu, \sigma, FALSE)`; for continuous normal curves, this returns the height of the density curve, not a probability. Always use `TRUE` for probabilities.
