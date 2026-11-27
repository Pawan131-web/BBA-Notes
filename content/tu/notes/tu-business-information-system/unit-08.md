## Unit overview
In the era of Big Data and intense algorithmic competition, managerial intuition must be augmented by evidence-based Business Analytics (BA) and Business Intelligence (BI). This unit explores the foundational nature of managerial decision-making, examining Herbert Simon's classic decision phases (Intelligence, Design, Choice, Implementation) across structured, semi-structured, and unstructured problem domains. Students will master the three progressive pillars of business analytics: Descriptive Analytics (reporting historical reality), Predictive Analytics (forecasting future probabilities using statistical regression and machine learning), and Prescriptive Analytics (identifying optimal courses of action using mathematical optimization and simulation). Furthermore, the unit details analytical presentation tools—including multidimensional Online Analytical Processing (OLAP) data cubes, digital executive dashboards, and Geographic Information Systems (GIS).

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Business Analytics (BA)** | The extensive use of data, statistical and quantitative analysis, explanatory and predictive models, and fact-based management to drive business decisions. |
| **Business Intelligence (BI)** | A broad umbrella term encompassing architectures, applications, databases, and analytical tools that transform raw business data into actionable managerial insights. |
| **Descriptive Analytics** | The preliminary stage of analytics that summarizes historical data to answer the fundamental question: "What happened?" |
| **Predictive Analytics** | Advanced statistical techniques and machine learning models that examine historical patterns to forecast future probabilities: "What will happen?" |
| **Prescriptive Analytics** | The highest tier of analytics that utilizes mathematical optimization and simulation algorithms to recommend the best course of action: "What should we do?" |
| **Online Analytical Processing (OLAP)** | A computing methodology that enables managers to interactively slice, dice, drill down, and roll up multidimensional data cubes across various business dimensions. |
| **Dashboard (Executive Dashboard)** | A digital graphical user interface that presents at-a-glance visual displays of Key Performance Indicators (KPIs) through dials, gauges, and heatmaps. |
| **Data Mining** | The computational process of discovering non-obvious, previously unknown, and actionable patterns, correlations, and anomalies within vast datasets. |

## Managerial Decision-Making Roles and the Business Analytics Process
Management is fundamentally the continuous process of making decisions to allocate scarce organizational resources.

![Decision Support System Architecture](/notes-media/tu-business-information-system/unit-08/fig-08-decision-support-architecture.svg)

**1. Mintzberg's Managerial Roles and IT Support:**
Henry Mintzberg identified ten managerial roles grouped into three categories:
- **Interpersonal Roles:** Figurehead, Leader, Liaison (supported by Enterprise Social Networks, video conferencing).
- **Informational Roles:** Monitor, Disseminator, Spokesperson (supported by MIS summary reports, executive dashboards).
- **Decisional Roles:** Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator (supported by Decision Support Systems, optimization models).

**2. Herbert Simon's Decision-Making Process:**
Nobel laureate Herbert Simon modeled decision-making across four sequential phases:
- **Phase 1: Intelligence:** Scanning the internal and external environment to identify problems, bottlenecks, or commercial opportunities.
- **Phase 2: Design:** Formulating, inventing, and developing alternative potential courses of action to resolve the identified problem.
- **Phase 3: Choice:** Evaluating the competing alternatives using quantitative models and selecting the optimal decision alternative.
- **Phase 4: Implementation:** Executing the selected decision alternative in operational reality and monitoring ongoing performance through feedback loops.

**3. Types of Decision Problems:**
- **Structured Decisions:** Routine and repetitive problems with standard solution procedures (e.g., inventory reorder calculation, payroll computation). Completely automatable via TPS.
- **Semi-Structured Decisions:** Problems where only part of the process has a clear answer, requiring both quantitative modeling and managerial human judgment (e.g., setting annual marketing budgets, approving commercial bank loans). Supported by DSS and BI.
- **Unstructured Decisions:** Novel, complex, non-routine problems with no predetermined solution algorithm (e.g., deciding whether to merge with a competitor or launch an unprecedented product line). Supported by EIS and predictive AI.

## Descriptive, Predictive, and Prescriptive Business Analytics Tools
Business analytics is structured across three ascending maturity levels, where each subsequent tier delivers exponentially greater strategic business value.

![The Three Pillars of Business Analytics](/notes-media/tu-business-information-system/unit-08/fig-08-analytics-spectrum.svg)

**1. The Three Pillars of Business Analytics:**

