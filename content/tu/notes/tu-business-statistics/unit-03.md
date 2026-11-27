## Unit overview
Simple linear correlation analysis investigates the strength, direction, and statistical significance of the mutual relationship between two quantitative business variables. This unit equips students with the visual and algebraic tools necessary to identify linear dependencies across commercial, financial, and marketing domains. Students will master the exploratory interpretation of bivariate scatter plots, the algebraic calculation of Karl Pearson's product-moment correlation coefficient, the partitioning of variance via the coefficient of determination ($r^2$), significance testing using probable error ($\text{PE}$), non-parametric ordinal analysis through Spearman's rank correlation coefficient ($\rho$), and spreadsheet modeling using Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Bivariate Data** | Statistical data consisting of simultaneous measurements on two distinct variables collected from the same individual or observation unit. |
| **Correlation** | A statistical technique used to measure and describe the degree of linear association and direction of co-variation between two variables. |
| **Scatter Plot** | A Cartesian graph where paired bivariate observations $(x_i, y_i)$ are plotted as individual points to reveal relationship patterns visually. |
| **Karl Pearson's Coefficient ($r$)** | A parametric measure of the linear association between two continuous variables, ranging strictly from $-1.0$ to $+1.0$. |
| **Spurious (Nonsense) Correlation** | A statistical association between two variables that arises purely by chance or due to the influence of an unobserved confounding variable. |
| **Coefficient of Determination ($r^2$)** | The square of the correlation coefficient, representing the proportion of total variation in the dependent variable explained by the independent variable. |
| **Probable Error ($\text{PE}$)** | A statistical metric based on the standard error of $r$ utilized to test whether an observed sample correlation is statistically significant or attributable to chance. |
| **Spearman's Rank Correlation ($\rho$)** | A non-parametric correlation metric calculated on the ranks of observations, ideal for qualitative attributes or monotonic non-linear relationships. |

## Scatter Plots and Visual Correlation

Before performing algebraic calculations, an empirical investigation must begin with visual inspection of the bivariate data using a scatter plot (or scatter diagram). A scatter plot displays paired numerical coordinates $(x_i, y_i)$ on a two-dimensional Cartesian plane, with the explanatory variable ($X$) plotted on the horizontal axis and the response variable ($Y$) on the vertical axis.

![Typologies of Linear and Non-Linear Correlation in Scatter Plots](/notes-media/tu-business-statistics/unit-03/fig-01-correlation-scatter-types.svg)

**1. Typologies of Bivariate Relationships**  
- **Perfect Positive Linear Correlation ($r = +1.0$):** All plotted points lie exactly on an upward-sloping straight line from lower-left to upper-right. An increase in $X$ produces a strictly proportional increase in $Y$.
- **Strong Positive Linear Correlation ($0.7 \le r < 1.0$):** Plotted points cluster tightly around an upward-sloping linear trend band.  
  *Business Example:* Monthly digital advertising expenditure versus retail branch sales revenue.
- **Moderate / Weak Positive Correlation ($0 < r < 0.7$):** Points exhibit an upward general drift but with considerable dispersion around the trend line.
- **Perfect Negative Linear Correlation ($r = -1.0$):** All plotted points lie exactly on a downward-sloping straight line from upper-left to lower-right. An increase in $X$ produces a strictly proportional decrease in $Y$.
- **Strong Negative Linear Correlation ($-1.0 < r \le -0.7$):** Points cluster tightly around a downward-sloping linear trend band.  
  *Business Example:* Unit retail selling price versus monthly unit sales quantity (Law of Demand).
- **Zero / No Correlation ($r \approx 0.0$):** Points are dispersed randomly across the Cartesian space in a circular or shapeless cloud, indicating no linear dependency.  
  *Business Example:* Employee shoe size versus monthly banking branch deposit mobilization.
- **Curvilinear (Non-Linear) Association ($r \approx 0.0$ despite strong relationship):** Points follow a pronounced geometric curve (such as an inverted U-shaped parabola or cubic wave). Because Pearson's $r$ evaluates exclusively *linear* patterns, it registers near zero, masking the strong non-linear connection.  
  *Business Example:* Employee workplace stress levels versus job productivity (the Yerkes-Dodson curve).

