## Unit overview
Describing data using numerical measures represents the core analytical engine of quantitative business decision-making. While graphical displays provide visual patterns, numerical summary measures deliver precise mathematical values that condense extensive enterprise data into actionable metrics. This unit covers the calculation and managerial interpretation of measures of central tendency, partition values, measures of dispersion, relative variability via the coefficient of variation, skewness, kurtosis, five-number summaries, box-and-whisker outlier identification, and practical spreadsheet execution in Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Central Tendency** | A single representative central value around which a distribution of numerical observations tends to cluster. |
| **Arithmetic Mean** | The mathematical average obtained by dividing the sum of all observations by the total number of items ($ \bar{x} = \frac{\sum x}{N} $). |
| **Median ($M_d$)** | The positional midpoint of an ordered dataset that divides the distribution into two exactly equal halves (50% below, 50% above). |
| **Mode ($M_o$)** | The most frequently occurring value or the value with the highest probability density in a distribution. |
| **Standard Deviation ($\sigma$ or $s$)** | The positive square root of the arithmetic mean of squared deviations from the arithmetic mean, measuring absolute dispersion. |
| **Coefficient of Variation (CV)** | A relative measure of dispersion expressed as a percentage ($ \text{CV} = \frac{\sigma}{\bar{x}} \times 100\% $) used to compare risk or consistency between datasets with different units or scales. |
| **Skewness** | The degree of asymmetry or departure from symmetry in a frequency distribution. |
| **Kurtosis** | The degree of peakedness or flatness of a unimodal frequency distribution relative to a standard normal distribution. |
| **Interquartile Range (IQR)** | The difference between the third quartile and the first quartile ($ \text{IQR} = Q_3 - Q_1 $), encompassing the central 50% of observations. |

## Central Tendency and Arithmetic Mean

Measures of central tendency provide a single summary value that represents the central location of an entire quantitative distribution. Among all averages, the arithmetic mean is the most widely utilized due to its mathematical tractability and algebraic properties.

**1. Mathematical Calculation of the Arithmetic Mean**  
- **Individual Data Series:**  
  $$\bar{x} = \frac{\sum x_i}{N}$$
- **Discrete and Grouped Continuous Series:**  
  $$\bar{x} = \frac{\sum f_i m_i}{N}$$
  Where $m_i = \frac{L_i + U_i}{2}$ represents the class mid-point, $f_i$ is class frequency, and $N = \sum f_i$.

**2. Key Mathematical Properties of the Arithmetic Mean**  
- **Algebraic Sum of Deviations is Zero:** The sum of deviations of all observations taken from their arithmetic mean is always zero:
  $$\sum (x_i - \bar{x}) = 0$$
- **Minimal Squared Deviations:** The sum of squared deviations from the mean is smaller than from any other arbitrary constant $A$:
  $$\sum (x_i - \bar{x})^2 < \sum (x_i - A)^2 \quad (\text{for all } A \neq \bar{x})$$
- **Combined Mean Property:** If two groups of sizes $N_1$ and $N_2$ have respective means $\bar{x}_1$ and $\bar{x}_2$, their combined mean ($\bar{x}_{12}$) is:
  $$\bar{x}_{12} = \frac{N_1 \bar{x}_1 + N_2 \bar{x}_2}{N_1 + N_2}$$

> **Example:**  
> A retail bank branch in Thamel has 12 junior tellers earning an average monthly salary of NPR 30,000 and 8 senior loan officers earning an average monthly salary of NPR 45,000.  
> The combined mean monthly salary across all 20 branch employees is:  
> $$\bar{x}_{12} = \frac{12(30,000) + 8(45,000)}{12 + 8} = \frac{360,000 + 360,000}{20} = \frac{720,000}{20} = \text{NPR } 36,000$$

**3. Limitations of the Arithmetic Mean**  
The major limitation of the arithmetic mean is its extreme sensitivity to outliers (abnormally large or small extreme values). A single multi-millionaire living in an ordinary village artificially inflates the mean household income, presenting a misleading picture of general economic well-being.

## Median and Positional Averages

The median is a positional average that depends strictly on the rank order of observations rather than their algebraic magnitudes. It represents the 50th percentile, dividing the distribution into two equal parts such that half the values are less than or equal to the median and half are greater.

