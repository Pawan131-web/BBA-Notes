import os
import json
import subprocess

notes_dir = os.path.join("content", "tu", "notes", "tu-financial-accounting")
os.makedirs(notes_dir, exist_ok=True)

# ============================================================================
# UNIT 3
# ============================================================================
u3_map = {
    "topics": [
        {"topic": "accounting events", "heading": "Accounting Events of Business: Concept and Types"},
        {"topic": "accounting equations", "heading": "Accounting Equation for Analyzing Transactions"},
        {"topic": "debit", "heading": "Debit and Credit Concepts and Rules"},
        {"topic": "credit rules", "heading": "Debit and Credit Rules and Applications"},
        {"topic": "journal entries", "heading": "Journal: Concept, Format and Journalizing Entries"},
        {"topic": "ledger posting", "heading": "Ledger: Concept, Posting and Account Balancing"},
        {"topic": "trial balance", "heading": "Trial Balance: Concept, Objectives and Limitations"},
        {"topic": "Opening and Closing Entries", "heading": "Opening and Closing Entries"},
        {"topic": "Adjusting Entries: Concept and Types", "heading": "Adjusting Entries: Concept and Types"},
        {"topic": "Prepaid and Outstanding Items", "heading": "Prepaid and Outstanding Items"},
        {"topic": "Adjusted Trial Balance", "heading": "Adjusted Trial Balance"}
    ]
}