> **Key point:**  
> A scatter plot provides two vital analytical protections: it alerts the analyst to the presence of disruptive bivariate outliers, and it reveals non-linear curves that would make linear correlation formulas mathematically misleading.

## Karl Pearson's Correlation Coefficient

Karl Pearson's coefficient of correlation (also termed the *product-moment correlation coefficient*, denoted by $r$) is the standard parametric measure of the linear relationship between two continuous variables.

**1. Mathematical Definition and Computational Formulas**  
Covariance ($\text{Cov}(X, Y)$) measures the joint variability of two variables:
$$\text{Cov}(X, Y) = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{N}$$
Pearson's $r$ normalizes covariance by dividing it by the product of the individual standard deviations ($\sigma_x \cdot \sigma_y$):
$$r = \frac{\text{Cov}(X, Y)}{\sigma_x \cdot \sigma_y} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \cdot \sum (y_i - \bar{y})^2}}$$

For computational efficiency with raw transactional data without calculating intermediate deviations, analysts apply the **Direct Raw Data Formula**:
$$r = \frac{N \sum xy - (\sum x)(\sum y)}{\sqrt{\left[N \sum x^2 - (\sum x)^2\right] \left[N \sum y^2 - (\sum y)^2\right]}}$$

| Symbol | Mathematical Parameter | Strategic Meaning in Bivariate Analysis |
| :--- | :--- | :--- |
| $N$ | Number of paired observations | Sample size of bivariate data points |
| $\sum x$, $\sum y$ | Sums of variables $X$ and $Y$ | Aggregate totals of both business indicators |
| $\sum x^2$, $\sum y^2$ | Sums of squared values | Dispersion anchors for individual variables |
| $\sum xy$ | Sum of cross-products | Joint directional co-variation sum |
| $r$ | Pearson correlation coefficient | Normalized metric of linear dependency ($-1 \le r \le +1$) |
| $r^2$ | Coefficient of Determination | Proportion of shared explained variation |
| $\text{PE}(r)$ | Probable Error of $r$ | Statistical significance decision threshold |

**2. Foundational Mathematical Properties of $r$**  
- **Symmetrical Bounded Range:** The value of $r$ is strictly bounded between negative one and positive one:
  $$-1.0 \le r \le +1.0$$
- **Symmetry of Relationship:** Pearson's coefficient is mathematically symmetrical with respect to the variables:
  $$r_{xy} = r_{yx}$$
- **Dimensionless Pure Number:** The coefficient $r$ has no physical units of measurement. Measuring sales in thousands of NPR versus millions of NPR yields the identical value of $r$.
- **Invariance Under Linear Change of Origin and Scale:** If $X$ and $Y$ are transformed into new variables $u = \frac{X - a}{h}$ and $v = \frac{Y - b}{k}$ (where $h > 0$ and $k > 0$), the correlation coefficient remains unchanged:
  $$r_{xy} = r_{uv}$$

**Comprehensive Numerical Example: Marketing Budget vs. Sales Turnover**  
A consumer goods manufacturer in Hetauda records the monthly advertising expenditure ($X$, in NPR '000) and the resulting sales turnover ($Y$, in NPR '00,000) across $N = 6$ commercial operating zones:

| Zone | Advertising ($X$) | Sales ($Y$) | $X^2$ | $Y^2$ | $X \cdot Y$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 10 | 12 | 100 | 144 | 120 |
| 2 | 15 | 18 | 225 | 324 | 270 |
| 3 | 20 | 22 | 400 | 484 | 440 |
| 4 | 25 | 28 | 625 | 784 | 700 |
| 5 | 30 | 32 | 900 | 1,024 | 960 |
| 6 | 35 | 38 | 1,225 | 1,444 | 1,330 |
| **Total** | **$\sum X = 135$** | **$\sum Y = 150$** | **$\sum X^2 = 3,475$** | **$\sum Y^2 = 4,204$** | **$\sum XY = 3,820$** |