**1. Calculation of the Median**  
- **Individual Series:** Arrange observations in ascending order.  
  $$\text{Position of Median} = \left(\frac{N + 1}{2}\right)\text{th item}$$
- **Continuous Grouped Series:**  
  First find the median class containing the $\left(\frac{N}{2}\right)\text{th}$ cumulative observation. Then apply the linear interpolation formula:
  $$M_d = L + \frac{\frac{N}{2} - cf_0}{f_m} \times h$$
  Where:
  - $L$: Lower class boundary of the median class.
  - $N$: Total frequency ($\sum f$).
  - $cf_0$: Cumulative frequency of the class immediately preceding the median class.
  - $f_m$: Simple frequency of the median class.
  - $h$: Class interval width of the median class.

**2. Managerial Superiority in Skewed Distributions**  
Because the median is entirely unaffected by extreme outlier values, it is the preferred measure of central tendency for highly skewed business variables such as executive compensation, customer transaction sizes, household net worth, and product delivery lead times.

> **Key point:**  
> If an executive earning NPR 5,000,000/month joins a firm of 9 workers earning NPR 25,000/month, the mean salary jumps from NPR 25,000 to NPR 522,500. However, the median remains exactly NPR 25,000, accurately reflecting the typical worker's compensation.

## Mode and Most Frequent Values

The mode ($M_o$) is the value that occurs with greatest frequency in a dataset, representing the point of maximum probability density.

**1. Calculation of the Mode in Grouped Distributions**  
For continuous grouped data, the modal class is the class with the highest frequency ($f_1$). The mode is computed using:
$$M_o = L + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h$$
Where:
- $L$: Lower class boundary of the modal class.
- $f_1$: Frequency of the modal class.
- $f_0$: Frequency of the preceding class.
- $f_2$: Frequency of the succeeding class.
- $h$: Class width.

**2. Business Applications of the Mode**  
The mode is the only measure of central tendency applicable to non-numerical categorical variables. Retail shoe manufacturers, garment merchandisers, and FMCG packaging plants base inventory and production decisions directly on the modal size—the shoe size or shirt collar measurement purchased most frequently by consumers.

> **Warning:**  
> A dataset may be bimodal (having two distinct peaks, such as salary distributions in firms with sharp splits between factory workers and executive managers) or multimodal. In such cases, the arithmetic mean or median should supplement the mode.

## Partition Values (Quartiles, Deciles, and Percentiles)

Partition values are positional measures that divide a sorted frequency distribution into a specified number of equal parts.

**1. Quartiles ($Q_1, Q_2, Q_3$)**  
Quartiles divide an ordered distribution into four equal quarters (each containing 25% of observations):
- **First Quartile ($Q_1$ / Lower Quartile):** 25% of observations fall below $Q_1$, and 75% fall above. Located at $\frac{N}{4}$.
  $$Q_1 = L + \frac{\frac{N}{4} - cf_0}{f_1} \times h$$
- **Second Quartile ($Q_2$):** Equals the Median ($M_d$), located at $\frac{2N}{4} = \frac{N}{2}$.
- **Third Quartile ($Q_3$ / Upper Quartile):** 75% of observations fall below $Q_3$, and 25% fall above. Located at $\frac{3N}{4}$.
  $$Q_3 = L + \frac{\frac{3N}{4} - cf_0}{f_3} \times h$$

**2. Deciles ($D_1$ to $D_9$) and Percentiles ($P_1$ to $P_{99}$)**  
- **Deciles:** Divide data into 10 equal parts; $D_k$ corresponds to position $\frac{k \cdot N}{10}$.
- **Percentiles:** Divide data into 100 equal parts; $P_k$ corresponds to position $\frac{k \cdot N}{100}$.

> **Example:**  
> In commercial banking credit scoring, the 90th percentile ($P_{90}$) is often established as the benchmark threshold for pre-approved premium corporate credit cards. If $P_{90} = \text{NPR } 150,000$ monthly deposit turnover, only the top 10% of account holders qualify.

## Measures of Dispersion and Variation

