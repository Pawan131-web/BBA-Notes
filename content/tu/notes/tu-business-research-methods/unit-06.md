## Unit overview
Data analysis, statistical hypothesis testing, and research report writing constitute the culminating synthesis of scientific business inquiry. This unit examines the foundational data preparation pipeline, analyzing field data editing, numerical coding, data classification, and cross-tabulation. Students investigate inferential statistical testing, evaluating parametric (independent samples $t$-test, paired $t$-test, ANOVA, multiple regression) and non-parametric (chi-square $\chi^2$) techniques governed by measurement scales and distributional assumptions. The unit details the rigorous interpretation of statistical findings, contrasting statistical significance ($p$-values) with practical managerial effect size. Finally, the unit evaluates standard academic and corporate research report formatting, providing future business leaders with structured frameworks to draft executive summaries, compile APA reference lists, and deliver high-impact executive oral presentations.

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Data Preparation | The systematic process of inspecting, cleaning, editing, and coding raw data for statistical analysis. |
| Field Editing | Immediate review of completed survey forms by interviewers to catch glaring omissions and illegibility. |
| Coding | The assignment of numerical codes or symbols to qualitative and categorical survey responses. |
| Tabulation | The systematic orderly arrangement of data into columns and rows for summarization and frequency analysis. |
| Cross-Tabulation | A two-dimensional contingency table displaying the joint distribution of two or more categorical variables. |
| Parametric Test | A statistical test assuming normal population distribution and continuous interval/ratio data (e.g., $t$-test). |
| Non-Parametric Test | A distribution-free statistical test suitable for nominal/ordinal data or non-normal distributions (e.g., $\chi^2$). |
| p-Value | The statistical probability of observing results as extreme as the sample data assuming the null hypothesis is true. |
| Type I Error ($\alpha$) | The statistical error of rejecting a true null hypothesis (false positive; typically $\alpha = 0.05$). |
| Type II Error ($\beta$) | The statistical error of failing to reject a false null hypothesis (false negative). |
| Executive Summary | A concise, comprehensive standalone synthesis of research problem, methodology, findings, and recommendations. |

## Field Data Editing and Verification

> **Mnemonic:** For the empirical data preparation pipeline, remember **ECAT**: **E**diting (completeness), **C**oding (numerical assignment), **A**nalysis (hypothesis testing), and **T**abulation (reporting).
Raw data gathered from field surveys is frequently messy, incomplete, illegible, or contradictory. Data editing is the critical quality control gateway that inspects and adjusts raw field responses to ensure data completeness, consistency, and accuracy.

**Two-Stage Editing Process:**
1. **Field Editing:** Conducted by the interviewer or field supervisor on the same day the survey is executed. The goal is to catch immediate procedural oversights, clarify illegible handwriting, and re-contact the respondent immediately before memories fade.
2. **Central Office Editing:** Performed by data processing specialists before entering data into statistical software (SPSS, R, Stata). Specialists inspect all questionnaires collectively for systemic errors, extreme outlier patterns, and unengaged respondent behavior (e.g., "straight-lining" across Likert grids).

![The Empirical Data Analysis Pipeline](/notes-media/tu-business-research-methods/unit-06/fig-06-data-analysis-pipeline.svg)

**Handling Missing Data:**
- *Listwise Deletion:* Dropping any case that has missing values on any analyzed variable (drastically reduces sample size if missingness is widespread).
- *Mean / Median Imputation:* Replacing missing values with the variable's overall sample mean (underestimates variance).
- *Multiple Imputation:* Advanced algorithmic modeling estimating missing values based on patterns in all other observed variables.

## Data Coding, Classification, and Tabulation
Coding is the technical process of assigning standardized numerical codes or symbols to raw survey responses, transforming qualitative text into machine-readable datasets.

**The Codebook:**
A codebook is an authoritative architectural guide specifying:
- Variable Name (e.g., `GENDER`, `INCOME_CAT`, `SATISF_1`).
- Variable Description / Question Wording.
- Measurement Scale Type (Nominal, Ordinal, Interval, Ratio).
- Value Codes (e.g., $1 = \text{Male}, 2 = \text{Female}, 99 = \text{Missing}$).

