## Unit overview
Simple linear regression analysis is the primary econometric method used to model, quantify, and forecast the mathematical relationship between a dependent business outcome and an independent explanatory variable. While correlation measures the strength of mutual association, regression establishes a predictive functional dependency enabling managers to estimate future values and evaluate marginal impacts. This unit covers simple bivariate linear regression models, the foundational Gauss-Markov assumptions, line of best fit mechanics, ordinary least squares (OLS) parameter estimation, mathematical properties of regression coefficients, and practical forecasting execution using Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Dependent Variable ($Y$)** | The outcome or response variable whose value is being predicted or explained by the model (e.g., Sales turnover). |
| **Independent Variable ($X$)** | The explanatory or predictor variable manipulated or observed to estimate changes in the dependent variable (e.g., Advertising expenditure). |
| **Ordinary Least Squares (OLS)** | A mathematical estimation technique that calculates regression coefficients by minimizing the sum of squared vertical residuals ($\sum e_i^2$). |
| **Regression Intercept ($a$)** | The estimated value of the dependent variable ($Y$) when the independent variable ($X$) is zero. |
| **Regression Slope ($b$)** | The marginal change in the dependent variable ($Y$) produced by a one-unit increase in the independent variable ($X$). |
| **Residual (Error Term, $e_i$)** | The vertical difference between the actual observed value and the estimated value on the regression line ($e_i = Y_i - \hat{Y}_i$). |
| **Standard Error of Estimate ($S_e$)** | A measure of the dispersion or scatter of actual observed data points around the fitted regression line. |
| **Homoscedasticity** | The assumption that the variance of the error term remains constant across all values of the independent variable. |

## Simple Linear Regression Models

In corporate management, decision-makers cannot rely on qualitative guesswork; they require functional equations that predict commercial outcomes from policy inputs. Regression analysis provides this mathematical bridge.

**1. The Population Regression Function vs. Sample Regression Function**  
- **Population Regression Model (Theoretical):**  
  $$Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i$$
  Where $\beta_0$ is the population intercept, $\beta_1$ is the population slope coefficient, and $\varepsilon_i$ is the unobservable random stochastic disturbance term.
- **Sample Regression Function (Empirical Estimation):**  
  $$\hat{Y}_i = a + b X_i$$
  Where $\hat{Y}_i$ represents the estimated or predicted value of $Y$, $a$ (or $b_0$) is the sample intercept, and $b$ (or $b_1$) is the sample slope.

**2. The Dual Regression Lines: $Y$ on $X$ versus $X$ on $Y$**  
In any bivariate dataset, there exist two distinct linear regression lines depending on which variable is designated as the dependent response:
- **Regression Line of $Y$ on $X$:** Used when $Y$ is predicted from known values of $X$:
  $$(Y - \bar{Y}) = b_{yx} (X - \bar{X}) \quad \Longrightarrow \quad \hat{Y} = a + b_{yx} X$$
- **Regression Line of $X$ on $Y$:** Used when $X$ is predicted from known values of $Y$:
  $$(X - \bar{X}) = b_{xy} (Y - \bar{Y}) \quad \Longrightarrow \quad \hat{X} = c + b_{xy} Y$$

> **Key point:**  
> The line of $Y$ on $X$ minimizes the sum of squared **vertical** deviations, whereas the line of $X$ on $Y$ minimizes the sum of squared **horizontal** deviations. Except when correlation is perfect ($r = \pm 1$), the two lines never coincide.

## Assumptions of Simple Linear Regression

For the ordinary least squares (OLS) estimators to be Best Linear Unbiased Estimators (the **BLUE** property under the Gauss-Markov Theorem), the underlying data-generating process must satisfy six classical assumptions:

1. **Linearity in Parameters:** The relationship between the dependent variable $Y$ and independent variable $X$ is linear: $Y = \beta_0 + \beta_1 X + \varepsilon$.
2. **Zero Mean of Error Terms:** The expected value (mean) of the random error term is zero: $E(\varepsilon_i) = 0$.
3. **Homoscedasticity (Constant Variance):** The variance of the error term is identical and constant for every observation of $X$: $\text{Var}(\varepsilon_i) = \sigma^2$. If variance fans out or shrinks, *heteroscedasticity* occurs, invalidating standard hypothesis tests.
4. **No Autocorrelation (Independence of Errors):** The error terms of different observations are uncorrelated: $\text{Cov}(\varepsilon_i, \varepsilon_j) = 0$ (for all $i \neq j$).
5. **Non-Stochastic Independent Variable:** The values of $X$ are fixed or predetermined constants that are completely independent of the error term: $\text{Cov}(X_i, \varepsilon_i) = 0$.
6. **Normality of Errors:** For hypothesis testing and confidence intervals, the disturbance terms are assumed to be normally distributed: $\varepsilon_i \sim N(0, \sigma^2)$.

