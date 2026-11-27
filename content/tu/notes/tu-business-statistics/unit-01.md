## Unit overview
Describing data using graphs and tables forms the empirical foundation of quantitative business analysis and evidence-based management. This unit introduces students to the principles of data classification, frequency distribution construction, exploratory visual summarization, and tabular presentation essential for managerial decision-making. Students will master the mathematical derivation of class intervals using Sturges' Rule, the construction and interpretation of stem-and-leaf displays, comparative bar charts, pie diagrams, frequency histograms, and cumulative frequency ogive curves, alongside practical spreadsheet implementation in Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Descriptive Statistics** | Methods of organizing, summarizing, and presenting raw numerical data in an informative tabular, graphical, or numerical format. |
| **Frequency Distribution** | A tabular arrangement that groups raw data into mutually exclusive class intervals showing the number of observations belonging to each class. |
| **Sturges' Rule** | A mathematical guideline used to calculate the optimal number of class intervals ($k = 1 + 3.322 \log_{10} N$) for a continuous dataset of size $N$. |
| **Class Boundaries (True Limits)** | The exact mathematical dividing points between continuous class intervals that eliminate gaps between adjacent classes. |
| **Class Mark (Mid-Point)** | The arithmetic average of the lower and upper limits of a class interval ($m = \frac{L + U}{2}$), representing the central value of the class. |
| **Stem-and-Leaf Display** | An exploratory data technique that splits each numerical observation into a leading "stem" and a trailing "leaf" to show shape while retaining raw data values. |
| **Histogram** | A set of adjacent vertical bars whose areas are proportional to the frequencies of continuous class intervals, with no gaps between contiguous bars. |
| **Ogive (Cumulative Frequency Curve)** | A line graph plotting cumulative frequencies (either "less-than" or "more-than") against class boundaries, whose intersection pinpoints the median. |

## Uses of Statistics in Business

In modern commerce, statistics is the science of transforming raw transactional data into actionable managerial intelligence. Business organizations operate under constant environmental uncertainty, volatile market demands, and competitive pressure; empirical statistical analysis provides the objective basis for strategic planning, operational control, and financial risk mitigation.

**1. Primary Managerial Functions Powered by Statistics**  
- **Market Research & Consumer Analytics:** Retailers, telecommunications providers, and consumer goods manufacturers analyze customer purchasing patterns, brand preferences, price sensitivity, and demographic distributions to design targeted promotional campaigns and product portfolios.
- **Production Planning & Quality Control (SQC):** Industrial manufacturing plants monitor process variance using statistical process control charts, identifying defect rates, tool wear, and machine calibration deviations to ensure Six Sigma standards.
- **Financial Analysis & Portfolio Management:** Commercial banks, investment funds, and microfinance institutions utilize probability models, dispersion metrics, and time-series forecasting to evaluate credit default risk, price equity derivatives, and allocate capital efficiently.
- **Human Resource Planning & Workforce Optimization:** Organizations analyze employee turnover rates, training return on investment, compensation equity across departments, and productivity metrics to optimize talent acquisition and retention.

> **Example:**  
> A commercial bank operating across Nepal collects daily customer deposit volumes across its Kathmandu Valley branches. By applying descriptive statistics, the regional branch manager calculates that 70% of counter deposits occur between 11:00 AM and 2:00 PM, allowing the bank to optimize teller staffing schedules during peak operational hours and reduce customer queue times from 25 minutes to under 8 minutes.

**2. Statistics as a Catalyst for Risk Reduction**  
Every strategic managerial choice involves trade-offs under imperfect information. By replacing subjective intuition with objective quantitative evidence, business statistics minimizes cognitive biases, measures sampling variability, and quantifies the probability of commercial failure before capital is committed.

> **Key point:**  
> Statistics does not eliminate business risk; rather, it measures and prices risk, enabling managers to calculate expected payoffs and establish statistical confidence bounds around strategic forecasts.

## Scope of Statistics in Business

The scope of business statistics encompasses the entire lifecycle of quantitative investigation, from data collection and exploratory visualization to inferential testing and econometric modeling.