*Step 1: Calculate Numerator of Direct Formula*  
$$\text{Numerator} = N \sum XY - (\sum X)(\sum Y) = 6(3,820) - (135)(150) = 22,920 - 20,250 = 2,670$$

*Step 2: Calculate Denominator Terms*  
$$\text{Term}_X = N \sum X^2 - (\sum X)^2 = 6(3,475) - (135)^2 = 20,850 - 18,225 = 2,625$$
$$\text{Term}_Y = N \sum Y^2 - (\sum Y)^2 = 6(4,204) - (150)^2 = 25,224 - 22,500 = 2,724$$
$$\text{Denominator} = \sqrt{\text{Term}_X \times \text{Term}_Y} = \sqrt{2,625 \times 2,724} = \sqrt{7,150,500} = 2,674.0419$$

*Step 3: Compute Pearson's $r$*  
$$r = \frac{2,670}{2,674.0419} = 0.9985$$
**Interpretation:** There exists an almost perfect positive linear correlation ($r \approx +0.9985$) between advertising expenditure and sales revenue across the six operating zones.

> **Warning:**  
> **Correlation Does Not Imply Causation!** A high correlation between two variables does not prove that $X$ causes $Y$. A third confounding variable (such as overall national economic growth) could be driving both, or the association could be entirely spurious (e.g., annual ice cream consumption in Nepal correlating with annual drowning incidents, both driven by hot summer weather).

## Coefficient of Determination

While Pearson's $r$ indicates the direction and relative strength of linear association, it does not represent a direct percentage ratio. An analyst cannot say that $r = 0.80$ means 80% of the relationship is understood. To interpret practical managerial impact, statisticians square the correlation coefficient to produce the **Coefficient of Determination ($r^2$)**.

![Coefficient of Determination and Probable Error](/notes-media/tu-business-statistics/unit-03/fig-02-coefficient-determination.svg)

**1. Partitioning of Bivariate Variance**  
In any regression or bivariate relationship, the total variance in the dependent variable ($Y$) is divided into two mutually exclusive parts:
$$\text{Total Variation in } Y = \text{Explained Variation (due to linear link with } X) + \text{Unexplained Variation (residuals / errors)}$$
Dividing both sides by the total variation gives:
$$1.0 = r^2 + k^2$$
Where:
- **Coefficient of Determination ($r^2$):** The proportion of total variation in $Y$ that is directly explained by the linear variation in $X$.
  $$r^2 = \frac{\text{Explained Variation}}{\text{Total Variation}}$$
- **Coefficient of Non-Determination ($k^2 = 1 - r^2$):** The proportion of total variation in $Y$ that remains unexplained by $X$, attributable to extraneous factors, market noise, or random error.
- **Coefficient of Alienation ($k$):** The square root of the unexplained proportion: $k = \sqrt{1 - r^2}$.

**2. Comparative Interpretation of $r$ vs. $r^2$**  

| Pearson $r$ | Coefficient of Determination ($r^2$) | Percentage Explained | Percentage Unexplained ($1 - r^2$) | Managerial Interpretation |
| :---: | :---: | :---: | :---: | :--- |
| **0.9985** | **0.9970** | **99.7%** | **0.3%** | Virtual total linear explanation |
| 0.9000 | 0.8100 | 81.0% | 19.0% | Very high explanatory power |
| 0.8000 | 0.6400 | 64.0% | 36.0% | Substantial linear dependency |
| 0.5000 | 0.2500 | 25.0% | 75.0% | Weak; 75% of outcome governed by other factors |
| 0.3000 | 0.0900 | 9.0% | 91.0% | Negligible practical predictive utility |

> **Example:**  
> A human resource director finds a correlation of $r = 0.50$ between employee scores on an entry aptitude test and subsequent job performance. While $r = 0.50$ appears moderate, the coefficient of determination is $r^2 = (0.50)^2 = 0.25$. This means that the aptitude test explains only **25%** of the variation in employee performance, while **75%** of performance variance depends on other factors (training, work ethic, supervision, team dynamics).

## Test of Significance Using Probable Error

