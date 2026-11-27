## Unit overview
Probability theory provides the mathematical language and quantitative calculus required to analyze uncertainty and manage risk in commercial decision-making. In modern business management, strategic choices—such as launching new product lines, underwriting insurance policies, granting commercial credit, or investing in capital assets—must be executed under incomplete information. This unit introduces students to sample spaces and random experiments, event typologies, classical, empirical, and subjective probability concepts, the addition and multiplication laws of probability, conditional probability, Bayesian updating, and spreadsheet probability modeling in Microsoft Excel.

## Key terms

| Term | Simple Meaning |
| :--- | :--- |
| **Random Experiment** | An activity or trial whose outcome cannot be predicted with certainty in advance, but whose set of all possible outcomes is completely known. |
| **Sample Space ($S$)** | The exhaustive set of all possible elementary outcomes of a random experiment. |
| **Event ($E$)** | Any subset of a sample space representing a specific collection of experimental outcomes. |
| **Mutually Exclusive Events** | Events that cannot occur simultaneously in a single trial ($A \cap B = \emptyset$). |
| **Independent Events** | Two events such that the occurrence or non-occurrence of one has zero mathematical influence on the probability of the other. |
| **Conditional Probability** | The probability that event $B$ will occur given the specific condition that event $A$ has already occurred. |
| **Prior Probability** | The initial baseline probability assigned to an event before new empirical evidence or sample information is gathered. |
| **Posterior Probability** | The revised, updated probability of an event calculated after incorporating new evidence using Bayes' Theorem. |

## Sample Space and Random Experiments

A random experiment is any operational process whose exact outcome cannot be known in advance, even though it can be repeated under identical conditions.

**1. The Nature of Random Experiments in Business**  
In corporate environments, random experiments do not merely involve rolling dice or drawing playing cards; they represent everyday commercial trials:
- Submitting a formal bid for a public infrastructure construction tender (Outcomes: *Won, Lost*).
- Launching an e-commerce digital marketing campaign and recording consumer response (Outcomes: *Conversion, Click-through without purchase, Bounce*).
- Auditing a commercial loan portfolio (Outcomes: *Performing, Substandard, Doubtful, Loss*).

**2. The Sample Space ($S$)**  
The sample space represents the universal set of all mutually exclusive elementary outcomes.
- **Discrete Sample Space:** Consists of a finite or countably infinite list of separate outcomes (e.g., number of customer arrivals at an ATM during lunch hour: $S = \{0, 1, 2, 3, \dots\}$).
- **Continuous Sample Space:** Consists of an unbroken continuum of real numbers (e.g., the exact operational life of an electric vehicle battery: $S = \{t \in \mathbb{R} \mid t \ge 0\}$).

> **Example:**  
> A quality assurance officer at a garment factory in Biratnagar inspects two shirts randomly selected from an assembly line. Let $G$ denote an acceptable good shirt and $D$ denote a defective shirt.  
> The sample space is:  
> $$S = \{(G, G), (G, D), (D, G), (D, D)\}$$  
> The event $E$ of observing "at least one defective shirt" is the subset: $E = \{(G, D), (D, G), (D, D)\}$.

## Events and Event Typologies

In probability calculus, an event is any subset of the sample space $S$. Events are classified into several structural categories based on their operational relationships:

**1. Primary Event Classifications**  
- **Simple (Elementary) Event:** An event containing exactly one single sample point (e.g., observing $(G, G)$).
- **Compound Event:** An event formed by combining two or more elementary outcomes (e.g., observing at least one defective item).
- **Certain Event:** An event that is certain to occur on every trial, containing the entire sample space: $P(S) = 1.0$.
- **Impossible (Null) Event:** An event containing no sample points, which can never occur: $P(\emptyset) = 0.0$.
- **Complementary Event ($A'$ or $A^c$):** The event that $A$ does not occur, consisting of all sample points in $S$ not in $A$:
  $$P(A') = 1 - P(A)$$

**2. Critical Relational Distinctions**  
- **Mutually Exclusive (Disjoint) Events:** Two events $A$ and $B$ cannot happen together. If one occurs, the other is precluded:
  $$A \cap B = \emptyset \quad \Longrightarrow \quad P(A \cap B) = 0$$
  *Business Example:* An investment proposal being simultaneously accepted and rejected by the board.
- **Collectively Exhaustive Events:** A set of events whose union encompasses the entire sample space, guaranteeing that at least one must occur:
  $$A_1 \cup A_2 \cup \cdots \cup A_k = S \quad \Longrightarrow \quad \sum_{i=1}^k P(A_i) = 1.0$$
- **Independent Events:** The probability of $B$ occurring is unaffected by whether $A$ has occurred:
  $$P(B|A) = P(B) \quad \text{and} \quad P(A|B) = P(A)$$

| Event Relationship | Mathematical Condition | Joint Probability $P(A \cap B)$ | Business Illustration |
| :--- | :--- | :--- | :--- |
| **Mutually Exclusive** | $A \cap B = \emptyset$ | $P(A \cap B) = 0$ | A quarterly financial audit reporting a net profit vs net loss |
| **Independent** | $P(B \text{ given } A) = P(B)$ | $P(A \cap B) = P(A) \cdot P(B)$ | Rainfall in Pokhara and Google equity stock prices in New York |
| **Dependent** | $P(B \text{ given } A) \neq P(B)$ | $P(A \cap B) = P(A) \cdot P(B \text{ given } A)$ | Prime lending rate increase and corporate borrowing demand |

## Classical, Empirical, and Subjective Probability Concepts

To assign a numerical probability value $P(E)$ to an event (where $0 \le P(E) \le 1$), business analysts rely on three foundational philosophical paradigms:

**1. The Classical (A Priori) Approach**  
Founded on the assumption that all experimental outcomes are equally likely. If a random experiment has $n$ mutually exclusive and equally likely elementary outcomes, and $m$ of these outcomes are favorable to event $A$:
$$P(A) = \frac{m}{n} = \frac{\text{Number of Favorable Outcomes}}{\text{Total Number of Exhaustive Outcomes}}$$
*Limitation:* Requires that outcomes be equally likely prior to experimentation, which rarely applies to complex business environments.

**2. The Empirical (Relative Frequency) Approach**  
Defines probability as the long-run relative frequency of an event observed over a very large number of repeated empirical trials:
$$P(A) = \lim_{n \to \infty} \left(\frac{f_A}{n}\right)$$
Where $f_A$ is the number of times event $A$ occurred in $n$ identical historical trials.  
*Business Example:* Actuarial life insurance tables and warranty claim forecasting, where thousands of historical claims establish loss probabilities.

**3. The Subjective Approach**  
Quantifies an individual decision-maker's personal degree of belief in the likelihood of a unique event, based on expert judgment, qualitative market insights, and intuition.  
*Business Example:* An entrepreneur assessing an 80% probability that a newly proposed tech startup will secure Series A venture capital funding.

> **Key point:**  
> Regardless of which approach is applied, all probabilities must obey Kolmogorov's three fundamental axioms:  
> 1) $0 \le P(E) \le 1$ for every event $E$.  
> 2) $P(S) = 1.0$ for the certain sample space.  
> 3) $P(A \cup B) = P(A) + P(B)$ for any two mutually exclusive events.

> **Mnemonic:**  
> To remember the classical axioms of probability, recall the **Z-O-U** rules:  
> - **Z**ero minimum: $0 \le P(E)$ for all events.  
> - **O**ne total: $P(S) = 1.0$ for the certain sample space.  
> - **U**nion addition: $P(A \cup B) = P(A) + P(B)$ for disjoint events.

## Addition Laws of Probability

The addition theorem calculates the probability that **at least one** of two or more events will occur (the union $A \cup B$, expressed colloquially as "Event $A$ OR Event $B$").

![Venn Architecture of Probability Addition Laws](/notes-media/tu-business-statistics/unit-05/fig-01-probability-venn-laws.svg)

**1. Special Addition Law for Mutually Exclusive Events**  
When events $A$ and $B$ are disjoint (cannot occur simultaneously, $A \cap B = \emptyset$):

> **Formula:**  
> $$P(A \cup B) = P(A) + P(B)$$
> For $k$ mutually exclusive events:
> $$P(A_1 \cup A_2 \cup \cdots \cup A_k) = P(A_1) + P(A_2) + \cdots + P(A_k)$$

**2. General Addition Law for Non-Mutually Exclusive Events**  
When events $A$ and $B$ can occur together ($A \cap B \neq \emptyset$), simply adding $P(A)$ and $P(B)$ double-counts their overlapping intersection. Subtracting the joint intersection corrects this double-counting:

> **Formula:**  
> $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
> For three non-mutually exclusive events:
> $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$$