**Data Classification and Tabulation:**
- **Univariate Tabulation:** One-way frequency distribution tables displaying absolute counts, relative percentages, and cumulative percentages for a single variable.
- **Bivariate Cross-Tabulation (Contingency Tables):** Displays the simultaneous joint distribution of two categorical variables, facilitating chi-square independence testing.

| Gender Category | Uses Mobile Banking Regularly | Does Not Use Mobile Banking | Total Respondents |
| :--- | :--- | :--- | :--- |
| **Male Shoppers** | 180 ($60.0\%$) | 120 ($40.0\%$) | 300 ($100.0\%$) |
| **Female Shoppers** | 220 ($73.3\%$) | 80 ($26.7\%$) | 300 ($100.0\%$) |
| **Total Sample** | 400 ($66.7\%$) | 200 ($33.3\%$) | 600 ($100.0\%$) |

## Statistical Hypothesis Testing and Inferential Analytics
Inferential statistics allows researchers to draw mathematical conclusions and test formal hypotheses regarding a broader population based on observed sample data.

**The 5-Step Hypothesis Testing Protocol:**
1. State the Null ($H_0$) and Alternate ($H_1$) hypotheses.
2. Select the appropriate statistical test based on measurement scale and distribution.
3. Choose the level of statistical significance (conventionally $\alpha = 0.05$ or $\alpha = 0.01$).
4. Compute the test statistic and determine the corresponding $p$-value.
5. Make the statistical decision: If $p < \alpha$, reject $H_0$; if $p \ge \alpha$, fail to reject $H_0$.

**Selecting the Appropriate Statistical Test:**

| Research Objective | Nature of Variables | Appropriate Statistical Test | Mathematical Formulation |
| :--- | :--- | :--- | :--- |
| **Test of Independence** | Two categorical nominal/ordinal variables. | **Chi-Square Test ($\chi^2$)** | $\chi^2 = \sum \frac{(O - E)^2}{E}$ |
| **Comparing Two Group Means** | 1 Categorical IV (2 groups) + 1 Continuous Interval/Ratio DV. | **Independent Samples $t$-Test** | $t = \frac{\bar{X}_1 - \bar{X}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}}$ |
| **Comparing Three+ Group Means** | 1 Categorical IV (3+ groups) + 1 Continuous DV. | **One-Way ANOVA ($F$-Test)** | $F = \frac{\text{Between-Group Variance}}{\text{Within-Group Variance}}$ |
| **Linear Association** | Two continuous interval/ratio variables. | **Pearson Correlation ($r$)** | $r = \frac{\sum (X - \bar{X})(Y - \bar{Y})}{\sqrt{\sum(X-\bar{X})^2 \sum(Y-\bar{Y})^2}}$ |
| **Predicting an Outcome** | Multiple continuous/dummy IVs + 1 Continuous DV. | **Multiple Linear Regression** | $Y = \beta_0 + \sum \beta_i X_i + \epsilon$ |

> **Example:** A worked example of the Chi-Square test of independence:
> In a sample of 200 retail consumers, expected frequency for cell (1,1) is $E = (Row \times Col) / Total = (100 \times 80) / 200 = 40$. Observed is $O = 50$. The cell component is $(50 - 40)^2 / 40 = 100 / 40 = 2.5$. Summing across all cells yields $\chi^2 = 8.42$. With 1 degree of freedom, critical value at $\alpha = 0.05$ is $3.841$. Since $8.42 > 3.841$ ($p = 0.0037$), we reject $H_0$ and confirm a statistically significant association.

## Interpretation of Statistical Findings
Statistical computation is meaningless without rigorous, context-aware managerial interpretation. Analysts must distinguish between statistical significance and practical managerial importance.

**Key Analytical Interpretations:**
1. **Statistical Significance ($p$-Value):** Confirms that an observed relationship is highly unlikely to have occurred purely by random chance ($p < 0.05$). However, in massive sample sizes ($n = 100,000$), a tiny, trivial difference of NPR 5 in sales may be statistically significant ($p < 0.001$), but holds zero practical business value.
2. **Effect Size (Practical Significance):** Measures the magnitude or strength of the relationship (e.g., Cohen's $d$, Pearson's $r^2$, or regression $R^2$). A multiple regression model with $R^2 = 0.62$ explains $62\%$ of the variance in customer repatronage, providing massive practical managerial utility.
3. **Translating Metrics into Managerial Action:** Findings must be converted into clear strategic directives. Rather than stating *"$\beta_1 = 0.45, p < 0.01$ for digital training,"* the report must state: *"Every additional 10 hours of digital training delivered to relationship officers generates an average estimated increase of NPR 250,000 in quarterly deposit mobilization."*