```
+-------------------------------------------------------------+
|              GAUSS-MARKOV THEOREM CORE MATRIX               |
+-------------------------------------------------------------+
| B - Best          | Minimum variance among all linear unbiased|
| L - Linear        | Estimator is a linear combination of Y   |
| U - Unbiased      | Expected value equals true parameter (β) |
| E - Estimator     | Mathematical rule producing sample slope |
+-------------------------------------------------------------+
```

## Line of Best Fit and Scatter Visualization

The line of best fit is the unique straight line drawn through a bivariate scatter diagram that minimizes the overall geometric distance between the actual observed data coordinates and the fitted linear path.

![Ordinary Least Squares Regression Line and Residuals](/notes-media/tu-business-statistics/unit-04/fig-01-regression-line-residuals.svg)

**1. The Nature of Residuals (Errors)**  
For each observation $(X_i, Y_i)$, the vertical distance between the actual observed point and the regression line is defined as the residual:
$$e_i = Y_i - \hat{Y}_i = Y_i - (a + b X_i)$$
- If an observed point lies above the fitted line, $e_i > 0$ (under-prediction).
- If an observed point lies below the fitted line, $e_i < 0$ (over-prediction).
- If a point lands exactly on the line, $e_i = 0$.

**2. Two Fundamental Algebraic Properties of the OLS Line**  
- **Sum of Residuals is Exactly Zero:**  
  $$\sum_{i=1}^N e_i = \sum (Y_i - \hat{Y}_i) = 0$$
  Positive and negative deviations cancel each other out completely.
- **Passes Through the Centroid:** The fitted regression line must pass through the point of sample means $(\bar{X}, \bar{Y})$. When $X = \bar{X}$, $\hat{Y} = \bar{Y}$.

## Least-Squares Estimation Method

The Ordinary Least Squares (OLS) criterion determines the numerical values of the intercept ($a$) and slope ($b$) that minimize the total sum of squared residuals:
$$S = \sum_{i=1}^N e_i^2 = \sum_{i=1}^N (Y_i - a - b X_i)^2 \quad \longrightarrow \quad \text{Minimize}$$

**1. Derivation via Normal Equations**  
Partially differentiating $S$ with respect to $a$ and $b$ and setting derivatives to zero yields the **Two Normal Equations for $Y$ on $X$**:
$$\sum Y = N a + b \sum X$$
$$\sum XY = a \sum X + b \sum X^2$$

Solving these simultaneous normal equations produces the **Direct OLS Slope and Intercept Formulas**:

> **Formula:**  
> The regression slope coefficient ($b$ or $b_{yx}$) is calculated as:
> $$b_{yx} = \frac{N \sum XY - (\sum X)(\sum Y)}{N \sum X^2 - (\sum X)^2} = \frac{\text{Cov}(X, Y)}{\sigma_x^2} = r \left(\frac{\sigma_y}{\sigma_x}\right)$$
> The regression intercept ($a$) is calculated as:
> $$a = \bar{Y} - b_{yx} \bar{X} = \frac{\sum Y}{N} - b_{yx} \left(\frac{\sum X}{N}\right)$$

For the regression line of $X$ on $Y$ ($\hat{X} = c + b_{xy} Y$):
$$b_{xy} = \frac{N \sum XY - (\sum X)(\sum Y)}{N \sum Y^2 - (\sum Y)^2} = \frac{\text{Cov}(X, Y)}{\sigma_y^2} = r \left(\frac{\sigma_x}{\sigma_y}\right)$$
$$c = \bar{X} - b_{xy} \bar{Y}$$