**Worked Example: Commercial Bank Loan Applicant Screening**  
A credit risk assessment of 500 small-and-medium enterprise (SME) loan applicants in Kathmandu reveals that:
- 60% of applicants possess audited financial statements ($P(A) = 0.60$).
- 40% of applicants possess prime commercial real estate collateral ($P(B) = 0.40$).
- 25% of applicants possess both audited financials and prime collateral ($P(A \cap B) = 0.25$).

*Step 1: Calculate the Probability that a Random Applicant Qualifies on At Least One Criterion ($P(A \cup B)$)*  
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.60 + 0.40 - 0.25 = 0.75 \quad (75\%)$$

*Step 2: Calculate the Probability that an Applicant Fails Both Criteria*  
$$P(\text{Neither}) = 1 - P(A \cup B) = 1 - 0.75 = 0.25 \quad (25\%)$$

## Multiplication Laws of Probability

The multiplication theorem calculates the probability of the simultaneous joint occurrence of two or more events (the intersection $A \cap B$, expressed colloquially as "Event $A$ AND Event $B$").

**1. General Multiplication Law for Dependent Events**  
When the probability of one event depends upon the occurrence of the other:

> **Formula:**  
> $$P(A \cap B) = P(A) \cdot P(B|A) = P(B) \cdot P(A|B)$$
> For three dependent events:
> $$P(A \cap B \cap C) = P(A) \cdot P(B|A) \cdot P(C|A \cap B)$$

**2. Special Multiplication Law for Independent Events**  
When events $A$ and $B$ are statistically independent, $P(B|A) = P(B)$:

> **Formula:**  
> $$P(A \cap B) = P(A) \cdot P(B)$$
> For $k$ independent events:
> $$P(A_1 \cap A_2 \cap \cdots \cap A_k) = P(A_1) \cdot P(A_2) \cdots P(A_k)$$

**Worked Example: Supply Chain Logistics Reliability**  
A manufacturer in Butwal relies on three independent courier logistics partners to deliver components from Kathmandu, Birgunj, and Pokhara. The probability of on-time delivery for each carrier is:
$$P(C_1) = 0.90, \quad P(C_2) = 0.85, \quad P(C_3) = 0.80$$

*Calculate the Probability that All Three Shipments Arrive on Time:*  
Because carrier operations are independent:
$$P(C_1 \cap C_2 \cap C_3) = P(C_1) \cdot P(C_2) \cdot P(C_3) = 0.90 \times 0.85 \times 0.80 = 0.612 \quad (61.2\%)$$

*Calculate the Probability that At Least One Shipment is Delayed:*  
$$P(\text{At least one delayed}) = 1 - P(\text{All on time}) = 1 - 0.612 = 0.388 \quad (38.8\%)$$

## Conditional Probability and Bayes' Theorem

Conditional probability evaluates how the probability of an event is updated or revised in light of new information.