Because corporate data is almost always gathered from samples rather than entire populations, an observed sample correlation ($r$) is subject to sampling fluctuations. An analyst must verify whether an observed correlation reflects a genuine population relationship or is merely a chance artifact of the specific sample drawn. In classic business statistics, this is evaluated using **Probable Error ($\text{PE}$)**.

**1. Mathematical Derivation of Probable Error**  
Probable Error is derived directly from the Standard Error ($\text{SE}$) of the correlation coefficient:
$$\text{SE}(r) = \frac{1 - r^2}{\sqrt{N}}$$
$$\text{PE}(r) = 0.67449 \times \text{SE}(r) = 0.6745 \times \frac{1 - r^2}{\sqrt{N}}$$
Where:
- $r$: Calculated sample correlation coefficient.
- $N$: Number of paired observations in the sample.
- $0.6745$: Mathematical constant corresponding to the semi-interquartile range of the standard normal distribution (50% probability bounds).

**2. Formal Decision Rules for Probable Error**  
Statisticians evaluate the statistical validity of $r$ against three decision thresholds:
- **Condition 1: Definitely Significant ($|r| > 6 \times \text{PE}(r)$):**  
  If the absolute value of $r$ is more than six times its probable error, the correlation is statistically significant. The presence of a genuine linear association in the underlying population is practically certain.
- **Condition 2: Definitely Insignificant ($|r| < \text{PE}(r)$):**  
  If the absolute value of $r$ is less than its probable error, there is no evidence of correlation; the observed sample value is likely a pure sampling fluke.
- **Condition 3: Inconclusive / Weak Evidence ($\text{PE}(r) \le |r| \le 6 \times \text{PE}(r)$):**  
  The evidence is inconclusive. The sample size is insufficient to draw firm conclusions, and a larger sample must be surveyed.

**3. Establishing Population Confidence Limits**  
The true population correlation coefficient ($\rho$) is expected to fall within the limits:
$$\text{Limits of Population Correlation} = r \pm \text{PE}(r) \quad (\text{50\% confidence bounds})$$
$$\text{Limits of Population Correlation} = r \pm 3 \cdot \text{SE}(r) \quad (\text{99.7\% confidence bounds})$$

**Numerical Verification: Advertising vs. Sales Significance Test**  
Using the values from the previous marketing example ($N = 6, r = 0.9985, r^2 = 0.9970$):
$$\text{PE}(r) = 0.6745 \times \frac{1 - 0.9970}{\sqrt{6}} = 0.6745 \times \frac{0.0030}{2.4495} = 0.6745 \times 0.001225 = 0.00083$$
$$6 \times \text{PE}(r) = 6 \times 0.00083 = 0.00498$$
*Comparison:*  
$$r = 0.9985 > 6 \times \text{PE}(r) = 0.0050$$
**Conclusion:** Because $r$ vastly exceeds six times its probable error, the correlation between advertising and sales is confirmed to be statistically significant.

> **Mnemonic:**  
> To remember the Probable Error decision thresholds, recall the **S-I-X** standard:  
> - **S**ignificant: $|r| > 6 \times \text{PE}(r)$ $\rightarrow$ Statistically verified relationship!  
> - **I**nconclusive: $\text{PE}(r) \le |r| \le 6 \times \text{PE}(r)$ $\rightarrow$ Insufficient sample size!  
> - **eX**cluded (Insignificant): $|r| < \text{PE}(r)$ $\rightarrow$ X-out, pure sampling fluke!

## Spearman's Rank Correlation

When business variables represent qualitative attributes that cannot be measured on a continuous numerical scale—such as executive leadership capability, brand aesthetic appeal, employee honesty, or customer satisfaction rankings—or when data contains severe non-linear outliers, **Spearman's Rank Correlation Coefficient ($\rho$ or $r_s$)** is utilized.

Developed by psychologist Charles Spearman, this non-parametric technique measures the degree of agreement or correspondence between two sets of ordinal rankings.