A measure of central tendency alone cannot provide a complete description of data. Two investment portfolios may share an identical expected mean annual return of 12%, yet one portfolio fluctuates between 10% and 14% (low risk), while the other swings between -25% and +49% (high risk). Measures of dispersion quantify the extent to which individual observations scatter, disperse, or deviate away from the central value.

**1. Absolute Measures of Dispersion**  
- **Range:** Difference between extreme values ($\text{Range} = X_{\max} - X_{\min}$). Highly sensitive to extreme outliers.
- **Quartile Deviation (Semi-Interquartile Range):**  
  $$\text{QD} = \frac{Q_3 - Q_1}{2}$$
- **Variance ($\sigma^2$ or $s^2$):** The average of the squared deviations from the mean:
  $$\sigma^2 = \frac{\sum f_i (m_i - \bar{x})^2}{N} = \frac{\sum f_i m_i^2}{N} - (\bar{x})^2$$
- **Standard Deviation ($\sigma$):** The positive square root of variance, expressed in the identical physical units as the original data:
  $$\sigma = \sqrt{\frac{\sum f_i m_i^2}{N} - (\bar{x})^2}$$

**2. Relative Measure: Coefficient of Variation (CV)**  
Because standard deviation is an absolute number tied to specific measurement units (e.g., NPR, kilograms, hours), it cannot be used directly to compare variability between two series measured in different units or having widely different means.

> **Formula:**  
> Karl Pearson's **Coefficient of Variation (CV)** normalizes dispersion relative to the mean:
> $$\text{CV} = \frac{\sigma}{\bar{x}} \times 100\%$$
> - **Higher CV:** Greater relative variability, higher dispersion, lower stability, and higher investment risk.
> - **Lower CV:** Greater consistency, higher stability, higher uniformity, and lower risk.

| Symbol | Mathematical Parameter | Strategic Meaning in Risk & Quality Control |
| :--- | :--- | :--- |
| $\bar{x}$ | Arithmetic Mean | Expected average performance or return |
| $\sigma$ | Standard Deviation | Absolute volatility or dispersion around mean |
| $\sigma^2$ | Variance | Total mean squared error dispersion |
| $\text{CV}$ | Coefficient of Variation | Relative risk-to-return or consistency metric |
| $\text{IQR}$ | Interquartile Range | Spread of central 50% non-outlier data |
| $\text{QD}$ | Quartile Deviation | Semi-interquartile measure of dispersion |

**Comprehensive Numerical Example: Evaluating Investment Consistency**  
A financial investment committee evaluates two mutual fund portfolios in Nepal over a 50-month tracking period. The monthly returns (in percentage) are summarized below:
- **Portfolio A:** $\bar{x}_A = 14.5\%$, $\sigma_A = 2.9\%$
- **Portfolio B:** $\bar{x}_B = 18.0\%$, $\sigma_B = 5.4\%$

*Step 1: Compute the Coefficient of Variation for Both Portfolios*  
$$\text{CV}_A = \frac{\sigma_A}{\bar{x}_A} \times 100\% = \frac{2.9}{14.5} \times 100\% = 20.0\%$$
$$\text{CV}_B = \frac{\sigma_B}{\bar{x}_B} \times 100\% = \frac{5.4}{18.0} \times 100\% = 30.0\%$$

*Step 2: Managerial Decision Interpretation*  
- **Return Comparison:** Portfolio B provides a higher average return ($\bar{x}_B = 18.0\% > \bar{x}_A = 14.5\%$).
- **Risk / Consistency Comparison:** Portfolio A has a significantly lower relative dispersion ($\text{CV}_A = 20.0\% < \text{CV}_B = 30.0\%$).
- **Conclusion:** Portfolio A is more consistent, stable, and less risky. Risk-averse institutional investors (such as pension funds) prefer Portfolio A, whereas risk-tolerant growth funds may select Portfolio B.

## Skewness and Asymmetry Analysis

Skewness refers to the lack of symmetry in a distribution. In a perfectly symmetrical distribution, values balance evenly on both sides of the center, and the Mean, Median, and Mode coincide at the identical coordinate.

![Comparative Asymmetry and Skewness Curves](/notes-media/tu-business-statistics/unit-02/fig-01-skewness-curves.svg)

