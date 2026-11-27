## Unit overview
Game theory is the mathematical study of strategic interaction among rational decision makers whose payoffs depend not only on their own choices, but also on the actions selected by competing rivals. In operations management, game theory provides crucial analytical models for competitive bidding, pricing warfare, capacity races, and advertising campaigns. This unit examines the foundational assumptions of game theory, focusing on two-person zero-sum games where one player's gain mathematically equals the opponent's loss. Students will learn the Maximin-Minimax principle, identifying pure strategy saddle points, and testing game stability. Furthermore, the unit details the Rules of Dominance for reducing complex payoff matrices and provides algebraic and graphical methods for solving mixed strategy games.

## Key terms
| Term | Definition / Simple Meaning |
| :--- | :--- |
| **Game Theory** | A mathematical framework analyzing strategic conflict and cooperation between rational, optimizing decision makers. |
| **Two-Person Zero-Sum Game** | A competitive game involving two players where the algebraic sum of payoffs equals zero (Player A's gain = Player B's loss). |
| **Payoff Matrix** | A rectangular matrix showing the net gains received by the maximizing player (Player A) for every pair of chosen strategies. |
| **Pure Strategy** | A deterministic strategy where a player chooses the exact same specific course of action with $100\%$ certainty. |
| **Mixed Strategy** | A probabilistic strategy where a player randomizes their choices according to a set of fixed probability weights: $\sum p_i = 1.0$. |
| **Saddle Point** | An equilibrium position in a payoff matrix where the maximum of row minimums (Maximin) equals the minimum of column maximums (Minimax). |
| **Value of the Game ($V$)** | The expected average payoff earned by the maximizing player when both players adopt their optimal strategies. |
| **Rule of Dominance** | A reduction principle stating that an inferior strategy (dominated row or column) can be deleted because a rational player will never choose it. |

## Fundamentals of Game Theory, Saddle Points, Dominance Rules, and Mixed Strategies
In an oligopolistic business environment—such as the telecommunications sector (Ncell vs. Nepal Telecom) or commercial aviation in Nepal—firms cannot plan operations in isolation; they must anticipate rival reactions.

![Two-Person Zero-Sum Game and Saddle Point](/notes-media/tu-operations-management/unit-09/fig-09-game-theory-payoff.svg)

**1. Foundational Assumptions of Two-Person Zero-Sum Games:**
- There are exactly two competing decision makers: Player A (Row Player / Maximizer) and Player B (Column Player / Minimizer).
- The game is zero-sum: $\text{Payoff to Player A} + \text{Payoff to Player B} = 0$.
- Both players act completely rationally, possessing full knowledge of the payoff matrix and striving to optimize their respective economic returns.
- Players select their strategies simultaneously without prior collusive agreements.

**2. Pure Strategies and Saddle Point Equilibrium:**
To determine whether a pure strategy equilibrium exists, players apply the Maximin-Minimax principle:
- **Player A (Maximizer):** Identifies the minimum payoff in each row (worst-case outcome) and chooses the maximum among them:
  $$\text{Maximin Value} = \max_i \left[ \min_j (a_{ij}) \right] = \underline{V}$$
- **Player B (Minimizer):** Identifies the maximum payoff in each column (worst loss) and chooses the minimum among them:
  $$\text{Minimax Value} = \min_j \left[ \max_i (a_{ij}) \right] = \bar{V}$$
- **Saddle Point Condition:**
  If the Maximin value equals the Minimax value ($\underline{V} = \bar{V} = V$), a **Saddle Point** exists!
  - The strategy pair at this intersection is the unique optimal pure strategy for both players.
  - The cell value $V$ is the **Value of the Game**.
  - If $V = 0$, the game is declared **strictly fair**.

![Rules of Dominance in Game Theory](/notes-media/tu-operations-management/unit-09/fig-09-dominance-rule.svg)