| Analytics Tier | Core Business Question | Quantitative Techniques & Algorithms | Real-World Business Application |
| :--- | :--- | :--- | :--- |
| **1. Descriptive Analytics** | *"What happened?"* | Data aggregation, summary statistics, historical reporting, OLAP data slicing, KPI dashboards | Reviewing quarterly sales volume variances across branches in Nepal |
| **2. Predictive Analytics** | *"What will happen?"* | Multiple linear regression, logistic regression, decision trees, neural networks, time-series forecasting | Credit risk default scoring at commercial banks; predicting customer subscription churn |
| **3. Prescriptive Analytics** | *"What should we do?"* | Linear programming, integer optimization, Monte Carlo simulation, genetic algorithms, decision analysis | Real-time dynamic airline ticket pricing; optimizing nationwide delivery truck routing |

**2. Multidimensional Analysis (OLAP):**
Online Analytical Processing organizes business metrics into multidimensional arrays called **OLAP Cubes**:
- **Dimensions:** Categorical business perspectives (e.g., Product Category, Time/Quarter, Geographic Region).
- **Measures:** Numerical operational facts (e.g., Sales Revenue NPR, Units Sold, Profit Margin).
- **OLAP Navigation Operations:**
  - *Roll-Up:* Aggregating data up the hierarchy (e.g., zooming out from daily sales to annual sales).
  - *Drill-Down:* Breaking data down into finer granularity (e.g., clicking on Province 3 to view individual branch sales in Lalitpur).
  - *Slice and Dice:* Selecting a specific 2D slice (e.g., viewing Beverage sales in Q3 across all cities).
  - *Pivot (Rotate):* Rotating data axes to view the matrix from an alternative angle.

**3. Analytical Presentation Tools:**
- **Executive Dashboards:** Delivering visual real-time operational status via traffic-light indicators (Red = Target Missed, Green = Target Exceeded), drillable charts, and gauge dials.
- **Geographic Information Systems (GIS):** Integrating business database records with spatial geographic mapping coordinates (e.g., mapping bank branch deposit densities across Nepal).

> **Formula Summary:**
> $$\text{Linear Regression Forecast} = \hat{Y} = \beta_0 + \beta_1 X_1 + \beta_2 X_2 + \dots + \beta_k X_k$$
> $$\text{Forecast Accuracy (Mean Absolute Percentage Error - MAPE)} = \left(\frac{1}{n} \sum_{t=1}^n \left|\frac{\text{Actual}_t - \text{Forecast}_t}{\text{Actual}_t}\right|\right) \times 100\%$$

**Formula Symbol Breakdown:**
| Symbol | Definition | Unit / Context |
| :--- | :--- | :--- |
| $\hat{Y}$ | Predicted target business metric (e.g., forecasted sales revenue) | NPR / Units |
| $X_i$ | Explanatory independent predictor variables (e.g., ad spend, price) | Predictor units |
| $\text{MAPE}$ | Standard statistical metric measuring predictive model forecast error | Percentage |