![Probability Tree Architecture and Bayes' Theorem](/notes-media/tu-business-statistics/unit-05/fig-02-probability-tree-bayes.svg)

**1. Formula for Conditional Probability**  
The conditional probability of event $B$ given that event $A$ has occurred (provided $P(A) > 0$) is:
$$P(B|A) = \frac{P(A \cap B)}{P(A)}$$

**2. Bayes' Theorem and Posterior Probability Updating**  
Developed by Reverend Thomas Bayes, **Bayes' Theorem** provides a mathematical mechanism for revising prior probabilities into posterior probabilities upon observing empirical evidence.

Let $A_1, A_2, \dots, A_k$ represent a set of mutually exclusive and collectively exhaustive prior states of nature (with known prior probabilities $P(A_i)$). Let $B$ represent an observed event or test signal with known conditional likelihoods $P(B|A_i)$.

> **Formula:**  
> The posterior probability that state $A_i$ occurred, given the observed evidence $B$, is:
> $$P(A_i|B) = \frac{P(A_i \cap B)}{P(B)} = \frac{P(A_i) \cdot P(B|A_i)}{\sum_{j=1}^k P(A_j) \cdot P(B|A_j)}$$

| Symbol | Mathematical Parameter | Strategic Meaning in Bayesian Risk Analysis |
| :--- | :--- | :--- |
| $P(A_i)$ | Prior Probability | Baseline historical likelihood before new evidence |
| $P(B \text{ given } A_i)$ | Conditional Likelihood | Reliability or accuracy rate of the test signal |
| $P(A_i \cap B)$ | Joint Probability | Probability that state $A_i$ exists AND test $B$ occurs |
| $P(B)$ | Total Probability | Overall probability of observing evidence $B$ |
| $P(A_i \text{ given } B)$ | Posterior Probability | Updated probability of state $A_i$ after observing $B$ |

**Comprehensive Numerical Example: Industrial Machine Quality Audit**  
A manufacturing plant in Hetauda operates two production lines:
- **Line 1 ($A_1$):** Produces 70% of daily output ($P(A_1) = 0.70$) with a defect rate of 5% ($P(D|A_1) = 0.05$).
- **Line 2 ($A_2$):** Produces 30% of daily output ($P(A_2) = 0.30$) with a defect rate of 15% ($P(D|A_2) = 0.15$).

A product selected at random from the central warehouse is inspected and found to be **defective ($D$)**. What is the probability that this defective item was manufactured on Line 1?

*Step 1: Construct the Bayesian Probability Table*  

| Production Line ($A_i$) | Prior Prob $P(A_i)$ | Defect Rate $P(D \text{ given } A_i)$ | Joint Prob $P(A_i \cap D)$ | Posterior Prob $P(A_i \text{ given } D)$ |
| :---: | :---: | :---: | :---: | :---: |
| Line 1 ($A_1$) | 0.70 | 0.05 | 0.035 | 0.4375 (43.75%) |
| Line 2 ($A_2$) | 0.30 | 0.15 | 0.045 | 0.5625 (56.25%) |
| **Total** | **1.00** | — | **$P(D) = 0.080$** | **1.0000 (100.0%)** |

*Step 2: Managerial Decision Interpretation*  
- Total overall defect rate in the warehouse is $P(D) = 8.0\%$.  
- Prior to inspection, an analyst would assume a 70% chance that an item came from Line 1.  
- However, once an item is verified to be defective, the posterior probability that it came from Line 1 drops to **43.75%**, while the probability that it originated from Line 2 surges to **56.25%**. Management should focus machine recalibration resources primarily on Line 2.

## Probability Modeling in Microsoft Excel

Spreadsheet applications allow analysts to compute probabilities, simulate permutations and combinations, and build automated Bayesian decision models.

**1. Core Combinatorial and Probability Functions in Excel**  
- **`=FACT(number)`**: Computes factorials ($n! = n \times (n-1) \times \cdots \times 1$).
- **`=PERMUT(n, r)`**: Calculates permutations ($^n P_r = \frac{n!}{(n-r)!}$), counting ordered arrangements.
- **`=COMBIN(n, r)`**: Calculates combinations ($^n C_r = \frac{n!}{r!(n-r)!}$), counting unordered groupings.
- **`=PROB(x_range, prob_range, lower_limit, [upper_limit])`**: Calculates the probability that a discrete random variable falls within defined limits.

**2. Building an Automated Bayes' Theorem Template in Excel**  
To construct a reusable Bayesian decision calculator:
1. In Column A, list the mutually exclusive prior states ($A_1, A_2, \dots$).
2. In Column B, enter prior probabilities $P(A_i)$, ensuring `=SUM(B2:B4) = 1.0`.
3. In Column C, enter conditional likelihoods $P(B|A_i)$.
4. In Column D, calculate joint probabilities using the formula `=B2*C2`.
5. In cell `D5`, compute total probability using `=SUM(D2:D4)`.
6. In Column E, calculate posterior probabilities using `=D2/$D$5`. Copy down.

## Beyond the Syllabus

Quantitative risk management extends introductory probability into advanced financial systems:

- **Markov Chains & State Transitions:** Modeling how retail banking customers transition between loan states (*Current $\rightarrow$ 30-day Overdue $\rightarrow$ 90-day Default*) over monthly billing cycles.
- **Monte Carlo Risk Simulations:** Executing 10,000 randomized iterations in financial models to generate probability distributions for Net Present Value (NPV) under oil price volatility.
- **Copula Modeling in Credit Risk:** Advanced mathematical functions that link marginal probability distributions to model joint default correlations during market crashes.
- **Bayesian Machine Learning (Naive Bayes Classifiers):** Text classification algorithms that filter spam emails and categorize customer sentiment based on word probability updating.

## Quick Revision Box

- Sample Space ($S$) is the exhaustive set of all elementary outcomes; Event ($E$) is any subset of $S$.
- Mutually exclusive events cannot occur together ($A \cap B = \emptyset$); Independent events do not affect each other ($P(B|A) = P(B)$).
- Addition Law (Disjoint): $P(A \cup B) = P(A) + P(B)$.
- Addition Law (Overlapping): $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- Conditional Probability: $P(B|A) = \frac{P(A \cap B)}{P(A)}$.
- Multiplication Law (Dependent): $P(A \cap B) = P(A) \cdot P(B|A)$.
- Multiplication Law (Independent): $P(A \cap B) = P(A) \cdot P(B)$.
- Bayes' Theorem updates prior probabilities into posterior probabilities: $P(A_i|B) = \frac{P(A_i)P(B|A_i)}{\sum P(A_j)P(B|A_j)}$.
- Combinations: $^n C_r = \frac{n!}{r!(n-r)!}$; Permutations: $^n P_r = \frac{n!}{(n-r)!}$.
- In Excel: `=COMBIN(n, r)` calculates combinations; `=PERMUT(n, r)` calculates permutations.

## Exam-Style Questions

### Short questions
1. Define a sample space and provide an illustrative business example.
2. Differentiate between mutually exclusive events and independent events.
3. State the General Addition Law of probability for two non-mutually exclusive events.
4. If $P(A) = 0.40$, $P(B) = 0.50$, and $P(A \cap B) = 0.20$, calculate $P(A \cup B)$.
5. Write the formula for conditional probability $P(B|A)$.
6. State the Special Multiplication Law for two independent events.
7. Explain the distinction between prior probability and posterior probability in Bayes' Theorem.
8. State the Excel function used to compute combinations ($^n C_r$).

### 5-mark questions
1. Explain the classical, empirical (relative frequency), and subjective approaches to probability. Highlight the managerial limitations of each approach.
2. A commercial bank receives 100 loan applications. 40 applicants have high net worth ($A$), 50 applicants have steady corporate employment ($B$), and 20 applicants have both. Calculate the probability that a randomly chosen applicant has:  
a) High net worth or steady corporate employment.  
b) Neither high net worth nor steady corporate employment.  
c) Steady corporate employment given that they have high net worth.
3. State Bayes' Theorem. Explain the structural steps required to construct a Bayesian probability table for risk decision-making.
4. Two independent suppliers, $S_1$ and $S_2$, submit bids for a construction project in Kathmandu. The probability of $S_1$ completing the job on schedule is $0.85$, and the probability of $S_2$ completing on schedule is $0.90$. Calculate the probability that:  
a) Both suppliers complete on schedule.  
b) At least one supplier completes on schedule.  
c) Neither supplier completes on schedule.
5. In an executive selection committee of 6 men and 4 women, a subcommittee of 3 members is chosen at random. Find the probability that the subcommittee contains:  
a) Exactly 2 men and 1 woman.  
b) At least 1 woman.