## Research Report Formatting and Structure
A business research report is a formal, authoritative document that systematically communicates the research problem, methodology, empirical findings, and strategic recommendations to executive decision-makers.

![Structure of an Academic and Business Research Report](/notes-media/tu-business-research-methods/unit-06/fig-06-research-report-structure.svg)

**Standard Structural Organization:**
1. **Preliminary Pages:**
   - Title Page (Title, Author, Institutional Affiliation, Date).
   - Approval Sheet &amp; Declaration of Academic Integrity.
   - Acknowledgments.
   - Table of Contents, List of Tables, List of Figures.
   - **Executive Summary:** A 1- to 2-page standalone executive overview summarizing: (a) problem statement; (b) methodology and sample size; (c) core empirical findings; and (d) strategic recommendations.
2. **Main Body Chapters:**
   - **Chapter 1: Introduction:** Background, problem statement, research questions, research objectives, scope, and significance.
   - **Chapter 2: Literature Review:** Theoretical foundation, empirical review of past studies, research gap, conceptual framework, and hypotheses.
   - **Chapter 3: Research Methodology:** Research design, population and sample, measurement scales, data collection fieldwork, and data analysis software tools.
   - **Chapter 4: Data Presentation and Analysis:** Demographic profile, descriptive statistics, correlation matrix, hypothesis test results, and narrative interpretation.
   - **Chapter 5: Summary, Conclusions, and Recommendations:** Summary of findings, theoretical conclusions, managerial recommendations, and limitations.
3. **Supplementary Elements:**
   - References (Complete, error-free reference list formatted according to APA 7th edition).
   - Appendices (Blank questionnaire instrument, statistical output tables, permission letters).

## Executive Presentations and Academic Defense
Presenting research to a corporate board of directors or an academic defense committee requires translating dense statistical tables into crisp, persuasive visual narratives.

**Principles of High-Impact Presentations:**
- **The 10/20/30 Rule (Guy Kawasaki):** 10 slides, 20 minutes duration, minimum 30-point font size.
- **Visual Data Presentation:** Replace dense rows of regression coefficients with intuitive data charts (bar charts, scatter plots with trendlines, waterfall charts).
- **Structure for Decision-Makers:** Begin with the executive summary and strategic recommendations first (the "bottom line"), then walk through the supporting empirical methodology and data evidence.
- **Handling Cross-Examination:** Acknowledge research limitations transparently. Defend methodology with statistical logic without becoming defensive or dismissive.

## Beyond the Syllabus
1. **Automated Machine Learning Dashboards (Power BI / Tableau):** Connecting live SQL enterprise databases to real-time interactive business intelligence dashboards, replacing static annual reports.
2. **Multi-Collinearity Diagnostics in Multiple Regression:** Using the Variance Inflation Factor (VIF) and Tolerance to detect highly inter-correlated independent variables (VIF $> 5.0$ indicates dangerous collinearity).
3. **Non-Linear Path Modeling and Machine Learning Classifiers:** Deploying random forest classifiers, gradient boosting (XGBoost), and neural networks to predict complex, non-linear consumer defection patterns.
4. **Reproducible Research via R Markdown and Jupyter Notebooks:** Integrating data cleaning, statistical code, and report narrative into a single executable document, ensuring complete computational auditability.

## Quick Revision Box
- Data editing inspects field surveys for completeness, consistency, and legibility.
- The codebook assigns standardized numerical codes and rules to survey variables.
- Tabulation displays frequency distributions; cross-tabulation displays bivariate distributions.
- Parametric tests ($t$-test, ANOVA) require continuous interval/ratio data and normal distributions.
- Non-parametric tests (Chi-square $\chi^2$) are distribution-free, ideal for nominal and ordinal data.
- The $p$-value represents the probability of observing data under $H_0$; reject $H_0$ if $p < \alpha$ ($0.05$).
- Statistical significance ($p < 0.05$) does not guarantee practical managerial importance (effect size).
- The research report comprises Preliminary Pages, Main Body (Chapters 1–5), and Supplementary Elements.
- The Executive Summary is a vital standalone document summarizing problem, methods, findings, and actions.