> **Example:**
> An e-commerce platform in Kathmandu deploys predictive analytics to forecast daily delivery parcel volumes ($Y$) based on daily online advertising expenditure ($X$, in NPR '000). Over 5 days, the statistical model generated the following actual vs. forecasted deliveries:
> - Day 1: Actual = $500$, Forecast = $480$ (Error = $|500 - 480| / 500 = 20 / 500 = 0.040$)
> - Day 2: Actual = $620$, Forecast = $650$ (Error = $|620 - 650| / 620 = 30 / 620 = 0.048$)
> - Day 3: Actual = $450$, Forecast = $440$ (Error = $|450 - 440| / 450 = 10 / 450 = 0.022$)
> - Day 4: Actual = $800$, Forecast = $760$ (Error = $|800 - 760| / 800 = 40 / 800 = 0.050$)
> - Day 5: Actual = $550$, Forecast = $580$ (Error = $|550 - 580| / 550 = 30 / 550 = 0.055$)
>
> *Step-by-Step Predictive Accuracy Computation (MAPE):*
> 1. Sum Individual Percentage Errors:
>    $$\sum = 0.040 + 0.048 + 0.022 + 0.050 + 0.055 = 0.215$$
> 2. Calculate Mean Absolute Percentage Error:
>    $$\text{MAPE} = \left(\frac{0.215}{5}\right) \times 100\% = 0.043 \times 100\% = \mathbf{4.3\%}$$
>    *Analysis:* A MAPE of only $4.3\%$ indicates an outstanding model accuracy of $95.7\%$, enabling logistics managers to plan delivery driver rosters with high operational confidence.

> **Mnemonic:** Remember the 4 phases of Herbert Simon's decision model using **I-D-C-I**:
> - **I** - Intelligence (Problem discovery and data gathering)
> - **D** - Design (Formulating alternative solutions)
> - **C** - Choice (Selecting the optimal alternative)
> - **I** - Implementation (Executing the solution and monitoring feedback)

## Beyond the Syllabus
1. **Explainable AI (XAI) in Analytics:** Algorithmic techniques that explain why complex machine learning "black box" models (deep neural networks) made a specific loan rejection or medical recommendation.
2. **Augmented Analytics:** Leveraging automated machine learning (AutoML) and natural language generation to automatically discover patterns and narrate insights without requiring human data scientists.
3. **Data Governance & Ethical Analytics:** Policies ensuring data lineage, ethical algorithmic bias mitigation, and compliance with national privacy regulations.

## Quick Revision Box
- Business Analytics uses statistical modeling and fact-based management to guide decision-making.
- Herbert Simon's 4 decision phases are Intelligence, Design, Choice, and Implementation.
- Decisions are categorized as Structured (routine), Semi-Structured, and Unstructured (novel).
- Descriptive Analytics answers "What happened?" using historical aggregation and dashboards.
- Predictive Analytics answers "What will happen?" using regression and machine learning.
- Prescriptive Analytics answers "What should we do?" using mathematical optimization and simulation.
- OLAP data cubes support slicing, dicing, drilling down, and rolling up multidimensional metrics.
- Executive Dashboards present real-time KPIs visually using dials, charts, and traffic-light alerts.

## Exam-Style Questions
### Short questions
1. Define Business Analytics (BA) and Business Intelligence (BI).
2. List the four phases of Herbert Simon's decision-making model.
3. Differentiate between structured decisions and unstructured decisions.
4. What core question does Descriptive Analytics address?
5. What core question does Predictive Analytics address?
6. What core question does Prescriptive Analytics address?
7. What is an OLAP data cube?
8. Name two navigation operations performed on an OLAP cube.

### 5-mark questions
9. Describe Herbert Simon's four-stage decision-making process with a practical business example.
10. Compare Descriptive, Predictive, and Prescriptive Analytics across questions, techniques, and business value.
11. Explain the architectural features and navigation operations (drill-down, roll-up, slice-and-dice) of OLAP systems.
12. A predictive sales model generates a forecast of 1,200 units for an actual sales demand of 1,260 units. Calculate the absolute percentage error and discuss how predictive models reduce inventory holding costs.

### 10-mark questions
13. Define Business Analytics. Discuss in detail the decision-making environment, Herbert Simon's decision phases, and the three tiers of the analytics maturity spectrum (Descriptive, Predictive, Prescriptive). Illustrate with real-world business applications in banking and retail.
14. "Modern executive dashboards and OLAP data cubes transform raw data warehouses into actionable managerial intelligence." Critically evaluate this statement by examining data visualization, dimensional modeling, and decision support architectures.

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* Differentiate between structured and unstructured managerial decisions.
*Answer:*
- **Structured Decisions:** Routine, repetitive, and well-understood operational problems that have defined, standardized mathematical or algorithmic procedures for finding the optimal solution (e.g., calculating weekly employee payroll withholding tax or computing an Economic Order Quantity). They require minimal subjective judgment and can be fully automated using Information Systems.
- **Unstructured Decisions:** Complex, novel, non-routine strategic challenges where there is no pre-existing algorithmic procedure to guide the decision maker (e.g., deciding whether to launch an unprecedented corporate acquisition or navigate a sudden geopolitical trade embargo). They require deep human intuition, experience, and qualitative evaluation, supported by advanced executive analytics.

**Model Answer 2 (Short Question):**
*Question:* Contrast Predictive Analytics with Prescriptive Analytics.
*Answer:*
- **Predictive Analytics:** Examines historical and real-time data to identify patterns and calculate future probabilities, answering the question: *"What will happen?"* It uses statistical multiple regression, time-series forecasting, and machine learning classification algorithms (e.g., predicting which banking customers have a high likelihood of defaulting on personal loans).
- **Prescriptive Analytics:** Represents the highest maturity tier of business analytics, going beyond forecasting to recommend the specific best course of action and quantify the business consequences of each decision, answering the question: *"What should we do?"* It utilizes mathematical linear optimization, constraint satisfaction algorithms, and Monte Carlo simulation (e.g., determining dynamic real-time seat prices across an airline's global flight network to maximize total flight revenues).

**Model Answer 3 (5-Mark Question):**
*Question:* Describe Herbert Simon's four-stage decision-making process with a practical business example.
*Answer:* Nobel laureate Herbert Simon conceptualized managerial decision-making as a four-stage sequential progression:
1. **Intelligence Phase:** Actively scanning the internal and external environment to recognize that an operational problem or market opportunity exists. *Example:* A commercial bank notices via its monthly MIS reports that customer ATM queues in Biratnagar average an unacceptable 25 minutes.
2. **Design Phase:** Conceiving, inventing, and formulating alternative courses of action to address the problem. *Example:* Management formulates three alternative options: (A) Install two additional ATMs, (B) Partner with nearby rival bank ATM networks, or (C) Promote mobile QR payment alternatives.
3. **Choice Phase:** Evaluating the competing alternatives using financial models and decision analysis, and selecting the optimal alternative. *Example:* Financial modeling reveals that Option C (Mobile QR promotion) delivers the lowest capital cost and highest long-term customer adoption.
4. **Implementation Phase:** Executing the chosen decision alternative in real operations, establishing accountability, and monitoring ongoing performance via feedback control loops to ensure the queueing problem is resolved.

**Model Answer 4 (10-Mark Question):**
*Question:* Define Business Analytics. Discuss in detail the decision-making environment, Herbert Simon's decision phases, and the three tiers of the analytics maturity spectrum (Descriptive, Predictive, Prescriptive). Illustrate with real-world business applications in banking and retail.
*Answer:*
Business Analytics (BA) is the comprehensive discipline that leverages data, statistical and quantitative analysis, explanatory and predictive mathematical models, and fact-based management to drive operational and strategic business decision-making.

**1. Simon's Four Phases of Decision Making:**
- *Intelligence:* Gathering data to identify that an operational problem or commercial opportunity exists.
- *Design:* Formulating and designing alternative potential solutions.
- *Choice:* Evaluating alternatives quantitatively and selecting the optimal alternative.
- *Implementation:* Executing the decision in operational reality and monitoring feedback.

**2. The Three Tiers of Analytics Maturity:**
- **Tier 1: Descriptive Analytics ("What Happened?"):**
  - *Focus:* Synthesizes historical transactional data into structured aggregations and visual executive dashboards.
  - *Tools:* OLAP data cubes, SQL queries, digital KPIs, and slice-and-dice reporting.
  - *Business Application:* A supermarket chain in Kathmandu analyzes monthly sales revenue across departments, discovering that confectionery sales dropped by $12\%$ in winter.
- **Tier 2: Predictive Analytics ("What Will Happen?"):**
  - *Focus:* Leverages historical trends, statistical multiple regression, and machine learning to forecast future probabilities and risks.
  - *Tools:* Time-series analysis, decision trees, logistic regression, and neural networks.
  - *Business Application:* Commercial banks in Nepal (e.g., Nabil Bank) deploy predictive credit scoring models that analyze loan applicant transaction histories, utility payment habits, and age demographics to predict the exact statistical probability of loan default before approving a credit facility.
- **Tier 3: Prescriptive Analytics ("What Should We Do?"):**
  - *Focus:* Goes beyond prediction to mathematically optimize decision outcomes under scarce resource constraints, prescribing the exact actions to take.
  - *Tools:* Linear programming, integer optimization, genetic algorithms, and Monte Carlo simulation.
  - *Business Application:* Commercial airlines (e.g., Buddha Air) deploy dynamic revenue management algorithms that adjust seat prices in real time based on booking velocities, competitor fare changes, and days remaining until departure, automatically prescribing the optimal fare to maximize flight revenue yield.

**Conclusion:**
Moving up the analytics maturity spectrum from descriptive reporting to predictive forecasting and prescriptive optimization enables modern enterprises to replace subjective guesswork with data-driven strategic precision, creating an unshakeable competitive advantage.

## Common Mistakes to Avoid
- Confusing Business Analytics (quantitative modeling and forecasting) with simple basic reporting.
- Confusing Predictive Analytics ("what will happen") with Prescriptive Analytics ("what should we do").
- Forgetting that Herbert Simon's decision phases begin with Intelligence (problem recognition).
- Believing that structured decisions require complex predictive AI (structured decisions are routine and solved with simple deterministic rules).
- Misidentifying OLAP operations (Roll-up zooms out; Drill-down zooms in to finer details).
