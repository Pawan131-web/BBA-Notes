import os
import json
import subprocess

notes_dir = os.path.join("content", "tu", "notes", "tu-financial-accounting")
media_dir = os.path.join("frontend", "public", "notes-media", "tu-financial-accounting")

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

# Unit 5 SVGs
create_svg(os.path.join(media_dir, "unit-05", "fig-05-inventory-systems.svg"),
           "Inventory Accounting Systems", "Periodic vs Perpetual Inventory Tracking",
           "Periodic System:Physical Count at Period End", "Perpetual System:Continuous Ledger Updating",
           "Cost of Goods Sold:Beginning + Purchases - Ending", "Gross Profit:Sales - Cost of Goods Sold",
           "Lower of Cost &amp; NRV:Prudence Valuation (NAS 2)")

create_svg(os.path.join(media_dir, "unit-05", "fig-05-costing-methods.svg"),
           "Inventory Cost Flow Assumptions", "FIFO, LIFO, and Weighted Average Comparison",
           "FIFO Method:First In First Out (Normal Flow)", "LIFO Method:Last In First Out (Prohibited NFRS)",
           "Weighted Average:Blended Unit Cost Basis", "Balance Sheet Impact:Ending Inventory Valuation",
           "Tax &amp; Profit Effect:Inflationary Cost Flow")

# Unit 6 SVGs
create_svg(os.path.join(media_dir, "unit-06", "fig-06-ppe-lifecycle.svg"),
           "Property, Plant &amp; Equipment Lifecycle", "Acquisition, Capitalization, Depreciation &amp; Disposal",
           "Initial Recognition:Purchase Price + Direct Setup", "Capital vs Revenue:Future Benefit Enhancement",
           "Depreciation:Straight-Line vs Diminishing", "Impairment &amp; Review:Recoverable Amount Comparison",
           "De-recognition:Gain or Loss on Disposal")

create_svg(os.path.join(media_dir, "unit-06", "fig-06-depreciation-methods.svg"),
           "Depreciation Methods &amp; Cost Allocation", "Matching Asset Consumption Against Operating Revenue",
           "Straight-Line (SLM):Equal Annual Depreciation", "Diminishing Balance (DBM):Accelerated Early Expense",
           "Carrying Amount:Historical Cost - Accumulated Dep", "Disposal Proceeds:Net Selling Price Comparison",
           "NAS 16 Compliance:Systematic Useful Life Review")

# Unit 7 SVGs
create_svg(os.path.join(media_dir, "unit-07", "fig-07-liabilities-framework.svg"),
           "Current Liabilities &amp; Contingencies Architecture", "Obligations, Estimated Debts &amp; Uncertain Claims",
           "Determinable Liabilities:Accounts &amp; Notes Payable", "Payroll Liabilities:Wages, SSF &amp; Tax Withholding",
           "Estimated Liabilities:Warranties &amp; Provisions", "Contingent Liabilities:Possible Claims in Notes",
           "Working Capital:Current Assets - Current Liab")

create_svg(os.path.join(media_dir, "unit-07", "fig-07-payroll-accounting.svg"),
           "Payroll Accounting &amp; Statutory Deductions", "Gross Earnings, Social Security Fund &amp; Net Pay",
           "Gross Earnings:Basic Salary + Allowances", "Statutory Deductions:SSF (11% Employee, 20% Employer)",
           "Tax Withheld (TDS):Income Tax Deductions", "Net Pay Disbursed:Bank Transfer to Staff",
           "Employer Liability:Remittance to Inland Revenue")

# Unit 8 SVGs
create_svg(os.path.join(media_dir, "unit-08", "fig-08-financial-statements.svg"),
           "Financial Statements Synthesis (NFRS)", "Integrated Architecture of General-Purpose Statements",
           "Statement of Financial Position:Assets = Liab + Equity", "Statement of Profit or Loss:Operating &amp; Comprehensive",
           "Statement of Cash Flows:Operating, Investing, Financing", "Changes in Equity:Capital &amp; Retained Earnings",
           "Notes &amp; Policies:Mandatory Disclosures")

create_svg(os.path.join(media_dir, "unit-08", "fig-08-cash-flow-framework.svg"),
           "Statement of Cash Flows (NAS 7)", "Operating, Investing, and Financing Cash Dynamics",
           "Operating Activities:Cash from Core Business Trading", "Investing Activities:CapEx &amp; Asset Acquisitions",
           "Financing Activities:Equity Capital &amp; Debt Borrowings", "Net Change in Cash:Reconciled to Balance Sheet",
           "Direct vs Indirect:Operating Reconciliation Methods")

print("Units 5-8 SVGs created successfully!")