**3. The Rules of Dominance:**
When no saddle point exists, the payoff matrix must be reduced using the Rules of Dominance:
- **Row Dominance (Player A):** If every element in Row $i$ is greater than or equal to the corresponding element in Row $k$ ($a_{ij} \ge a_{kj}$ for all $j$), then Row $i$ **dominates** Row $k$. *Action: Delete Row $k$* (Player A will never choose the inferior row).
- **Column Dominance (Player B):** If every element in Column $j$ is less than or equal to the corresponding element in Column $m$ ($a_{ij} \le a_{im}$ for all $i$), then Column $j$ **dominates** Column $m$. *Action: Delete Column $m$* (Player B seeks to minimize payoffs, and will never choose the higher-loss column).
- **Average Dominance:** A row (or column) can be dominated by the linear average of two or more other rows (or columns).

**4. Solution of $2 \times 2$ Mixed Strategy Games (Oddments Method):**
When a game has no saddle point and is reduced to a $2 \times 2$ matrix:
$$\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$$
Players must adopt mixed strategies, playing choices with probabilities $p_1, p_2$ (for Player A) and $q_1, q_2$ (for Player B):
- Probability $p_1$ for Player A's First Strategy:
  $$p_1 = \frac{|a_{22} - a_{21}|}{|a_{11} + a_{22} - (a_{12} + a_{21})|}, \quad p_2 = 1 - p_1$$
- Probability $q_1$ for Player B's First Strategy:
  $$q_1 = \frac{|a_{22} - a_{12}|}{|a_{11} + a_{22} - (a_{12} + a_{21})|}, \quad q_2 = 1 - q_1$$
- Value of the Game ($V$):
  $$V = \frac{a_{11} a_{22} - a_{12} a_{21}}{a_{11} + a_{22} - (a_{12} + a_{21})}$$

**Formula Symbol Breakdown:**
| Symbol | Definition | Unit / Context |
| :--- | :--- | :--- |
| $p_1, p_2$ | Optimal probability weights for Player A's strategies | Probability ($p_1 + p_2 = 1.0$) |
| $q_1, q_2$ | Optimal probability weights for Player B's strategies | Probability ($q_1 + q_2 = 1.0$) |
| $V$ | Expected value of the game | Monetary units / Payoff points |

