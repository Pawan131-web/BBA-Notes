## Unit overview
Decision theory provides a rigorous mathematical and structural framework to assist operations managers in selecting optimal courses of action under conditions of certainty, risk, and severe uncertainty. This unit explores the systematic categorization of decision-making environments and master the classic decision criteria under uncertainty: the optimistic Maximax criterion, the pessimistic Maximin criterion, Savage's Minimax Regret (opportunity loss) criterion, the Laplace principle of equal likelihood, and Hurwicz's criterion of realism. Furthermore, the unit details decision making under risk, covering Expected Monetary Value (EMV), Expected Opportunity Loss (EOL), Expected Value of Perfect Information (EVPI), and multi-stage decision tree modeling for major operational capacity expansions.

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Decision Theory** | An analytical quantitative approach to choosing the optimal decision alternative among competing choices in the face of uncertain future states of nature. |
| **State of Nature** | An uncontrollable future event or scenario (e.g., high market demand, economic recession) that will occur after a decision is made. |
| **Payoff Table** | A mathematical matrix listing decision alternatives along rows, states of nature across columns, and resulting outcomes (profit or cost) in the cells. |
| **Maximax Criterion** | An aggressive, optimistic decision rule that selects the alternative with the maximum of the maximum possible payoffs ("the best of the best"). |
| **Maximin Criterion** | A conservative, risk-averse decision rule that selects the alternative that maximizes the minimum possible payoff ("the best of the worst"). |
| **Minimax Regret** | A decision criterion that minimizes the maximum opportunity loss (regret) suffered from not choosing the best alternative for a given state of nature. |
| **Expected Monetary Value (EMV)** | The weighted average payoff of a decision alternative under risk, calculated using state of nature probabilities: $\text{EMV} = \sum (P_i \times X_i)$. |
| **Decision Tree** | A graphical diagram displaying the chronological sequence of decision choices (square nodes), chance events (circle nodes), and branch payoffs. |

## Decision Making Environment and the Maximax Criterion
Operations managers must commit capital to factory plants, supply contracts, and inventory reserves before future market conditions are fully known.

![Decision Making Environments and Criteria](/notes-media/tu-operations-management/unit-06/fig-06-decision-environment.svg)

**1. Classification of Decision-Making Environments:**
- **Environment of Certainty:** The decision maker knows with $100\%$ certainty which state of nature will occur. Handled using linear programming and deterministic economic order models.
- **Environment of Risk:** The decision maker does not know which state of nature will occur, but possesses reliable historical data to assign objective statistical probabilities to each state ($P(S_i) \ge 0, \sum P(S_i) = 1.0$).
- **Environment of Uncertainty:** The decision maker has zero statistical data and cannot assign probabilities to future states of nature (e.g., launching an unprecedented technological innovation).

**2. The Maximax Criterion (Optimistic Rule):**
The Maximax decision rule is adopted by aggressive, risk-tolerant decision makers:
- *Procedure:* For each decision alternative row in the payoff table, identify the maximum payoff. Then, select the alternative that yields the maximum among these row maximums:
  $$\text{Maximax Choice} = \max_i \left[ \max_j (P_{ij}) \right]$$
- *Operational Meaning:* The manager assumes nature will be benevolent, aiming for the highest jackpot payoff regardless of downside risks.

## The Maximin Criterion for Risk-Averse Decision Making
When facing financial constraints or potential bankruptcy, decision makers adopt conservative risk-hedging strategies.