**1. Structural Types of Skewness**  
- **Symmetrical Distribution ($S_k = 0$):**  
  - Curve is bell-shaped and balanced.
  - $\text{Mean} = \text{Median} = \text{Mode}$.
  - $Q_3 - M_d = M_d - Q_1$ (quartiles are equidistant from the median).
- **Positively Skewed Distribution ($S_k > 0$ / Right-Tailed):**  
  - The right tail is elongated toward higher values.
  - $\text{Mode} < \text{Median} < \text{Mean}$.
  - $Q_3 - M_d > M_d - Q_1$.
  - Common in personal wealth, corporate revenue, and executive compensation data.
- **Negatively Skewed Distribution ($S_k < 0$ / Left-Tailed):**  
  - The left tail is elongated toward lower values.
  - $\text{Mean} < \text{Median} < \text{Mode}$.
  - $Q_3 - M_d < M_d - Q_1$.
  - Common in human life expectancy, retirement age, and manufacturing quality test scores.

**2. Mathematical Measures of Skewness**  
- **Karl Pearson's Coefficient of Skewness ($S_k$):**  
  $$S_k = \frac{\bar{x} - M_o}{\sigma}$$
  When the mode is ill-defined or multimodal, apply the empirical relationship ($\text{Mode} \approx 3 M_d - 2 \bar{x}$):
  $$S_k = \frac{3(\bar{x} - M_d)}{\sigma}$$
  Karl Pearson's $S_k$ generally varies within $[-3, +3]$.
- **Bowley's Quartile Coefficient of Skewness ($S_{kB}$):**  
  Based entirely on partition quartiles:
  $$S_{kB} = \frac{(Q_3 - M_d) - (M_d - Q_1)}{(Q_3 - M_d) + (M_d - Q_1)} = \frac{Q_3 + Q_1 - 2M_d}{Q_3 - Q_1}$$
  Bowley's coefficient is constrained strictly within $[-1, +1]$.

## Kurtosis and Peakedness of Distributions

Kurtosis measures the degree of peakedness or sharpness of the unimodal curve of a distribution and the heaviness of its tails relative to a normal distribution.

**1. The Three Classifications of Kurtosis**  
- **Mesokurtic ($\beta_2 = 3$ or $\gamma_2 = 0$):** Standard bell-shaped curve matching the theoretical normal distribution.
- **Leptokurtic ($\beta_2 > 3$ or $\gamma_2 > 0$):** A distribution with a sharper, more slender central peak and fatter, heavier tails. Indicates higher probability of extreme outlier events ("fat-tail risk" in financial market crashes).
- **Platykurtic ($\beta_2 < 3$ or $\gamma_2 < 0$):** A broader, flatter curve with light tails and widely dispersed observations around the center.

**2. Mathematical Formulas for Kurtosis**  
Based on the fourth central moment ($\mu_4$) and second central moment ($\mu_2 = \sigma^2$):
$$\beta_2 = \frac{\mu_4}{\mu_2^2} = \frac{\mu_4}{\sigma^4}$$
$$\gamma_2 = \beta_2 - 3 \quad (\text{Excess Kurtosis})$$

> **Mnemonic:**  
> Remember the **L-M-P** peakedness scale:  
> - **L**eptokurtic = **L**eaping tall peak ($\beta_2 > 3$).  
> - **M**esokurtic = **M**iddle normal peak ($\beta_2 = 3$).  
> - **P**latykurtic = **P**lateau flat peak ($\beta_2 < 3$).

## Five-Number Summary

The five-number summary is an exploratory data framework that provides a concise, non-parametric overview of the center, spread, and shape of a distribution using five order statistics:

1. **Minimum Value ($X_{\min}$):** The lowest recorded observation in the dataset.
2. **First Quartile ($Q_1$):** The 25th percentile value below which one-quarter of data lies.
3. **Median ($M_d$ / $Q_2$):** The central 50th percentile dividing the dataset in half.
4. **Third Quartile ($Q_3$):** The 75th percentile value below which three-quarters of data lies.
5. **Maximum Value ($X_{\max}$):** The highest recorded observation in the dataset.

**Managerial Utility:**  
Because the five-number summary relies exclusively on order statistics, it is robust against outliers and provides the exact numerical coordinates needed to construct a box-and-whisker plot.

## Box-and-Whisker Plots