### 10-mark questions
1. A corporate conglomerate manufactures consumer electronics across three regional factories:
- Factory A produces 50% of total goods with a defect rate of 2%.
- Factory B produces 30% of total goods with a defect rate of 3%.
- Factory C produces 20% of total goods with a defect rate of 5%.

An electronic device chosen at random from retail inventory is found to be defective ($D$).  
a) Calculate the total probability that a randomly selected unit is defective ($P(D)$).  
b) Using Bayes' Theorem, calculate the posterior probabilities that the defective unit came from Factory A, Factory B, and Factory C.  
c) Identify which factory management should prioritize for manufacturing quality audits and explain the business rationale.
2. "Probability calculus is the fundamental foundation of rational managerial decision-making under uncertainty." Critically discuss this statement. Contrast addition and multiplication theorems in detail, illustrate with Venn diagrams, and explain how probability trees help executives map multi-stage contingent business choices.
3. Explain how probability analysis is implemented in Microsoft Excel. Provide specific worksheet formulas for permutations, combinations, and conditional likelihoods, and design a step-by-step automated spreadsheet template that executes Bayesian updating for credit default risk.

## Model Answers

1. **Short Answer (2 Marks): Differentiate between mutually exclusive and independent events.**  
Mutually exclusive events cannot occur simultaneously in a single trial ($P(A \cap B) = 0$; if one happens, the other cannot). In contrast, independent events can occur together, but the occurrence of one has zero effect on the probability of the other ($P(B|A) = P(B)$ and $P(A \cap B) = P(A) \cdot P(B)$).