| Symbol | Mathematical Parameter | Strategic Meaning in Regression Analysis |
| :--- | :--- | :--- |
| $N$ | Sample size | Total number of bivariate paired observations |
| $b_{yx}$ | Regression slope of $Y$ on $X$ | Marginal change in $Y$ per unit change in $X$ |
| $a$ | Intercept of $Y$ on $X$ | Baseline level of $Y$ when $X = 0$ |
| $b_{xy}$ | Regression slope of $X$ on $Y$ | Marginal change in $X$ per unit change in $Y$ |
| $c$ | Intercept of $X$ on $Y$ | Baseline level of $X$ when $Y = 0$ |
| $\bar{X}, \bar{Y}$ | Sample means | Coordinates of the centroid intersection point |
| $S_e$ | Standard error of estimate | Measure of dispersion of observations around line |

**Worked Numerical Example: Forecasting Sales from Advertising Spend**  
A Kathmandu retail electronics chain records its monthly advertising outlay ($X$, in NPR '000) and branch sales revenue ($Y$, in NPR '00,000) across $N = 5$ regional markets:

| Region | Advertising ($X$) | Sales ($Y$) | $X^2$ | $Y^2$ | $X \cdot Y$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 10 | 15 | 100 | 225 | 150 |
| 2 | 20 | 28 | 400 | 784 | 560 |
| 3 | 30 | 42 | 900 | 1,764 | 1,260 |
| 4 | 40 | 55 | 1,600 | 3,025 | 2,200 |
| 5 | 50 | 70 | 2,500 | 4,900 | 3,500 |
| **Total** | **$\sum X = 150$** | **$\sum Y = 210$** | **$\sum X^2 = 5,500$** | **$\sum Y^2 = 10,698$** | **$\sum XY = 7,670$** |

*Step 1: Compute Means*  
$$\bar{X} = \frac{150}{5} = 30 \quad (\text{NPR } 30,000)$$
$$\bar{Y} = \frac{210}{5} = 42 \quad (\text{NPR } 4,200,000)$$

*Step 2: Compute Slope Coefficient ($b_{yx}$)*  
$$b_{yx} = \frac{N \sum XY - (\sum X)(\sum Y)}{N \sum X^2 - (\sum X)^2} = \frac{5(7,670) - (150)(210)}{5(5,500) - (150)^2} = \frac{38,350 - 31,500}{27,500 - 22,500} = \frac{6,850}{5,000} = 1.37$$

*Step 3: Compute Intercept ($a$)*  
$$a = \bar{Y} - b_{yx} \bar{X} = 42 - 1.37(30) = 42 - 41.10 = 0.90$$

*Step 4: Formulate the Regression Equation of $Y$ on $X$*  
$$\hat{Y} = 0.90 + 1.37 X$$
**Managerial Meaning:**  
- When advertising expenditure is zero ($X=0$), baseline sales are estimated at $0.90$ hundred thousand NPR (NPR 90,000).  
- For every additional NPR 1,000 invested in advertising ($\Delta X = 1$), sales revenue increases by NPR 137,000 ($\Delta Y = 1.37$).

*Step 5: Managerial Forecast for $X = \text{NPR } 60,000$ ($X = 60$)*  
$$\hat{Y} = 0.90 + 1.37(60) = 0.90 + 82.20 = 83.10 \text{ hundred thousand NPR} = \text{NPR } 8,310,000$$

## Properties of Regression Coefficients

The regression slope coefficients ($b_{yx}$ and $b_{xy}$) possess several vital mathematical properties that govern bivariate relationships:

![Intersection and Angle of the Two Regression Lines](/notes-media/tu-business-statistics/unit-04/fig-02-regression-lines-intersection.svg)

**1. Geometric Mean Property with Correlation Coefficient ($r$)**  
The correlation coefficient is the geometric mean of the two regression coefficients:
$$r = \pm \sqrt{b_{yx} \cdot b_{xy}}$$
- **Sign Identity Rule:** Both regression coefficients ($b_{yx}$ and $b_{xy}$) and the correlation coefficient ($r$) must always share the identical algebraic sign (all positive or all negative). If $b_{yx}$ and $b_{xy}$ are negative, $r$ is negative: $r = -\sqrt{b_{yx} \cdot b_{xy}}$.