**1. Computational Formula: Non-Tied Ranks**  
When all ranks assigned by judges or derived from data are distinct (no ties):
$$\rho = 1 - \frac{6 \sum d_i^2}{N(N^2 - 1)}$$
Where:
- $\rho$: Spearman's rank correlation coefficient ($-1.0 \le \rho \le +1.0$).
- $d_i = R_{1i} - R_{2i}$: Difference between the paired ranks of observation $i$.
- $\sum d_i^2$: Sum of the squared rank differences across all items.
- $N$: Number of paired items ranked.

**2. Adjustment Formula for Tied (Repeated) Ranks**  
When two or more items share the identical score, each item is assigned the arithmetic average of the rank positions they would have occupied. To maintain mathematical validity, a correction factor is added to $\sum d^2$ for every group of tied values:
$$\text{Correction Factor} = \frac{m(m^2 - 1)}{12}$$
Where $m$ represents the number of items tied for that specific rank. The adjusted formula becomes:
$$\rho = 1 - \frac{6 \left[\sum d^2 + \sum \frac{m_j(m_j^2 - 1)}{12}\right]}{N(N^2 - 1)}$$

**Worked Example: Business Case Competition Judging**  
Two senior corporate executives judge $N = 5$ finalist teams in a BBA business plan competition in Kathmandu, assigning the following ranks:

| Business Plan Team | Judge 1 Rank ($R_1$) | Judge 2 Rank ($R_2$) | Rank Difference ($d = R_1 - R_2$) | Squared Difference ($d^2$) |
| :---: | :---: | :---: | :---: | :---: |
| Team Alpha | 1 | 2 | $1 - 2 = -1$ | 1 |
| Team Beta | 2 | 1 | $2 - 1 = +1$ | 1 |
| Team Gamma | 3 | 4 | $3 - 4 = -1$ | 1 |
| Team Delta | 4 | 3 | $4 - 3 = +1$ | 1 |
| Team Epsilon | 5 | 5 | $5 - 5 = 0$ | 0 |
| **Total** | — | — | **$\sum d = 0$** | **$\sum d^2 = 4$** |

*Verification:* Notice that $\sum d = -1 + 1 - 1 + 1 + 0 = 0$. In all rank correlation calculations, the sum of differences $\sum d$ must always equal zero.

*Step 1: Compute Spearman's $\rho$*  
$$\rho = 1 - \frac{6 \sum d^2}{N(N^2 - 1)} = 1 - \frac{6(4)}{5(5^2 - 1)} = 1 - \frac{24}{5(24)} = 1 - \frac{24}{120} = 1 - 0.20 = 0.80$$
**Interpretation:** There exists a strong positive agreement ($\rho = +0.80$) between the evaluation standards of the two judges.

## Correlation Analysis in Excel

Microsoft Excel automates bivariate correlation analysis through built-in statistical worksheet functions and the Data Analysis Toolpak.

**1. Key Correlation Functions in Excel**  
- **`=CORREL(array1, array2)`**: Computes Karl Pearson's correlation coefficient ($r$) between two equal-sized arrays of numerical data.
- **`=PEARSON(array1, array2)`**: Performs the identical product-moment calculation as `=CORREL`.
- **`=RSQ(array_y, array_x)`**: Computes the coefficient of determination ($r^2$), measuring the percentage of shared variance. Note that in `=RSQ`, the dependent variable array ($Y$) must be specified first.
- **`=RANK.AVG(number, ref, [order])`**: Assigns fractional average ranks to tied numerical entries, essential for preparing data for Spearman's rank correlation.

**2. Correlation Matrix via the Data Analysis Toolpak**  
When an enterprise analyst needs to evaluate correlations across multiple financial metrics simultaneously (e.g., Sales, Marketing, R&D, Pricing, Operating Cash Flow):
1. Navigate to the `Data` tab on the ribbon and click `Data Analysis` (if not visible, enable the *Analysis Toolpak* under Excel Add-ins).
2. Select **Correlation** and click `OK`.
3. In the `Input Range` field, select the contiguous table containing all variable columns (including header labels).
4. Check `Labels in First Row` and choose the output destination.
5. Excel generates a triangular **Correlation Matrix** displaying pairwise Pearson coefficients for all combinations, with 1.0 along the main diagonal.