2. **Short Answer (2 Marks): Calculate $P(A \cup B)$ given $P(A) = 0.40, P(B) = 0.50, P(A \cap B) = 0.20$.**  
Using the General Addition Law:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.40 + 0.50 - 0.20 = 0.70 \quad (70\%)$$

3. **5-Mark Answer: Loan Applicant Screening Probabilities.**  
Given: $N = 100, n(A) = 40 \Rightarrow P(A) = 0.40$; $n(B) = 50 \Rightarrow P(B) = 0.50$; $n(A \cap B) = 20 \Rightarrow P(A \cap B) = 0.20$.

*a) Probability of High Net Worth or Steady Employment ($P(A \cup B)$):*  
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.40 + 0.50 - 0.20 = 0.70 \quad (70\%)$$

*b) Probability of Neither:*  
$$P(\text{Neither}) = 1 - P(A \cup B) = 1 - 0.70 = 0.30 \quad (30\%)$$

*c) Probability of Steady Employment Given High Net Worth ($P(B|A)$):*  
$$P(B|A) = \frac{P(A \cap B)}{P(A)} = \frac{0.20}{0.40} = 0.50 \quad (50\%)$$

4. **10-Mark Answer: Bayesian Electronics Quality Audit.**  
Given:
- Prior probabilities: $P(A) = 0.50, P(B) = 0.30, P(C) = 0.20$.
- Conditional defect rates: $P(D|A) = 0.02, P(D|B) = 0.03, P(D|C) = 0.05$.

We construct the Bayesian analysis table:

| Factory ($E_i$) | Prior Prob $P(E_i)$ | Defect Rate $P(D \text{ given } E_i)$ | Joint Prob $P(E_i \cap D)$ | Posterior Prob $P(E_i \text{ given } D)$ |
| :---: | :---: | :---: | :---: | :---: |
| Factory A | 0.50 | 0.02 | 0.010 | 0.3448 (34.48%) |
| Factory B | 0.30 | 0.03 | 0.009 | 0.3103 (31.03%) |
| Factory C | 0.20 | 0.05 | 0.010 | 0.3448 (34.48%) |
| **Total** | **1.00** | — | **$P(D) = 0.029$** | **1.0000 (100.0%)** |

**a) Total Probability of Defect ($P(D)$):**  
$$P(D) = 0.010 + 0.009 + 0.010 = 0.029 \quad (2.90\%)$$
The overall warehouse defect rate across all factories combined is 2.90%.

**b) Posterior Probabilities:**  
- $P(A|D) = \frac{0.010}{0.029} = 34.48\%$
- $P(B|D) = \frac{0.009}{0.029} = 31.03\%$
- $P(C|D) = \frac{0.010}{0.029} = 34.48\%$

**c) Managerial Recommendation:**  
While Factory A and Factory C share an identical posterior probability of having produced a defective unit (34.48% each), management should prioritize **Factory C** for immediate quality engineering intervention. Factory C produces only 20% of total volume yet generates 34.48% of defective goods due to its high 5% defect rate. In contrast, Factory A's presence among defects is purely due to its massive 50% production volume despite maintaining the best operational quality (2% defect rate).

## Common Mistakes to Avoid

- **Adding Probabilities of Overlapping Events Without Subtracting Intersection:** Forgetting to subtract $P(A \cap B)$ in the General Addition Law, resulting in probabilities that exceed 1.0.
- **Confusing Conditional Probability Direction:** Treating $P(B|A)$ as identical to $P(A|B)$; the probability of an applicant defaulting given poor credit is completely different from the probability of having poor credit given default.
- **Assuming Independence Without Verification:** Multiplying probabilities directly ($P(A) \cdot P(B)$) without establishing that events are statistically independent.
- **Confusing Mutually Exclusive with Independent Events:** Believing that disjoint events are independent; if two events are mutually exclusive ($P(A \cap B) = 0$), they are highly dependent because the occurrence of one prevents the other!
- **Inverting Bayes' Theorem Denominator:** Summing the conditional likelihoods instead of summing the joint probabilities in the denominator of Bayes' formula.
- **Forgetting that the Sum of Complementary Probabilities Equals 1.0:** Overlooking the relationship $P(A) + P(A') = 1.0$, which simplifies "at least one" calculations.
- **Misapplying Permutations vs. Combinations:** Using permutations when order does not matter (e.g., choosing a committee of 3 employees requires combinations, $^n C_r$).