**2. Magnitude Complementarity Rule**  
Because the correlation coefficient cannot exceed unity ($r^2 \le 1$), the product of the regression coefficients cannot exceed one:
$$b_{yx} \cdot b_{xy} \le 1.0$$
If one regression coefficient exceeds 1 (e.g., $b_{yx} = 1.37$), the other regression coefficient must strictly be less than 1 (here $b_{xy} = 0.7295$).

**3. Arithmetic Mean Dominance**  
The arithmetic average of the two regression coefficients is greater than or equal to the correlation coefficient:
$$\frac{b_{yx} + b_{xy}}{2} \ge r$$

**4. Intersection at Sample Means**  
The two regression lines always intersect at the coordinate point of sample means $(\bar{X}, \bar{Y})$. Solving the two equations simultaneously yields the exact values of $\bar{X}$ and $\bar{Y}$.

**5. Angular Spread and Correlation**  
Let $\theta$ represent the acute angle between the two regression lines:
$$\tan \theta = \left(\frac{1 - r^2}{|r|}\right) \left(\frac{\sigma_x \sigma_y}{\sigma_x^2 + \sigma_y^2}\right)$$
- If $r = \pm 1.0$: $\tan \theta = 0 \Longrightarrow \theta = 0^\circ$. The two regression lines coincide perfectly into a single straight line.
- If $r = 0$: $\tan \theta = \infty \Longrightarrow \theta = 90^\circ$. The two regression lines are mutually perpendicular, with the line of $Y$ on $X$ horizontal ($\hat{Y} = \bar{Y}$) and the line of $X$ on $Y$ vertical ($\hat{X} = \bar{X}$).

> **Mnemonic:**  
> Remember the **S-G-I** rule for regression properties:  
> - **S**ign: $b_{yx}, b_{xy},$ and $r$ share the exact same **S**ign.  
> - **G**eometric: $r$ is the **G**eometric mean ($r = \pm\sqrt{b_{yx} \cdot b_{xy}}$).  
> - **I**ntersection: Lines **I**ntersect at means $(\bar{X}, \bar{Y})$.

## Regression Analysis in Microsoft Excel

In corporate financial planning and quantitative marketing, regression modeling is automated through Microsoft Excel's worksheet functions and regression modeling engines.

**1. Essential Regression Functions in Excel**  
- **`=SLOPE(known_y's, known_x's)`**: Calculates the regression slope ($b_{yx}$). The dependent variable range ($Y$) must be input first.
- **`=INTERCEPT(known_y's, known_x's)`**: Computes the baseline constant ($a$).
- **`=FORECAST.LINEAR(x, known_y's, known_x's)`**: Directly estimates $\hat{Y}$ for a specified predictor value $x$ using the OLS equation.
- **`=STEYX(known_y's, known_x's)`**: Calculates the standard error of estimate ($S_e$), measuring residual scatter around the line.

**2. Full Regression Table via Data Analysis Toolpak**  
For executive reporting, analysts run the comprehensive regression tool:
1. Navigate to `Data` > `Data Analysis` > **Regression** > `OK`.
2. Input the `Input Y Range` (dependent variable, e.g., Sales) and `Input X Range` (independent variable, e.g., Advertising).
3. Check `Labels` if header titles are included in row 1.
4. Check `Residual Plots` and `Line Fit Plots` to visually inspect error homoscedasticity.
5. Excel outputs an executive three-part summary table:
   - **Regression Statistics:** Multiple R ($r$), R Square ($r^2$), Adjusted R Square, Standard Error ($S_e$), and Sample Size ($N$).
   - **ANOVA Table:** F-test statistic and Significance F ($p$-value) verifying overall model validity.
   - **Parameter Table:** Coefficients for Intercept and Slope, standard errors, t-statistics, $p$-values, and 95% confidence intervals.

## Beyond the Syllabus

Enterprise forecasting extends simple linear regression into multidimensional models:

- **Multiple Linear Regression (MLR):** Modeling outcome $Y$ as a function of multiple simultaneous predictors ($Y = \beta_0 + \beta_1 X_1 + \beta_2 X_2 + \cdots + \beta_k X_k + \varepsilon$).
- **Dummy Variable Modeling:** Incorporating categorical variables (such as seasonal quarters, customer gender, or geographical region) using binary 0/1 indicator variables.
- **Logistic Regression (Logit):** Modeling binary outcome probabilities (such as loan default: 1 = Default, 0 = Non-Default) where standard linear regression produces invalid predictions outside $[0, 1]$.
- **Time-Series Distributed Lag Models:** Capturing delayed advertising effects where promotional spending in current month $t$ influences sales in months $t+1$ and $t+2$.