A box-and-whisker plot (or box plot) is a standardized graphical display that visually charts the five-number summary along a single axis, revealing skewness and flagging potential outliers.

![Box-and-Whisker Plot and Outlier Fences](/notes-media/tu-business-statistics/unit-02/fig-02-box-and-whisker.svg)

**1. Structural Anatomy of a Box Plot**  
- **Central Box:** Extends from the first quartile ($Q_1$) to the third quartile ($Q_3$). The horizontal length of this box represents the **Interquartile Range** ($\text{IQR} = Q_3 - Q_1$), containing the central 50% of observations.
- **Median Line:** A vertical line drawn through the interior of the box at coordinate $M_d$. If the median line sits closer to $Q_1$, the distribution is positively skewed; if closer to $Q_3$, it is negatively skewed.
- **Whiskers:** Horizontal lines extending outward from $Q_1$ and $Q_3$ to the most extreme observations that fall within the calculated statistical fences.
- **Outlier Fences:**  
  $$\text{Lower Inner Fence} = Q_1 - 1.5 \times \text{IQR}$$
  $$\text{Upper Inner Fence} = Q_3 + 1.5 \times \text{IQR}$$
  Observations falling outside these fences are plotted as individual isolated dots or asterisks, representing statistical outliers that warrant managerial investigation.

> **Example:**  
> A regional sales manager evaluates daily transaction receipts across 50 branches. With $Q_1 = 35$, $M_d = 48$, and $Q_3 = 68$ (in thousands NPR):  
> - $\text{IQR} = 68 - 35 = 33$  
> - $\text{Upper Fence} = 68 + 1.5(33) = 68 + 49.5 = 117.5$  
> - $\text{Lower Fence} = 35 - 1.5(33) = 35 - 49.5 = -14.5$  
> A transaction of NPR 125,000 exceeds the upper fence of 117.5 and is flagged as an outlier for fraud audit.

## Statistical Analysis in Excel

Microsoft Excel provides a comprehensive suite of statistical functions for computing numerical measures and generating exploratory graphics.

**1. Essential Statistical Functions in Excel**  
- **`=AVERAGE(range)`**: Calculates the arithmetic mean ($\bar{x}$).
- **`=MEDIAN(range)`**: Computes the exact median ($M_d$).
- **`=MODE.SNGL(range)`** / **`=MODE.MULT(range)`**: Computes the unimodal or multimodal values.
- **`=QUARTILE.INC(range, quart)`**: Calculates quartiles (where `quart` = 1 for $Q_1$, 2 for $Q_2$, 3 for $Q_3$).
- **`=STDEV.S(range)`** / **`=STDEV.P(range)`**: Calculates sample standard deviation ($s$) or population standard deviation ($\sigma$).
- **`=VAR.S(range)`** / **`=VAR.P(range)`**: Computes sample or population variance.
- **`=SKEW(range)`**: Calculates the sample coefficient of skewness.
- **`=KURT(range)`**: Computes excess kurtosis ($\gamma_2 = \beta_2 - 3$).

**2. Automated Generation of Box Plots in Excel**  
In modern Excel (2016 and Microsoft 365):
1. Select the raw numerical data column.
2. Navigate to the `Insert` tab on the ribbon.
3. In the Charts section, click `Insert Statistic Chart` and select **Box and Whisker**.
4. Right-click the generated chart series, select `Format Data Series`, and configure options:
   - Check `Show inner points` to display data points.
   - Check `Show outlier points` to render observations exceeding $1.5 \times \text{IQR}$ as isolated markers.
   - Select `Inclusive quartile calculation` to align with standard business education conventions.

## Beyond the Syllabus

Modern enterprise analytics extends traditional descriptive statistics through computational data science:

- **Robust Statistics & Winsorization:** Trimming or capping extreme values at the 5th and 95th percentiles (Winsorized mean) to prevent distortion in automated algorithmic trading algorithms.
- **Bootstrapping and Resampling:** Generating empirical confidence intervals for the median and variance by repeatedly sampling with replacement from empirical datasets using Python or R.
- **Gini Coefficient & Lorenz Curves:** Measuring systemic income inequality and market concentration ratios in corporate wealth studies.
- **Pandas `.describe()` Integration:** In modern business intelligence, data teams execute a single command in Python (`df.describe()`) to compute counts, mean, standard deviation, and five-number summaries across millions of database rows simultaneously.

