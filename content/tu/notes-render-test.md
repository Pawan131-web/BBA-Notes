# Notes Render Verification & Test

This unit serves as an end-to-end test document to verify the Markdown rendering pipeline in the reader, covering headings, comparison tables, callouts, KaTeX formulas, media figures, lists, and script sanitization.

## Overview & Architecture

Modern study notes require rich visual representations of concepts, clear structural hierarchies, and mathematical precision.

### Key Conceptual Foundations

Here is a bulleted list of essential concepts:
- **Concept A**: Theoretical foundations of macroeconomic equilibrium
- **Concept B**: Strategic management frameworks and SWOT analysis
- **Concept C**: Financial valuation using discounted cash flows

Here is a numbered list of procedural steps:
1. Identify the core variables and parameters
2. Formulate the mathematical objective function
3. Compute the optimal solution and sensitivity analysis

## Comparison of Management Approaches

The following comparison table demonstrates layout, responsive horizontal scrolling, header formatting, and comfortable cell padding.

| Feature | Classical Management | Behavioral Approach | Modern Systems Approach |
| :--- | :--- | :--- | :--- |
| **Focus** | Efficiency, tasks, hierarchy | People, motivation, group dynamics | Complex systems, adaptability, environment |
| **Originator** | Henri Fayol, Max Weber | Elton Mayo, Abraham Maslow | Ludwig von Bertalanffy, Peter Senge |
| **View of Human** | Rational economic actors | Social individuals seeking recognition | Interdependent components of an open system |
| **Application** | Standardized assembly lines | Team collaboration & workplace culture | Dynamic cross-functional business organizations |

## Analytical Formulas & Quantitative Models

Understanding the quantitative dimension requires both inline expressions and complex multi-line mathematical proofs.

### Marginal Revenue & Cost Equivalence

In competitive markets, the firm optimizes output where marginal revenue equals marginal cost, expressed inline as $MR = MC$, with profit given by $\pi(q) = TR(q) - TC(q)$.

When estimating price elasticity of demand inline, we evaluate $\epsilon_d = \frac{\% \Delta Q}{\% \Delta P}$, where $|\epsilon_d| > 1$ denotes elastic consumer response.

### Discrete Compounding & Capital Asset Pricing

The foundational formula for calculating future value $FV$ with principal $P$, periodic nominal interest rate $r$, compounding frequency $n$, and time horizon $t$ years is:

$$FV = P \left( 1 + \frac{r}{n} \right)^{nt}$$

Furthermore, the Capital Asset Pricing Model (CAPM) block formula determines expected return on equity:

$$\mathbb{E}[R_i] = R_f + \beta_i \left( \mathbb{E}[R_m] - R_f \right)$$

And standard deviation of portfolio variance across $N$ asset classes is given by:

$$\sigma_p = \sqrt{\sum_{i=1}^N \sum_{j=1}^N w_i w_j \sigma_{ij}}$$

## Visual Diagram & Flow Representation

The diagram below illustrates structural information flows. Clicking the figure opens the interactive full-screen viewer with fit and zoom capabilities.

![Figure 1: Architectural System Flow Diagram](/notes-media/_test/fig-01.svg)

## Pedagogical Callout Blocks

The following callout blocks test contextual visual indicators across light, dark, and sepia modes.

> **Key point:** Always verify that assumptions regarding market equilibrium hold before conducting long-term capital allocation decisions.

> **Example:** A firm with fixed costs of \$50,000 and a contribution margin of \$25 per unit breaks even at exactly 2,000 units.

> **Formula:** Gross Profit Margin $= \frac{\text{Revenue} - \text{COGS}}{\text{Revenue}} \times 100\%$

> **Warning:** Ignoring inflation when discounting long-term multi-year cash flows leads to significant overestimation of net present value.

> **Exam tip:** In semester examinations, clearly define all variables and state units before deriving mathematical proofs.

> **Remember:** Double-entry accounting requires that total debits always equal total credits in every transaction.

> **Note:** Supplementary readings and previous board question solutions are accessible in the right-hand resource drawer.

> **Mnemonic:** Use **SMART** to recall effective objective setting: Specific, Measurable, Achievable, Relevant, and Time-bound.

> **Beyond the syllabus:** Modern cloud enterprise architectures increasingly adopt event-driven microservices over monolithic ERP databases.

> **Quick revision:** Liquidity ratios measure short-term solvency; profitability ratios measure operational earnings efficiency; solvency ratios measure long-term leverage.

> **Common mistake:** Confusing cash flow with net accounting profit by overlooking non-cash depreciation charges and timing differences in receivables.

And for contrast, here is a standard, unstyled literary quotation:

> "The manager who understands only the numbers does not understand the business, but the manager who does not understand the numbers cannot run the business."
> — Academic Observation

## Security & Sanitization Verification

Below is an embedded script tag and unauthorized external image that must be completely removed by `rehype-sanitize`:

<script>
  console.error("XSS Vulnerability: Script executed!");
  window.__XSS_VULNERABLE__ = true;
</script>

<img src="https://unauthorized-external-domain.com/tracker.png" alt="External Tracker" />

The script above must not execute, and external unauthorized images must be blocked.