**1. Functional Domains of Business Application**  
- **Accounting & Auditing:** External and internal auditors cannot inspect every ledger entry in a multi-billion-rupee enterprise. They employ statistical sampling theory to select representative audit samples, verifying internal compliance and estimating population error rates within rigorous error margins.
- **Economics & Macroeconomic Forecasting:** Corporate economists evaluate national indicators—such as consumer price index (CPI) inflation rates, foreign exchange reserves, gross domestic product (GDP) growth trajectories, and balance of payments statistics—to forecast interest rate shifts and corporate purchasing power.
- **Marketing & Brand Management:** Modern digital commerce platforms utilize A/B split testing, regression modeling, and customer segmentation matrices to evaluate marketing conversion funnels and predict customer lifetime value (CLV).
- **Supply Chain & Inventory Management:** Logistics managers compute economic order quantities (EOQ), safety stock levels, and lead-time probability distributions to avoid stockouts while minimizing holding costs in distribution warehouses.

**2. Limitations of Business Statistics**  
While statistics provides indispensable analytical power, business managers must recognize its inherent structural boundaries:
- **Statistics Deals Only with Aggregates:** Statistical laws apply to collective groups and large samples; they cannot predict the exact behavior of an isolated individual customer or single transactional event with certainty.
- **Statistics Focuses on Measurable Quantitative Phenomena:** Qualitative attributes—such as employee loyalty, leadership charisma, creative innovation, and brand prestige—cannot be measured directly unless converted into proxy quantitative rating scales.
- **Results are Probabilistic, Not Absolute Truths:** Statistical conclusions are derived under specific assumptions and carry margins of sampling error; they express mathematical likelihood rather than absolute certainty.
- **Susceptibility to Misuse and Distortion:** Selective sampling, truncated graphical axes, and biased framing can deliberately manipulate statistical outputs to present deceptive corporate narratives.

> **Warning:**  
> A famous corporate adage reminds business analysts: *"Figures do not lie, but liars can figure."* Statistical models are only as valid as the integrity of the underlying data and the ethical competence of the researcher.

## Frequency Distributions

A frequency distribution is a tabular summary of data showing the number (frequency) of observations falling into each of several non-overlapping categories or intervals. Transforming an unorganized array of raw transactional figures into a structured frequency table is the first step in exploratory business data analysis.

**1. Types of Frequency Distributions**  
- **Categorical (Qualitative) Distribution:** Classifies non-numerical data (e.g., payment modes: *Cash, Fonepay/QR, Debit Card, Credit Card*) by counting frequency and percentage share.
- **Discrete Frequency Distribution:** Formed from isolated whole numbers with no intermediate fractional values (e.g., daily machine breakdowns: 0, 1, 2, 3).
- **Continuous (Grouped) Frequency Distribution:** Formed when observations represent continuous measurements (e.g., employee salaries, product shelf life, weekly revenues) grouped into continuous intervals.

**2. Mathematical Construction of Continuous Class Intervals**  
When constructing a grouped frequency table from raw data of size $N$, analysts must determine the optimal number of classes ($k$) and the class interval width ($h$).

> **Formula:**  
> According to **Sturges' Rule**, the recommended number of class intervals ($k$) is given by:
> $$k = 1 + 3.322 \log_{10}(N)$$
> The width of each class interval ($h$) is calculated as:
> $$h = \frac{\text{Range}}{k} = \frac{X_{\max} - X_{\min}}{k}$$
> Where:
> - $k$: Recommended number of classes (rounded to the nearest integer).
> - $N$: Total number of observations in the dataset.
> - $X_{\max}$: Highest observed value in the dataset.
> - $X_{\min}$: Lowest observed value in the dataset.
> - $\text{Range}$: Difference between the maximum and minimum observations.
> - $h$: Uniform class interval size (conveniently rounded to a clean round number like 5, 10, 50, or 100).

| Symbol | Mathematical Parameter | Strategic Meaning in Data Organization |
| :--- | :--- | :--- |
| $N$ | Total sample size | Total volume of raw empirical observations |
| $k$ | Number of class intervals | Granularity of data aggregation |
| $X_{\max}$ | Maximum observation | Upper boundary of the raw data range |
| $X_{\min}$ | Minimum observation | Lower boundary of the raw data range |
| $\text{Range}$ | Extreme value spread | Total dispersion of the sample values |
| $h$ | Class interval width | Uniform width of each continuous class group |
| $m$ | Class mid-point | Arithmetic average representing the class ($\frac{L+U}{2}$) |
| $f_i$ | Class frequency | Number of observations occurring within class $i$ |