u3_md = """## Unit overview
Financial Accounting — BBA 2nd Semester, TU.
Unit 3: Accounting Process.
Lecture Hours: 8.
Marks weight: Core numerical unit — journalizing, ledger posting, trial balance, adjusting entries, and adjusted trial balance are consistently featured in TU examinations.
This unit details the mechanical and analytical stages of the accounting cycle. Students explore the identification of accounting events, transactional analysis using the accounting equation ($A = L + E$), foundational debit and credit rules under traditional and modern classifications, recording transactions in the journal, posting to ledger T-accounts, constructing the trial balance, executing period-end opening, closing, and adjusting entries, and synthesizing final balances into the adjusted trial balance.

## Key terms
| Key Term | Simple Meaning |
| :--- | :--- |
| **Accounting Event** | Any measurable economic event that alters the financial position of the enterprise. |
| **Accounting Equation** | The fundamental equality stating that $\\text{Assets} = \\text{Liabilities} + \\text{Equity}$. |
| **Journal** | The book of original entry where transactions are chronologically recorded with narrations. |
| **Ledger** | The principal book of accounts where journalized debits and credits are classified into T-accounts. |
| **Trial Balance** | A summary statement listing all debit and credit ledger balances to verify arithmetic equality. |
| **Adjusting Entries** | End-of-period entries passed to update accounts for accruals, deferrals, and depreciation. |

![Accounting Event Flow](/notes-media/tu-financial-accounting/unit-03/fig-03-accounting-event-flow.svg)

## Accounting Events of Business: Concept and Types
#### Concept of an Accounting Event
An **accounting event** (also designated as an accounting transaction) is any business activity or occurrence that satisfies two mandatory conditions:
1. It alters the financial position of the enterprise (alters assets, liabilities, or equity).
2. It can be objectively measured in monetary terms.

> **Simple definition:** An accounting event is a monetary business activity that changes assets, liabilities, equity, revenues, or expenses and is therefore recorded in the books of accounts.

> **Key test:** *"Does this event change $\\text{Assets} = \\text{Liabilities} + \\text{Equity}$?"* If yes, record it; if no, do not record it.

- Purchasing inventory for cash NPR 50,000 $\\rightarrow$ Asset (inventory) increases, Asset (cash) decreases $\\rightarrow$ Recorded.
- Selling merchandise on credit for NPR 30,000 $\\rightarrow$ Asset (receivable) increases, Revenue (sales) increases $\\rightarrow$ Recorded.
- Hiring a new sales executive $\\rightarrow$ No immediate monetary change $\\rightarrow$ Omitted (until wages are earned/paid).
- Owner's personal family dispute $\\rightarrow$ Not a business occurrence $\\rightarrow$ Omitted.

#### Types of Accounting Events
| Classification Type | Definitional Scope | Practical Business Example |
| :--- | :--- | :--- |
| **External Events** | Transactions conducted with outside independent entities | Purchasing raw materials from suppliers, bank borrowing |
| **Internal Events** | Economic events occurring strictly within the enterprise | Charging machinery depreciation, transferring work-in-progress |
| **Cash Events** | Involves immediate physical cash inflow or outflow | Cash retail sales, paying office wages in currency |
| **Non-Cash Events** | Economic transfer without immediate cash movement | Credit sales, equipment depreciation, exchanging assets |
| **Exchange Events** | Reciprocal, two-way transfer of economic value | Purchasing machinery by paying cash |
| **Non-Exchange Events** | One-way transfer of economic value | Receiving philanthropic donations, inventory flood losses |

> **Mnemonic:** Types of accounting events: **E-I-C-N-E-N** (**E**xternal, **I**nternal, **C**ash, **N**on-cash, **E**xchange, **N**on-exchange).

## Accounting Equation for Analyzing Transactions
#### The Equation Structure
The accounting equation expresses the fundamental balance sheet equality:
$$\\text{Assets} = \\text{Liabilities} + \\text{Equity}$$

Where:
- **Assets ($A$):** Economic resources owned or controlled by the enterprise (cash, inventory, receivables, equipment).
- **Liabilities ($L$):** Financial obligations owed to external creditors (bank loans, trade payables, accrued liabilities).
- **Equity ($E$):** The residual ownership claim belonging to proprietors or shareholders:
$$\\text{Equity} = \\text{Capital} + \\text{Revenues} - \\text{Expenses} - \\text{Drawings}$$

The fully expanded accounting equation becomes:
$$\\text{Assets} = \\text{Liabilities} + \\text{Capital} + \\text{Revenues} - \\text{Expenses} - \\text{Drawings}$$

Rearranged into positive terms:
$$\\text{Assets} + \\text{Expenses} + \\text{Drawings} = \\text{Liabilities} + \\text{Capital} + \\text{Revenues}$$

#### Rules Governing Equation Analysis
| Transaction Type | Effect on the Accounting Equation |
| :--- | :--- |
| **Asset Increases** | Asset side increases (matched by asset decrease, liability increase, or equity increase) |
| **Asset Decreases** | Asset side decreases (matched by asset increase, liability decrease, or equity decrease) |
| **Liability Increases** | Right-hand side increases (matched by asset increase or liability decrease) |
| **Liability Decreases** | Right-hand side decreases (matched by asset decrease or liability increase) |
| **Capital Injected** | Equity increases; Cash/Asset increases on the left-hand side |
| **Revenue Earned** | Equity increases through net income; Cash or Receivable increases |
| **Expense Incurred** | Equity decreases through net income; Cash decreases or Payable increases |
| **Owner Drawings** | Equity decreases; Cash or Asset decreases |

#### Worked Example: Step-by-Step Transaction Analysis
Consider the opening transactions of a new commercial enterprise:
1. Owner invests cash of NPR 500,000 into the business.
2. Purchases office furniture for cash NPR 100,000.
3. Purchases merchandise inventory on credit from creditors for NPR 200,000.
4. Sells merchandise costing NPR 50,000 for cash NPR 80,000.
5. Pays office rent of NPR 10,000 cash.
6. Pays trade creditors NPR 100,000 cash.
7. Owner withdraws NPR 20,000 cash for personal living expenses.

| No. | Transaction Particulars | Assets (NPR) | = Liabilities (NPR) | + Equity / Capital (NPR) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Cash capital introduced | $+500,000$ (Cash) | $0$ | $+500,000$ (Capital) |
| **2** | Furniture bought for cash | $+100,000$ (Furn) $-100,000$ (Cash) | $0$ | $0$ |
| **3** | Goods bought on credit | $+200,000$ (Inventory) | $+200,000$ (Creditors) | $0$ |
| **4** | Cash sales with profit | $+80,000$ (Cash) $-50,000$ (Inv) | $0$ | $+30,000$ (Profit) |
| **5** | Rent paid in cash | $-10,000$ (Cash) | $0$ | $-10,000$ (Expense) |
| **6** | Paid trade creditors | $-100,000$ (Cash) | $-100,000$ (Creditors) | $0$ |
| **7** | Owner cash drawings | $-20,000$ (Cash) | $0$ | $-20,000$ (Drawings) |
| **Total** | **Final Running Balances** | **NPR 600,000** | **= NPR 100,000** | **+ NPR 500,000** |

$$\\text{Total Assets} = \\text{NPR } 350,000 \\text{ (Cash)} + \\text{NPR } 100,000 \\text{ (Furn)} + \\text{NPR } 150,000 \\text{ (Inv)} = \\text{NPR } 600,000$$
$$\\text{Liabilities} + \\text{Equity} = \\text{NPR } 100,000 \\text{ (Creditors)} + \\text{NPR } 500,000 \\text{ (Capital)} = \\text{NPR } 600,000$$

## Debit and Credit Concepts and Rules
#### Meaning of Debit and Credit
- **Debit (Dr.):** Denotes an entry recorded on the **left-hand side** of an account ledger.
- **Credit (Cr.):** Denotes an entry recorded on the **right-hand side** of an account ledger.
Debit and credit do not signify "good" or "bad", or "increase" or "decrease" universally; their directional effect depends strictly on the account classification.

## Debit and Credit Rules and Applications
#### The Modern Rules of Debit and Credit
| Account Classification | Normal Balance | To Increase Account | To Decrease Account |
| :--- | :--- | :--- | :--- |
| **Assets** | Debit | **Debit** | **Credit** |
| **Expenses & Losses** | Debit | **Debit** | **Credit** |
| **Drawings** | Debit | **Debit** | **Credit** |
| **Liabilities** | Credit | **Credit** | **Debit** |
| **Equity & Capital** | Credit | **Credit** | **Debit** |
| **Revenues & Gains** | Credit | **Credit** | **Debit** |

> **Mnemonic:** Use the classic **DEAD CLIC** framework:
> - **DEAD**: **D**ebit **E**xpenses, **A**ssets, **D**rawings (increase on Debit).
> - **CLIC**: **C**redit **L**iabilities, **I**ncome, **C**apital (increase on Credit).

#### Detailed Account Behavior Matrix
| Specific Account | Debit When | Credit When |
| :--- | :--- | :--- |
| **Cash Account** | Cash is received (inflow) | Cash is disbursed (outflow) |
| **Bank Account** | Funds are deposited | Funds are withdrawn or paid |
| **Purchases Account** | Merchandise goods are bought | Purchase returns or abnormal losses |
| **Sales Account** | Sales returns are accepted | Merchandise goods are sold |
| **Trade Debtors** | Credit sales increase customer balance | Cash is collected or discount allowed |
| **Trade Creditors** | Payments made or discounts received | Credit purchases increase liability |
| **Capital Account** | Capital reductions or drawings | Fresh capital injected by owner |
| **Salaries / Rent** | Operating expenses incurred/paid | Year-end expense closing transfers |

## Journal: Concept, Format and Journalizing Entries
![Recording Cycle](/notes-media/tu-financial-accounting/unit-03/fig-03-recording-cycle.svg)

#### Definition and Format
A **journal** is the chronological book of original entry where transactions are systematically recorded for the first time in debit and credit format with supporting narrations.

Standard Journal Layout:
| Date | Particulars | L.F. | Debit (NPR) | Credit (NPR) |
| :--- | :--- | :---: | :---: | :---: |
| 2024 Jan 1 | Cash A/c ..................................................... Dr. | 1 | 100,000 | |
| | To Capital A/c | 5 | | 100,000 |
| | *(Being initial capital introduced in cash)* | | | |

#### Worked Example: Journalizing Business Transactions
1. **Jan 1:** Started business with cash NPR 100,000.
2. **Jan 5:** Purchased goods for cash NPR 20,000.
3. **Jan 10:** Sold goods on credit to Shyam for NPR 30,000.
4. **Jan 15:** Paid office rent of NPR 5,000 cash.
5. **Jan 20:** Received cash from Shyam NPR 20,000.

| Date | Particulars | L.F. | Debit (NPR) | Credit (NPR) |
| :--- | :--- | :---: | :---: | :---: |
| **Jan 1** | Cash A/c ..................................................... Dr. | | 100,000 | |
| | To Capital A/c | | | 100,000 |
| | *(Being business started with cash capital)* | | | |
| **Jan 5** | Purchases A/c .............................................. Dr. | | 20,000 | |
| | To Cash A/c | | | 20,000 |
| | *(Being merchandise purchased for cash)* | | | |
| **Jan 10** | Shyam (Debtor) A/c ....................................... Dr. | | 30,000 | |
| | To Sales A/c | | | 30,000 |
| | *(Being merchandise sold on credit to Shyam)* | | | |
| **Jan 15** | Rent Expense A/c .......................................... Dr. | | 5,000 | |
| | To Cash A/c | | | 5,000 |
| | *(Being office rent paid in cash)* | | | |
| **Jan 20** | Cash A/c ..................................................... Dr. | | 20,000 | |
| | To Shyam (Debtor) A/c | | | 20,000 |
| | *(Being partial cash received from debtor Shyam)* | | | |

## Ledger: Concept, Posting and Account Balancing
#### Concept of the Ledger
The **ledger** is the principal book of accounts where transactions recorded in the journal are posted, categorized, and summarized into individual accounts. It serves as the book of final entry.

#### Ledger Posting and Balancing: Worked Example
From the journal entries recorded above, postings are made to individual T-accounts:

**1. Cash Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 1 | To Capital A/c | 100,000 | Jan 5 | By Purchases A/c | 20,000 |
| Jan 20 | To Shyam A/c | 20,000 | Jan 15 | By Rent Expense A/c | 5,000 |
| | | | Jan 31 | By Balance c/d | **95,000** |
| **Total** | | **120,000** | **Total** | | **120,000** |
| Feb 1 | To Balance b/d | **95,000** | | | |

**2. Shyam (Debtor) Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 10 | To Sales A/c | 30,000 | Jan 20 | By Cash A/c | 20,000 |
| | | | Jan 31 | By Balance c/d | **10,000** |
| **Total** | | **30,000** | **Total** | | **30,000** |
| Feb 1 | To Balance b/d | **10,000** | | | |

**3. Capital Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 31 | To Balance c/d | **100,000** | Jan 1 | By Cash A/c | 100,000 |
| **Total** | | **100,000** | **Total** | | **100,000** |
| | | | Feb 1 | By Balance b/d | **100,000** |

**4. Purchases Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 5 | To Cash A/c | 20,000 | Jan 31 | By Balance c/d | **20,000** |
| **Total** | | **20,000** | **Total** | | **20,000** |
| Feb 1 | To Balance b/d | **20,000** | | | |

**5. Sales Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 31 | To Balance c/d | **30,000** | Jan 10 | By Shyam A/c | 30,000 |
| **Total** | | **30,000** | **Total** | | **30,000** |
| | | | Feb 1 | By Balance b/d | **30,000** |

**6. Rent Expense Account**
| Date | Particulars | Amount (NPR) | Date | Particulars | Amount (NPR) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| Jan 15 | To Cash A/c | 5,000 | Jan 31 | By Balance c/d | **5,000** |
| **Total** | | **5,000** | **Total** | | **5,000** |
| Feb 1 | To Balance b/d | **5,000** | | | |

## Trial Balance: Concept, Objectives and Limitations
#### Concept and Format
A **trial balance** is a summary statement listing the debit and credit balances extracted from all ledger accounts on a specified date. Its primary function is to verify that total debits equal total credits.

Unadjusted Trial Balance as of January 31:
| S.No. | Account Title | Debit Balance (NPR) | Credit Balance (NPR) |
| :---: | :--- | :---: | :---: |
| 1 | Cash Account | 95,000 | |
| 2 | Shyam (Debtor Account) | 10,000 | |
| 3 | Purchases Account | 20,000 | |
| 4 | Rent Expense Account | 5,000 | |
| 5 | Capital Account | | 100,000 |
| 6 | Sales Account | | 30,000 |
| **Total** | **Balanced Verification** | **NPR 130,000** | **NPR 130,000** |

#### Objectives and Limitations
- **Objectives:**
  1. Prove the arithmetical accuracy of double-entry ledger postings.
  2. Provide a condensed overview of all enterprise accounts.
  3. Form the foundational platform for drafting financial statements.
  4. Assist in locating clerical and mathematical posting errors.
- **Limitations:** A balanced trial balance is not conclusive proof of complete accounting accuracy because several errors do not affect trial balance equality:
  - *Error of Omission:* A transaction is completely omitted from both debit and credit.
  - *Error of Principle:* A transaction violates GAAP (e.g., machinery repair capitalized as asset).
  - *Compensating Errors:* An over-debit in one account is accidentally offset by an equal over-credit elsewhere.
  - *Error of Original Entry:* An incorrect amount entered into the journal is posted identically to the ledger.

> **Mnemonic:** Errors not detected: **O-P-C-O** (**O**mission, **P**rinciple, **C**ompensating, **O**riginal entry).

## Opening and Closing Entries
#### Opening Entries
An **opening entry** is passed in the general journal at the inception of a new fiscal year to bring forward the ending balances of assets, liabilities, and capital from the preceding accounting period.

*Worked Example:* Prior year ending balances: Cash NPR 50,000; Furniture NPR 200,000; Trade Creditors NPR 30,000; Capital NPR 220,000.
```
Cash A/c ..................................................... Dr.   NPR  50,000
Furniture A/c ................................................ Dr.   NPR 200,000
    To Trade Creditors A/c ...................................                 NPR  30,000
    To Capital A/c ...........................................                 NPR 220,000
(Being opening ledger balances brought forward)
```

#### Closing Entries
Closing entries transfer the temporary nominal account balances (revenues, expenses, drawings) to the Income Summary account and owner's capital at year-end, resetting nominal balances to zero.

*Worked Example:*
1. **Close Revenue:**
```
Sales A/c .................................................... Dr.   NPR 30,000
    To Income Summary A/c ....................................                 NPR 30,000
```
2. **Close Expenses:**
```
Income Summary A/c ........................................... Dr.   NPR 25,000
    To Purchases A/c .........................................                 NPR 20,000
    To Rent Expense A/c ......................................                 NPR  5,000
```
3. **Transfer Net Profit to Capital:**
$$\\text{Net Profit} = \\text{NPR } 30,000 - \\text{NPR } 25,000 = \\text{NPR } 5,000$$
```
Income Summary A/c ........................................... Dr.   NPR  5,000
    To Capital A/c ...........................................                 NPR  5,000
```

## Adjusting Entries: Concept and Types
#### Concept and Golden Rule
Adjusting entries are journal entries passed on the final day of the accounting period to assign revenues and expenses to their appropriate accounting periods in accordance with the accrual and matching concepts.

> **Golden rule:** Every adjusting entry always impacts at least one income statement account (revenue or expense) and one balance sheet account (asset or liability). **Adjusting entries never involve cash.**

> **Mnemonic:** *"No Cash in Adjusting"* — if cash moves, it is a regular transaction, not an adjustment.

#### Core Types of Adjusting Entries
| Adjustment Type | Economic Character | Adjusting Journal Entry |
| :--- | :--- | :--- |
| **Prepaid Expenses** | Expense paid in advance; unconsumed portion is an asset | Debit Prepaid Expense; Credit Expense |
| **Outstanding Expenses** | Expense incurred during period but unpaid; liability | Debit Expense; Credit Outstanding Expense |
| **Accrued Income** | Revenue earned but cash not yet received; asset | Debit Accrued Income; Credit Income Account |
| **Unearned Revenue** | Cash received in advance before delivery; liability | Debit Unearned Revenue; Credit Revenue |
| **Depreciation Expense** | Allocating cost of tangible asset over useful life | Debit Depreciation; Credit Accumulated Depreciation |
| **Bad Debts Provision** | Anticipating credit loss on doubtful receivables | Debit Profit & Loss / Bad Debts; Credit Provision |

> **Mnemonic:** Types of adjustments: **POAU-DB** (**P**repaid, **O**utstanding, **A**ccrued income, **U**nearned revenue, **D**epreciation, **B**ad debts).

## Prepaid and Outstanding Items
#### Prepaid Items (Deferred Expenses)
Prepaid expenses represent advance cash disbursements for services or goods to be consumed in future accounting periods. At the reporting date, the unused balance represents a current asset.

*Worked Example:* Annual insurance premium of NPR 24,000 paid on October 1 for 12 months. Fiscal year ends on December 31.
- Expired period (Oct, Nov, Dec) = 3 months:
$$\\text{Insurance Expense} = \\text{NPR } 24,000 \\times \\frac{3}{12} = \\text{NPR } 6,000$$
- Unexpired prepaid period (Jan to Sep) = 9 months:
$$\\text{Prepaid Insurance} = \\text{NPR } 24,000 \\times \\frac{9}{12} = \\text{NPR } 18,000$$

Adjusting Entry:
```
Prepaid Insurance A/c ........................................ Dr.   NPR 18,000
    To Insurance Expense A/c .................................                 NPR 18,000
(Being unexpired insurance transferred to prepaid asset)
```

#### Outstanding Items (Accrued Expenses)
Outstanding expenses represent liabilities for services or goods already utilized or consumed during the current accounting period but remaining unpaid at the closing date.

*Worked Example:* Total office salaries paid during the year equal NPR 200,000. Salaries for the month of December amounting to NPR 18,000 remain unpaid on December 31.
$$\\text{Total Salary Expense for Period} = \\text{NPR } 200,000 + \\text{NPR } 18,000 = \\text{NPR } 218,000$$

Adjusting Entry:
```
Salaries Expense A/c ......................................... Dr.   NPR 18,000
    To Outstanding Salaries A/c ..............................                 NPR 18,000
(Being unpaid December salaries accrued as liability)
```

#### Comparative Matrix: Prepaid vs. Outstanding
| Dimension | Prepaid Expense | Outstanding Expense |
| :--- | :--- | :--- |
| **Nature** | Expense paid in advance; unconsumed benefit | Expense incurred but unpaid at period end |
| **Cash Timing** | Cash is paid before resource consumption | Resource consumed before cash payment |
| **Balance Sheet Placement** | Current Asset | Current Liability |
| **Income Statement Effect** | Reduces current period expense (increases profit) | Increases current period expense (reduces profit) |

> **Mnemonic:** *"Prepaid = Paid before = Asset; Outstanding = Owed after = Liability."*

## Adjusted Trial Balance
#### Concept and Workflow
An **adjusted trial balance** is constructed after posting all period-end adjusting journal entries. It proves the arithmetic equality of the general ledger after incorporating accruals, prepayments, depreciation, and bad debt provisions, serving as the immediate source for preparing formal financial statements.

Workflow:
$$\\text{Unadjusted Trial Balance} \\longrightarrow \\text{Adjusting Journal Entries} \\longrightarrow \\text{Adjusted Trial Balance} \\longrightarrow \\text{Financial Statements}$$

#### Comprehensive Numerical Illustration
Assume the trial balance of NPR 130,000 constructed earlier receives the following year-end adjustments:
1. Outstanding salary expense: NPR 5,000.
2. Prepaid rent (unexpired portion): NPR 2,000.
3. Depreciation charged on office equipment: NPR 3,000.

Adjusted Trial Balance as of January 31:
| S.No. | Account Title | Debit Balance (NPR) | Credit Balance (NPR) |
| :---: | :--- | :---: | :---: |
| 1 | Cash Account | 95,000 | |
| 2 | Shyam (Debtor Account) | 10,000 | |
| 3 | Purchases Account | 20,000 | |
| 4 | Rent Expense Account (5,000 - 2,000) | 3,000 | |
| 5 | Prepaid Rent Account (Asset) | 2,000 | |
| 6 | Salary Expense Account | 5,000 | |
| 7 | Depreciation Expense Account | 3,000 | |
| 8 | Capital Account | | 100,000 |
| 9 | Sales Account | | 30,000 |
| 10 | Outstanding Salary Account (Liability) | | 5,000 |
| 11 | Accumulated Depreciation Account (Contra-Asset) | | 3,000 |
| **Total** | **Balanced Adjusted Verification** | **NPR 138,000** | **NPR 138,000** |

$$\\text{Total Debits} = 95,000 + 10,000 + 20,000 + 3,000 + 2,000 + 5,000 + 3,000 = \\text{NPR } 138,000$$
$$\\text{Total Credits} = 100,000 + 30,000 + 5,000 + 3,000 = \\text{NPR } 138,000$$

## Beyond the Syllabus
| Advanced Accounting Subject | Practical Importance |
| :--- | :--- |
| **Traditional Golden Rules of Accounting** | Debit receiver, credit giver (Personal); debit what comes in, credit what goes out (Real); debit expenses, credit income (Nominal). |
| **Suspense Account Mechanism** | An interim balancing account created when trial balance sides differ, closed upon rectifying posting errors. |
| **Rectification of Accounting Errors** | Passing corrective journal entries for errors of principle, omission, and commission after trial balance compilation. |
| **Worksheet Architecture** | A 10-column spreadsheet facilitating the transition from trial balance to adjustments and financial statements. |
| **Accrual vs. Deferral Dynamics** | Accrual recognizes events before cash settles; deferral recognizes events after cash settles. |
| **Reversing Entries** | Optional entries passed on the first day of a new period to simplify subsequent routine bookkeeping for accrued items. |

## Quick Revision Box
- **Accounting event:** Any monetary occurrence that modifies financial position ($A = L + E$).
- **Accounting equation:** $\\text{Assets} = \\text{Liabilities} + \\text{Equity}$, expanded to $A = L + C + I - E - D$.
- **Modern debit/credit:** Assets, expenses, and drawings increase on debit (DEAD); liabilities, income, and capital increase on credit (CLIC).
- **Journal:** Book of original entry recording chronological transactions with dates, ledger folios, amounts, and narrations.
- **Ledger:** Book of final entry organizing transactions into classified T-accounts with debit and credit sides.
- **Trial balance:** Verifies arithmetical equality ($Dr = Cr$); does not detect errors of omission, principle, or compensating errors.
- **Closing entries:** Reset nominal revenue and expense balances to zero by transferring net profit to capital.
- **Adjusting entries:** Align revenues and expenses to the proper reporting period; adjusting entries never involve cash.
- **Prepaid items:** Expenses paid before consumption representing assets; outstanding items represent incurred debts (liabilities).

## Exam-Style Questions
### Short questions
1. Define an accounting event and state its essential criteria.
2. State the fundamental accounting equation and its expanded form.
3. What is a journal, and why is the narration necessary?
4. Define a ledger and explain the terms 'balance c/d' and 'balance b/d'.
5. What is a trial balance, and what is its primary objective?
6. Define adjusting entries and state the golden rule of adjustments.
7. What are closing entries, and which accounts are closed at year-end?
8. Distinguish between an unadjusted trial balance and an adjusted trial balance.
9. Name four types of errors not detected by a balanced trial balance.
10. State the modern rules of debit and credit using the DEAD CLIC mnemonic.

### 5-mark questions
1. Explain the different types of accounting events with concrete illustrations.
2. Explain the accounting equation and demonstrate how typical business transactions affect it.
3. Distinguish between journal and ledger using a comprehensive comparison table.
4. Explain the objectives and structural limitations of the trial balance.
5. Discuss the necessity and purpose of passing year-end closing entries.
6. Detail the core types of adjusting entries with standard journal entry illustrations.
7. Distinguish between prepaid expenses and outstanding expenses using a comparison table.
8. Explain the meaning and preparation procedure of the adjusted trial balance.
9. Discuss the errors that do not affect the agreement of a trial balance.

### 10-mark questions
1. Explain the complete accounting process from transaction initiation to the preparation of the adjusted trial balance.
2. Journalize a series of complex corporate transactions, post them into ledger accounts, balance the accounts, and construct an unadjusted trial balance.
3. "A trial balance is not conclusive proof of accounting accuracy." Critically analyze this statement, detailing specific categories of undetected errors and their rectification.
4. Explain the concept of adjusting entries. Illustrate adjusting entries for prepaid expenses, outstanding expenses, accrued income, unearned revenue, depreciation, and bad debt provisions.
5. Demonstrate the accounting equation by analyzing seven consecutive commercial transactions, presenting running balances, and compiling final asset and liability totals.

## Model Answers
**Model Answer 1 (5-Mark Question):**
*Question: Distinguish between journal and ledger using a structured comparison table.*

**Answer:**
The **journal** is the book of original entry where financial transactions are recorded chronologically as they occur. The **ledger** is the principal book of final entry where transactions are sorted, categorized, and summarized into individual accounts.

| Parameter | Journal | Ledger |
| :--- | :--- | :--- |
| **Nature of Book** | Book of original / primary entry | Book of final / analytical entry |
| **Order of Recording** | Chronological (date-wise sequence) | Analytical (account-wise classification) |
| **Form and Format** | Journal entry with debit, credit, and narration | Two-sided T-account format (Debit and Credit) |
| **Primary Purpose** | Provide a permanent, initial chronological record | Summarize net balances of individual accounts |
| **Balancing** | Columns are totaled, but accounts are not balanced | Each individual account is balanced (c/d and b/d) |
| **Verification** | Verified by cross-checking source vouchers | Directly verified through the trial balance |

**Model Answer 2 (10-Mark Question):**
*Question: Explain adjusting entries in detail with illustrative entries for prepaid expenses, accrued expenses, accrued revenue, unearned income, depreciation, and bad debts.*

**Answer:**
#### Conceptual Role of Adjusting Entries
Adjusting entries are journal entries passed at the conclusion of an accounting period to align account balances with the accrual and matching concepts. Because businesses operate on continuous operating cycles, certain economic costs and earnings accrue without immediate cash exchange. Adjusting entries ensure that revenues are recognized when earned and expenses when incurred, preventing distortion of periodic profits.

#### Six Core Adjusting Categories with Illustrative Entries
1. **Prepaid Expenses (Deferred Expenses):** Costs paid in cash before consumption. The unexpired balance represents an asset.
   - *Example:* Insurance of NPR 12,000 paid for 12 months; at year-end, NPR 3,000 remains unexpired:
   $$\\text{Prepaid Insurance A/c (Dr.) NPR 3,000} \\quad \\text{To Insurance Expense A/c (Cr.) NPR 3,000}$$
2. **Outstanding Expenses (Accrued Expenses):** Operational expenses incurred during the period but remaining unpaid at the closing date.
   - *Example:* Unpaid office rent for December amounting to NPR 10,000:
   $$\\text{Rent Expense A/c (Dr.) NPR 10,000} \\quad \\text{To Outstanding Rent A/c (Cr.) NPR 10,000}$$
3. **Accrued Income (Earned but Unreceived):** Revenues earned through service delivery or asset utilization for which cash has not yet been received.
   - *Example:* Bank deposit interest earned but not credited: NPR 4,000:
   $$\\text{Accrued Interest A/c (Dr.) NPR 4,000} \\quad \\text{To Interest Income A/c (Cr.) NPR 4,000}$$
4. **Unearned Revenue (Deferred Income):** Cash collected in advance for goods or services to be rendered in future periods.
   - *Example:* Advance customer retainer received: NPR 20,000, of which NPR 15,000 remains unearned:
   $$\\text{Retainer Revenue A/c (Dr.) NPR 15,000} \\quad \\text{To Unearned Retainer A/c (Cr.) NPR 15,000}$$
5. **Depreciation of Fixed Assets:** Systematic allocation of tangible asset acquisition cost over its productive life.
   - *Example:* Charging 10% annual depreciation on machinery costing NPR 100,000:
   $$\\text{Depreciation Expense A/c (Dr.) NPR 10,000} \\quad \\text{To Accumulated Depreciation A/c (Cr.) NPR 10,000}$$
6. **Provision for Doubtful Debts:** Anticipating credit losses on trade accounts receivable under the prudence convention.
   - *Example:* Creating a 5% provision on trade receivables of NPR 80,000:
   $$\\text{Profit & Loss A/c (Dr.) NPR 4,000} \\quad \\text{To Provision for Doubtful Debts A/c (Cr.) NPR 4,000}$$

By executing these adjustments, the enterprise ensures that its financial statements present a true, fair, and reliable view of operating performance and financial standing.

## Common Mistakes to Avoid
- Recording non-monetary occurrences in the journal.
- Forgetting the narration in journal entries; examiners deduct marks for missing explanatory notes.
- Inverting the debit and credit rules for assets and liabilities — always apply the **DEAD CLIC** framework.
- Failing to balance ledger accounts or omitting balance c/d and balance b/d designations.
- Attempting to compile a trial balance prior to posting all journal transactions into the ledger.
- Including cash in adjusting entries — adjusting entries never involve cash.
- Confusing prepaid expenses (current assets) with outstanding expenses (current liabilities).
- Forgetting that accumulated depreciation is a credit contra-asset balance on the adjusted trial balance.
- Claiming that an agreed trial balance proves conclusive accuracy — it merely proves arithmetical parity.
"""