## Quick Revision Box

- Arithmetic Mean: $\bar{x} = \frac{\sum fx}{N}$; sensitive to extreme values; sum of deviations $\sum (x - \bar{x}) = 0$.
- Combined Mean: $\bar{x}_{12} = \frac{N_1 \bar{x}_1 + N_2 \bar{x}_2}{N_1 + N_2}$.
- Median: $M_d = L + \frac{\frac{N}{2} - cf_0}{f_m} \times h$; resistant to outliers; preferred for skewed income distributions.
- Mode: $M_o = L + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h$; represents the most frequent item; crucial for inventory sizing.
- Standard Deviation: $\sigma = \sqrt{\frac{\sum fm^2}{N} - (\bar{x})^2}$; absolute dispersion in original units.
- Coefficient of Variation: $\text{CV} = \frac{\sigma}{\bar{x}} \times 100\%$; lower CV denotes higher consistency and lower risk.
- Skewness: Karl Pearson's $S_k = \frac{\bar{x} - M_o}{\sigma}$; Bowley's $S_{kB} = \frac{Q_3 + Q_1 - 2M_d}{Q_3 - Q_1}$.
- Symmetrical ($S_k = 0$): $\text{Mean} = \text{Median} = \text{Mode}$; Positive skew ($S_k > 0$): $\text{Mode} < \text{Median} < \text{Mean}$; Negative skew ($S_k < 0$): $\text{Mean} < \text{Median} < \text{Mode}$.
- Kurtosis: $\beta_2 = \frac{\mu_4}{\sigma^4}$; Mesokurtic ($\beta_2 = 3$), Leptokurtic ($\beta_2 > 3$, fat tails), Platykurtic ($\beta_2 < 3$, flat).
- Box Plot: Box spans $Q_1$ to $Q_3$ ($\text{IQR}$); whiskers reach non-outlier limits; outliers lie beyond $Q \pm 1.5 \times \text{IQR}$.

## Exam-Style Questions

### Short questions
1. State the algebraic property regarding the sum of deviations of all observations taken from their arithmetic mean.
2. Why is the median considered superior to the arithmetic mean when analyzing household income distributions?
3. Define the Coefficient of Variation (CV) and explain what a lower CV value signifies to an investor.
4. What is the empirical relationship between Mean, Median, and Mode in a moderately skewed distribution?
5. State the positional formulas for the first quartile ($Q_1$) and third quartile ($Q_3$) in a continuous grouped series.
6. Differentiate between leptokurtic and platykurtic distributions in terms of the kurtosis coefficient ($\beta_2$).
7. List the five order statistics that constitute the Five-Number Summary.
8. How are the upper and lower outlier fences calculated in a box-and-whisker plot?

### 5-mark questions
1. Compare the mathematical characteristics, managerial advantages, and limitations of the Arithmetic Mean, Median, and Mode.
2. A sales department has two sales teams. Team 1 has 15 representatives with a mean monthly sales volume of NPR 120,000 and standard deviation of NPR 18,000. Team 2 has 25 representatives with a mean monthly sales volume of NPR 150,000 and standard deviation of NPR 30,000. Calculate the combined mean sales volume and determine which team is more consistent in sales performance.
3. Explain Karl Pearson's and Bowley's coefficients of skewness. What are their respective mathematical boundaries, and when is Bowley's formula preferred?
4. What is a Box-and-Whisker plot? Detail its construction procedure, explain how it visualizes the five-number summary, and describe how it detects statistical outliers.
5. In a factory, the mean wage of 100 workers was calculated as NPR 35,000 with a standard deviation of NPR 5,000. Later, it was discovered that two wages were misread as 28,000 and 42,000 instead of the correct figures 32,000 and 38,000. Calculate the correct mean and correct standard deviation.

### 10-mark questions
1. The following table shows the distribution of weekly branch profits (in thousands of NPR) across 50 commercial banking branches:

