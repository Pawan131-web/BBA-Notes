## Unit overview
Measurement, scaling, and sampling constitute the operational bridge connecting theoretical constructs to empirical field data. This unit examines the classical taxonomy of measurement scales—Nominal, Ordinal, Interval, and Ratio (NOIR)—analyzing their mathematical properties and permissible statistical operations. Students investigate the rigorous criteria of sound measurement, exploring scale reliability (test-retest, split-half, Cronbach's alpha) and multi-dimensional construct validity (content, criterion-related, and convergent/discriminant construct validity). The unit evaluates sampling theory, detailing probability sampling architectures (simple random, stratified, cluster) and non-probability techniques (purposive, quota, snowball). Finally, the unit investigates mathematical formulas for sample size determination, providing researchers with statistical tools to balance precision, confidence, and fieldwork costs.

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Measurement | The assignment of numbers or symbols to characteristics of objects according to pre-specified rules. |
| Operationalization | The process of translating an abstract theoretical concept into observable, measurable dimensions and indicators. |
| Nominal Scale | A measurement scale where numbers serve exclusively as labels or tags for identifying and classifying objects. |
| Ordinal Scale | A ranking scale where numbers indicate relative rank or order without representing equal mathematical intervals. |
| Interval Scale | A scale with mathematically equal intervals between numbers, but possessing an arbitrary, non-absolute zero point. |
| Ratio Scale | The highest measurement scale, possessing equal intervals and an absolute, meaningful, non-arbitrary true zero point. |
| Reliability | The degree to which a measurement instrument produces consistent, stable, and repeatable results across trials. |
| Validity | The degree to which a measurement scale accurately assesses the specific construct it is intended to measure. |
| Cronbach's Alpha ($\alpha$) | A standard statistical metric of internal consistency reliability among multiple survey items. |
| Sampling Frame | The comprehensive physical or digital register listing every accessible member of the target population. |
| Sample Size ($n$) | The mathematically determined number of observation units selected from the population for empirical survey. |

## Measurement Scales: Nominal Scale Foundations
Measurement is the foundation of empirical science. The pioneering psychologist S.S. Stevens established that all measurement in the social sciences can be categorized into four hierarchical levels based on mathematical properties.

![Hierarchy of Measurement Scales](/notes-media/tu-business-research-methods/unit-04/fig-04-measurement-scales-hierarchy.svg)

**Nominal Scale Properties:**
A nominal scale is the most elementary level of measurement. Numbers or symbols serve solely as labels or identity tags to classify individuals, objects, or responses into mutually exclusive and collectively exhaustive categories.
- **Mathematical Relationship:** Equivalence ($=$ or $\neq$). There is no implied order, rank, distance, or origin.
- **Business Examples:** Customer Gender ($1 = \text{Male}, 2 = \text{Female}$); Bank Type ($1 = \text{Commercial}, 2 = \text{Development}, 3 = \text{Finance Company}$); Ownership Structure ($1 = \text{Domestic}, 2 = \text{Joint Venture}$).
- **Permissible Statistics:** Frequencies, percentages, mode, and chi-square ($\chi^2$) contingency tests. Calculating the mean or standard deviation of nominal numbers is mathematically meaningless.

## Ordinal Measurement Scales
An ordinal scale introduces the mathematical property of order or ranking. Numbers assigned to objects indicate the relative extent to which an object possesses a specific characteristic.

**Ordinal Scale Properties:**
- **Mathematical Relationship:** Greater than or less than ($>$ or $<$). While objects can be ranked from highest to lowest, the mathematical distance or interval between adjacent ranks is not equal or known.
- **Business Examples:** Brand preference rankings ($1\text{st} = \text{Apple}, 2\text{nd} = \text{Samsung}, 3\text{rd} = \text{Xiaomi}$); Executive seniority levels; Customer satisfaction ranks (Dissatisfied, Neutral, Satisfied).
- **Permissible Statistics:** Median, percentiles, quartile deviation, and non-parametric rank-order correlations (Spearman's $\rho$, Kendall's $\tau$).

## Interval Measurement Scales and Likert Scaling
An interval scale possesses both order and mathematically equal distances between scale units. Numerically equal distances on the scale represent equal distances in the measured property.

**Interval Scale Properties:**
- **Arbitrary Zero Point:** Interval scales do not possess a true, absolute natural zero point. Zero does not represent the complete absence of the characteristic. For instance, $0^\circ \text{C}$ does not mean the absence of temperature. Consequently, one cannot calculate meaningful multiplication ratios (e.g., $40^\circ \text{C}$ is not "twice as hot" as $20^\circ \text{C}$).
- **Likert Scaling in Business Research:** The 5-point or 7-point Likert scale ($1 = \text{Strongly Disagree}, 2 = \text{Disagree}, 3 = \text{Neutral}, 4 = \text{Agree}, 5 = \text{Strongly Agree}$) is conventionally treated as an interval scale in organizational research. It allows researchers to compute arithmetic means, standard deviations, Pearson correlation coefficients ($r$), and linear regressions.

## Ratio Measurement Scales and Mathematical Properties
A ratio scale represents the absolute pinnacle of measurement sophistication. It possesses all the properties of nominal (identity), ordinal (order), and interval (equal distance) scales, combined with a meaningful, non-arbitrary absolute zero point.

**Ratio Scale Properties:**
- **True Zero Point:** Zero represents the complete, absolute physical absence of the measured property ($0 \text{ NPR}$ indicates zero financial capital; $0 \text{ kg}$ indicates zero physical weight).
- **Meaningful Multiplication Ratios:** Ratios between scale numbers reflect authentic reality. A firm with NPR $200\text{ million}$ in annual revenue generates exactly twice the revenue of a firm earning NPR $100\text{ million}$.
- **Permissible Statistics:** All mathematical computations are permissible, including geometric mean, harmonic mean, coefficient of variation, and advanced calculus.

> **Mnemonic:** Remember **NOIR** for the hierarchy of measurement scales: **N**ominal, **O**rdinal, **I**nterval, and **R**atio.

## Scale Reliability and Internal Consistency
Reliability refers to the consistency, stability, and repeatability of a measurement instrument over time and across items. A reliable scale minimizes random measurement errors.

**Forms of Reliability Assessment:**
1. **Test-Retest Reliability:** Administering the identical survey instrument to the same sample of respondents at two distinct time intervals (e.g., two weeks apart) and computing the correlation coefficient. Demonstrates temporal stability.
2. **Parallel-Forms Reliability:** Developing two equivalent versions of a questionnaire with different questions assessing the same construct and measuring their correlation.
3. **Internal Consistency Reliability (Cronbach's Alpha $\alpha$):** The gold standard in survey research, measuring the degree to which individual survey items measuring the same construct correlate with one another:

$$\alpha = \frac{k}{k - 1} \left( 1 - \frac{\sum_{i=1}^k \sigma_{y_i}^2}{\sigma_x^2} \right)$$

Where $k$ is the number of scale items, $\sigma_{y_i}^2$ is the variance of item $i$, and $\sigma_x^2$ is the total score variance.
- **Acceptable Benchmarks:** $\alpha \ge 0.70$ is the standard threshold for acceptable research reliability; $\alpha \ge 0.80$ indicates good reliability; $\alpha < 0.60$ indicates unacceptable measurement inconsistency.

## Construct Validity and Measurement Rigor
While reliability assesses consistency, validity assesses truth and accuracy: *Does the scale measure what it truly intends to measure?*

**The Three Primary Types of Validity:**
1. **Content (Face) Validity:** The subjective and expert evaluation of whether scale items comprehensively cover the full conceptual domain of the construct. Established through expert academic and industry panel reviews.
2. **Criterion-Related Validity:** Demonstrating that the scale correlates predictably with an independent external standard or behavioral criterion.
   - *Concurrent Validity:* The scale correlates with an established criterion measured at the same time.
   - *Predictive Validity:* The scale accurately forecasts future real-world performance (e.g., an executive aptitude test predicting sales commissions 12 months later).
3. **Construct Validity:** The extent to which a scale operationalizes the underlying theoretical concept.
   - *Convergent Validity:* The scale correlates highly with other measures of the same construct (Average Variance Extracted $\text{AVE} \ge 0.50$).
   - *Discriminant Validity:* The scale does not correlate with measures of conceptually distinct constructs (Fornell-Larcker criterion).

> **Key point:** Reliability is a necessary, but not sufficient, condition for validity. A broken electronic scale that always weighs items 5 kg too heavy is highly reliable (consistent), but completely invalid (inaccurate).

## Probability and Non-Probability Sampling Designs
Sampling is the process of selecting a sufficient number of elements from a target population so that studying the sample enables researchers to generalize properties to the entire population.

![Taxonomy of Sampling Designs](/notes-media/tu-business-research-methods/unit-04/fig-04-sampling-techniques-matrix.svg)

**1. Probability Sampling Techniques:**
Every element in the population has a known, non-zero probability of being selected. Mandatory for descriptive and explanatory studies where statistical inference is required.
- **Simple Random Sampling (SRS):** Every population element has an equal probability of selection, chosen via computer random number generators.
- **Systematic Random Sampling:** Selecting elements at fixed numerical intervals from an ordered sampling frame ($k = N/n$).
- **Stratified Random Sampling:** Dividing a heterogeneous population into mutually exclusive homogeneous sub-groups (strata) based on key traits (e.g., firm size: small, medium, large) and drawing random samples proportionally from each stratum. Drastically reduces sampling error.
- **Cluster Sampling:** Dividing the population into natural geographic clusters (e.g., bank branches across 7 provinces) and randomly selecting entire clusters for census investigation. Cost-effective for geographically dispersed populations.

**2. Non-Probability Sampling Techniques:**
Elements are selected based on convenience, researcher judgment, or referral; selection probabilities are unknown.
- **Convenience Sampling:** Sampling easily accessible respondents (e.g., surveying university students in the cafeteria).
- **Purposive / Judgmental Sampling:** Selecting information-rich subjects meeting specific predefined criteria (e.g., interviewing senior chief risk officers with over 15 years of banking experience).
- **Quota Sampling:** Setting specific demographic quotas (e.g., $50\%$ male, $50\%$ female) and filling them via convenience selection.
- **Snowball Sampling:** Initial participants refer additional contacts from specialized, hidden, or hard-to-reach populations (e.g., angel investors, cryptocurrency traders).

## Statistical Sample Size Determination
Determining sample size ($n$) requires balancing statistical precision, desired confidence levels, population variance, and available fieldwork budgets.

**Sample Size Formulas:**
1. **For Estimating a Population Mean (Infinite / Large Population):**

$$n = \frac{Z^2 \cdot \sigma^2}{e^2}$$

Where $Z$ is the critical value for the confidence level ($Z = 1.96$ for $95\%$ confidence), $\sigma$ is the population standard deviation, and $e$ is the acceptable margin of error.

2. **For Estimating a Population Proportion (Cochran's Formula):**

$$n = \frac{Z^2 \cdot p \cdot (1 - p)}{e^2}$$

Where $p$ is the estimated proportion possessing the trait. When unknown, researchers assume $p = 0.50$ to achieve the maximum conservative sample size.

> **Example:** A commercial bank in Nepal wishes to estimate the proportion of debit cardholders who utilize mobile banking within a margin of error $e = 0.05$ at a $95\%$ confidence level ($Z = 1.96$):
>
> $$n = \frac{(1.96)^2 \cdot 0.50 \cdot (1 - 0.50)}{(0.05)^2} = \frac{3.8416 \cdot 0.25}{0.0025} = \frac{0.9604}{0.0025} = 384.16 \approx 385 \text{ respondents}$$

3. **Finite Population Correction (FPC):** When sample size exceeds $5\%$ of a known population ($N$):

$$n_{\text{adj}} = \frac{n}{1 + \frac{n - 1}{N}}$$

## Beyond the Syllabus
1. **Common Method Bias (CMB) and Harman's Single-Factor Test:** Statistical distortion arising from measuring both independent and dependent variables using the same survey instrument at the same time.
2. **Item Response Theory (IRT):** A modern psychometric framework modeling individual survey item difficulty and discrimination parameters rather than classical total test scores.
3. **Power Analysis and G*Power Software:** Calculating statistical power ($1 - \beta = 0.80$) to prevent Type II errors and determine minimum sample size for complex multivariate regressions.
4. **Online Panel Data Quality and Bot Detection:** Implementing attention check filters and CAPTCHAs to eliminate fraudulent algorithmic survey responses in digital crowdsourced samples.

## Quick Revision Box
- Stevens established four measurement scales: Nominal, Ordinal, Interval, and Ratio (NOIR).
- Nominal classifies; Ordinal ranks; Interval has equal units but arbitrary zero; Ratio has a true absolute zero.
- Likert scales are treated as interval scales, permitting means, standard deviations, and regressions.
- Scale reliability evaluates consistency; measured via Cronbach's Alpha ($\alpha \ge 0.70$ benchmark).
- Validity evaluates accuracy: Content, Criterion-Related (predictive), and Construct (convergent/discriminant).
- Reliability is a necessary prerequisite for validity, but does not guarantee validity.
- Probability sampling provides known, non-zero selection probabilities (Simple, Systematic, Stratified, Cluster).
- Non-probability sampling relies on researcher judgment or convenience (Purposive, Quota, Snowball).
- Sample size formulas balance $Z$-scores, population variance, and margin of error ($n = Z^2 p (1-p) / e^2$).

## Exam-Style Questions
### Short questions
1. Name the four levels of measurement scales in ascending order of mathematical sophistication.
2. State the primary limitation of an ordinal measurement scale.
3. Why does an interval scale lack a true zero point?
4. Differentiate between scale reliability and scale validity.
5. What does a Cronbach's alpha of 0.85 indicate regarding survey data?
6. Define stratified random sampling with an example.
7. What is snowball sampling, and when is it deployed?
8. Calculate sample size $n$ when $Z = 1.96$, $p = 0.50$, and margin of error $e = 0.05$.

### 5-mark questions
1. Compare Nominal, Ordinal, Interval, and Ratio measurement scales across mathematical relationships, permissible statistics, and corporate examples.
2. Differentiate between convergent validity and discriminant validity, detailing how empirical researchers establish construct validity in structural modeling.
3. Compare stratified random sampling with cluster sampling across grouping criteria, internal variance, and cost efficiency.
4. Explain the factors influencing sample size determination and demonstrate how the finite population correction (FPC) adjusts sample size for small enterprise populations.

### 10-mark questions
1. Critically analyze the concepts of reliability and validity in business research measurement. Explain how random and systematic errors impact both dimensions. Using a corporate case study of measuring employee engagement in a Nepalese commercial bank, design an empirical protocol to establish the content, construct, and internal consistency reliability of the survey instrument.
2. Evaluate sampling theory in management science. Compare probability and non-probability sampling designs, detailing when each is appropriate. Formulate a complete sampling plan (defining target population, sampling frame, sampling technique, and sample size calculation) to study mobile payment adoption across urban consumers in Nepal.

## Model Answers
**Model Answer 1 (Short Question): Calculate sample size when $Z = 1.96$, $p = 0.50$, and $e = 0.05$.**
To determine sample size for an unknown population proportion, we deploy Cochran's formula:

$$n = \frac{Z^2 \cdot p \cdot (1 - p)}{e^2}$$

- Critical $Z$-value for $95\%$ confidence interval: $Z = 1.96$ ($Z^2 = 3.8416$).
- Conservative population proportion assumption: $p = 0.50$ ($1 - p = 0.50$).
- Acceptable margin of error: $e = 0.05$ ($e^2 = 0.0025$).

$$n = \frac{3.8416 \cdot 0.50 \cdot 0.50}{0.0025} = \frac{3.8416 \cdot 0.25}{0.0025} = \frac{0.9604}{0.0025} = 384.16 \approx 385 \text{ respondents}$$

A minimum statistically valid sample of 385 completed surveys is required.

**Model Answer 2 (5-Mark Question): Compare stratified random sampling with cluster sampling.**
Stratified and cluster sampling represent two advanced multi-stage probability sampling designs with contrasting structural philosophies:

| Comparative Dimension | Stratified Random Sampling | Cluster Sampling |
| :--- | :--- | :--- |
| **Sub-Group Formation** | Population divided into homogeneous strata based on key traits (e.g., small, medium, large banks). | Population divided into naturally occurring heterogeneous geographic clusters (e.g., districts, branches). |
| **Internal vs. External Variance** | High homogeneity *within* strata; high heterogeneity *between* strata. | High heterogeneity *within* clusters; high homogeneity *between* clusters. |
| **Selection Mechanism** | Random elements drawn proportionally from *every single stratum*. | Entire clusters are randomly selected; non-selected clusters are ignored. |
| **Primary Objective** | Maximize statistical precision and eliminate sampling variance. | Minimize administrative logistical travel costs across dispersed regions. |
| **Corporate Scenario** | Surveying 500 bank employees where $20\%$ are executives, $30\%$ are officers, and $50\%$ are assistants. | Investigating rural microfinance clients by randomly selecting 10 out of 77 districts in Nepal. |

While stratified sampling enhances mathematical accuracy, cluster sampling provides operational feasibility for geographically vast research populations.

**Model Answer 3 (10-Mark Question): Designing an empirical measurement validation protocol for employee engagement.**
A major commercial bank in Nepal wishes to develop and validate a multi-item survey instrument measuring "Employee Work Engagement" across its national branch network.

**1. Construct Operationalization and Scale Design:**
Grounding the instrument in William Kahn's engagement theory, engagement is operationalized across three dimensions: Cognitive Engagement, Emotional Engagement, and Physical/Behavioral Engagement. A 9-item scale is formulated utilizing a 5-point Likert interval scale ($1 = \text{Strongly Disagree}$ to $5 = \text{Strongly Agree}$).

**2. Comprehensive Empirical Validation Architecture:**

$$\text{Measurement Rigor} = \text{Content Validity} + \text{Construct Validity (Convergent + Discriminant)} + \text{Internal Reliability (Cronbach's } \alpha)$$

1. **Phase 1: Establishing Content and Face Validity:**
   - Convene an expert panel comprising two organizational psychologists, three senior HR directors, and five branch managers.
   - Calculate the Content Validity Index (CVI). Panelists rate each item's relevance from 1 (not relevant) to 4 (highly relevant). Items achieving a $\text{CVI} \ge 0.80$ are retained, ensuring that the questions comprehensively capture the full theoretical domain.
2. **Phase 2: Pilot Testing and Scale Reliability:**
   - Administer the draft survey to a pilot sample of $n = 60$ bank officers.
   - Calculate item-total correlations and Cronbach's Alpha ($\alpha$) for each sub-dimension and the overall composite scale. Any survey item with an item-total correlation $< 0.40$ is discarded. The composite scale must achieve $\alpha \ge 0.85$, confirming high internal consistency reliability.
3. **Phase 3: Confirmatory Factor Analysis and Construct Validity:**
   - Administer the refined instrument to a formal representative sample of $n = 350$ employees.
   - Run Confirmatory Factor Analysis (CFA) in AMOS or SmartPLS.
   - *Convergent Validity:* Each survey item must exhibit standardized factor loadings $\lambda \ge 0.70$ onto its designated engagement dimension with $p < 0.001$. The Average Variance Extracted (AVE) for Cognitive, Emotional, and Physical engagement must exceed $0.50$, proving that the scale explains over $50\%$ of item variance.
   - *Discriminant Validity:* Establish that engagement is statistically distinct from related constructs like "Job Satisfaction" and "Organizational Commitment" using the Fornell-Larcker criterion (the square root of AVE for engagement must exceed its correlation with all other constructs) and the Heterotrait-Monotrait (HTMT) ratio ($< 0.85$).

By executing this multi-phase psychometric protocol, the bank's HR department deploys an instrument that guarantees statistical precision, defensible legal validity, and actionable managerial insight.

## Common Mistakes to Avoid
- Treating Likert ordinal scales as ratio data; calculating multiplication ratios on survey responses is mathematically invalid.
- Assuming high reliability guarantees validity; an instrument can produce consistent results while measuring the wrong construct.
- Confusing strata with clusters; strata are homogeneous groups where everyone is sampled; clusters are heterogeneous groups where only select clusters are sampled.
- Using convenience sampling when the research goal is to make generalizable population inferences.
- Failing to use the Finite Population Correction (FPC) when sampling small, specialized organizational workforces ($n / N > 0.05$).