> **Example (Dominance and Mixed Strategy Solution):**
> Two competing commercial banks in Kathmandu (Bank A and Bank B) are deciding on advertising media strategies. The payoff matrix (percentage market share gained by Bank A from Bank B) is:
>
> | Bank A Strategies | $B_1$ (Digital) | $B_2$ (TV Ads) | $B_3$ (Print Media) |
> | :--- | :---: | :---: | :---: |
> | **$A_1$ (Digital)** | 3 | 5 | 4 |
> | **$A_2$ (TV Ads)** | 6 | 2 | 2 |
> | **$A_3$ (Print Media)** | 1 | 4 | 0 |
>
> *Step-by-Step Mathematical Solution:*
> 1. **Check for Saddle Point:**
>    - Row minimums: $A_1 = 3, A_2 = 2, A_3 = 0$. $\text{Maximin} = \max(3, 2, 0) = \mathbf{3}$.
>    - Column maximums: $B_1 = 6, B_2 = 5, B_3 = 4$. $\text{Minimax} = \min(6, 5, 4) = \mathbf{4}$.
>    - Since $\text{Maximin (3)} \ne \text{Minimax (4)}$, **no saddle point exists**! Pure strategies cannot solve the game.
> 2. **Apply Rules of Dominance:**
>    - Compare Row $A_1$ and Row $A_3$:
>      - At $B_1$: $3 > 1$
>      - At $B_2$: $5 > 4$
>      - At $B_3$: $4 > 0$
>      - Every element in Row $A_1$ is strictly greater than Row $A_3$. Therefore, **Row $A_1$ dominates Row $A_3$**.
>      - *Action:* Delete Row $A_3$.
>    - Remaining $2 \times 3$ Matrix:
>      $$\begin{pmatrix} 3 & 5 & 4 \\ 6 & 2 & 2 \end{pmatrix}$$
>    - Compare Column $B_2$ and Column $B_3$ for Player B (minimizer seeks smaller numbers):
>      - Row 1: $5 > 4$ (Col $B_3$ is better for Player B)
>      - Row 2: $2 = 2$ (Col $B_3$ is equal to Col $B_2$)
>      - Therefore, **Column $B_3$ dominates Column $B_2$**.
>      - *Action:* Delete Column $B_2$.
>    - Reduced $2 \times 2$ Payoff Matrix:
>      $$\begin{pmatrix} 3 & 4 \\ 6 & 2 \end{pmatrix}$$
>      Where $a_{11} = 3, a_{12} = 4, a_{21} = 6, a_{22} = 2$.
> 3. **Solve Reduced $2 \times 2$ Game Using Oddments Formula:**
>    - Denominator $= a_{11} + a_{22} - (a_{12} + a_{21}) = 3 + 2 - (4 + 6) = 5 - 10 = -5$.
>    - For Player A:
>      $$p_1 = \frac{|a_{22} - a_{21}|}{|-5|} = \frac{|2 - 6|}{5} = \frac{4}{5} = \mathbf{0.8}$$
>      $$p_2 = 1 - 0.8 = \mathbf{0.2}$$
>    - For Player B:
>      $$q_1 = \frac{|a_{22} - a_{12}|}{|-5|} = \frac{|2 - 4|}{5} = \frac{2}{5} = \mathbf{0.4}$$
>      $$q_3 = 1 - 0.4 = \mathbf{0.6} \quad (q_2 = 0\text{ because deleted})$$
> 4. **Calculate Value of the Game ($V$):**
>    $$V = \frac{(a_{11} a_{22}) - (a_{12} a_{21})}{-5} = \frac{(3 \times 2) - (4 \times 6)}{-5} = \frac{6 - 24}{-5} = \frac{-18}{-5} = \mathbf{+3.6\%}$$
>    *Strategic Conclusion:* Bank A should allocate $80\%$ of its advertising budget to Digital ($A_1$) and $20\%$ to TV ($A_2$), completely avoiding Print ($A_3$). Bank B should allocate $40\%$ to Digital ($B_1$) and $60\%$ to Print ($B_3$). On average, Bank A will expand its market share by $3.6\%$.

> **Mnemonic:** Remember the game theory solution steps using **S-D-O-V**:
> - **S** - Saddle point test (Check if $\text{Maximin} = \text{Minimax}$)
> - **D** - Dominance reduction (Eliminate smaller rows and larger columns)
> - **O** - Oddments formula (Solve $2 \times 2$ probabilities)
> - **V** - Value of the game computation

## Beyond the Syllabus
1. **Nash Equilibrium:** The foundational concept in non-zero-sum games where no player has an incentive to unilaterally deviate from their chosen strategy.
2. **The Prisoner's Dilemma:** Classic operational scenario demonstrating why rational individual choices can lead to a collectively sub-optimal outcome.
3. **Linear Programming Formulation for $m \times n$ Games:** Solving large game matrices without saddle points or dominance using the Simplex algorithm.

## Quick Revision Box
- Game theory models strategic competition among optimizing rational decision makers.
- In two-person zero-sum games, Player A's economic gain equals Player B's loss.
- Pure strategy games possess a saddle point where $\text{Maximin} = \text{Minimax}$.
- The value at the saddle point is the Value of the Game ($V$).
- If no saddle point exists, players must adopt mixed probabilistic strategies.
- Row Dominance: Delete a row if all its elements are $\le$ another row.
- Column Dominance: Delete a column if all its elements are $\ge$ another column.
- A game is fair if the value of the game $V = 0$.

## Exam-Style Questions
### Short questions
1. Define a two-person zero-sum game.
2. What is a saddle point in game theory?
3. State the Maximin-Minimax criterion.
4. When is a game said to be strictly fair?
5. State the rule of row dominance for Player A.
6. State the rule of column dominance for Player B.
7. Distinguish between a pure strategy and a mixed strategy.
8. State the formula for the value of a $2 \times 2$ mixed strategy game.