| Weekly Profit (NPR '000) | Number of Branches ($f$) |
| :---: | :---: |
| 20 – 30 | 5 |
| 30 – 40 | 15 |
| 40 – 50 | 20 |
| 50 – 60 | 8 |
| 60 – 70 | 2 |

Calculate:  
a) The Arithmetic Mean ($\bar{x}$).  
b) The Standard Deviation ($\sigma$) and Coefficient of Variation (CV).  
c) The Median ($M_d$) and Mode ($M_o$).  
d) Karl Pearson's Coefficient of Skewness ($S_k$) and interpret the shape of the profit distribution.
2. Define dispersion and explain the critical distinction between absolute and relative measures of dispersion. Using illustrative data, evaluate why the standard deviation and coefficient of variation are universally adopted in financial portfolio risk management, and explain how kurtosis and "fat-tail risk" impact capital adequacy modeling.
3. Explain how statistical measures of central tendency, dispersion, and five-number summaries are computed and automated in Microsoft Excel. Detail the specific syntax for `=AVERAGE`, `=MEDIAN`, `=STDEV.S`, and `=QUARTILE.INC`, and explain step by step how to construct an executive Box-and-Whisker chart with outlier flagging.

## Model Answers

1. **Short Answer (2 Marks): Explain why the median is preferred over the mean for income distributions.**  
The arithmetic mean is highly sensitive to extreme outliers, meaning a few extraordinarily high incomes artificially inflate the average, presenting a distorted impression of living standards. The median depends strictly on rank position, dividing the population into two equal halves; it remains entirely unaffected by extreme wealth, thereby providing a more accurate reflection of typical household earnings.

2. **Short Answer (2 Marks): State the outlier fence formulas in a Box-and-Whisker plot.**  
In a standard box-and-whisker plot, outliers are identified using the Interquartile Range ($\text{IQR} = Q_3 - Q_1$):
- $\text{Lower Fence} = Q_1 - 1.5 \times \text{IQR}$
- $\text{Upper Fence} = Q_3 + 1.5 \times \text{IQR}$  
Any observation falling outside these boundaries is designated as a statistical outlier.

3. **5-Mark Answer: Combined Mean and Sales Consistency Comparison.**  
Given:
- Team 1: $N_1 = 15$, $\bar{x}_1 = 120,000$, $\sigma_1 = 18,000$
- Team 2: $N_2 = 25$, $\bar{x}_2 = 150,000$, $\sigma_2 = 30,000$

*Step 1: Calculate the Combined Mean ($\bar{x}_{12}$)*  
$$\bar{x}_{12} = \frac{N_1 \bar{x}_1 + N_2 \bar{x}_2}{N_1 + N_2} = \frac{15(120,000) + 25(150,000)}{15 + 25} = \frac{1,800,000 + 3,750,000}{40} = \frac{5,550,000}{40} = \text{NPR } 138,750$$

*Step 2: Calculate the Coefficient of Variation for Both Teams*  
$$\text{CV}_1 = \frac{\sigma_1}{\bar{x}_1} \times 100\% = \frac{18,000}{120,000} \times 100\% = 15.0\%$$
$$\text{CV}_2 = \frac{\sigma_2}{\bar{x}_2} \times 100\% = \frac{30,000}{150,000} \times 100\% = 20.0\%$$

*Step 3: Conclusion on Consistency*  
Team 1 has a lower Coefficient of Variation ($\text{CV}_1 = 15.0\% < \text{CV}_2 = 20.0\%$). Therefore, Team 1 exhibits greater consistency, stability, and uniformity in sales performance than Team 2.

4. **10-Mark Answer: Comprehensive Statistical Analysis of Branch Weekly Profits.**  
We construct the continuous calculation table for the 50 commercial bank branches:

| Profit Class (NPR '000) | Mid-point ($m$) | Frequency ($f$) | $f \cdot m$ | $f \cdot m^2$ | Cumulative Freq ($cf$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 20 – 30 | 25 | 5 | 125 | 3,125 | 5 |
| 30 – 40 | 35 | 15 | 525 | 18,375 | 20 |
| 40 – 50 | 45 | 20 | 900 | 40,500 | 40 |
| 50 – 60 | 55 | 8 | 440 | 24,200 | 48 |
| 60 – 70 | 65 | 2 | 130 | 8,450 | 50 |
| **Total** | — | **$N = 50$** | **2,120** | **94,650** | — |

**a) Calculation of Arithmetic Mean ($\bar{x}$):**  
$$\bar{x} = \frac{\sum f \cdot m}{N} = \frac{2,120}{50} = 42.4 \text{ thousand NPR (NPR 42,400)}$$