## Quick Revision Box

- Regression models functional dependence of dependent variable $Y$ on independent variable $X$.
- Population model: $Y = \beta_0 + \beta_1 X + \varepsilon$; Sample line: $\hat{Y} = a + bX$.
- Ordinary Least Squares (OLS) minimizes the sum of squared vertical residuals: $\sum e_i^2 = \sum (Y_i - \hat{Y}_i)^2$.
- OLS residuals sum to zero: $\sum e_i = 0$; the regression line passes through centroid $(\bar{X}, \bar{Y})$.
- Slope formula: $b_{yx} = \frac{N \sum XY - (\sum X)(\sum Y)}{N \sum X^2 - (\sum X)^2} = r \left(\frac{\sigma_y}{\sigma_x}\right)$.
- Intercept formula: $a = \bar{Y} - b_{yx} \bar{X}$.
- Correlation is the geometric mean of regression slopes: $r = \pm \sqrt{b_{yx} \cdot b_{xy}}$.
- $b_{yx}$, $b_{xy}$, and $r$ must always have the identical algebraic sign.
- If $r = \pm 1$, lines coincide ($\theta = 0^\circ$); if $r = 0$, lines are perpendicular ($\theta = 90^\circ$).
- In Excel: `=SLOPE(y's, x's)` computes $b$; `=INTERCEPT(y's, x's)` computes $a$; `=FORECAST.LINEAR(x, y's, x's)` predicts $\hat{Y}$.

## Exam-Style Questions

### Short questions
1. Differentiate between correlation analysis and regression analysis in two sentences.
2. State the two mathematical conditions minimized by the Ordinary Least Squares (OLS) method.
3. Why are there two separate lines of regression in bivariate analysis?
4. Write the formula for the regression slope $b_{yx}$ in terms of Pearson's $r$ and standard deviations $\sigma_x$ and $\sigma_y$.
5. If $b_{yx} = 1.6$ and $b_{xy} = 0.4$, calculate the coefficient of correlation ($r$).
6. What is the coordinate point at which the two regression lines always intersect?
7. State what happens to the angle between the two regression lines when $r = \pm 1$ and when $r = 0$.
8. Identify the Excel functions used to compute the regression intercept and regression slope.

### 5-mark questions
1. State and explain four core assumptions of the classical simple linear regression model under the Gauss-Markov Theorem.
2. Prove that the correlation coefficient is the geometric mean of the two regression coefficients ($r = \pm \sqrt{b_{yx} \cdot b_{xy}}$), and explain why both coefficients must have the same algebraic sign.
3. The equations of two regression lines are given as $2X + 3Y = 18$ and $X + 2Y = 11$. Identify which line represents $Y$ on $X$ and which represents $X$ on $Y$, and calculate the mean values $\bar{X}$ and $\bar{Y}$.
4. A company calculates the following summary metrics from 10 pairs of data on sales promotion expense ($X$) and sales revenue ($Y$): $\bar{X} = 20$, $\bar{Y} = 80$, $\sigma_x = 4$, $\sigma_y = 12$, and $r = 0.80$. Find the regression equation of $Y$ on $X$ and forecast sales revenue when promotion expense is NPR 25,000.
5. Explain the managerial interpretation of the regression slope ($b$) and regression intercept ($a$), providing illustrative corporate examples for each.

### 10-mark questions
1. The following data shows the unit prices ($X$, in NPR) and weekly sales quantities ($Y$, in hundreds) of a consumer product across eight retail territories:

| Territory | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Price ($X$) | 15 | 18 | 20 | 22 | 25 | 28 | 30 | 32 |
| Quantity ($Y$) | 45 | 40 | 38 | 35 | 30 | 25 | 22 | 17 |