**Numerical Example: Step-by-Step Construction of a Frequency Table**  
Suppose a regional retail distributor records the weekly sales turnover (in thousands of NPR) across $N = 60$ independent grocery marts in Pokhara. The lowest weekly sales figure recorded is $X_{\min} = \text{NPR } 15,000$ and the highest is $X_{\max} = \text{NPR } 85,000$.

*Step 1: Calculate the Number of Classes ($k$)*  
$$k = 1 + 3.322 \log_{10}(60) = 1 + 3.322(1.77815) = 1 + 5.907 = 6.907 \approx 7 \text{ classes}$$

*Step 2: Calculate the Range and Class Interval Width ($h$)*  
$$\text{Range} = X_{\max} - X_{\min} = 85 - 15 = 70 \text{ thousand NPR}$$
$$h = \frac{\text{Range}}{k} = \frac{70}{7} = 10 \text{ thousand NPR}$$

*Step 3: Construct the Exclusive Grouped Frequency Table*  
Using exclusive continuous class boundaries (where the upper limit of one class is excluded from that class and included as the lower limit of the next):

| Weekly Sales Class (NPR '000) | Class Mid-Point ($m$) | Frequency ($f$) | Relative Frequency ($rf = f/N$) | Percentage (%) | Cumulative Freq (Less-Than) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 15 – 25 | 20 | 4 | 0.067 | 6.7% | 4 |
| 25 – 35 | 30 | 8 | 0.133 | 13.3% | 12 |
| 35 – 45 | 40 | 16 | 0.267 | 26.7% | 28 |
| 45 – 55 | 50 | 18 | 0.300 | 30.0% | 46 |
| 55 – 65 | 60 | 9 | 0.150 | 15.0% | 55 |
| 65 – 75 | 70 | 3 | 0.050 | 5.0% | 58 |
| 75 – 85 | 80 | 2 | 0.033 | 3.3% | 60 |
| **Total** | — | **60** | **1.000** | **100.0%** | — |

> **Remember:**  
> In exclusive classification (e.g., 15–25, 25–35), an exact value of 25 belongs to the 25–35 class, ensuring no ambiguity. In inclusive classification (e.g., 15–24, 25–34), true class boundaries must be established by subtracting 0.5 from lower limits and adding 0.5 to upper limits before drawing histograms.

## Stem-and-Leaf Plots

A stem-and-leaf plot is an exploratory data analysis (EDA) technique pioneered by statistician John Tukey. It organizes quantitative data into a visual distribution similar to a horizontal histogram while preserving every individual raw data value.

**1. Structural Anatomy of a Stem-and-Leaf Display**  
Each numerical value is partitioned into two components:
- **Stem:** The leading digit or digits representing the broader grouping class.
- **Leaf:** The trailing final digit representing the specific individual observation.

**2. Worked Construction of a Stem-and-Leaf Plot**  
Consider the daily customer service response times (in minutes) recorded for 25 customer inquiries at an e-commerce call center in Lalitpur:
`12, 15, 18, 21, 22, 24, 25, 27, 28, 28, 31, 33, 35, 36, 38, 39, 40, 42, 44, 45, 48, 51, 53, 56, 59`

- Stems correspond to the tens digits: 1, 2, 3, 4, 5.
- Leaves correspond to the units digits:

```
Stem | Leaf                     Frequency
-----------------------------------------
  1  | 2  5  8                      3
  2  | 1  2  4  5  7  8  8          7
  3  | 1  3  5  6  8  9             6
  4  | 0  2  4  5  8                5
  5  | 1  3  6  9                   4
-----------------------------------------
Key: 2 | 5 = 25 minutes (N = 25)
```

**3. Managerial Advantages of Stem-and-Leaf Displays**  
- **Zero Information Loss:** Unlike a histogram or frequency table where raw values are submerged into broad class frequencies, every original observation remains readable in the leaves.
- **Immediate Detection of Skewness and Outliers:** The length of each leaf row displays modal concentration and skewness instantly.
- **Facilitates Rapid Calculation of Median and Quartiles:** Because leaves are arranged in ascending rank order, analysts can count directly to the median position without reconstructing an array.

## Bar Diagrams

A bar diagram represents discrete categories or temporal variables using a series of separate, equidistant rectangular bars. The height (or length) of each bar is directly proportional to the magnitude or frequency of the variable it represents.

**1. Typologies of Bar Diagrams in Business**  
- **Simple Bar Diagram:** Displays a single categorical variable across groups (e.g., total sales revenue across five retail branches).
- **Sub-Divided (Component) Bar Diagram:** Each bar is partitioned into proportional component segments to show total magnitude and internal composition simultaneously (e.g., total sales broken down into cash, mobile banking, and credit card receipts).
- **Percentage Sub-Divided Bar Diagram:** Normalizes all bar heights to 100%, emphasizing relative percentage composition rather than absolute magnitudes across years or departments.
- **Multiple (Grouped) Bar Diagram:** Places two or more adjacent bars side by side for each category, enabling direct comparison of related variables (e.g., comparing budgeted expenditure versus actual expenditure across departments).

```
+-------------------------------------------------------------+
|                     BAR DIAGRAM TYPOLOGIES                  |
+-------------------------------------------------------------+
| Simple Bar        | Single metric across categories         |
| Multiple Bar      | Direct comparison of 2-3 related metrics|
| Component Bar     | Total magnitude + internal part breakdown|
| Percentage Bar    | Relative percentage share normalized 100%|
+-------------------------------------------------------------+
```

| Feature | Simple Bar Diagram | Multiple Bar Diagram | Component Bar Diagram |
| :--- | :--- | :--- | :--- |
| **Number of Variables** | 1 variable | 2 to 4 related variables | 1 aggregate variable split into components |
| **Visual Comparison** | Across categories only | Between variables within each category | Internal parts within the total |
| **Calculation Needed** | Direct values | Grouped values | Cumulative segment heights |
| **Best Used For** | Total sales by branch | Quarterly revenue vs cost | Total cost broken into labor, rent, materials |

> **Exam tip:**  
> Always maintain uniform bar widths and equal spacing between bars. Never merge the bars together in a bar diagram; continuous bars without gaps represent a histogram, which is reserved exclusively for continuous variables!

## Pie Diagrams

A pie diagram (or circle chart) is a circular statistical graphic divided into radial slices or sectors. The central angle and arc length of each sector are directly proportional to the relative quantity or percentage share of that category within the total aggregate.

**1. Mathematical Calculation of Sector Angles**  
Because a complete circle encompasses $360^\circ$ at its center, each category's component value must be converted into an equivalent angular proportion.

> **Formula:**  
> The sector angle ($\theta_i$) for category $i$ is calculated as:
> $$\theta_i = \left(\frac{f_i}{\sum f_i}\right) \times 360^\circ = \text{Relative Frequency}_i \times 360^\circ$$
> Where:
> - $\theta_i$: Degree angle of sector $i$ at the center of the circle.
> - $f_i$: Absolute value or frequency of category $i$.
> - $\sum f_i$: Sum of all category frequencies ($N$ or total aggregate).
> - $\sum \theta_i = 360^\circ$.

**Worked Example: Annual Corporate Revenue Breakdown**  
An FMCG manufacturing company in Biratnagar reports an annual gross turnover of NPR 100 million across four product lines:
- Groceries: NPR 40 million
- Personal Care & Cosmetics: NPR 25 million
- Packaged Snacks & Beverages: NPR 20 million
- Household Cleaning: NPR 15 million

*Step 1: Compute Proportions and Central Sector Angles*  

| Product Category | Revenue (NPR Millions) | Proportion ($\frac{f_i}{\sum f_i}$) | Percentage (%) | Sector Angle ($\theta_i = \text{Prop} \times 360^\circ$) |
| :--- | :---: | :---: | :---: | :---: |
| Groceries | 40 | $\frac{40}{100} = 0.40$ | 40.0% | $0.40 \times 360^\circ = 144^\circ$ |
| Personal Care | 25 | $\frac{25}{100} = 0.25$ | 25.0% | $0.25 \times 360^\circ = 90^\circ$ |
| Packaged Snacks | 20 | $\frac{20}{100} = 0.20$ | 20.0% | $0.20 \times 360^\circ = 72^\circ$ |
| Household Cleaning | 15 | $\frac{15}{100} = 0.15$ | 15.0% | $0.15 \times 360^\circ = 54^\circ$ |
| **Total** | **100** | **1.00** | **100.0%** | **$360^\circ$** |

*Verification:*  
$$144^\circ + 90^\circ + 72^\circ + 54^\circ = 360^\circ \quad (\text{Exact closure verified})$$

**2. Guidelines for Effective Pie Chart Design**  
- Limit the chart to 4 to 6 sectors; having more than 7 categories creates thin, unreadable slivers.
- Arrange sectors in descending order of magnitude clockwise, beginning from the 12 o'clock vertical position.
- Label each sector directly with its category name and percentage rather than forcing the reader to decode a complex separate legend.

## Histograms

A histogram is a two-dimensional graphical display of a continuous frequency distribution consisting of adjacent vertical rectangles erected over true class boundaries. Unlike bar diagrams, there are no physical spaces or gaps between adjacent bars because the underlying quantitative variable is mathematically continuous.

![Frequency Histogram and Frequency Polygon](/notes-media/tu-business-statistics/unit-01/fig-01-frequency-histogram.svg)

**1. Core Principles of Histogram Construction**  
- **X-Axis (Horizontal):** True class boundaries (lower and upper limits) of continuous intervals.
- **Y-Axis (Vertical):** Class frequencies ($f$) when class widths are uniform, or frequency densities ($\frac{f}{h}$) when class widths are unequal.
- **Area Proportionality Rule:** The area of each rectangle is directly proportional to the frequency of that class. For equal class widths ($h$), the height of each bar is directly proportional to frequency.

**2. Superimposing the Frequency Polygon**  
A frequency polygon is a continuous line graph derived directly from the histogram:
- Mark the mid-point ($m$) at the top of each histogram bar at height equal to class frequency.
- Connect adjacent mid-points with straight line segments using a ruler.
- Extend the polygon to the horizontal axis at both ends by connecting to the mid-points of hypothetical adjacent classes with zero frequency (one class width below the lowest class and one class width above the highest class).
- **Mathematical Property:** The total area enclosed under the frequency polygon equals the total area enclosed under the histogram.

**3. Graphical Determination of the Mode**  
The histogram provides a direct geometric method to locate the modal value of a dataset without using algebraic formulas:
- Identify the highest rectangle, which represents the **modal class**.
- Draw a straight line from the upper left corner of the modal rectangle to the upper left corner of the succeeding rectangle.
- Draw a second straight line from the upper right corner of the modal rectangle to the upper right corner of the preceding rectangle.
- From the intersection point of these two diagonals, drop a perpendicular line to the horizontal axis. The point where this perpendicular intersects the X-axis gives the graphical **Mode**.

## Ogive Curves

An ogive (pronounced *oh-jive*) is a smooth cumulative frequency line curve plotted on a Cartesian plane. It provides an efficient graphical instrument for determining partition values—including the median, quartiles ($Q_1, Q_3$), deciles, and percentiles—as well as analyzing cumulative performance thresholds.

![Cumulative Frequency Ogive Curves](/notes-media/tu-business-statistics/unit-01/fig-02-ogive-curves.svg)

**1. The Two Varieties of Ogive Curves**  
- **"Less-Than" Ogive (Ascending Curve):**  
  - Cumulative frequencies are calculated by accumulating class frequencies from the lowest class upward.
  - Upper class boundaries are plotted on the X-axis against their corresponding "less-than" cumulative frequencies on the Y-axis.
  - The curve rises continuously from lower left to upper right, terminating at total frequency $N$.
- **"More-Than" Ogive (Descending Curve):**  
  - Cumulative frequencies are calculated by accumulating class frequencies from the highest class downward.
  - Lower class boundaries are plotted on the X-axis against their corresponding "more-than" cumulative frequencies on the Y-axis.
  - The curve falls continuously from upper left to lower right, terminating at zero.

**2. Graphical Determination of the Median ($M_d$)**  
There are two distinct methods for locating the median using ogive curves:
- **Method 1 (Intersection Method):** Plot both the "less-than" and "more-than" ogives on the exact same coordinate axes. From their unique point of intersection, drop a perpendicular to the horizontal X-axis. The coordinate on the X-axis represents the **Median**.
- **Method 2 (Single Ogive Method):** On a "less-than" ogive curve, locate the position $\frac{N}{2}$ on the vertical Y-axis. Draw a horizontal line from $\frac{N}{2}$ to intersect the ogive curve. From that point on the curve, drop a perpendicular to the X-axis to read the Median.

> **Mnemonic:**  
> Remember the **L-U-M-L** rule for cumulative ogive plotting:  
> - **L**ess-than ogives use **U**pper boundaries.  
> - **M**ore-than ogives use **L**ower boundaries.

## Excel Problems and Computational Applications

In modern corporate environments, statistical analysis is automated using spreadsheet software like Microsoft Excel. Business analysts must master core Excel statistical formulas, functions, and charting engines to process large enterprise datasets.

**1. Essential Statistical Functions in Excel**  
- **`=COUNT(range)`**: Calculates total sample size $N$ from numerical entries.
- **`=MIN(range)`** and **`=MAX(range)`**: Extracts extreme values $X_{\min}$ and $X_{\max}$ to compute range.
- **`=FREQUENCY(data_array, bins_array)`**: An array function entered across multiple cells (or dynamic array in Excel 365) that calculates frequencies for defined upper bin limits.
- **`=SUM(range)`**: Sums frequencies to verify that $\sum f_i = N$.

**2. Step-by-Step Procedure for Frequency Distribution in Excel**  
- **Step 1: Set up Data and Bins:** Enter raw observations in Column A (e.g., `A2:A61`). In Column C, enter upper class limits as the bin array (`C2:C8` with values: 25, 35, 45, 55, 65, 75, 85).
- **Step 2: Apply the FREQUENCY Formula:** Select the output cell range `D2:D8` and enter `=FREQUENCY(A2:A61, C2:C8)`. Press `Ctrl + Shift + Enter` (in legacy Excel) to populate the frequency array.
- **Step 3: Generate a Histogram:** Select the frequency output, navigate to the `Insert` ribbon, select `Column Chart` > `2-D Clustered Column`. Right-click the chart columns, choose `Format Data Series`, and reduce `Gap Width` to **0%** so the bars touch continuously, creating an authentic statistical histogram.
- **Step 4: Generate Ogives using Scatter / Line Chart:** In adjacent columns, calculate cumulative frequencies using `=SUM($D$2:D2)`. Insert a `Scatter with Smooth Lines and Markers` chart, setting the Upper Limits as X-values and Cumulative Frequencies as Y-values to render a "less-than" ogive.

> **Example:**  
> A financial analyst at an insurance brokerage in Kathmandu inputs 200 client claim amounts into Excel. By typing `=FREQUENCY(Claims_Data, Bins_Data)` and generating a histogram with 0% gap width, the analyst immediately spots a severe right-skewed distribution, discovering that while 85% of claims are under NPR 50,000, 5% of catastrophic claims exceed NPR 500,000.

## Beyond the Syllabus

Quantitative visualization is evolving through modern computational tools and business intelligence dashboards:

- **Interactive Dashboards (Power BI and Tableau):** Modern corporations replace static paper histograms with dynamic, cross-filtering dashboards where clicking a bar instantly updates related financial metrics.
- **Violin Plots and Density Estimates (KDE):** Advanced data science uses kernel density estimation (KDE) and violin plots to visualize probability distributions and multi-modal clustering beyond standard histogram binning.
- **Automated Anomaly Detection via Python/R:** Machine learning scripts parse transactional logs using automated IQR thresholds, highlighting fraudulent financial transactions before aggregations occur.
- **Datawrapper & Modern Web Graphics:** Web-native SVG and D3.js charting engines that render responsive, accessible visualizations conforming to WCAG visual contrast standards.

## Quick Revision Box

- Statistics converts raw business data into structured quantitative evidence for risk reduction and strategic forecasting.
- Sturges' Rule for class intervals: $k = 1 + 3.322 \log_{10}(N)$; class width $h = \frac{X_{\max} - X_{\min}}{k}$.
- In exclusive class intervals, the upper limit is excluded from that class; in inclusive intervals, convert to true class boundaries by adjusting $\pm 0.5$.
- Stem-and-leaf plots split numbers into stems (leading digits) and leaves (trailing digits), retaining all raw data values.
- Bar charts feature separate bars with gaps for categorical data; histograms feature touching bars for continuous data.
- Sector angle for a pie chart: $\theta_i = \left(\frac{f_i}{\sum f_i}\right) \times 360^\circ$; total angles must sum exactly to $360^\circ$.
- A histogram's highest bar identifies the modal class; diagonal intersections locate the Mode graphically.
- Ogives plot cumulative frequencies: less-than ogives use upper class boundaries; more-than ogives use lower boundaries.
- The intersection point of the less-than and more-than ogives yields the exact graphical Median ($N/2$).
- In Excel, `=FREQUENCY(data_array, bins_array)` calculates grouped frequencies; setting Gap Width to 0% forms a true histogram.

## Exam-Style Questions

### Short questions
1. State Sturges' Rule for determining the number of class intervals in a continuous frequency distribution.
2. Differentiate between a bar diagram and a histogram in two sentences.
3. What is a stem-and-leaf display, and what unique advantage does it hold over a standard histogram?
4. Write the formula used to calculate the central sector angle of a category in a pie diagram.
5. Explain the distinction between exclusive and inclusive frequency distributions.
6. How is the statistical Median determined graphically using cumulative frequency ogive curves?
7. Explain the function of the class mark (mid-point) in grouped statistical computations.
8. State the purpose of setting "Gap Width" to 0% when creating a histogram in Microsoft Excel.

### 5-mark questions
1. Explain the primary uses and limitations of statistics in modern business management.
2. A sample of $N = 100$ branch audit scores yields a minimum score of 22 and a maximum score of 98. Using Sturges' Rule, calculate the optimal number of class intervals and the class width, and describe how to construct the exclusive frequency table.
3. Describe the four major typologies of bar diagrams (simple, multiple, sub-divided, and percentage), highlighting the specific business scenarios where each is best applied.
4. Explain the construction of "less-than" and "more-than" ogive curves. How do their coordinate plots differ, and why does their intersection correspond to the median?
5. The following figures represent the monthly sales of 20 retail outlets (in NPR '000): `32, 35, 38, 41, 42, 44, 45, 48, 52, 53, 55, 56, 58, 61, 64, 65, 68, 72, 75, 78`. Construct an ordered stem-and-leaf display and interpret the distribution.

### 10-mark questions
1. "Tabular and graphical presentations are not mere illustrations; they are essential analytical instruments for managerial decision-making." Critically discuss this statement. Compare histograms, frequency polygons, and ogives in detail, explaining their construction procedures, mathematical properties, and methods for locating partition values graphically.
2. The weekly wages (in NPR '00) of 80 workers in a manufacturing enterprise in Birgunj are distributed as follows:

| Weekly Wages (NPR '00) | Number of Workers ($f$) |
| :---: | :---: |
| 20 – 30 | 8 |
| 30 – 40 | 14 |
| 40 – 50 | 22 |
| 50 – 60 | 18 |
| 60 – 70 | 12 |
| 70 – 80 | 6 |

Construct both the "less-than" and "more-than" cumulative frequency tables. Explain step by step how to plot both ogives on graph paper, determine the median wage graphically, and verify the result using the continuous median interpolation formula.
3. Detail the end-to-end process of data summarization in Microsoft Excel. Explain how to prepare raw data arrays, define bin limits, execute the `=FREQUENCY()` array formula, construct a professional continuous histogram, and generate cumulative percentage ogives for executive reporting.

## Model Answers

1. **Short Answer (2 Marks): Differentiate between a bar diagram and a histogram.**  
A bar diagram displays discrete categories or qualitative groups using separate, equidistant rectangular bars with gaps between them. In contrast, a histogram displays continuous quantitative data grouped into class intervals using adjacent rectangles whose edges touch with zero gap, reflecting the unbroken continuity of the underlying scale.

2. **Short Answer (2 Marks): Write the formula for the sector angle in a pie chart and verify its total.**  
The central sector angle ($\theta_i$) for category $i$ is calculated as:
$$\theta_i = \left(\frac{f_i}{\sum f_i}\right) \times 360^\circ$$
The sum of all sector angles across all $k$ categories must equal the complete circumference angle: $\sum_{i=1}^{k} \theta_i = 360^\circ$.

3. **5-Mark Answer: Sturges' Rule Calculation and Frequency Table Construction.**  
For a dataset of $N = 100$ observations with lowest value $X_{\min} = 22$ and highest value $X_{\max} = 98$:

*Step 1: Calculate the Number of Class Intervals ($k$)*  
Applying Sturges' Rule:
$$k = 1 + 3.322 \log_{10}(100) = 1 + 3.322(2.000) = 1 + 6.644 = 7.644 \approx 8 \text{ classes}$$

*Step 2: Calculate the Range and Class Width ($h$)*  
$$\text{Range} = X_{\max} - X_{\min} = 98 - 22 = 76$$
$$h = \frac{\text{Range}}{k} = \frac{76}{8} = 9.5 \approx 10 \text{ units}$$

*Step 3: Construct the Exclusive Class Boundaries*  
Choosing a convenient lower limit of 20 to encompass $X_{\min} = 22$ with a uniform width of $h = 10$, the 8 exclusive continuous classes are:  
`20–30, 30–40, 40–50, 50–60, 60–70, 70–80, 80–90, 90–100`.  
In this exclusive framework, each boundary point (e.g., 30) is counted exclusively in the upper class (30–40), preventing overlapping tally counts.

4. **10-Mark Answer: Graphical Determination and Algebraic Verification of Median Wage.**  
Given the weekly wage distribution of 80 workers, we construct the cumulative frequency schedules:

| Wage Class (NPR '00) | Frequency ($f$) | Upper Boundary | Less-Than cf | Lower Boundary | More-Than cf |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 20 – 30 | 8 | 30 | 8 | 20 | 80 |
| 30 – 40 | 14 | 40 | 22 | 30 | 72 |
| 40 – 50 | 22 | 50 | 44 | 40 | 58 |
| 50 – 60 | 18 | 60 | 62 | 50 | 36 |
| 60 – 70 | 12 | 70 | 74 | 60 | 18 |
| 70 – 80 | 6 | 80 | 80 | 70 | 6 |
| **Total** | **$N = 80$** | — | — | — | — |

**Graphical Determination Procedure:**  
1. Plot the "Less-Than" ogive by taking Upper Boundaries on the X-axis (`30, 40, 50, 60, 70, 80`) against Less-Than cf on the Y-axis (`8, 22, 44, 62, 74, 80`). Connect points smoothly.
2. Plot the "More-Than" ogive on the same graph by taking Lower Boundaries on the X-axis (`20, 30, 40, 50, 60, 70`) against More-Than cf on the Y-axis (`80, 72, 58, 36, 18, 6`).
3. Locate the point where the two ogives intersect. At this intersection, the cumulative frequency equals $\frac{N}{2} = \frac{80}{2} = 40$.
4. Drop a vertical perpendicular from this intersection point to the X-axis. The point of incidence reads approximately **NPR 48.18** (in hundreds, i.e., NPR 4,818).

**Algebraic Verification via Interpolation Formula:**  
$$\text{Median Position} = \frac{N}{2} = \frac{80}{2} = 40\text{th item}$$
Looking at the Less-Than cf column, the 40th item falls in the class **40 – 50** ($cf = 44$).  
Parameters:
- Lower boundary ($L$) = $40$
- Cumulative frequency preceding modal class ($cf_0$) = $22$
- Frequency of median class ($f_m$) = $22$
- Class width ($h$) = $10$

$$\text{Median} = L + \frac{\frac{N}{2} - cf_0}{f_m} \times h = 40 + \frac{40 - 22}{22} \times 10 = 40 + \left(\frac{18}{22}\right) \times 10 = 40 + 8.1818 = 48.18 \text{ (hundreds NPR)}$$
$$\text{Actual Median Wage} = 48.1818 \times 100 = \text{NPR } 4,818.18$$
The algebraic calculation matches the graphical ogive intersection point, validating the empirical accuracy of the visual method.

## Common Mistakes to Avoid

- **Confusing Bar Charts with Histograms:** Leaving spaces or gaps between bars when drawing a histogram; continuous histograms must have touching rectangles with zero gap.
- **Plotting Ogives Against Wrong Class Limits:** Plotting "less-than" cumulative frequencies against lower boundaries instead of upper boundaries, or "more-than" frequencies against upper boundaries.
- **Ignoring Class Width Differences in Histograms:** Plotting raw frequency heights directly when class intervals are unequal; analysts must calculate frequency density ($\frac{f}{h}$) to prevent distorted visual areas.
- **Overcrowding Pie Charts:** Dividing a pie chart into more than 7 small slices, creating unreadable fragments that confuse readers.
- **Truncating the Vertical Axis Without Indication:** Starting the frequency Y-axis at a non-zero number without a visible axis break (kink or zigzag line), which visually exaggerates minor differences between categories.
- **Misinterpreting Exclusive Class Intervals:** Counting an observation that lands exactly on a boundary into both adjacent classes; boundary values belong exclusively to the succeeding class.
- **Misapplying Sturges' Rule:** Blindly adopting fractional class widths resulting from Sturges' formula instead of rounding to clean, practical managerial intervals (such as 5, 10, 20, or 50).
- **Forgetting to Close the Frequency Polygon:** Ending a frequency polygon floating in the air at the highest frequency instead of extending both ends down to the horizontal axis at zero-frequency mid-points.