**b) Calculation of Standard Deviation ($\sigma$) and Coefficient of Variation (CV):**  
$$\sigma^2 = \frac{\sum f \cdot m^2}{N} - (\bar{x})^2 = \frac{94,650}{50} - (42.4)^2 = 1,893.00 - 1,797.76 = 95.24$$
$$\sigma = \sqrt{95.24} = 9.7591 \text{ thousand NPR (NPR 9,759.10)}$$
$$\text{CV} = \frac{\sigma}{\bar{x}} \times 100\% = \frac{9.7591}{42.4} \times 100\% = 23.02\%$$

**c) Calculation of Median ($M_d$) and Mode ($M_o$):**  
- **Median:** Median position $= \frac{N}{2} = \frac{50}{2} = 25$th item, which lies in the class **40 – 50** ($L=40, cf_0=20, f_m=20, h=10$).  
  $$M_d = L + \frac{\frac{N}{2} - cf_0}{f_m} \times h = 40 + \frac{25 - 20}{20} \times 10 = 40 + \frac{5}{20} \times 10 = 40 + 2.5 = 42.5 \text{ thousand NPR (NPR 42,500)}$$
- **Mode:** Modal class is **40 – 50** ($f_1 = 20, f_0 = 15, f_2 = 8, L=40, h=10$).  
  $$M_o = L + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h = 40 + \frac{20 - 15}{2(20) - 15 - 8} \times 10 = 40 + \frac{5}{17} \times 10 = 40 + 2.941 = 42.94 \text{ thousand NPR (NPR 42,941)}$$

**d) Karl Pearson's Coefficient of Skewness ($S_k$) and Interpretation:**  
$$S_k = \frac{\bar{x} - M_o}{\sigma} = \frac{42.4 - 42.941}{9.7591} = \frac{-0.541}{9.7591} = -0.0554$$
Alternatively, using the median formula:
$$S_k = \frac{3(\bar{x} - M_d)}{\sigma} = \frac{3(42.4 - 42.5)}{9.7591} = \frac{-0.3}{9.7591} = -0.0307$$
**Interpretation:** The coefficient of skewness is slightly negative ($S_k \approx -0.055$), indicating that the weekly profit distribution is nearly symmetrical with a very mild negative (left-tailed) skewness where $\bar{x} < M_d < M_o$.

## Common Mistakes to Avoid

- **Using Mean for Severely Skewed Data:** Applying the arithmetic mean to highly skewed variables like executive bonuses or corporate wealth, where the median provides a far more representative figure.
- **Comparing Standard Deviations Directly Across Different Units:** Comparing standard deviations between groups with different measurement units or widely differing means instead of computing the dimensionless Coefficient of Variation (CV).
- **Miscalculating the Modal Class:** Selecting the modal class based on mid-point rather than identifying the class with the highest frequency ($f_1$).
- **Confusing Sample vs. Population Dispersion Formulas:** Using $N$ instead of $n-1$ in the denominator when calculating sample variance and sample standard deviation from sample survey data.
- **Misapplying Bowley's Skewness Formula:** Inverting the numerator signs in Bowley's coefficient; the correct formula is $\frac{Q_3 + Q_1 - 2M_d}{Q_3 - Q_1}$, which must always stay between $-1$ and $+1$.
- **Ignoring Outlier Fences in Box Plots:** Drawing whiskers all the way to extreme outlier observations instead of capping whiskers at the inner fences ($Q \pm 1.5 \times \text{IQR}$) and plotting outliers as separate points.
- **Forgetting that $\sum (x - \bar{x}) = 0$:** Overlooking the foundational algebraic rule that the sum of deviations around the arithmetic mean must always cancel to zero.
- **Misinterpreting Kurtosis Values in Excel:** Forgetting that Microsoft Excel's `=KURT()` function computes *excess kurtosis* ($\gamma_2 = \beta_2 - 3$), where a value of 0 corresponds to a normal distribution, rather than the raw Pearson moment ($\beta_2 = 3$).
