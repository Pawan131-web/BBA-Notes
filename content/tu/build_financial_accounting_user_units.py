import os
import json
import subprocess

# Ensure directories
notes_dir = os.path.join("content", "tu", "notes", "tu-financial-accounting")
media_dir = os.path.join("frontend", "public", "notes-media", "tu-financial-accounting")
os.makedirs(notes_dir, exist_ok=True)
for u in range(1, 5):
    os.makedirs(os.path.join(media_dir, f"unit-{u:02d}"), exist_ok=True)

# Helper to create clean standard SVGs
def create_svg(path, title, subtitle, box1, box2, box3, box4, box5=""):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    box5_svg = ""
    if box5:
        box5_svg = f'''
  <rect x="530" y="310" width="200" height="130" rx="8" fill="#FDF2F8" stroke="#DB2777" stroke-width="2"/>
  <text x="630" y="350" fill="#12264F" font-family="Arial, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">{box5.split(":")[0]}</text>
  <text x="630" y="385" fill="#374151" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">{box5.split(":")[1] if ":" in box5 else ""}</text>
'''
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="100%" height="100%">
  <rect width="800" height="480" fill="#FFFFFF"/>
  <rect x="40" y="25" width="720" height="60" rx="8" fill="#12264F"/>
  <text x="400" y="55" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="19" font-weight="bold" text-anchor="middle">{title}</text>
  <text x="400" y="75" fill="#E5E7EB" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">{subtitle}</text>
  
  <rect x="70" y="130" width="300" height="130" rx="8" fill="#F0FDF4" stroke="#0E9F6E" stroke-width="2"/>
  <text x="220" y="165" fill="#12264F" font-family="Arial, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">{box1.split(":")[0]}</text>
  <text x="220" y="195" fill="#374151" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">{box1.split(":")[1] if ":" in box1 else ""}</text>
  <text x="220" y="225" fill="#0E9F6E" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Core Foundation</text>

  <rect x="430" y="130" width="300" height="130" rx="8" fill="#FFFBEB" stroke="#D9780A" stroke-width="2"/>
  <text x="580" y="165" fill="#12264F" font-family="Arial, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">{box2.split(":")[0]}</text>
  <text x="580" y="195" fill="#374151" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">{box2.split(":")[1] if ":" in box2 else ""}</text>
  <text x="580" y="225" fill="#D9780A" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Operational Stage</text>

  <line x1="370" y1="195" x2="430" y2="195" stroke="#12264F" stroke-width="3" marker-end="url(#arrow)"/>

  <rect x="70" y="310" width="200" height="130" rx="8" fill="#EFF6FF" stroke="#12264F" stroke-width="2"/>
  <text x="170" y="350" fill="#12264F" font-family="Arial, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">{box3.split(":")[0]}</text>
  <text x="170" y="385" fill="#374151" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">{box3.split(":")[1] if ":" in box3 else ""}</text>

  <rect x="300" y="310" width="200" height="130" rx="8" fill="#F9FAFB" stroke="#4B5563" stroke-width="2"/>
  <text x="400" y="350" fill="#12264F" font-family="Arial, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">{box4.split(":")[0]}</text>
  <text x="400" y="385" fill="#374151" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">{box4.split(":")[1] if ":" in box4 else ""}</text>

  {box5_svg}

  <line x1="580" y1="260" x2="580" y2="290" stroke="#12264F" stroke-width="3"/>
  <line x1="580" y1="290" x2="170" y2="290" stroke="#12264F" stroke-width="3"/>
  <line x1="170" y1="290" x2="170" y2="310" stroke="#12264F" stroke-width="3" marker-end="url(#arrow)"/>

  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#12264F"/>
    </marker>
  </defs>