> **Example:**  
> A financial analyst at an investment bank in Naxal inputs 5 years of daily returns for 10 commercial banks into Excel. By running the Correlation Toolpak, the analyst generates a $10 \times 10$ correlation matrix in seconds, identifying pairs of banking equities with low correlation ($r < 0.30$) to construct a diversified, risk-minimized portfolio.

## Beyond the Syllabus

Modern bivariate and multivariate analytics extends classical correlation theory into advanced data science:

- **Autocorrelation & Serial Correlation (Durbin-Watson Test):** In time-series econometric modeling, adjacent periods often exhibit correlation with their own past values, violating ordinary least squares (OLS) assumptions and requiring autoregressive integrated moving average (ARIMA) adjustments.
- **Partial and Semi-Partial (Part) Correlation:** Measuring the direct linear relationship between two variables while mathematically holding constant the confounding effect of a third variable.
- **Multicollinearity in Multiple Regression (VIF):** When two or more explanatory predictor variables exhibit high correlation ($r > 0.80$), regression coefficient standard errors explode, necessitating Variance Inflation Factor (VIF) diagnostic checks.
- **Non-Parametric Kendall's Tau ($\tau$):** An alternative rank correlation coefficient based on counting concordant and discordant observation pairs, offering superior statistical efficiency with small, heavily tied datasets.

## Quick Revision Box

- Correlation measures the strength and direction of linear association; it does not establish cause-and-effect.
- Scatter plots visually indicate correlation direction (positive, negative, zero) and alert analysts to non-linear patterns.
- Pearson's $r$ formula: $r = \frac{N \sum xy - (\sum x)(\sum y)}{\sqrt{[N \sum x^2 - (\sum x)^2][N \sum y^2 - (\sum y)^2]}}$; bounded strictly between $-1.0$ and $+1.0$.
- Pearson's $r$ is invariant under linear changes of origin and scale ($r_{xy} = r_{uv}$).
- Coefficient of Determination: $r^2 = (\text{Pearson } r)^2$; measures percentage of variation in $Y$ explained by linear variation in $X$.
- Coefficient of Non-Determination: $k^2 = 1 - r^2$; measures unexplained residual variance.
- Probable Error: $\text{PE}(r) = 0.6745 \times \frac{1 - r^2}{\sqrt{N}}$; significant if $|r| > 6 \times \text{PE}(r)$; insignificant if $|r| < \text{PE}(r)$.
- Spearman's Rank Correlation: $\rho = 1 - \frac{6 \sum d^2}{N(N^2 - 1)}$; used for ordinal rankings and non-linear monotonic data.
- The sum of rank differences must always equal zero: $\sum d = 0$.
- In Excel: `=CORREL(array1, array2)` calculates $r$; `=RSQ(array_y, array_x)` calculates $r^2$.

## Exam-Style Questions

### Short questions
1. Define Karl Pearson's coefficient of correlation and state its mathematical range.
2. Why does a high correlation coefficient between two variables fail to prove a causal relationship?
3. What is a scatter plot, and what does a horizontal elliptical cluster of points indicate?
4. Explain the managerial meaning of the Coefficient of Determination ($r^2$).
5. Write the formula for the Probable Error ($\text{PE}$) of the correlation coefficient.
6. Under what specific statistical condition is an observed correlation coefficient deemed "definitely significant" using Probable Error?
7. When is Spearman's rank correlation coefficient preferred over Karl Pearson's product-moment coefficient?
8. State the Excel function used to compute the correlation coefficient between two data series.

### 5-mark questions
1. Explain the four foundational mathematical properties of Karl Pearson's correlation coefficient.
2. Differentiate between positive, negative, and zero correlation. Provide a distinct business example for each category.
3. What is the Probable Error of the correlation coefficient? Explain the decision criteria used to interpret the significance of $r$ based on $\text{PE}(r)$.
4. In a marketing survey of $N = 64$ retail outlets, the correlation between advertising spend and sales volume is found to be $r = 0.60$. Calculate the Coefficient of Determination, the Probable Error of $r$, and determine whether the correlation is statistically significant.
5. Five competitors in an executive pitch competition were evaluated by two judges. The rank differences ($d$) were $2, -1, -2, 0, 1$. Verify that $\sum d = 0$ and calculate Spearman's rank correlation coefficient.

