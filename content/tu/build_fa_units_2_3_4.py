import os
import json
import subprocess

notes_dir = os.path.join("content", "tu", "notes", "tu-financial-accounting")

# ============================================================================
# UNIT 2
# ============================================================================
u2_map = {
    "topics": [
        {"topic": "GAAP", "heading": "GAAP and Its Features"},
        {"topic": "basic accounting concepts", "heading": "Basic Accounting Concepts"},
        {"topic": "conventions", "heading": "Basic Accounting Conventions"},
        {"topic": "accrual versus cash accounting", "heading": "Differences between Accrual Basis and Cash Basis of Accounting"},
        {"topic": "Nepal Accounting Standards (NAS/NFRS)", "heading": "Accounting Standards and NFRS Framework in Nepal"},
        {"topic": "Differences between Accounting and Accountancy", "heading": "Differences between Accounting and Accountancy"},
        {"topic": "Concept of NASs, IASs, NFRSs and IFRSs", "heading": "Concept of NASs, IASs, NFRSs and IFRSs"},
        {"topic": "Disclosures Required as per NFRS", "heading": "Disclosures Required as per NFRS"}
    ]
}

u2_md = """## Unit overview
Financial Accounting — BBA 2nd Semester, TU.
Unit 2: Conceptual Framework of Accounting.
Lecture Hours: 3.
Marks weight: Very common 5-mark and 10-mark theory unit; concepts here represent the foundational "rules of the game" utilized throughout all subsequent accounting units.
This unit examines the conceptual architecture of financial reporting, encompassing Generally Accepted Accounting Principles (GAAP), fundamental accounting concepts, traditional accounting conventions, the substantive distinctions between accrual and cash basis accounting, and the regulatory framework of Nepal Accounting Standards (NAS) and Nepal Financial Reporting Standards (NFRS).

## Key terms
| Key Term | Simple Meaning |
| :--- | :--- |
| **GAAP** | Generally Accepted Accounting Principles; the universal body of rules, conventions, and standards guiding reporting. |
| **Accounting Concept** | A fundamental underlying assumption about economic reality that guides accounting measurement. |
| **Accounting Convention** | A customary practice developed through tradition and professional consensus to solve reporting dilemmas. |
| **Accrual Basis** | The method of recording revenues when earned and expenses when incurred, irrespective of cash timing. |
| **NAS / NFRS** | Nepal Accounting Standards and Nepal Financial Reporting Standards promulgated by ASB Nepal. |
| **Prudence (Conservatism)** | Exercising caution so that assets and income are not overstated, and liabilities and losses are not understated. |

![Concepts vs Conventions](/notes-media/tu-financial-accounting/unit-02/fig-02-concepts-vs-conventions.svg)

## GAAP and Its Features
#### Concept of GAAP
GAAP stands for **Generally Accepted Accounting Principles**. These are the common rules, principles, concepts, conventions, and procedures that accountants follow while recording transactions and preparing financial statements.

- **"Generally accepted"** means recognized and accepted by the accounting profession, regulatory bodies, and financial users over time.
- GAAP is not a single rigid statute; it is a body of agreed professional practices supported by authoritative accounting standards.
- In Nepal, GAAP is shaped by the **Nepal Accounting Standards Board (ASB)**, NFRS/NAS, the Company Act 2063, tax legislation, and established commercial practice.

> **Simple definition:** GAAP is the set of common accounting rules, assumptions, and conventions that guide how financial information is recognized, measured, presented, and reported.

> **Real-life analogy:** GAAP is like the traffic rules of accounting. Different drivers (enterprises) may operate different vehicles across different industries, but everyone follows the same basic rules so that the financial road remains safe, predictable, and understandable.

#### Features of GAAP
| Feature | Meaning and Significance |
| :--- | :--- |
| **General Acceptance** | Universally recognized by professional accountants, statutory auditors, regulatory agencies, and financial markets. |
| **Flexibility** | Accommodates professional judgment within structured limits, avoiding pure statutory rigidity. |
| **Based on Principles & Conventions** | Grounded in foundational concepts (going concern, accrual) and established customs (consistency, prudence). |
| **Supports Comparability** | Standardized rules allow reliable horizontal and vertical comparisons across firms and periods. |
| **Dynamic Evolution** | Progressively updates and adapts to emerging economic realities, fintech innovations, and global IFRS standards. |
| **Practical Utility** | Engineered to provide pragmatic, workable solutions for real-world commercial operations. |
| **Communication Medium** | Serves as the standardized medium ensuring financial statements remain universally comprehensible. |

> **Mnemonic:** Features of GAAP: **G-F-B-S-D-P-C** (**G**eneral acceptance, **F**lexible, **B**ased on principles, **S**upports comparability, **D**ynamic, **P**ractical, **C**ommunication).

## Basic Accounting Concepts
An **accounting concept** is a fundamental assumption or theoretical postulate that guides accounting measurement and recording. The TU syllabus highlights nine essential concepts:

#### 1. Business Entity Concept
The business enterprise is treated as a distinct legal and economic unit separate from its owners. Business records capture only enterprise transactions, strictly excluding personal transactions.
- *Example:* If an owner withdraws NPR 20,000 cash for household expenses, it is recorded as Drawings (a reduction in owner's equity), not as an operational business expense.
- *Why it matters:* Prevents personal private expenditure from distorting enterprise operating profitability.
- *Exam trap:* In a sole proprietorship, the business and owner are not legally separate under civil law, but they are strictly separate in accounting.

#### 2. Monetary Concept (Money Measurement Concept)
Only transactions and economic events capable of being objectively expressed in monetary terms are admitted into financial accounts.
- *Example:* The purchase of industrial machinery for NPR 500,000 is recorded. The technical competence of the workforce or brand reputation cannot be recorded because they lack objective monetary measurement.
- *Limitation:* Important non-monetary economic factors (employee health, brand loyalty) are omitted.

#### 3. Going Concern Concept
The enterprise is presumed to continue operational activity indefinitely into the foreseeable future, with neither the intention nor necessity of liquidation or drastic operational curtailment.
- *Example:* A commercial machine purchased for NPR 1,000,000 with a 10-year useful life is depreciated systematically over 10 years rather than being valued at immediate distress liquidation value.
- *Why it matters:* Validates historical cost accounting and systematic asset depreciation.
- *Exam trap:* If an enterprise is undergoing bankruptcy liquidation, the going concern assumption fails, and assets must be written down to net realizable value.

#### 4. Cost Concept (Historical Cost Concept)
Assets are recorded in the accounting records at their historical acquisition cost (purchase price plus transport, installation, and setup expenses necessary to bring the asset into operating condition), rather than fluctuating market values.
- *Example:* Factory land purchased for NPR 2,000,000 in 2015 remains recorded at NPR 2,000,000 even if prevailing market valuation has risen to NPR 5,000,000 (unless formal revaluation is adopted under NFRS).
- *Why it matters:* Historical cost is objective, verifiable, and free from subjective appraisal bias.

#### 5. Dual Aspect Concept
Every economic transaction exerts a dual effect, involving an equal debit and credit. This forms the mathematical foundation of double-entry book-keeping:
$$\\text{Assets} = \\text{Liabilities} + \\text{Equity}$$
- *Example:* An entrepreneur establishes an enterprise investing NPR 100,000 personal cash. Cash (asset) increases by NPR 100,000, and Capital (equity) increases by NPR 100,000:
$$\\text{NPR } 100,000 = \\text{NPR } 0 + \\text{NPR } 100,000$$

#### 6. Accounting Period Concept
The indefinite operating life of a business is divided into standardized, equal time intervals (typically one year) to measure performance and financial position periodically.
- *Example:* In Nepal, enterprises prepare statutory financial statements for the fiscal year ending Ashad 31 (mid-July).
- *Why it matters:* Users cannot wait until enterprise dissolution to evaluate profitability; periodic reporting provides timely intelligence.
- *Exam trap:* The accounting period is an artificial assumption, which necessitates end-of-period adjusting entries.

#### 7. Realization Concept (Revenue Recognition Concept)
Revenue is recognized and recorded when it is earned and realizable, which occurs when goods are delivered or services performed and reasonable certainty of collection exists, regardless of cash receipt timing.
- *Example:* Goods sold on credit for NPR 50,000 in Falgun with cash collected in Baisakh. Revenue is recognized in Falgun when the sale occurs, not in Baisakh when cash is received.
- *Exam trap:* Realization is not synonymous with cash collection; credit sales represent earned revenue at invoice date.

#### 8. Accrual Concept
Revenues are recognized when earned and expenses are recognized when incurred, independent of the timing of physical cash inflows or outflows.
- *Example:* Factory rent for December of NPR 10,000 unpaid until January must be recorded as December rent expense with an offsetting outstanding rent liability.
- *Why it matters:* Accrual accounting reflects true underlying economic activity rather than transient cash flow volatility.

#### 9. Matching Concept
All expenses incurred to generate a specific pool of revenue must be recognized in the exact same accounting period as the associated revenue.
- *Example:* If inventory costing NPR 70,000 is sold for NPR 100,000 in 2024, the NPR 70,000 cost of goods sold must be matched against the 2024 revenue, regardless of when raw materials were bought.

> **Mnemonic:** Remember all nine concepts with **B-M-G-C-D-A-R-A-M**: **B**usiness entity, **M**onetary, **G**oing concern, **C**ost, **D**ual aspect, **A**ccounting period, **R**ealization, **A**ccrual, **M**atching (*"Big Money Goes Carefully During All Reporting And Matching"*).

## Basic Accounting Conventions
An **accounting convention** is a customary practice, guideline, or rule of conduct established through professional usage to resolve practical financial reporting issues:

#### 1. Convention of Consistency
An enterprise must maintain identical accounting policies, methods, and measurement bases from one period to the next to preserve comparability over time.
- *Example:* If an enterprise chooses straight-line depreciation for vehicles, it should continue using straight-line rather than switching to diminishing balance each year.
- *Exam trap:* Consistency does not forbid changes in accounting policy. A change is permitted if required by statute, standard (NFRS), or to provide more reliable presentation, provided the change and financial impact are fully disclosed.

#### 2. Convention of Conservatism (Prudence)
Accountants exercise caution in making estimates under conditions of uncertainty, ensuring that anticipated expenses and potential losses are recognized immediately, while anticipated profits are never recognized until realized.
- *Example:* Valuing closing inventory at the lower of historical cost and net realizable value (NAS 2); creating provisions for doubtful debts against trade receivables.
- *Why it matters:* Safeguards against deliberate overstatement of enterprise assets and operating earnings.
- *Exam trap:* Conservatism must not lead to deliberate understatement or the creation of secret reserves; NFRS balances prudence with neutrality.

#### 3. Convention of Materiality
Financial statements must disclose all material items whose omission or misstatement could reasonably influence the economic decisions of informed users.
- *Example:* An office calculator purchased for NPR 800 with a useful life of 3 years is expensed immediately as office stationery rather than capitalized and depreciated, because the figure is immaterial to users.
- *Determining factor:* Materiality depends on relative size, qualitative nature, and contextual significance; no universal rupee threshold exists.

#### 4. Convention of Full Disclosure
Financial reporting must disclose all relevant, material information—including accounting policies, contingent liabilities, and significant post-balance-sheet events—necessary for users to make informed evaluations.
- *Example:* Disclosing ongoing material litigation, related-party commercial dealings, and pledged assets in the explanatory notes.

> **Mnemonic:** Conventions of accounting: **C-C-M-F** (**C**onsistency, **C**onservatism, **M**ateriality, **F**ull disclosure) (*"Consistent, Careful, Material, Full"*).

## Differences between Accrual Basis and Cash Basis of Accounting
#### Definitions
- **Accrual Basis:** Transactions are recognized when economic performance occurs—revenues when earned and expenses when incurred—regardless of when cash is settled.
- **Cash Basis:** Transactions are recognized strictly upon the physical receipt or disbursement of cash.

#### Comparative Review
| Comparative Parameter | Accrual Basis of Accounting | Cash Basis of Accounting |
| :--- | :--- | :--- |
| **Revenue Recognition** | Recognized when earned (goods delivered / services rendered) | Recognized only when cash is received |
| **Expense Recognition** | Recognized when incurred (resources consumed / obligations arise) | Recognized only when cash is disbursed |
| **Profit Measurement** | True economic profit calculated by matching revenues and expenses | Cash surplus/deficit calculated; ignores unpaid dues and receivables |
| **Receivables & Payables** | Fully recorded in ledger and balance sheet | Completely omitted until cash settlement |
| **Adjusting Entries** | Mandatory for prepayments, accruals, and provisions | Not required because timing adjustments are ignored |
| **Compliance with NFRS** | Mandatory for general-purpose financial reporting | Not acceptable under NFRS/NAS for company accounts |
| **Suitability** | Commercial enterprises, joint-stock companies, banks | Non-profit clubs, small sole proprietors, individual professionals |

#### Worked Example
Consider an enterprise with the following financial activity during a reporting period:
- Credit sales of NPR 80,000; cash collected from debtors: NPR 50,000.
- Operating expenses incurred: NPR 30,000; cash paid to creditors: NPR 20,000.

Under the two accounting regimes:
| Accounting Method | Revenue Recognized | Expense Recognized | Net Operating Profit |
| :--- | :--- | :--- | :--- |
| **Accrual Basis** | NPR 80,000 | NPR 30,000 | **NPR 50,000** |
| **Cash Basis** | NPR 50,000 | NPR 20,000 | **NPR 30,000** |

$$\\text{Accrual Profit} = \\text{NPR } 80,000 - \\text{NPR } 30,000 = \\text{NPR } 50,000$$
$$\\text{Cash Profit} = \\text{NPR } 50,000 - \\text{NPR } 20,000 = \\text{NPR } 30,000$$

> **Conclusion:** Accrual profit measures genuine economic value addition during the period; cash profit merely measures liquidity movement.

## Differences between Accounting and Accountancy
| Comparative Dimension | Accounting | Accountancy |
| :--- | :--- | :--- |
| **Meaning** | The active process of identifying, recording, classifying, summarizing, and reporting financial data | The comprehensive body of knowledge, doctrine, theory, and professional discipline |
| **Nature** | Practical, operational process | Academic discipline and professional body of knowledge |
| **Scope** | Confined to operational data handling and statement preparation | Broadest; includes theory, book-keeping, accounting, auditing, and taxation |
| **Objective** | Produce actionable financial intelligence for users | Advance, evaluate, and regulate accounting doctrine and practice |
| **Example** | Drafting trial balances and income statements | Formulating accounting standards and studying financial doctrine |

> **Analogy:** Accounting is like cooking; accountancy is culinary science—the entire field encompassing nutrition, gastronomy, and kitchen management.

## Accounting Standards and NFRS Framework in Nepal
#### Meaning of Accounting Standards
Accounting standards are written, authoritative policy documents issued by standard-setting bodies prescribing rules for recognizing, measuring, presenting, and disclosing transactions in financial statements.
- Standards establish uniform financial rules, ensuring reliability and cross-border comparability.
- Examples include NAS 2 (Inventories) and NAS 16 (Property, Plant and Equipment).

#### Nature, Need, and Significance
- **Nature:** Authoritative, published documents that are predominantly principle-based, flexible within prescribed limits, and supplementary to prevailing company legislation.
- **Need:**
  1. Eliminate divergence in accounting practices.
  2. Enhance comparability across different corporate entities and periods.
  3. Bolster public credibility and investor trust in published accounts.
  4. Provide authoritative guidance for complex transactions (leases, pensions).
  5. Facilitate external audit review and regulatory oversight.
- **Significance:** Promotes corporate transparency, lowers the cost of capital, deters fraudulent financial manipulation, and integrates domestic firms into global capital markets.

#### Classification of Standards
| Classification Basis | Category 1 | Category 2 |
| :--- | :--- | :--- |
| **By Level of Jurisdiction** | National Standards (NAS, NFRS in Nepal) | Global Standards (IAS, IFRS issued by IASB) |
| **By Subject Matter** | Presentation & Disclosure Standards (NAS 1) | Measurement & Recognition Standards (NAS 2, NAS 16) |
| **By Structural Design** | Principle-Based Standards (IFRS / NFRS style) | Rule-Based Standards (Historically US GAAP style) |

| Jurisdictional Basis | National Standards | International Standards |
| :--- | :--- | :--- |
| **Issuing Authority** | Accounting Standards Board (ASB) Nepal | International Accounting Standards Board (IASB) |
| **Geographic Applicability** | Within Nepal | Across international financial jurisdictions |
| **Statutory Example** | NAS, NFRS | IAS, IFRS |
| **Strategic Purpose** | Domestic regulatory compliance | Global capital market comparability |

## Concept of NASs, IASs, NFRSs and IFRSs
![Standards Relationship](/notes-media/tu-financial-accounting/unit-02/fig-02-standards-relationship.svg)

- **IASs (International Accounting Standards):** Older international standards issued between 1973 and 2001 by the International Accounting Standards Committee (IASC). Several remain active today.
- **IFRSs (International Financial Reporting Standards):** Modern, principle-based standards issued by the International Accounting Standards Board (IASB) since 2001, adopted globally.
- **NASs (Nepal Accounting Standards):** National standards issued by the Accounting Standards Board (ASB) Nepal, historically based on IASs, applicable to smaller domestic entities.
- **NFRSs (Nepal Financial Reporting Standards):** Nepal's standardized adoption of IFRS, issued by ASB Nepal and implemented in phased tranches since 2014 for listed commercial banks, insurance corporations, and public-interest enterprises.

> **Fact-check note:** The IASB replaced the IASC in 2001. IFRSs did not automatically abolish all IASs; many legacy IASs remain operative unless explicitly superseded by an IFRS.

## Disclosures Required as per NFRS
Under NFRS, a complete reporting package mandates specific disclosures across all primary components:

| Financial Component | Mandatory NFRS Disclosures |
| :--- | :--- |
| **Statement of Financial Position** | Current and non-current classification of assets and liabilities; total equity reserves |
| **Statement of Profit or Loss and OCI** | Operational revenue, finance expenses, tax expenses, items of other comprehensive income |
| **Statement of Changes in Equity** | Reconciled opening balances, comprehensive income for the period, dividend distributions |
| **Statement of Cash Flows** | Disaggregated cash flows from operating, investing, and financing activities |
| **Notes to Accounts** | Explicit statement of NFRS compliance, significant accounting policies, estimation uncertainties |

#### Common Note Disclosures
1. Basis of financial statement preparation and formal declaration of NFRS compliance.
2. Significant accounting policies (inventory valuation formulas, depreciation rates).
3. Critical accounting judgments and sources of estimation uncertainty.
4. Property, plant, and equipment schedules detailing additions, disposals, and accumulated depreciation.
5. Inventories breakdown (raw materials, work-in-progress, finished goods) and lower-of-cost adjustments.
6. Trade receivables aging, provisions for doubtful debts, and credit risk exposure.
7. Related-party transactions, pricing terms, and outstanding balances.
8. Non-adjusting and adjusting events occurring after the reporting period date.
9. Contingent liabilities and unquantified capital commitments.
10. Dividends proposed or declared post-balance-sheet date.

> **Mnemonic:** Checklist for disclosures: **B-S-K-P-I-R-E-C-D-S-F** (**B**asis, **S**ignificant policies, **K**ey judgments, **P**PE, **I**nventories, **R**eceivables, **E**vents, **C**ontingencies, **D**ividends, **S**egments, **F**inancial instruments).

## Beyond the Syllabus
| Advanced Concept | Practical Significance in Accounting Practice |
| :--- | :--- |
| **Conceptual Framework Hierarchy** | Establishes the constitutional foundation that resolves conflicts when an explicit standard lacks specific guidance. |
| **Objective of General-Purpose Reporting** | Supplies financial intelligence to existing and potential equity investors, lenders, and creditors. |
| **Underlying Reporting Assumptions** | Going concern serves as the primary foundational assumption across all NFRS standards. |
| **Fundamental vs. Enhancing Characteristics** | Fundamental: Relevance and Faithful Representation; Enhancing: Comparability, Verifiability, Timeliness, Understandability. |
| **Element Recognition Criteria** | An item is recognized when it satisfies an element's definition, yields probable economic flows, and has reliable cost. |
| **Mixed Measurement Attributes** | NFRS utilizes mixed measurement bases: historical cost, fair value, value-in-use, and net realizable value. |
| **Statutory Role of ASB Nepal** | ASB Nepal formulates accounting norms under authority granted by the Institute of Chartered Accountants of Nepal (ICAN) Act. |
| **Phase-Wise Implementation Roadmap** | Phased NFRS enforcement explains why larger listed entities use full NFRS while smaller entities use NAS for SMEs. |

## Quick Revision Box
- **GAAP** comprises the standardized principles, conventions, and rules ensuring consistency across corporate reporting.
- **Nine fundamental concepts:** Business entity, Monetary, Going concern, Cost, Dual aspect, Accounting period, Realization, Accrual, Matching.
- **Four core conventions:** Consistency, Conservatism (prudence), Materiality, Full disclosure.
- **Accrual vs. Cash:** Accrual matches revenue earned with expenses incurred; cash basis records strictly upon monetary movement.
- **Nature of accounting:** Accounting is an operational information process; accountancy is the comprehensive academic discipline.
- **Accounting standards** provide authoritative written rules governing measurement, presentation, and disclosures.
- **Global & local standards:** IAS/IFRS are international; NAS/NFRS are promulgated by ASB Nepal.
- **Complete NFRS statements:** Financial Position, P&L/OCI, Changes in Equity, Cash Flows, and Explanatory Notes.
- **Core assumption:** Going concern validates historical asset valuation; accrual provides the measurement bedrock.

## Exam-Style Questions
### Short questions
1. Define GAAP and state why general acceptance is essential.
2. Explain the business entity concept with a practical example.
3. What is the going concern concept, and how does it justify asset depreciation?
4. State the dual aspect concept and write the fundamental accounting equation.
5. Define the accrual concept and distinguish it from cash basis accounting.
6. Explain the matching concept and its role in profit determination.
7. Define accounting standards and name the issuing authority in Nepal.
8. What is the fundamental difference between NAS and NFRS?
9. State two primary conventions of financial accounting.
10. Differentiate between accounting and accountancy in two concise sentences.

### 5-mark questions
1. Explain the meaning and defining features of GAAP.
2. Discuss any five basic accounting concepts with suitable business illustrations.
3. Contrast the business entity concept with the going concern concept using concrete examples.
4. Explain the four traditional conventions of accounting and their role in financial reporting.
5. Distinguish between accrual basis and cash basis of accounting with a comparative matrix.
6. Differentiate between accounting and accountancy using conceptual analogies.
7. Explain the operational need and economic significance of accounting standards.
8. Write comprehensive notes on the relationship between IAS, IFRS, NAS, and NFRS.

### 10-mark questions
1. Critically examine the nine basic accounting concepts and four conventions. Discuss how they jointly provide the conceptual bedrock of financial accounting.
2. "Accounting concepts and conventions govern the measurement of corporate income and financial health." Discuss this statement with practical examples.
3. Explain the meaning, nature, need, significance, and classification of accounting standards. Detail the regulatory framework operating in Nepal.
4. Detail the structural relationship between IAS, IFRS, NAS, and NFRS. Outline the mandatory disclosures required under the NFRS reporting package.
5. Distinguish between accrual basis and cash basis accounting. Provide a numerical illustration demonstrating how net profit diverges under both regimes.

## Model Answers
**Model Answer 1 (5-Mark Question):**
*Question: Distinguish between accrual basis and cash basis of accounting with a suitable comparative matrix.*

**Answer:**
Under the **accrual basis of accounting**, revenues are recognized when earned and expenses are recognized when incurred, regardless of when physical cash is received or paid. Under the **cash basis of accounting**, revenues are recognized strictly when cash is received and expenses are recorded only when cash is disbursed.

| Comparative Dimension | Accrual Basis | Cash Basis |
| :--- | :--- | :--- |
| **Revenue Timing** | Recorded upon delivery of goods/services | Recorded strictly upon cash receipt |
| **Expense Timing** | Recorded when resources are consumed | Recorded strictly upon cash disbursement |
| **Receivables & Payables** | Explicitly recorded on the balance sheet | Omitted entirely until cash moves |
| **Profit Accuracy** | Reflects true economic performance via matching | Distorted by timing of collections/payments |
| **NFRS Compliance** | Mandated for general-purpose reporting | Generally unacceptable under NFRS |

*Example:* Credit sales of NPR 50,000 made in Chaitra with cash received in Baisakh. Accrual accounting records sales revenue in Chaitra; cash accounting records it in Baisakh.

**Model Answer 2 (10-Mark Question):**
*Question: Explain the basic accounting concepts and conventions that guide financial reporting.*

**Answer:**
#### Introduction
Accounting concepts represent fundamental assumptions and theoretical axioms that establish how economic transactions are measured and structured. Accounting conventions represent customary practices developed to resolve practical reporting challenges.

#### Essential Accounting Concepts
1. **Business Entity:** The enterprise is separate from its proprietors; personal expenses are treated as drawings.
2. **Monetary Measurement:** Only events capable of quantification in currency units are recognized in accounts.
3. **Going Concern:** The enterprise is presumed to operate indefinitely, validating historical cost asset valuation.
4. **Historical Cost:** Assets are recognized at their original acquisition price rather than speculative market values.
5. **Dual Aspect:** Every transaction impacts two accounts, maintaining $\\text{Assets} = \\text{Liabilities} + \\text{Equity}$.
6. **Accounting Period:** Business life is divided into standardized periods (fiscal years) to provide timely intelligence.
7. **Realization:** Revenue is recognized when goods/services are delivered and collection is reasonably assured.
8. **Accrual:** Economic transactions are recognized in the period they occur, independent of cash settlement.
9. **Matching:** Expenses incurred to generate specific revenues must be reported in the same period as those revenues.

#### Foundational Accounting Conventions
- **Consistency:** Accounting methods (e.g., depreciation formulas) must remain uniform across periods to preserve comparability.
- **Conservatism (Prudence):** Anticipated losses and liabilities are recognized immediately, whereas anticipated profits are omitted until realized.
- **Materiality:** Information is material if its omission or misstatement could alter user economic decisions.
- **Full Disclosure:** All relevant financial facts, policies, and contingent obligations must be disclosed in financial notes.

Together, these principles ensure that published financial statements present a true and fair view of enterprise performance.

## Common Mistakes to Avoid
- Confusing concepts with conventions — concepts are foundational assumptions; conventions are established customary practices.
- Stating that going concern implies a business will never liquidate — it assumes operation for the foreseeable operational horizon.
- Treating revenue realization as identical to cash collection — realization is governed by economic earning, not cash timing.
- Assuming consistency prohibits any accounting policy changes — changes are permitted provided the justification and impact are disclosed.
- Confusing conservatism with deliberate understatement — NFRS requires neutral prudence rather than the creation of hidden reserves.
- Equating NAS directly with NFRS — NAS represents older domestic standards; NFRS represents modern IFRS-converged standards.
- Stating that IFRS replaced all IASs — several foundational IASs remain in force under the IASB framework.
- Omitting explanatory notes as an essential component of financial statements under NFRS.
- Describing materiality solely as a convention — under NFRS, materiality is recognized as a fundamental aspect of relevance.
- Confusing accounting (the practical process) with accountancy (the entire academic discipline).
"""

with open(os.path.join(notes_dir, "unit-02.md"), "w", encoding="utf-8") as f:
    f.write(u2_md.strip() + "\n")

with open(os.path.join(notes_dir, "unit-02.map.json"), "w", encoding="utf-8") as f:
    json.dump(u2_map, f, indent=2, ensure_ascii=False)

print("Unit 2 written successfully!")