</svg>'''
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg)

# Unit 1 SVGs
create_svg(
    os.path.join(media_dir, "unit-01", "fig-01-nature-of-accounting.svg"),
    "The Nature of Accounting",
    "Conceptual Dimensions and System Architecture",
    "An Art &amp; A Science:Skill, Judgment &amp; Systematic Rules",
    "Information System:Data Collection &amp; Communication",
    "Language of Business:Economic Information Delivery",
    "A Systematic Process:Identify, Record, Summarize, Analyze",
    "Decision Utility:Internal &amp; External Resource Governance"
)

create_svg(
    os.path.join(media_dir, "unit-01", "fig-01-components-of-financial-statements.svg"),
    "Components of Financial Statements (NFRS)",
    "Standard Reporting Package for External Users",
    "Statement of Financial Position:Assets, Liabilities &amp; Equity at Date",
    "Statement of Profit or Loss:Operating Performance &amp; OCI",
    "Changes in Equity:Capital &amp; Reserve Movements",
    "Cash Flows:Operating, Investing, Financing",
    "Notes &amp; Policies:Disclosures &amp; Accounting Standards"
)

# Unit 2 SVGs
create_svg(
    os.path.join(media_dir, "unit-02", "fig-02-concepts-vs-conventions.svg"),
    "Accounting Principles: Concepts vs. Conventions",
    "Foundational Assumptions vs. Customary Reporting Practices",
    "Accounting Concepts:Entity, Going Concern, Cost, Accrual",
    "Accounting Conventions:Consistency, Prudence, Full Disclosure",
    "Dual Aspect:Assets = Liabilities + Equity",
    "Realization &amp; Matching:Revenue Earned &amp; Matched Costs",
    "Materiality:Economic Decision Significance"
)

create_svg(
    os.path.join(media_dir, "unit-02", "fig-02-standards-relationship.svg"),
    "Accounting Standards Hierarchy: Global &amp; Nepal Level",
    "Harmonization of International Standards with NFRS/NAS",
    "Global Level (IASB):IAS (IASC) &amp; IFRS Standards",
    "Nepal National Level (ASB):NAS &amp; NFRS Directives",
    "NAS Compliance:Standard National Framework",
    "NFRS Implementation:IFRS Convergence for Public Entities",
    "Statutory Regulation:Company Act &amp; Tax Authority Directives"
)

# Unit 3 SVGs
create_svg(
    os.path.join(media_dir, "unit-03", "fig-03-accounting-event-flow.svg"),
    "Accounting Event Decision Flow",
    "Criteria for Recording Transactions in Books of Account",
    "Business Activity:Initiation of Operational Event",
    "Financial Position Check:Does it change Assets, Liab or Equity?",
    "Monetary Measurement:Can it be objectively measured in NPR?",
    "Books of Original Entry:Record Chronologically in Journal",
    "Non-Accounting Filter:Omit Non-Monetary Events"
)

create_svg(
    os.path.join(media_dir, "unit-03", "fig-03-recording-cycle.svg"),
    "The Accounting Recording Process",
    "Sequence from Transaction to Adjusted Trial Balance",
    "Journalizing:Book of Original Entry with Narration",
    "Ledger Posting:Classify to Individual T-Accounts",
    "Unadjusted Trial Balance:Check Arithmetical Accuracy",
    "Adjusting Entries:Accruals, Prepayments &amp; Depreciation",
    "Adjusted Trial Balance:Financial Statement Basis"
)

# Unit 4 SVGs
create_svg(
    os.path.join(media_dir, "unit-04", "fig-04-parties-to-cheque.svg"),
    "Parties to a Cheque and Cheque Execution",
    "Legal and Operational Roles under Negotiable Instruments",
    "Drawer (Account Holder):Writes &amp; Signs Unconditional Order",
    "Drawee (Bank):Pays Specified Sum upon Valid Presentation",
    "Payee (Receiver):Receives Funds or Endorses Instrument",
    "Honor Conditions:Sufficient Funds &amp; Matching Signature",
    "Dishonor Safeguards:Legal Remedies &amp; Reversal Entries"
)

create_svg(
    os.path.join(media_dir, "unit-04", "fig-04-brs-process.svg"),
    "Bank Reconciliation Statement (BRS) Architecture",
    "Harmonizing Cash Book and Bank Statement Balances",
    "Cash Book Balance:Record Kept by Enterprise",
    "Bank Statement Balance:Periodic Record Kept by Bank",
    "Timing Differences:Unpresented &amp; Uncleared Cheques",
    "Direct Bank Items:Interest, Charges &amp; Auto-Debits",
    "Reconciled Balance:Verification of Cash Control"
)

print("SVGs created successfully!")