### 10-mark questions
1. The following data records the monthly raw material expenditure ($X$, in thousands of NPR) and the finished output units ($Y$, in hundreds) across eight manufacturing batches:

| Batch | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Material Cost ($X$) | 12 | 15 | 18 | 20 | 22 | 25 | 28 | 30 |
| Output Units ($Y$) | 14 | 16 | 17 | 21 | 24 | 26 | 29 | 33 |

Calculate:  
a) Karl Pearson's coefficient of correlation ($r$).  
b) The Coefficient of Determination ($r^2$) and Coefficient of Non-Determination ($k^2$), interpreting their business meaning.  
c) The Probable Error ($\text{PE}$) of $r$ and test whether the correlation between material outlay and output volume is statistically significant.
2. "A scatter diagram is the fundamental diagnostic starting point for any bivariate empirical analysis." Critically evaluate this statement. Using diagrams, illustrate how linear, non-linear, and spurious relationships appear on scatter plots. Explain why Pearson's $r$ fails to capture curvilinear associations and compare Pearson's $r$ with Spearman's $\rho$.
3. Detail the computational methodology of Correlation Analysis in Microsoft Excel. Explain how to compute bivariate coefficients using `=CORREL` and `=RSQ`, construct an executive scatter plot with an overlay trendline, and generate a multi-variable correlation matrix using the Data Analysis Toolpak.

## Model Answers

1. **Short Answer (2 Marks): Explain why correlation does not imply causation.**  
A high correlation between two variables proves only that they vary together in a mathematical pattern. It does not establish that changes in one variable cause changes in the other. The observed association may be entirely accidental, driven by an unobserved third confounding factor, or represent reverse causation.

2. **Short Answer (2 Marks): Define the Coefficient of Determination ($r^2$).**  
The Coefficient of Determination ($r^2$) is the square of Pearson's correlation coefficient. It measures the proportion of total variation in the dependent variable that is directly explained by the linear relationship with the independent variable, with the remaining fraction ($1 - r^2$) representing unexplained residual variance.

3. **5-Mark Answer: Significance Testing of Correlation via Probable Error.**  
Given:
- Sample size: $N = 64$
- Correlation coefficient: $r = 0.60$

*Step 1: Calculate the Coefficient of Determination ($r^2$)*  
$$r^2 = (0.60)^2 = 0.36 \quad (36\% \text{ of variance in sales is explained by advertising})$$

*Step 2: Calculate the Probable Error ($\text{PE}(r)$)*  
$$\text{PE}(r) = 0.6745 \times \frac{1 - r^2}{\sqrt{N}} = 0.6745 \times \frac{1 - 0.36}{\sqrt{64}} = 0.6745 \times \frac{0.64}{8} = 0.6745 \times 0.08 = 0.05396 \approx 0.054$$

*Step 3: Test Statistical Significance*  
Compute $6 \times \text{PE}(r)$:
$$6 \times \text{PE}(r) = 6 \times 0.05396 = 0.3238$$
*Comparison:*  
$$r = 0.60 > 6 \times \text{PE}(r) = 0.3238$$
**Conclusion:** Because $r$ is substantially greater than six times its probable error ($0.60 > 0.324$), the correlation is statistically significant. We can state with high confidence that a genuine positive linear relationship exists in the population.

4. **10-Mark Answer: Comprehensive Correlation and Significance Analysis.**  
We construct the bivariate calculation table for the eight manufacturing batches ($N = 8$):

| Batch | $X$ | $Y$ | $X^2$ | $Y^2$ | $X \cdot Y$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 12 | 14 | 144 | 196 | 168 |
| 2 | 15 | 16 | 225 | 256 | 240 |
| 3 | 18 | 17 | 324 | 289 | 306 |
| 4 | 20 | 21 | 400 | 441 | 420 |
| 5 | 22 | 24 | 484 | 576 | 528 |
| 6 | 25 | 26 | 625 | 676 | 650 |
| 7 | 28 | 29 | 784 | 841 | 812 |
| 8 | 30 | 33 | 900 | 1,089 | 990 |
| **Total** | **$\sum X = 170$** | **$\sum Y = 180$** | **$\sum X^2 = 3,886$** | **$\sum Y^2 = 4,364$** | **$\sum XY = 4,114$** |