with open(os.path.join(notes_dir, "unit-03.md"), "w", encoding="utf-8") as f:
    f.write(u3_md.strip() + "\n")

with open(os.path.join(notes_dir, "unit-03.map.json"), "w", encoding="utf-8") as f:
    json.dump(u3_map, f, indent=2, ensure_ascii=False)

print("Unit 3 written successfully!")


# ============================================================================
# UNIT 4
# ============================================================================
u4_map = {
    "topics": [
        {"topic": "cash management", "heading": "Concept of Cash and Cash Management"},
        {"topic": "bank account types", "heading": "Types of Bank Accounts and Banking Services"},
        {"topic": "petty cash funds", "heading": "Cheques, Petty Cash Funds and Internal Cash Controls"},
        {"topic": "preparation of bank reconciliation statements", "heading": "Preparation of Bank Reconciliation Statement"},
        {"topic": "Bank Statement: Concept and Importance", "heading": "Bank Statement: Concept and Importance"}
    ]
}

u4_md = """## Unit overview
Financial Accounting — BBA 2nd Semester, TU.
Unit 4: Accounting for Cash and Bank Reconciliation Statements.
Lecture Hours: 4.
Marks weight: Bank Reconciliation Statement (BRS) numerical problems are featured consistently in TU examinations (valued at 5 or 10 marks), alongside short-question theory on cash control, bank account classifications, and cheque regulations.
This unit details the management and internal control of cash resources within commercial enterprises. Students explore the concept and components of cash, the architecture and functions of cash books, commercial bank account classifications, negotiable instrument mechanics governing cheques (parties, crossing, honor, and dishonor), the imprest petty cash system, bank statement interpretation, and the complete step-by-step preparation of Bank Reconciliation Statements under both standard and adjusted cash book approaches.

## Key terms
| Key Term | Simple Meaning |
| :--- | :--- |
| **Cash & Cash Equivalents** | Currency notes, coins, bank demand deposits, and highly liquid short-term instruments. |
| **Cash Book** | A specialized journal and ledger record that captures all cash receipts and cash disbursements. |
| **Current Account** | A non-interest-bearing commercial bank account offering unlimited withdrawals and overdraft facilities. |
| **Cheque** | An unconditional written order drawn on a specified bank instructing payment of a sum on demand. |
| **Bank Reconciliation (BRS)** | A financial statement prepared to reconcile differences between cash book and bank statement balances. |
| **Petty Cash Fund** | A small liquid fund operated under the imprest system to settle routine minor office expenditures. |

![Parties to Cheque](/notes-media/tu-financial-accounting/unit-04/fig-04-parties-to-cheque.svg)

## Concept of Cash and Cash Management
#### Concept and Scope of Cash
In accounting, **cash** refers to physical currency notes, coins, cheques, bank drafts, and demand deposits maintained with commercial banks that are immediately available for business transactions without restriction.

- Cash represents the most liquid asset on the balance sheet.
- Cash is recorded in the **Cash Book**, a specialized journal serving a dual purpose: it functions as a book of original entry for cash transactions and as a ledger account.
- In financial reporting, cash is classified under current assets; cash is distinct from profit (profit is earned value, while cash is realized liquidity).

#### Types of Cash Books
| Cash Book Type | Structural Layout | Practical Usage |
| :--- | :--- | :--- |
| **Single-Column Cash Book** | Features a single cash amount column on both debit and credit sides | Small retail traders conducting exclusively cash transactions |
| **Two-Column Cash Book** | Features distinct Cash and Bank columns (or Cash and Discount columns) | Businesses maintaining an active commercial bank account |
| **Three-Column Cash Book** | Contains Cash, Bank, and Cash Discount columns on both sides | Larger commercial enterprises handling cash, cheques, and trade discounts |
| **Petty Cash Book** | Multi-column analytical ledger operating under the imprest system | Recording routine, minor daily office outlays (tea, postage, local courier) |

> **Fact-check note:** Under Nepal Accounting Standards (NAS 7), cash and bank balances are reported jointly as *"Cash and Cash Equivalents"* in the Statement of Cash Flows.

## Types of Bank Accounts and Banking Services
Commercial banks offer diverse deposit facilities tailored to varying commercial and personal requirements:

| Account Category | Operational Rules & Interest | Suitability |
| :--- | :--- | :--- |
| **Current Account** | No interest; unlimited deposits/withdrawals; overdraft facilities available | Commercial businesses, corporate trading enterprises |
| **Savings Account** | Earns moderate interest; limited monthly withdrawal frequency | Individuals, salaried employees, non-profit entities |
| **Fixed Deposit (FD)** | Higher fixed interest rate; funds locked for agreed term; early withdrawal penalized | Long-term capital surplus management |
| **Recurring Deposit** | Regular fixed monthly deposits earning cumulative interest | Systematic savings for salaried individuals |
| **Demat Account** | Electronic repository for holding shares, debentures, and mutual funds | Capital market equity investors and traders |
| **NRN Account** | Foreign currency account operated under specialized regulatory guidelines | Non-Resident Nepalese remitting foreign funds |
| **Joint Account** | Account registered under two or more individuals (operated jointly or severally) | Business partners, family members |

> **Mnemonic:** Types of bank accounts: **C-S-F-R-D-N-J** (**C**urrent, **S**avings, **F**ixed, **R**ecurring, **D**emat, **N**RN, **J**oint).

> **Exam tip:** In corporate financial accounting, the **Current Account** is the primary operational account because businesses require daily liquidity, high-volume cheque clearances, and short-term overdraft limits.

## Cheques, Petty Cash Funds and Internal Cash Controls
#### Concept of Cheque and Its Legal Parties
A **cheque** is an unconditional written order signed by an account holder (drawer) directing a specified bank (drawee) to pay a stated sum of money on demand to a specified beneficiary (payee) or bearer.

- **Drawer:** The account holder who writes, dates, and signs the cheque.
- **Drawee:** The specific commercial bank branch upon which the cheque is drawn.
- **Payee:** The individual or enterprise entitled to receive the funds.

> **Mnemonic:** The three parties: **D-D-P** (**D**rawer draws, **D**rawee delivers, **P**ayee pockets).

#### Classifications of Cheques
| Cheque Category | Distinguishing Operational Characteristic | Risk Profile |
| :--- | :--- | :--- |
| **Bearer Cheque** | Payable to whoever presents the cheque across the counter | High risk; anyone possessing it can encash |
| **Order Cheque** | Payable only to the named payee or endorsed transferee | Safer; bank verifies payee identity |
| **Crossed Cheque** | Marked with two parallel transverse lines on top-left corner | Cannot be encashed in cash; must be deposited into bank |
| **Account Payee Cheque** | Crossed with the specific endorsement *"A/c Payee Only"* | Restrictive; credited solely to named payee's bank account |
| **Stale Cheque** | Presented after its validity period (standard: 6 months in Nepal) | Bank refuses payment; drawer must revalidate |
| **Post-Dated Cheque** | Bears a future payment date | Cannot be encashed until the stated date arrives |
| **Ante-Dated Cheque** | Bears a prior calendar date | Valid provided presentation falls within statutory period |

#### Honor and Dishonor of Cheques
- **Honor:** A cheque is honored when the drawee bank successfully disburses the funds upon valid presentation.
- **Dishonor:** A bank dishonors (bounces) a cheque by refusing payment. Major grounds for dishonor include:
  1. Insufficient funds in the drawer's account (most frequent cause).
  2. Drawer's signature does not match the specimen card.
  3. Cheque has become stale (exceeded validity).
  4. Post-dated cheque presented prior to its maturity date.
  5. Material alteration in words, figures, or payee name without full signature.
  6. Cheque instrument is torn, mutilated, or damaged.
  7. Payment officially stopped by the drawer.
  8. Account frozen by court order, Central Bank (NRB), or Revenue Office.

> **Mnemonic:** Reasons for dishonor: **I-S-S-P-M-A-P** (**I**nsufficient funds, **S**ignature mismatch, **S**tale, **P**ost-dated, **M**utilated, **A**lteration, **P**ayment stopped).

#### Petty Cash Fund and the Imprest System
To prevent writing dozens of small cheques for minor disbursements, enterprises maintain an **imprest petty cash fund**:
1. The petty cashier receives a fixed advance (e.g., NPR 10,000).
2. Daily disbursements for tea, office postage, and minor supplies are supported by authorized petty cash vouchers.
3. At the end of the month, the petty cashier presents expense vouchers totaling NPR 8,200.
4. The chief cashier reimburses exactly NPR 8,200, restoring the fund to its original NPR 10,000 float.

## Bank Statement: Concept and Importance
#### Concept of the Bank Statement
A **bank statement** (or passbook) is a periodic document furnished by the commercial bank to an account holder detailing all deposits, cheque withdrawals, automated debits, direct credits, interest, and running balances.

Layout of a Standard Bank Statement:
| Date | Particulars | Debit (Withdrawal) | Credit (Deposit) | Running Balance |
| :---: | :--- | :---: | :---: | :---: |
| Jan 1 | Opening balance | | | NPR 100,000 |
| Jan 5 | Cheque payment #101 | NPR 20,000 | | NPR 80,000 |
| Jan 10 | Cash deposit | | NPR 50,000 | NPR 130,000 |
| Jan 15 | Monthly bank service charge | NPR 500 | | NPR 129,500 |

> **Accounting perspective inversion:** In the enterprise's cash book, cash deposits are **debits** (assets increase) and withdrawals are **credits**. Conversely, from the bank's viewpoint, customer deposits are **credits** (the bank owes money to the depositor — a liability) and customer withdrawals are **debits** (reducing the bank's liability).

> **Mnemonic:** *"Bank's Debit = Your Credit; Bank's Credit = Your Debit."*

#### Organizational Importance of Bank Statements
- Confirms actual bank balance for internal financial governance.
- Enables detection of clerical errors made in enterprise records or by bank clerks.
- Uncovers unauthorized withdrawals and potential internal fraud.
- Provides documented external audit evidence for year-end verification.
- Serves as the indispensable source document for compiling the Bank Reconciliation Statement.

## Preparation of Bank Reconciliation Statement
![BRS Process](/notes-media/tu-financial-accounting/unit-04/fig-04-brs-process.svg)

#### Meaning and Purpose of BRS
A **Bank Reconciliation Statement (BRS)** is an analytical schedule prepared periodically by an account holder to explain and reconcile the divergence between the bank balance shown in the enterprise's Cash Book and the balance shown on the Bank Statement.

#### Causes of Divergence
1. **Cheques issued but not yet presented for payment:** The firm records payment immediately (Cash Book balance falls), but the payee has not yet cashed the cheque at the bank (Bank Statement balance remains higher).
2. **Cheques deposited but not yet cleared/collected:** The firm records receipt immediately (Cash Book balance rises), but the bank has not yet collected funds (Bank Statement balance remains lower).
3. **Bank charges, fees, and interest debited by the bank:** The bank deducts fees directly; the firm remains unaware until the statement arrives.
4. **Interest or dividends credited directly by the bank:** The bank credits interest to the account; the firm has not yet passed a cash book entry.
5. **Direct deposits made by customers into the bank:** Debtors transfer funds via online banking or counter deposit without notifying the firm.
6. **Direct payments made by the bank under standing instructions:** Periodic insurance premiums or utility payments paid automatically by the bank.
7. **Dishonored cheques deposited earlier:** The bank reverses credit for bounced customer cheques; the firm has not yet adjusted its records.
8. **Clerical errors:** Arithmetic errors, transposed figures, or omitted entries in either the Cash Book or Bank Statement.

#### Master Rules for Preparing BRS
| Transaction Item | Starting from Cash Book (Debit) Balance | Starting from Bank Statement (Credit) Balance |
| :--- | :---: | :---: |
| **Cheques issued but not yet presented** | **ADD** | **LESS** |
| **Cheques deposited but not yet cleared** | **LESS** | **ADD** |
| **Bank charges and service fees debited by bank** | **LESS** | **ADD** |
| **Interest or dividends credited directly by bank** | **ADD** | **LESS** |
| **Direct deposits by customers into bank** | **ADD** | **LESS** |
| **Direct payments by bank under standing orders** | **LESS** | **ADD** |
| **Dishonored customer cheques** | **LESS** | **ADD** |
| **Cash Book debit understated / credit overstated** | **ADD** | **LESS** |
| **Cash Book debit overstated / credit understated** | **LESS** | **ADD** |

> **Mnemonic:** *"Opposite Effects"* — any reconciling item that is added when starting from the Cash Book is subtracted when starting from the Bank Statement, and vice versa.

#### Comprehensive Worked Example 1: Starting from Cash Book Balance
On December 31, 2024, the Cash Book (bank column) of a trading enterprise in Kathmandu reflects a debit balance of NPR 18,000. On comparing it with the Bank Statement, the following discrepancies are identified:
1. Cheques issued to suppliers but not yet presented: NPR 5,000.
2. Cheques deposited into bank but not yet collected/cleared: NPR 3,000.
3. Bank service charges debited by bank not recorded in Cash Book: NPR 250.
4. Savings interest credited by bank not recorded in Cash Book: NPR 750.
5. Customer direct transfer into bank account: NPR 2,500.
6. A customer cheque of NPR 1,200 deposited earlier was dishonored.
7. Insurance premium paid directly by bank under standing instructions: NPR 800.

Bank Reconciliation Statement as of December 31, 2024:
| Particulars | Amount (NPR) | Amount (NPR) |
| :--- | :---: | :---: |
| **Bank Balance as per Cash Book** | | **18,000** |
| **Add: Reconciling Items Making Bank Statement Higher** | | |
| 1. Cheques issued but not yet presented for payment | 5,000 | |
| 2. Interest credited directly by bank | 750 | |
| 3. Direct deposit by customer into bank | 2,500 | |
| **Total Additions** | | **8,250** |
| | | *26,250* |
| **Less: Reconciling Items Making Bank Statement Lower** | | |
| 1. Cheques deposited but not yet cleared | 3,000 | |
| 2. Bank service charges debited by bank | 250 | |
| 3. Customer cheque dishonored | 1,200 | |
| 4. Insurance premium paid directly by bank | 800 | |
| **Total Deductions** | | **(5,250)** |
| **Bank Balance as per Bank Statement (Credit)** | | **NPR 21,000** |

$$\\text{Reconciliation Check: } \\text{NPR } 18,000 + \\text{NPR } 8,250 - \\text{NPR } 5,250 = \\text{NPR } 21,000$$

#### Comprehensive Worked Example 2: Starting from Bank Statement Balance
Reversing the starting point using the exact same facts above, starting with the Bank Statement credit balance of NPR 21,000:

| Particulars | Amount (NPR) | Amount (NPR) |
| :--- | :---: | :---: |
| **Bank Balance as per Bank Statement** | | **21,000** |
| **Add: Reconciling Items** | | |
| 1. Cheques deposited but not cleared | 3,000 | |
| 2. Bank service charges | 250 | |
| 3. Customer cheque dishonored | 1,200 | |
| 4. Insurance premium paid directly by bank | 800 | |
| **Total Additions** | | **5,250** |
| | | *26,250* |
| **Less: Reconciling Items** | | |
| 1. Cheques issued but not presented | 5,000 | |
| 2. Interest credited by bank | 750 | |
| 3. Direct customer deposit | 2,500 | |
| **Total Deductions** | | **(8,250)** |
| **Bank Balance as per Cash Book (Debit)** | | **NPR 18,000** |

$$\\text{Reconciliation Check: } \\text{NPR } 21,000 + \\text{NPR } 5,250 - \\text{NPR } 8,250 = \\text{NPR } 18,000$$

#### Bank Overdraft Treatment
A **bank overdraft** represents a negative bank balance (where the firm owes money to the bank). It is recorded as a credit balance in the Cash Book and a debit balance on the Bank Statement.
- When preparing a BRS starting from an overdraft balance, reverse the standard addition and deduction rules.
- Alternatively, treat the overdraft as a negative balance and apply the regular rules mathematically.

> **Mnemonic:** *"Overdraft Reverses Everything"* — items that add to a favorable balance subtract from an overdraft.

#### Adjusted Cash Book Method
In modern accounting practice, rather than reconciling all items on a separate BRS, the enterprise first updates its Cash Book for transactions already finalized by the bank (charges, direct deposits, interest, dishonored cheques, cash book errors), arriving at an **Adjusted Cash Book balance**. Thereafter, the BRS is prepared strictly for timing differences (unpresented and uncleared cheques).

Adjusted Cash Book Format:
```
Dr.                                Cash Book (Bank Column)                                Cr.
---------------------------------------------------------------------------------------------
To Balance b/d (Original)           15,000 | By Bank charges                              300
To Bank interest credited              500 | By Customer dishonored cheque              1,000
To Customer direct deposit           2,000 | By Direct insurance payment                  800
                                           | By Balance c/d (Adjusted)                 15,400
---------------------------------------------------------------------------------------------
Total                               17,500 | Total                                     17,500
```
Then prepare BRS using only unpresented and uncleared cheques to reconcile NPR 15,400 with the Bank Statement.

## Beyond the Syllabus
| Advanced Cash Concept | Why It Matters for Accounting Professionals |
| :--- | :--- |
| **Cash Book Dual Character** | Functions simultaneously as a specialized journal of original entry and as a ledger account. |
| **Contra Entry Mechanics** | Transactions affecting both cash and bank columns simultaneously (marked with 'C' in cash book). |
| **Imprest System Safeguards** | Fixes maximum cash exposure and requires verified vouchers before replenishing petty cash. |
| **Negotiable Instruments Act 2034** | The Nepalese legal framework governing cheques, crossing, holder in due course, and bouncing penalties. |
| **Electronic Fund Transfers (EFT)** | IPS, RTGS, and QR payments (Fonepay) bypass physical cheques, creating instantaneous bank clearance. |
| **Proof of Cash Schedule** | A four-column reconciliation reconciling opening balances, monthly receipts, monthly disbursements, and closing balances. |

## Quick Revision Box
- **Cash** includes currency, coins, bank deposits, and cheques; cash is the most liquid asset on the balance sheet.
- **Current accounts** earn no interest and allow unlimited transactions and overdraft facilities, making them optimal for businesses.
- **Cheque legal parties:** Drawer (account holder who signs), Drawee (paying bank), Payee (recipient of funds).
- **Crossing protection:** A crossed cheque cannot be cashed over the counter and must be cleared through a bank account.
- **Dishonor grounds:** Insufficient funds, signature mismatch, stale date (> 6 months), material alterations, or stopped payment.
- **Bank statements** record bank liability: deposits are credited and withdrawals are debited, opposite to the enterprise Cash Book.
- **Causes of BRS differences:** Timing lags (unpresented/uncleared cheques), direct bank entries (charges/interest/deposits), and errors.
- **Cash Book starting rule:** Add unpresented cheques and direct credits; subtract uncleared cheques and direct debits.
- **Bank Statement starting rule:** Invert all addition and subtraction operations applied under the Cash Book method.
- **Adjusted cash book approach:** Update cash book for confirmed bank items first, leaving BRS strictly for timing differences.

## Exam-Style Questions
### Short questions
1. Define cash and cash equivalents under modern accounting standards.
2. What is a cash book, and why is it considered both a journal and a ledger?
3. Name four distinct types of commercial bank accounts.
4. Who are the three legal parties to a cheque?
5. Distinguish between an open cheque and a crossed cheque.
6. What is an 'Account Payee' cheque, and why is it secure?
7. State four common reasons for the dishonor of a cheque.
8. Define a Bank Reconciliation Statement (BRS) and state who prepares it.
9. What is a stale cheque, and what is its standard validity period in Nepal?
10. State the rule for treating unpresented cheques when starting a BRS from Cash Book balance.

### 5-mark questions
1. Explain the different types of bank accounts offered by commercial banks in Nepal.
2. Explain the various types of cheques and their commercial significance.
3. Discuss the parties to a cheque and the essential conditions for honoring a cheque.
4. Explain the importance of a bank statement in corporate cash management.
5. Detail the major causes of divergence between Cash Book and Bank Statement balances.
6. Distinguish between cash on hand and cash at bank using a comparative table.
7. Explain the operational mechanics of the imprest petty cash system.
8. Write comprehensive short notes on: (a) Bearer cheque, (b) Crossed cheque, (c) Stale cheque.

### 10-mark questions
1. Explain the concept, need, and importance of a Bank Reconciliation Statement. Detail the causes of difference between the Cash Book and Bank Statement with practical examples.
2. From the given transactions, prepare a Bank Reconciliation Statement starting from the Cash Book balance, showing complete addition and deduction workings.
3. From the given financial scenario, prepare a Bank Reconciliation Statement starting from the Bank Statement balance.
4. Explain the Adjusted Cash Book method of bank reconciliation. Why is this approach preferred in computerized and professional accounting environments?
5. Discuss the internal control mechanisms for cash management. Detail the procedures for cheque issuance, bank statement reconciliation, and petty cash administration.

## Model Answers
**Model Answer 1 (5-Mark Question):**
*Question: Explain the major causes of difference between Cash Book and Bank Statement balances.*

**Answer:**
A **Bank Reconciliation Statement** resolves discrepancies between the Cash Book maintained by the firm and the Bank Statement issued by the bank. These differences stem from timing lags and unnotified transactions:
1. **Cheques Issued but Not Presented:** The firm records payments immediately, reducing its Cash Book balance. However, payees may delay encashment, leaving the Bank Statement balance higher.
2. **Cheques Deposited but Not Cleared:** The firm increases its Cash Book balance upon depositing customer cheques, but the bank credits the account only after clearing, leaving the bank balance lower.
3. **Direct Bank Charges and Interest:** The bank automatically deducts service fees or credits interest. The firm remains unaware of these transactions until the bank statement is reviewed.
4. **Direct Collections and Standing Orders:** Debtors may deposit funds directly into the bank account, or the bank may pay recurring insurance premiums under standing instructions without immediate cash book entries.
5. **Dishonored Cheques:** When a deposited customer cheque bounces, the bank reverses the credit, but the firm's Cash Book continues to reflect the amount until notified.
6. **Clerical Errors:** Posting mistakes, transpositions, or omissions made by either company accountants or bank staff.

**Model Answer 2 (10-Mark Question):**
*Question: Prepare a Bank Reconciliation Statement as of December 31 from the following data: Cash Book balance NPR 18,000; cheques issued but not presented NPR 5,000; cheques deposited but uncleared NPR 3,000; bank charges NPR 250; interest credited NPR 750; direct customer deposit NPR 2,500; customer cheque dishonored NPR 1,200; insurance paid by bank NPR 800.*

**Answer:**
#### Analytical Reconciliation Schedule
Bank Reconciliation Statement as of December 31, 2024:
| Particulars | Inner Amount (NPR) | Final Amount (NPR) |
| :--- | :---: | :---: |
| **Bank Balance as per Cash Book (Debit)** | | **18,000** |
| **Add: Items Making Bank Balance Higher** | | |
| - Cheques issued to creditors but not yet presented for payment | 5,000 | |
| - Interest credited directly by commercial bank | 750 | |
| - Direct deposit made by trade customer into bank account | 2,500 | |
| **Total Additions** | | **8,250** |
| *Subtotal* | | *26,250* |
| **Less: Items Making Bank Balance Lower** | | |
| - Cheques deposited into bank account but not yet cleared | 3,000 | |
| - Bank service charges debited by bank not in Cash Book | 250 | |
| - Customer cheque deposited earlier returned dishonored | 1,200 | |
| - Insurance premium paid directly by bank under standing order | 800 | |
| **Total Deductions** | | **(5,250)** |
| **Bank Balance as per Bank Statement (Credit)** | | **NPR 21,000** |

$$\\text{Verification: } \\text{NPR } 18,000 + \\text{NPR } 8,250 - \\text{NPR } 5,250 = \\text{NPR } 21,000$$

#### Analytical Working Notes
1. **Unpresented Cheques:** Added because the company deducted the amount from its Cash Book, but the funds have not yet left the bank account.
2. **Uncleared Cheques:** Deducted because the company added the amount to its Cash Book, but the bank has not yet collected and credited the funds.
3. **Direct Bank Credits:** Added because the bank has increased the balance, which must now be reflected in the reconciliation.
4. **Direct Bank Debits and Bounced Cheques:** Deducted because they represent funds deducted by the bank that were unrecorded in the company's Cash Book.

## Common Mistakes to Avoid
- Confusing the drawer (the account holder who signs) with the drawee (the commercial bank).
- Assuming a crossed cheque can be encashed across the bank counter — it must be collected through a bank account.
- Forgetting that bank charges reduce the Cash Book balance (and must be added when reconciling backwards from the Bank Statement).
- Mistaking interest credited by the bank as an expense — it represents income that increases the cash balance.
- Applying regular reconciliation rules to overdraft balances without inverting the addition and subtraction signs.
- Overlooking dishonored customer cheques — they reverse the previous deposit and reduce the true bank balance.
- Claiming that the Bank Reconciliation Statement is drafted by the bank — it is prepared by the enterprise.
- Omitting working notes in numerical BRS examination problems.
- Neglecting to verify whether an examination problem requires the simple BRS method or the Adjusted Cash Book approach.
"""

with open(os.path.join(notes_dir, "unit-04.md"), "w", encoding="utf-8") as f:
    f.write(u4_md.strip() + "\n")

with open(os.path.join(notes_dir, "unit-04.map.json"), "w", encoding="utf-8") as f:
    json.dump(u4_map, f, indent=2, ensure_ascii=False)

print("Unit 4 written successfully!")