## Exam-Style Questions
### Short questions
1. Differentiate between field editing and central office editing.
2. What is a codebook in quantitative data analysis?
3. Define cross-tabulation with an illustrative contingency table.
4. What is a parametric statistical test? State two examples.
5. Define the $p$-value in hypothesis testing.
6. What is a Type I error ($\alpha$)?
7. Distinguish between statistical significance and practical significance.
8. State the primary purpose of an executive summary in a research report.

### 5-mark questions
1. Explain the 5-step hypothesis testing protocol, detailing null formulation, decision rules, and $p$-value interpretation.
2. Differentiate between an Independent Samples $t$-test and One-Way ANOVA, outlining the conditions under which each is deployed.
3. Describe the standard structure of a formal business research report from preliminary pages to supplementary appendices.
4. Discuss common data editing problems (missing data, unengaged responses, extreme outliers) and evaluate techniques to resolve them.

### 10-mark questions
1. Critically analyze the selection criteria for bivariate and multivariate statistical tests in management research. Contrast parametric tests ($t$-test, ANOVA, multiple regression) with non-parametric tests (chi-square). Using an empirical dataset measuring employee compensation, training hours, and sales revenue across 200 bank officers, formulate a complete data analysis plan.
2. Evaluate the art of research report writing and executive presentation. Detail the structural components of Chapter 4 (Data Analysis) and Chapter 5 (Recommendations). Propose guidelines for translating complex econometric statistical outputs into actionable strategic initiatives for corporate executives.

## Model Answers
**Model Answer 1 (Short Question): What is a Type I error, and how does it differ from a Type II error?**
In inferential hypothesis testing, researchers face two primary statistical decision errors:
- **Type I Error ($\alpha$ / False Positive):** The error of rejecting the null hypothesis ($H_0$) when it is actually true in the population. The researcher concludes that a significant effect exists when in reality it was merely random sampling chance. The probability of committing a Type I error is set by the significance level $\alpha$ (typically $0.05$ or $5\%$).
- **Type II Error ($\beta$ / False Negative):** The error of failing to reject the null hypothesis ($H_0$) when it is actually false in the population. The researcher fails to detect an authentic, existing real-world effect. Statistical power is defined as $1 - \beta$.

**Model Answer 2 (5-Mark Question): Differentiate between an Independent Samples $t$-test and One-Way ANOVA.**
Both tests compare sample means on a continuous dependent variable across categorical groups, differentiated by the number of comparison groups:

| Analytical Dimension | Independent Samples $t$-Test | One-Way Analysis of Variance (ANOVA) |
| :--- | :--- | :--- |
| **Independent Variable (IV)** | One categorical variable with **exactly two** mutually exclusive groups. | One categorical variable with **three or more** mutually exclusive groups. |
| **Dependent Variable (DV)** | One continuous variable measured on an interval or ratio scale. | One continuous variable measured on an interval or ratio scale. |
| **Test Statistic** | Student's $t$-statistic ($t = \frac{\bar{X}_1 - \bar{X}_2}{SE}$). | Snedecor's $F$-statistic ($F = \frac{\text{Between-Group Variance}}{\text{Within-Group Variance}}$). |
| **Follow-Up Analysis** | Direct $p$-value confirms which group mean is higher. | Requires Post-Hoc Tests (Tukey's HSD, Scheffé) to isolate which specific pairs differ. |
| **Corporate Scenario** | Comparing average monthly sales revenue between Male and Female relationship managers. | Comparing average monthly sales revenue across managers from Kathmandu, Pokhara, and Biratnagar. |

Running multiple $t$-tests to compare three or more groups is forbidden because it inflates family-wise Type I error rate ($1 - (1 - \alpha)^k$). ANOVA controls family-wise error by executing a single omnibus $F$-test.

**Model Answer 3 (10-Mark Question): Formulating a statistical data analysis plan for bank sales performance.**
A commercial bank in Nepal gathers empirical data from $n = 200$ credit officers to investigate the drivers of annual loan mobilization revenue.

**1. Variable Operationalization:**
- $X_1$: Annual Employee Training Hours (Continuous ratio scale).
- $X_2$: Base Monthly Compensation in NPR (Continuous ratio scale).
- $X_3$: Branch Location Type ($1 = \text{Urban Kathmandu Valley}, 2 = \text{Semi-Urban}, 3 = \text{Rural Province}$ - Categorical nominal scale).
- $Y$: Annual Loan Portfolio Mobilization in Million NPR (Continuous ratio scale).

**2. Comprehensive Step-by-Step Statistical Analysis Plan:**

$$\text{Empirical Loan Mobilization Model: } Y = \beta_0 + \beta_1 X_1 + \beta_2 X_2 + \beta_3 D_{\text{Urban}} + \beta_4 D_{\text{SemiUrban}} + \epsilon$$

1. **Step 1: Data Preparation, Screening, and Normality Diagnostics:**
   - Inspect datasets for missing values; delete unengaged straight-lined responses.
   - Run descriptive statistics (Mean, Median, Standard Deviation).
   - Assess univariate normality: ensure Skewness values fall between $-1.0$ and $+1.0$ and Kurtosis between $-2.0$ and $+2.0$. Conduct the Shapiro-Wilk statistical test.
2. **Step 2: Reliability and Correlation Analysis:**
   - If multi-item survey scales are utilized, verify Cronbach's Alpha ($\alpha \ge 0.70$).
   - Compute Pearson's correlation matrix ($r$) across continuous variables ($X_1, X_2, Y$). Verify that $X_1$ and $X_2$ correlate positively with $Y$. Check Variance Inflation Factors (VIF $< 5.0$) to rule out multicollinearity between training hours and base salary.
3. **Step 3: Bivariate Group Comparisons (One-Way ANOVA):**
   - Test whether loan mobilization ($Y$) differs significantly across the three branch location types ($X_3$).
   - Execute Levene's Test for Homogeneity of Variances ($p > 0.05$).
   - Compute the omnibus One-Way ANOVA $F$-test. If $F$ is statistically significant ($p < 0.01$), execute Tukey's Honestly Significant Difference (HSD) post-hoc test to determine whether urban branches generate significantly higher portfolio volumes than rural branches after controlling for staff headcount.
4. **Step 4: Multivariate Multiple Linear Regression Modeling:**
   - Regress Loan Mobilization ($Y$) on Training Hours ($X_1$), Compensation ($X_2$), and dummy-coded Branch Location variables ($D_1, D_2$).
   - Evaluate model fit via the overall regression ANOVA: $F$-statistic and coefficient of determination ($R^2$). An $R^2 = 0.58$ confirms that $58\%$ of the variance in loan mobilization is explained by the model.
   - Inspect individual standardized regression coefficients ($\beta$):

$$\text{Loan Mobilization } (Y) = 12.5 + 0.42 X_1 + 0.35 X_2 + 4.8 D_{\text{Urban}}$$

If $\beta_1 = 0.42$ ($p < 0.001$), management confirms that holding salary and location constant, every 10-hour increase in training yields an estimated NPR 4.2 million increase in annual loan mobilization.
5. **Step 5: Managerial Synthesis and Strategic Reporting:**
   - Synthesize results in Chapter 4 and Chapter 5. Formulate an actionable executive memo recommending that the executive committee reallocate $15\%$ of promotional advertising budgets into specialized SME credit appraisal training for relationship officers.

## Common Mistakes to Avoid
- Confusing field editing with central office editing; field editing occurs immediately on-site, while central office editing detects macro-systemic flaws.
- Running multiple $t$-tests instead of a One-Way ANOVA when comparing three or more group means, causing alpha error inflation.
- Confusing statistical significance ($p < 0.05$) with practical business significance (effect size $R^2$ or Cohen's $d$).
- Misinterpreting the $p$-value as the probability that the null hypothesis is true; $p$ is the probability of observing sample data *given* that $H_0$ is true.
- Failing to write an executive summary as a self-contained, standalone document for senior corporate leadership.