**a) Calculation of Karl Pearson's Correlation Coefficient ($r$):**  
$$\text{Numerator} = N \sum XY - (\sum X)(\sum Y) = 8(4,114) - (170)(180) = 32,912 - 30,600 = 2,312$$
$$\text{Term}_X = N \sum X^2 - (\sum X)^2 = 8(3,886) - (170)^2 = 31,088 - 28,900 = 2,188$$
$$\text{Term}_Y = N \sum Y^2 - (\sum Y)^2 = 8(4,364) - (180)^2 = 34,912 - 32,400 = 2,512$$
$$\text{Denominator} = \sqrt{2,188 \times 2,512} = \sqrt{5,496,256} = 2,344.4095$$
$$r = \frac{2,312}{2,344.4095} = 0.98617 \approx +0.9862$$
**Interpretation:** There exists an exceptionally strong positive linear correlation ($r \approx +0.9862$) between raw material expenditure and finished output units.

**b) Coefficient of Determination ($r^2$) and Non-Determination ($k^2$):**  
$$r^2 = (0.98617)^2 = 0.9725 \quad (97.25\%)$$
$$k^2 = 1 - r^2 = 1 - 0.9725 = 0.0275 \quad (2.75\%)$$
**Business Interpretation:** 97.25% of the total variance in finished output volume across batches is directly explained by the linear relationship with raw material expenditure. Only 2.75% of output variance remains unexplained, attributable to minor operational factors such as machine calibration drift or operator efficiency differences.

**c) Probable Error ($\text{PE}$) and Significance Test:**  
$$\text{PE}(r) = 0.6745 \times \frac{1 - r^2}{\sqrt{N}} = 0.6745 \times \frac{1 - 0.9725}{\sqrt{8}} = 0.6745 \times \frac{0.0275}{2.8284} = 0.6745 \times 0.009723 = 0.00656$$
$$6 \times \text{PE}(r) = 6 \times 0.00656 = 0.03935$$
*Comparison:*  
$$r = 0.9862 > 6 \times \text{PE}(r) = 0.0394$$
**Conclusion:** Since the correlation coefficient exceeds six times its probable error by a wide margin, the positive linear relationship between material expenditure and production output is statistically significant.

## Common Mistakes to Avoid

- **Equating Correlation with Causation:** Concluding that changes in variable $X$ directly cause changes in variable $Y$ merely because their correlation coefficient is close to $+1.0$.
- **Applying Linear Formulas to Curvilinear Data:** Calculating Karl Pearson's $r$ on data that follows an inverted U-shape or wave pattern; Pearson's $r$ will falsely report zero correlation.
- **Interpreting $r$ as a Direct Percentage:** Stating that $r = 0.80$ means 80% of the relationship is understood; the correct metric for explained variance is $r^2 = (0.80)^2 = 0.64$ (64%).
- **Ignoring the Sign of the Correlation Coefficient:** Squaring $r$ to obtain $r^2$ and forgetting that the original relationship was negative, misinterpreting the direction of business co-variation.
- **Dividing by $N$ Instead of $\sqrt{N}$ in Probable Error:** Omitting the square root over sample size in the denominator of $\text{PE}(r) = 0.6745 \times \frac{1 - r^2}{\sqrt{N}}$.
- **Misapplying the Probable Error Decision Rule:** Forgetting the factor of 6 and declaring significance whenever $r > \text{PE}(r)$ instead of requiring $r > 6 \times \text{PE}(r)$.
- **Assigning Incorrect Ranks for Tied Values:** Overlooking average rank assignments when two observations are identical in Spearman's method, producing biased rank differences.
- **Transposing Input Arrays in Excel's `=RSQ`:** Entering the independent variable ($X$) first instead of the dependent variable ($Y$); the required syntax is `=RSQ(known_y's, known_x's)`.