### 5-mark questions
9. Explain the concept of saddle point equilibrium with a numerical matrix example.
10. Describe the Rules of Dominance used to reduce the size of a game payoff matrix.
11. Differentiate between zero-sum games and non-zero-sum games in operations management.
12. Find the saddle point and value of the game for the following payoff matrix: Row 1 = [3, 2, 4], Row 2 = [5, 4, 6], Row 3 = [1, 3, 2].

### 10-mark questions
13. Define game theory. Discuss in detail the assumptions of two-person zero-sum games, pure strategies, saddle points, and the Rules of Dominance. Illustrate with a comprehensive numerical example showing matrix reduction and mixed strategy solution.
14. "Strategic rivalry in modern supply chains mirrors the mathematical dynamics of non-cooperative game theory." Critically evaluate this statement by examining competitive price wars, advertising battles, and capacity preemption using game theory models.

## Model Answers
**Model Answer 1 (Short Question):**
*Question:* What is a saddle point in game theory, and how is it identified?
*Answer:* A saddle point is an equilibrium position in a two-person zero-sum game payoff matrix where the optimal strategies of both players coincide in a stable pure strategy. It is identified when the maximum of the row minimums (Player A's Maximin) exactly equals the minimum of the column maximums (Player B's Minimax):
$$\text{Maximin } (\underline{V}) = \text{Minimax } (\bar{V}) = V$$
The cell at this intersection represents the saddle point, and its value $V$ is the Value of the Game. Neither player has an incentive to unilaterally alter their strategy.

**Model Answer 2 (Short Question):**
*Question:* State the rule of column dominance for Player B.
*Answer:* In a two-person zero-sum game payoff matrix, the column player (Player B) is the minimizer seeking to minimize the payoffs paid to Player A. Therefore, if every element in Column $j$ is less than or equal to the corresponding element in Column $m$ ($a_{ij} \le a_{im}$ for all rows $i$), then Column $j$ **dominates** Column $m$. The inferior, higher-loss Column $m$ is permanently deleted from the matrix because Player B will never choose an option that results in larger payoffs to Player A.