**1. The Maximin Criterion (Pessimistic Rule / Wald's Criterion):**
Formulated by Abraham Wald, Maximin assumes nature will be hostile:
- *Procedure:* For each decision alternative row, identify the absolute minimum (worst) payoff. Then, select the alternative that maximizes these minimum payoffs:
  $$\text{Maximin Choice} = \max_i \left[ \min_j (P_{ij}) \right]$$
- *Operational Meaning:* Maximin guarantees a "safety floor." The manager ensures that, even if the worst possible economic scenario materializes, the organization suffers the least possible damage.

## Minimax Regret Criterion and Opportunity Loss Analysis
Developed by L.J. Savage, this criterion recognizes that decision makers experience psychological and financial "regret" when looking back and realizing they made a sub-optimal choice.

**1. Concept of Opportunity Loss (Regret):**
Regret is defined as the payoff difference between the best possible outcome for a given state of nature and the outcome actually achieved:
$$\text{Regret Matrix Cell } R_{ij} = (\text{Maximum Payoff in Column } j) - P_{ij}$$

**2. Procedure for Minimax Regret:**
- Construct the regret (opportunity loss) matrix from the payoff table.
- For each decision alternative row, determine the maximum regret value.
- Select the decision alternative that has the minimum among these maximum regret values:
  $$\text{Minimax Regret Choice} = \min_i \left[ \max_j (R_{ij}) \right]$$

## The Laplace Principle of Equal Likelihood
Formulated by Pierre-Simon Laplace, this criterion is grounded in the **Principle of Insufficient Reason**: if there is no evidence to believe that one state of nature is more likely than another, assume that all states of nature are equally probable.

**Procedure for Laplace Criterion:**
- For $n$ possible states of nature, assign an equal probability of $1/n$ to each state.
- Calculate the simple arithmetic mean (average) payoff for each decision alternative row:
  $$\text{Laplace Score for Alternative } i = \frac{1}{n} \sum_{j=1}^n P_{ij}$$
- Select the decision alternative that yields the highest average payoff.

## Hurwicz Realism Criterion and Decision Trees Under Risk
Between extreme optimism (Maximax) and extreme pessimism (Maximin) lies a spectrum of managerial temperament.

![Decision Tree Analysis and EMV Evaluation](/notes-media/tu-operations-management/unit-06/fig-06-decision-tree.svg)

**1. The Hurwicz Criterion of Realism:**
Formulated by Leonid Hurwicz, this rule introduces an **Index of Optimism ($\alpha$)**, where $0 \le \alpha \le 1.0$:
- $\alpha = 1.0$ represents complete optimism (Maximax).
- $\alpha = 0.0$ represents complete pessimism (Maximin).
- For each decision alternative, compute the weighted Hurwicz score:
  $$H_i = \alpha \times (\text{Maximum Payoff in Row } i) + (1 - \alpha) \times (\text{Minimum Payoff in Row } i)$$
- Select the alternative with the maximum Hurwicz score.

**2. Expected Monetary Value (EMV) and Decision Trees Under Risk:**
When probabilities $P(S_j)$ are known:
$$\text{EMV}_i = \sum_{j=1}^n P(S_j) \times P_{ij}$$
- **Expected Value of Perfect Information (EVPI):** The maximum amount a manager should pay for a perfect forecast:
  $$\text{EVPI} = \text{EVwPI} - \text{Maximum EMV}$$
  Where $\text{EVwPI} = \sum P(S_j) \times (\text{Best Payoff in Column } j)$.

> **Example (Comprehensive Payoff Matrix Evaluation):**
> A manufacturing company in Pokhara is deciding on plant capacity. It has three alternatives: Build Large Plant ($A_1$), Build Small Plant ($A_2$), or Subcontract ($A_3$). Future demand states of nature are High Demand ($S_1$, $P=0.6$) and Low Demand ($S_2$, $P=0.4$).
>
> *Payoff Table (Profits in NPR '000):*
> | Alternative | High Demand ($S_1, P=0.6$) | Low Demand ($S_2, P=0.4$) |
> | :--- | :---: | :---: |
> | **$A_1$: Large Plant** | $+800$ | $-200$ |
> | **$A_2$: Small Plant** | $+400$ | $+150$ |
> | **$A_3$: Subcontract** | $+300$ | $+100$ |
>
> *Step-by-Step Computational Evaluations:*
> 1. **Maximax Criterion (Optimistic):**
>    - Row Max: $A_1 = 800$, $A_2 = 400$, $A_3 = 300$.
>    - $\text{Maximax} = \max(800, 400, 300) = \mathbf{800} \implies \text{Select } A_1\text{ (Large Plant)}$.
> 2. **Maximin Criterion (Pessimistic):**
>    - Row Min: $A_1 = -200$, $A_2 = +150$, $A_3 = +100$.
>    - $\text{Maximin} = \max(-200, 150, 100) = \mathbf{150} \implies \text{Select } A_2\text{ (Small Plant)}$.
> 3. **Laplace Criterion (Equal Probability $0.5$):**
>    - Average for $A_1 = (800 - 200)/2 = 300$.
>    - Average for $A_2 = (400 + 150)/2 = 275$.
>    - Average for $A_3 = (300 + 100)/2 = 200$.
>    - $\text{Laplace Choice} = \max(300, 275, 200) = \mathbf{300} \implies \text{Select } A_1\text{ (Large Plant)}$.
> 4. **Minimax Regret Criterion:**
>    - Column Max: $S_1 = 800$, $S_2 = 150$.
>    - *Regret Matrix (Max Column minus Payoff):*
>      - For $A_1$: $S_1 = 800-800 = 0$; $S_2 = 150 - (-200) = 350$. (Max Regret = $350$)
>      - For $A_2$: $S_1 = 800-400 = 400$; $S_2 = 150 - 150 = 0$. (Max Regret = $400$)
>      - For $A_3$: $S_1 = 800-300 = 500$; $S_2 = 150 - 100 = 50$. (Max Regret = $500$)
>    - $\text{Minimax Regret} = \min(350, 400, 500) = \mathbf{350} \implies \text{Select } A_1\text{ (Large Plant)}$.
> 5. **Hurwicz Criterion ($\alpha = 0.7$):**
>    - Score for $A_1 = (0.7 \times 800) + (0.3 \times -200) = 560 - 60 = 500$.
>    - Score for $A_2 = (0.7 \times 400) + (0.3 \times 150) = 280 + 45 = 325$.
>    - Score for $A_3 = (0.7 \times 300) + (0.3 \times 100) = 210 + 30 = 240$.
>    - $\text{Hurwicz Choice} = \max(500, 325, 240) = \mathbf{500} \implies \text{Select } A_1\text{ (Large Plant)}$.
> 6. **Expected Monetary Value (EMV under Risk):**
>    - $\text{EMV}(A_1) = (0.6 \times 800) + (0.4 \times -200) = 480 - 80 = \mathbf{\text{NPR } 400,000}$.
>    - $\text{EMV}(A_2) = (0.6 \times 400) + (0.4 \times 150) = 240 + 60 = \mathbf{\text{NPR } 300,000}$.
>    - $\text{EMV}(A_3) = (0.6 \times 300) + (0.4 \times 100) = 180 + 40 = \mathbf{\text{NPR } 220,000}$.
>    - *Optimal EMV Decision:* Select $A_1$ (Large Plant) with maximum EMV of $\text{NPR } 400,000$.
> 7. **Expected Value of Perfect Information (EVPI):**
>    $$\text{EVwPI} = (0.6 \times 800) + (0.4 \times 150) = 480 + 60 = \text{NPR } 540,000$$
>    $$\text{EVPI} = \text{EVwPI} - \text{Maximum EMV} = 540,000 - 400,000 = \mathbf{\text{NPR } 140,000}$$
>    *Interpretation:* Management should pay no more than NPR 140,000 for a perfect market research survey.

> **Mnemonic:** Remember the 5 uncertainty criteria using **M-M-M-L-H**:
> - **M** - Maximax (Optimistic jackpot)
> - **M** - Maximin (Pessimistic safety net)
> - **M** - Minimax Regret (Opportunity loss minimization)
> - **L** - Laplace (Equal likelihood averages)
> - **H** - Hurwicz (Realism index $\alpha$)

## Beyond the Syllabus
1. **Utility Theory in Decision Making:** Quantifying a manager's subjective risk attitude (risk-seeking, risk-neutral, or risk-averse) using non-linear utility curves rather than pure monetary EMV.
2. **Sensitivity Analysis for Probabilities:** Calculating the threshold probability value ($p^*$) at which a manager becomes indifferent between two decision alternatives.
3. **Bayesian Decision Theory:** Updating prior probability distributions into posterior probabilities upon receiving new sample test information.

## Quick Revision Box
- The 3 decision environments are Certainty (known), Risk (probabilities known), and Uncertainty (probabilities unknown).
- Maximax selects the maximum of the maximum payoffs (optimistic).
- Maximin selects the maximum of the minimum payoffs (conservative/pessimistic).
- Minimax Regret minimizes the maximum opportunity loss.
- Laplace assumes all states of nature are equally likely ($1/n$).
- Hurwicz balances row maximum and minimum using the optimism index $\alpha$.
- Expected Monetary Value (EMV) calculates the probability-weighted average payoff.
- EVPI equals Expected Value with Perfect Information minus Maximum EMV.

## Exam-Style Questions
### Short questions
1. Differentiate between decision making under risk and decision making under uncertainty.
2. What is a state of nature in decision theory?
3. State the decision rule for the Maximax criterion.
4. Explain the rationale behind Abraham Wald's Maximin criterion.
5. How is an opportunity loss (regret) matrix constructed?
6. State the Principle of Insufficient Reason in the Laplace criterion.
7. What does an optimism index of $\alpha = 0$ signify in the Hurwicz criterion?
8. Define Expected Value of Perfect Information (EVPI).

### 5-mark questions
9. Compare the Maximax, Maximin, and Laplace decision criteria across assumptions and behavioral attitudes.
10. Explain the procedure for solving a decision problem using Savage's Minimax Regret criterion.
11. Describe the structure of a decision tree, explaining the difference between decision nodes and chance nodes.
12. Given a payoff table with choices A1 (Max=100, Min=20) and A2 (Max=70, Min=40), calculate the Hurwicz value for both alternatives when alpha = 0.6. Which alternative is chosen?

### 10-mark questions
13. Define decision theory. Discuss in detail the three decision-making environments. Provide a comprehensive numerical example demonstrating the application of Maximax, Maximin, Minimax Regret, Laplace, and Hurwicz criteria to a single payoff matrix.
14. Explain the concepts of Expected Monetary Value (EMV), Expected Opportunity Loss (EOL), and Expected Value of Perfect Information (EVPI). Illustrate how decision trees are constructed and evaluated to solve multi-stage capacity expansion problems under risk.

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* Differentiate between decision making under risk and decision making under uncertainty.
*Answer:*
- **Decision Making Under Risk:** A decision environment where the decision maker does not know which future state of nature will occur, but possesses sufficient historical or market data to assign objective, statistically verifiable probabilities to each state ($P(S_i) \ge 0, \sum P = 1.0$). Evaluated using Expected Monetary Value (EMV).
- **Decision Making Under Uncertainty:** A decision environment where multiple future states of nature are possible, but the decision maker has zero empirical data and cannot assign any probabilities to their likelihood. Evaluated using criteria based on managerial attitude (Maximax, Maximin, Laplace, Minimax Regret, Hurwicz).

**Model Answer 2 (Short Question):**
*Question:* Define Expected Value of Perfect Information (EVPI).
*Answer:* The Expected Value of Perfect Information (EVPI) is the maximum monetary amount an organization should be willing to pay to a consultant or market research agency to obtain a $100\%$ accurate, infallible forecast of future states of nature before making a decision. Mathematically, it represents the difference between the Expected Value with Perfect Information ($\text{EVwPI}$, where the best choice is made for each known state) and the Maximum Expected Monetary Value ($\text{EMV}^*$) achievable under risk without research:
$$\text{EVPI} = \text{EVwPI} - \text{Maximum EMV}$$

**Model Answer 3 (5-Mark Question):**
*Question:* Compare the Maximax, Maximin, and Laplace decision criteria across assumptions and behavioral attitudes.
*Answer:* The three criteria reflect distinct philosophical worldviews under uncertainty:
1. **Maximax (Optimistic / "Adventurer" Rule):**
   - *Behavioral Assumption:* Extreme optimism. The manager believes that the best possible economic conditions will inevitably occur.
   - *Method:* Finds the maximum payoff in each row and chooses the maximum among them.
   - *Limitation:* Ignores catastrophic downside losses.
2. **Maximin (Pessimistic / "Risk-Averse" Rule):**
   - *Behavioral Assumption:* Extreme conservatism. The manager assumes that nature is hostile and will inflict the worst possible state of nature.
   - *Method:* Finds the minimum payoff in each row and chooses the maximum among them to establish a baseline safety floor.
   - *Limitation:* Highly conservative; passes up major profit opportunities to avoid modest risks.
3. **Laplace (Equal Likelihood Rule):**
   - *Behavioral Assumption:* Rational neutrality based on the Principle of Insufficient Reason. Since no state is known to be more probable, all are treated as having equal probability ($1/n$).
   - *Method:* Computes the simple arithmetic mean of each row and selects the highest average.
   - *Limitation:* May distort reality if one extreme state is historically far less likely than others.

**Model Answer 4 (10-Mark Question):**
*Question:* Define decision theory. Discuss in detail the three decision-making environments. Provide a comprehensive numerical example demonstrating the application of Maximax, Maximin, Minimax Regret, Laplace, and Hurwicz criteria to a single payoff matrix.
*Answer:*
Decision theory is a quantitative analytical framework that guides decision makers in selecting the optimal course of action from a set of mutually exclusive alternatives in the presence of uncertain future states of nature.

**1. The Three Environments:**
- *Certainty:* Exact state of nature is known in advance; decision is purely deterministic.
- *Risk:* States of nature have known, assigned statistical probabilities; decisions optimize Expected Monetary Value (EMV).
- *Uncertainty:* States of nature are known, but probabilities cannot be established; decisions rely on behavioral criteria.

**2. Comprehensive Numerical Example:**
A Kathmandu textile manufacturer must select a machinery configuration: Automatic Loom ($A_1$), Semi-Automatic Loom ($A_2$), or Manual Handlooms ($A_3$). The states of nature are High Demand ($S_1$) and Low Demand ($S_2$).
*Profit Payoff Table (in NPR '000):*
| Alternative | High Demand ($S_1$) | Low Demand ($S_2$) |
| :--- | :---: | :---: |
| **$A_1$: Automatic** | $+600$ | $-100$ |
| **$A_2$: Semi-Automatic** | $+350$ | $+100$ |
| **$A_3$: Manual** | $+200$ | $+80$ |

*Evaluations:*
- **Maximax (Optimistic):**
  - Row maximums: $A_1 = 600$, $A_2 = 350$, $A_3 = 200$.
  - $\text{Maximax} = \max(600, 350, 200) = \mathbf{600} \implies \text{Select } A_1\text{ (Automatic)}$.
- **Maximin (Pessimistic):**
  - Row minimums: $A_1 = -100$, $A_2 = +100$, $A_3 = +80$.
  - $\text{Maximin} = \max(-100, 100, 80) = \mathbf{100} \implies \text{Select } A_2\text{ (Semi-Automatic)}$.
- **Laplace (Equal Probability 0.5):**
  - Expected Payoff $A_1 = (600 - 100)/2 = 250$.
  - Expected Payoff $A_2 = (350 + 100)/2 = 225$.
  - Expected Payoff $A_3 = (200 + 80)/2 = 140$.
  - $\text{Laplace} = \max(250, 225, 140) = \mathbf{250} \implies \text{Select } A_1\text{ (Automatic)}$.
- **Minimax Regret:**
  - Column maximums: $S_1 = 600$, $S_2 = 100$.
  - Regret Table:
    - $A_1$: $S_1 = 600-600=0$; $S_2 = 100 - (-100) = 200$. Max Regret = $200$.
    - $A_2$: $S_1 = 600-350=250$; $S_2 = 100 - 100 = 0$. Max Regret = $250$.
    - $A_3$: $S_1 = 600-200=400$; $S_2 = 100 - 80 = 20$. Max Regret = $400$.
  - $\text{Minimax Regret} = \min(200, 250, 400) = \mathbf{200} \implies \text{Select } A_1\text{ (Automatic)}$.
- **Hurwicz Criterion ($\alpha = 0.6$):**
  - Score $A_1 = (0.6 \times 600) + (0.4 \times -100) = 360 - 40 = 320$.
  - Score $A_2 = (0.6 \times 350) + (0.4 \times 100) = 210 + 40 = 250$.
  - Score $A_3 = (0.6 \times 200) + (0.4 \times 80) = 120 + 32 = 152$.
  - $\text{Hurwicz Choice} = \max(320, 250, 152) = \mathbf{320} \implies \text{Select } A_1\text{ (Automatic)}$.

**Conclusion:**
Different criteria reflect different risk tolerances: an aggressive investor chooses the Automatic Loom ($A_1$), while a conservative manager facing tight cash reserves selects the Semi-Automatic Loom ($A_2$) to guarantee positive returns under all outcomes.

## Common Mistakes to Avoid
- Confusing states of nature with decision alternatives (decision alternatives are controllable by management; states of nature are uncontrollable external events).
- Constructing the regret table incorrectly by subtracting across rows instead of subtracting from the maximum element of each column.
- In Minimax Regret, forgetting that the final step is to minimize the maximum regret (not maximize it).
- In the Hurwicz criterion, multiplying the row minimum by $\alpha$ instead of multiplying the row maximum by $\alpha$.
- Forgetting that when evaluating cost tables (rather than profit tables), the decision objectives reverse (e.g., Minimin instead of Maximax).