Calculate:  
a) The regression line of Quantity ($Y$) on Price ($X$).  
b) The regression line of Price ($X$) on Quantity ($Y$).  
c) The coefficient of correlation ($r$) using the regression slopes.  
d) Estimate the expected weekly sales volume if the retail price is fixed at NPR 26.
2. "The Ordinary Least Squares method provides Best Linear Unbiased Estimators only when Gauss-Markov assumptions are satisfied." Critically discuss this statement. Explain the consequences of violating homoscedasticity and zero autocorrelation, and illustrate how residual plots diagnose model defects.
3. Describe the end-to-end execution of Regression Modeling in Microsoft Excel. Explain how to prepare raw data, generate an executive scatter diagram with a fitted regression trendline and $R^2$ equation, and interpret the ANOVA and parameter output tables generated by the Data Analysis Toolpak.

## Model Answers

1. **Short Answer (2 Marks): Differentiate between correlation and regression.**  
Correlation measures the direction and relative strength of mutual linear association between two variables without distinguishing cause and effect. In contrast, regression establishes a directional functional relationship that models how a dependent response variable ($Y$) changes in response to changes in an independent explanatory variable ($X$), enabling quantitative forecasting.

2. **Short Answer (2 Marks): Calculate $r$ given $b_{yx} = 1.6$ and $b_{xy} = 0.4$.**  
Using the geometric mean property:
$$r = \pm \sqrt{b_{yx} \cdot b_{xy}} = \sqrt{1.6 \times 0.4} = \sqrt{0.64} = +0.80$$
Since both regression slopes are positive, $r = +0.80$.

3. **5-Mark Answer: Finding Mean Values and Identifying Regression Lines.**  
Given the two regression equations:
1) $2X + 3Y = 18$
2) $X + 2Y = 11$

*Step 1: Determine the Mean Values ($\bar{X}$ and $\bar{Y}$)*  
Since both regression lines intersect at the point of means $(\bar{X}, \bar{Y})$, we solve the equations simultaneously:  
From (2): $X = 11 - 2Y$.  
Substitute into (1):  
$$2(11 - 2Y) + 3Y = 18 \Longrightarrow 22 - 4Y + 3Y = 18 \Longrightarrow 22 - Y = 18 \Longrightarrow Y = 4$$
Substitute $Y = 4$ into $X = 11 - 2(4) = 11 - 8 = 3$.  
Therefore, the sample means are:
$$\bar{X} = 3 \quad \text{and} \quad \bar{Y} = 4$$

*Step 2: Identify the Correct Regression Lines*  
Assume equation (1) is $Y$ on $X$:  
$$3Y = 18 - 2X \Longrightarrow Y = 6 - \frac{2}{3}X \Longrightarrow b_{yx} = -\frac{2}{3} = -0.667$$
Assume equation (2) is $X$ on $Y$:  
$$X = 11 - 2Y \Longrightarrow b_{xy} = -2$$
Check the product of slopes:
$$b_{yx} \cdot b_{xy} = \left(-\frac{2}{3}\right) \times (-2) = \frac{4}{3} = 1.333 > 1.0$$
Because $b_{yx} \cdot b_{xy} = r^2$ cannot exceed 1.0, our initial assumption is mathematically invalid!

*Reverse the Assumption:*  
Let equation (2) be $Y$ on $X$:  
$$2Y = 11 - X \Longrightarrow Y = \frac{11}{2} - \frac{1}{2}X \Longrightarrow b_{yx} = -\frac{1}{2} = -0.50$$
Let equation (1) be $X$ on $Y$:  
$$2X = 18 - 3Y \Longrightarrow X = 9 - \frac{3}{2}Y \Longrightarrow b_{xy} = -\frac{3}{2} = -1.50$$
Check product:
$$b_{yx} \cdot b_{xy} = (-0.50) \times (-1.50) = 0.75 \le 1.0 \quad (\text{Valid!})$$
**Conclusion:**  
- Line of $Y$ on $X$ is $X + 2Y = 11$.  
- Line of $X$ on $Y$ is $2X + 3Y = 18$.  
- Means: $\bar{X} = 3, \bar{Y} = 4$. Correlation: $r = -\sqrt{0.75} = -0.866$.

4. **10-Mark Answer: Comprehensive Price-Demand Regression and Forecasting.**  
We construct the bivariate calculation table for the eight retail territories ($N = 8$):