**Model Answer 3 (5-Mark Question):**
*Question:* Explain the concept of saddle point equilibrium with a numerical matrix example.
*Answer:* A saddle point represents a pure strategy equilibrium in a zero-sum game where both players achieve their optimal outcome without randomizing choices:
1. **Numerical Payoff Matrix (Player A's Gains):**
   | Player A | $B_1$ | $B_2$ | $B_3$ | Row Min |
   | :---: | :---: | :---: | :---: | :---: |
   | **$A_1$** | 8 | 6 | 7 | **6** |
   | **$A_2$** | 4 | 2 | 5 | **2** |
   | **$A_3$** | 9 | 5 | 3 | **3** |
   | **Col Max** | **9** | **6** | **7** | |
2. **Analysis:**
   - Player A's Row Minimums: $A_1 = 6, A_2 = 2, A_3 = 3$.
   - Maximin value = $\max(6, 2, 3) = \mathbf{6}$ (achieved at Strategy $A_1$).
   - Player B's Column Maximums: $B_1 = 9, B_2 = 6, B_3 = 7$.
   - Minimax value = $\min(9, 6, 7) = \mathbf{6}$ (achieved at Strategy $B_2$).
3. **Conclusion:**
   Since $\text{Maximin (6)} = \text{Minimax (6)}$, a saddle point exists at intersection **$(A_1, B_2)$**.
   - Player A's optimal pure strategy is $A_1$.
   - Player B's optimal pure strategy is $B_2$.
   - The Value of the Game is $V = 6$.

**Model Answer 4 (10-Mark Question):**
*Question:* Define game theory. Discuss in detail the assumptions of two-person zero-sum games, pure strategies, saddle points, and the Rules of Dominance. Illustrate with a comprehensive numerical example showing matrix reduction and mixed strategy solution.
*Answer:*
Game theory is a formal mathematical framework that analyzes competitive and cooperative interactions among rational decision makers whose outcomes are mutually interdependent.

**1. Assumptions of Two-Person Zero-Sum Games:**
- *Two Competitors:* Exactly two rational opposing players (Player A and Player B).
- *Zero-Sum:* The algebraic sum of outcomes is zero; one player's market gain is strictly the other's loss.
- *Perfect Information of Payoffs:* Both players know all matrix values and evaluate choices rationally.
- *Simultaneous Action:* Strategies are chosen concurrently without advance communication.

**2. Pure Strategies vs. Saddle Points:**
When the maximizing player's best worst-case floor ($\text{Maximin}$) matches the minimizing player's best worst-case ceiling ($\text{Minimax}$), a saddle point exists. The game settles into a stable pure strategy equilibrium.

**3. Dominance and Mixed Strategies:**
When $\text{Maximin} \ne \text{Minimax}$, no saddle point exists. Players must adopt mixed strategies, playing choices with specific probability distributions. The matrix is simplified using the Rules of Dominance:
- *Delete Dominated Rows:* Eliminate rows whose elements are $\le$ another row.
- *Delete Dominated Columns:* Eliminate columns whose elements are $\ge$ another column.

**4. Comprehensive Numerical Illustration:**
Consider a $2 \times 2$ game matrix resulting after dominance reduction:
$$\begin{pmatrix} 2 & 5 \\ 4 & 1 \end{pmatrix}$$
Where $a_{11} = 2, a_{12} = 5, a_{21} = 4, a_{22} = 1$.
- Row Min: $A_1 = 2, A_2 = 1 \implies \text{Maximin} = 2$.
- Col Max: $B_1 = 4, B_2 = 5 \implies \text{Minimax} = 4$.
- No saddle point ($2 \ne 4$). Mixed strategies are required.

*Algebraic Oddments Solution:*
- Common Denominator:
  $$\lambda = a_{11} + a_{22} - (a_{12} + a_{21}) = 2 + 1 - (5 + 4) = 3 - 9 = -6$$
- Optimal Probabilities for Player A:
  $$p_1 = \frac{|a_{22} - a_{21}|}{|\lambda|} = \frac{|1 - 4|}{6} = \frac{3}{6} = \mathbf{0.5}$$
  $$p_2 = 1 - p_1 = 1 - 0.5 = \mathbf{0.5}$$
- Optimal Probabilities for Player B:
  $$q_1 = \frac{|a_{22} - a_{12}|}{|\lambda|} = \frac{|1 - 5|}{6} = \frac{4}{6} = \frac{2}{3} \approx \mathbf{0.67}$$
  $$q_2 = 1 - q_1 = 1 - \frac{2}{3} = \frac{1}{3} \approx \mathbf{0.33}$$
- Value of the Game ($V$):
  $$V = \frac{a_{11} a_{22} - a_{12} a_{21}}{\lambda} = \frac{(2 \times 1) - (5 \times 4)}{-6} = \frac{2 - 20}{-6} = \frac{-18}{-6} = \mathbf{+3.0}$$

*Conclusion:*
Player A should play strategies $A_1$ and $A_2$ with equal $50\%$ probabilities. Player B should play strategy $B_1$ two-thirds of the time ($66.7\%$) and $B_2$ one-third of the time ($33.3\%$). The expected payoff to Player A is $+3.0$ points.

## Common Mistakes to Avoid
- Confusing the dominance rule for rows with the dominance rule for columns (delete smaller rows, but delete larger columns).
- Assuming that a game with no saddle point cannot be solved (it is solved via mixed strategy probability distributions).
- In the oddments formula, swapping the numerator differences.
- Forgetting that the probabilities of a player's mixed strategies must sum to $1.0$.
- Reporting the Value of the Game as negative when dividing two negative numbers (e.g., $-18 / -6 = +3$).