| Territory | Price ($X$) | Quantity ($Y$) | $X^2$ | $Y^2$ | $X \cdot Y$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 15 | 45 | 225 | 2,025 | 675 |
| 2 | 18 | 40 | 324 | 1,600 | 720 |
| 3 | 20 | 38 | 400 | 1,444 | 760 |
| 4 | 22 | 35 | 484 | 1,225 | 770 |
| 5 | 25 | 30 | 625 | 900 | 750 |
| 6 | 28 | 25 | 784 | 625 | 700 |
| 7 | 30 | 22 | 900 | 484 | 660 |
| 8 | 32 | 17 | 1,024 | 289 | 544 |
| **Total** | **$\sum X = 190$** | **$\sum Y = 252$** | **$\sum X^2 = 4,766$** | **$\sum Y^2 = 8,592$** | **$\sum XY = 5,579$** |

**a) Regression Line of Quantity ($Y$) on Price ($X$):**  
$$\bar{X} = \frac{190}{8} = 23.75 \quad \text{and} \quad \bar{Y} = \frac{252}{8} = 31.50$$
$$\text{Numerator} = N \sum XY - (\sum X)(\sum Y) = 8(5,579) - (190)(252) = 44,632 - 47,880 = -3,248$$
$$\text{Denom}_X = N \sum X^2 - (\sum X)^2 = 8(4,766) - (190)^2 = 38,128 - 36,100 = 2,028$$
$$b_{yx} = \frac{-3,248}{2,028} = -1.6016 \approx -1.60$$
$$a = \bar{Y} - b_{yx} \bar{X} = 31.50 - (-1.6016 \times 23.75) = 31.50 + 38.038 = 69.538 \approx 69.54$$
$$\text{Equation of } Y \text{ on } X: \quad \hat{Y} = 69.54 - 1.60 X$$

**b) Regression Line of Price ($X$) on Quantity ($Y$):**  
$$\text{Denom}_Y = N \sum Y^2 - (\sum Y)^2 = 8(8,592) - (252)^2 = 68,736 - 63,504 = 5,232$$
$$b_{xy} = \frac{-3,248}{5,232} = -0.6208 \approx -0.62$$
$$c = \bar{X} - b_{xy} \bar{Y} = 23.75 - (-0.6208 \times 31.50) = 23.75 + 19.555 = 43.305 \approx 43.31$$
$$\text{Equation of } X \text{ on } Y: \quad \hat{X} = 43.31 - 0.62 Y$$

**c) Coefficient of Correlation ($r$):**  
Since both slopes are negative, $r$ is negative:
$$r = -\sqrt{b_{yx} \cdot b_{xy}} = -\sqrt{(-1.6016) \times (-0.6208)} = -\sqrt{0.99427} = -0.9971$$
**Interpretation:** There exists an almost perfect negative linear relationship ($r \approx -0.997$) between price and quantity demanded.

**d) Forecast of Sales Quantity when Price = NPR 26 ($X = 26$):**  
$$\hat{Y} = 69.538 - 1.6016(26) = 69.538 - 41.642 = 27.896 \text{ hundred units} \approx 2,790 \text{ units}$$

## Common Mistakes to Avoid

- **Using the Wrong Regression Line for Prediction:** Using the regression line of $X$ on $Y$ to forecast $Y$ from $X$; to forecast $Y$ from known $X$, always use the line of $Y$ on $X$ ($\hat{Y} = a + bX$).
- **Mismatched Slope Signs in Correlation:** Assigning a positive sign to $r$ when regression slopes $b_{yx}$ and $b_{xy}$ are both negative; $r$ must always share the identical negative sign.
- **Accepting $b_{yx} \cdot b_{xy} > 1$:** Failing to check whether the product of regression slopes exceeds 1.0; if it does, the two lines have been misidentified.
- **Extrapolating Beyond the Observed Data Range:** Predicting outcomes for values of $X$ far beyond the observed minimum and maximum sample points, where linear assumptions may break down completely.
- **Confusing Mathematical Invariance:** Assuming regression coefficients are invariant to changes of scale; while correlation $r$ is independent of scale, regression slopes change when measurement units change ($b_{uv} = \frac{k}{h} b_{xy}$).
- **Ignoring Residual Homoscedasticity:** Overlooking residual fanning patterns, which indicate heteroscedasticity and undermine regression confidence intervals.
- **Inverting Variable Order in Excel Functions:** Entering independent variables first in Excel formulas like `=SLOPE()` or `=LINEST()`; Excel strictly requires the dependent variable array ($Y$) first.
