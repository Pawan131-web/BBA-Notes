## Unit overview
Securities firms, merchant banks, stockbrokers, and market dealers form the vital operational infrastructure of secondary and primary capital markets. This unit examines the specialized functions of securities intermediaries, contrasting fee-based merchant banking with commission-based brokerage and principal dealer services. Students explore the evolution of securities market intermediaries in Nepal under the regulatory governance of the Securities Board of Nepal (SEBON) and the operational ecosystem of the Nepal Stock Exchange (NEPSE) and CDS and Clearing Limited.

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Merchant Bank | A specialized financial intermediary that provides issue management, underwriting, and corporate advisory services. |
| Stockbroker | A licensed intermediary who executes buy and sell orders for securities on behalf of client investors for a commission. |
| Dealer | A market participant who trades securities for their own proprietary book as a principal, profiting from the bid-ask spread. |
| Issue Manager | A merchant bank responsible for preparing documentation, marketing, and managing a corporate public share offering. |
| Depository Participant (DP)| An intermediary licensed to maintain dematerialized securities accounts (Demat accounts) for investors. |

## Concept of Merchant Banks and Securities Intermediaries
Securities intermediaries bridge the operational gap between capital-seeking corporations and capital-providing retail and institutional investors. Merchant banks represent a specialized category of financial intermediaries focused primarily on non-depository, corporate fee-based activities.

![Merchant Banking Functional Spectrum and Services](/notes-media/tu-financial-markets-and-services/unit-08/fig-08-merchant-banking-functions.svg)

Unlike commercial banking which depends on interest margins, merchant banking income is derived from:
- Management fees for handling Initial Public Offerings (IPOs) and Rights Offerings.
- Underwriting commissions for absorbing share placement risks.
- Portfolio Management Services (PMS) fees from high-net-worth clients.
- Corporate advisory and loan syndication retainer fees.

| Intermediary | Legal Role | Primary Revenue Stream | Risk Exposure |
| :--- | :--- | :--- | :--- |
| **Merchant Banker** | Issue manager and corporate advisor | Fixed management fees and underwriting commission | Underwriting inventory risk |
| **Broker** | Agent executing client transactions | Transaction commissions (% of trade value) | Counterparty settlement risk |
| **Dealer / Market Maker** | Principal buying and selling for own account | Bid-Ask spread and capital gains | Market price volatility risk |
| **Depository Participant** | Custodian maintaining Demat accounts | Annual Demat maintenance fees and transaction slips | Operational and cybersecurity risk |

## Functions of Merchant Banks: Issue Management and Underwriting
The statutory core of merchant banking encompasses four major functions:
1. **Issue Management:** Acting as lead manager for corporate primary offerings. This involves drafting the prospectus, submitting registration files to SEBON, coordinating with stock exchange officials, and managing public subscription through electronic platforms.
2. **Underwriting Services:** Guaranteeing the procurement of capital by promising to purchase any portion of securities that public investors fail to subscribe to during an offering.
3. **Portfolio Management Services (PMS):** Managing tailored investment portfolios for individual and institutional investors under discretionary or non-discretionary contractual mandates.
4. **Registrar to the Shares (RTS) / Share Transfer Agent (STA):** Handling the formal record-keeping of corporate shareholders, executing dividend distributions, and processing corporate actions.

> **Key point:** Under discretionary Portfolio Management Services (PMS), the merchant banker makes independent day-to-day buy and sell investment decisions on behalf of the client, whereas under non-discretionary PMS, client approval is required prior to every trade.

## Merchant Bank Activities in Nepal and Concept of Brokerage
In Nepal, merchant banking emerged formally following the enactment of the Securities Act and SEBON Merchant Banker Regulations. Most prominent commercial banks operate wholly-owned merchant banking subsidiaries (e.g., Nabil Investment Banking, NIMB Ace Capital, Sanima Capital).

**The Concept of Stock Brokerage:**
A stockbroker acts as an authorized agent who executes buy and sell orders on the secondary exchange (NEPSE) on behalf of retail and institutional clients. Stockbrokers do not own the securities being traded; they charge a regulated transaction commission capped by SEBON on a tiered basis.

> **Formula:** In brokerage and dealer trading, the Bid-Ask Spread represents the operational profit margin of market making:
$$\text{Bid-Ask Spread} = \text{Ask Price (Selling Price)} - \text{Bid Price (Buying Price)}$$
$$\text{Spread Percentage} = \left( \frac{\text{Ask Price} - \text{Bid Price}}{\text{Ask Price}} \right) \times 100\%$$

| Symbol | Definition | Operational Meaning |
| :--- | :--- | :--- |
| $\text{Ask Price}$ | Offer / Selling Price | The lowest price at which a seller is willing to sell |
| $\text{Bid Price}$ | Buying Price | The highest price at which a buyer is willing to buy |
| $\text{Spread}$ | Absolute Margin | Gross dealer revenue earned on immediate round-trip trades |

> **Example:** Worked example of broker commission and dealer spread:
An investor purchases 500 shares of a commercial bank at NPR 400 per share through a NEPSE broker.
Step 1: Calculate Total Gross Turnover:
$$\text{Gross Turnover} = 500 \times 400 = \text{NPR } 200,000$$
Step 2: Apply SEBON tiered broker commission rate (assume 0.31% for this bracket):
$$\text{Broker Commission} = 200,000 \times 0.0031 = \text{NPR } 620$$
Step 3: If a market dealer simultaneously quotes Bid = NPR 398 and Ask = NPR 402 for this stock:
$$\text{Absolute Spread} = 402 - 398 = \text{NPR } 4.00$$
$$\text{Spread Percentage} = \frac{4}{402} \times 100\% = 0.995\%$$
The broker earns NPR 620 in fee revenue, while the dealer makes a 0.995% margin across round-trip trades.

## Dealer Services and Market Making Operations
A dealer acts as a market principal, trading for its own proprietary trading account. Unlike brokers who merely match buyers and sellers, dealers provide liquidity by continuously quoting two-way prices (Bid and Ask) at which they are prepared to buy and sell.

![Broker versus Dealer Market Execution Architecture](/notes-media/tu-financial-markets-and-services/unit-08/fig-08-broker-dealer-clearing.svg)

Market makers hold inventories of securities, absorbing supply imbalances during sell-offs and releasing shares during surges, thereby reducing excessive price volatility and fostering orderly market functioning.

## Practices in Nepal and Concept of Depository Participants
Nepal's securities trading ecosystem has transformed from paper-based physical share certificates into a fully dematerialized electronic settlement system managed by CDS and Clearing Limited (CDSC) and accessed through Depository Participants (DPs).

**Depository System Architecture in Nepal:**
1. **CDS and Clearing Limited (CDSC):** The central electronic depository storing ownership records of all listed securities.
2. **Depository Participants (DPs):** SEBON-licensed entities (commercial banks and merchant banks) that open Demat accounts for investors, crediting and debiting securities upon trade settlement.
3. **MeroShare Portal:** The digital gateway enabling investors to apply for IPOs via Centralized Application Supported by Blocked Amount (C-ASBA) and electronically transfer dematerialized shares via Electronic Delivery Instruction Slips (EDIS).
4. **T+2 Rolling Settlement:** Secondary trades executed on NEPSE settle within two trading days ($T+2$), with simultaneous delivery of shares from seller to buyer and transfer of funds through clearing banks.

> **Mnemonic:** Remember the 4 core pillars of electronic securities settlement in Nepal with **C-D-B-N**: **C**DSC (central depository), **D**P (depository participant), **B**roker (trading access), and **N**EPSE (execution platform).

## Beyond the Syllabus
1. **Direct Market Access (DMA) and API Trading:** Enabling algorithmic and retail traders to route orders directly into the NEPSE matching engine without manual broker intervention.
2. **Short Selling and Securities Lending & Borrowing (SLB):** Advanced trading mechanisms that allow traders to profit from falling prices and improve price discovery.
3. **Derivatives and Commodity Exchanges:** Establishing futures and options contracts on financial and agricultural commodities in Nepal.
4. **Clearing Corporation and Settlement Guarantee Fund (SGF):** Institutional buffers that absorb counterparty default risk in high-volume equity markets.

## Quick Revision Box
- Merchant banks are corporate financial intermediaries providing issue management and underwriting.
- Stockbrokers act as agents executing orders for commission without taking inventory risk.
- Dealers act as principals quoting two-way bid-ask prices from their own trading book.
- Four core merchant banking functions: Issue Management, Underwriting, Portfolio Management (PMS), and Registrar to Shares (RTS).
- In Nepal, merchant banks are regulated by SEBON under Merchant Banker Regulations.
- Bid-Ask Spread = Ask Price - Bid Price.
- Demat accounts are maintained by Depository Participants (DPs) linked to CDSC.
- NEPSE trades settle on a rolling $T+2$ basis using C-ASBA and EDIS via the MeroShare platform.

## Exam-Style Questions
### Short questions
1. Define merchant banking and mention two of its primary functions.
2. What is the fundamental difference between a broker and a dealer?
3. Define the Bid-Ask spread.
4. What is a Demat account and which institution acts as a Depository Participant (DP) in Nepal?
5. State the settlement cycle currently practiced in the secondary market of Nepal.
6. What is C-ASBA in primary market IPO applications?

### 5-mark questions
1. Explain the issue management process conducted by merchant banks for an Initial Public Offering (IPO).
2. Distinguish between discretionary and non-discretionary Portfolio Management Services (PMS).
3. Discuss the roles and revenue models of brokers versus market makers in secondary stock exchanges.
4. Explain the electronic trading and depository clearing infrastructure operating in Nepal.

### 10-mark questions
1. Define merchant banking and comprehensively examine the four major functions performed by merchant bankers in capital markets. Assess the current operational practices and structural growth of merchant banking in Nepal.
2. Critically compare the operational roles, trading mechanisms, and risk exposures of stockbrokers, market dealers, and depository participants. Explain the complete $T+2$ clearing and settlement workflow on the Nepal Stock Exchange.

## Model Answers
**Model Answer 1 (Short Question):**
What is the fundamental difference between a broker and a dealer?
The fundamental difference lies in their operational capacity and risk exposure:
1. **Stockbroker (Agent):** Acts strictly as an agent executing trade orders on behalf of client investors. The broker never takes ownership of the traded securities and assumes no inventory price risk. Revenue is earned purely through a percentage commission on transaction turnover.
2. **Dealer (Principal):** Trades securities for its own proprietary book as a market principal. The dealer buys and holds inventory, quoting two-way buying (bid) and selling (ask) prices. Revenue is generated from the bid-ask spread and capital gains, exposing the dealer to market price volatility risk.

**Model Answer 2 (5-Mark Question):**
Explain the issue management process conducted by merchant banks for an Initial Public Offering (IPO).
The issue management process involves structured technical, regulatory, and marketing steps led by a licensed merchant bank:
1. **Pre-Issue Due Diligence and Structuring:** The merchant bank conducts thorough financial and legal due diligence on the issuing company, determining capital requirements, pricing (par vs. premium), and capital structure.
2. **Prospectus Drafting and Approvals:** The issue manager drafts the detailed statutory prospectus and submits the application to the Securities Board of Nepal (SEBON) for formal regulatory clearance.
3. **Underwriting and Syndication:** The merchant bank coordinates underwriting consortium agreements to ensure assured subscription of the public issue.
4. **Public Marketing and Subscription:** The offering is opened to the public via the electronic Centralized Application Supported by Blocked Amount (C-ASBA) system.
5. **Allotment and Listing:** Upon issue closure, the merchant bank verifies applications, executes allotment in accordance with SEBON allotment guidelines, and coordinates with CDSC and NEPSE for electronic credit of dematerialized shares and stock exchange listing.

**Model Answer 3 (10-Mark Question):**
Define merchant banking and comprehensively examine the four major functions performed by merchant bankers in capital markets. Assess the current operational practices and structural growth of merchant banking in Nepal.
A merchant bank is a specialized non-depository financial intermediary that offers corporate finance, primary capital issue management, underwriting, investment portfolio advisory, and corporate restructuring services to corporations, institutional investors, and governments.

**The Four Major Functions of Merchant Banks:**
1. **Issue Management:**
   - Acting as lead manager for corporate equity IPOs, Rights Issues, FPOs, and corporate debentures.
   - Managing valuation, regulatory compliance with SEBON, public subscription administration, and post-issue allotment.
2. **Underwriting Services:**
   - Providing contractual guarantees to absorb unsubscribed shares in public capital offerings.
   - Underwriting eliminates capital procurement risk for issuers, ensuring that capital expenditure plans proceed smoothly even amidst volatile secondary market conditions.
3. **Portfolio Management Services (PMS):**
   - Providing professional asset management to high-net-worth individuals and corporate institutions.
   - *Discretionary PMS:* The fund manager executes trades independently based on agreed investment policy guidelines.
   - *Non-Discretionary PMS:* The manager recommends investment strategies but executes transactions only after receiving client consent.
4. **Registrar to Shares (RTS) and Corporate Advisory:**
   - Managing long-term share registers, processing bonus share credits, executing cash dividend distributions, and handling pledge verifications.
   - Advising corporations on mergers, acquisitions, debt restructuring, and capital optimization.

**Merchant Banking Practices in Nepal:**
Under the regulatory oversight of SEBON (Merchant Banker Regulations), merchant banking has expanded substantially:
- **Subsidiary Model:** Almost all Class 'A' commercial banks in Nepal operate dedicated merchant banking subsidiaries (e.g., Global IME Capital, Nabil Investment, NIMB Ace Capital).
- **Mutual Fund Operation:** Nepali merchant banks serve as Fund Managers for over 40 listed mutual fund schemes, managing billions of rupees in collective retail capital.
- **Digital Integration:** Issuance and allotment operations have been completely digitized through SEBON C-ASBA and CDSC MeroShare, eliminating manual paper queues and ensuring transparent, rapid allotment within days.
- **Challenges:** Nepali merchant banks continue to face constraints including limited corporate debenture issuance, restrictions on proprietary secondary trading, and a lack of sophisticated derivative products.

## Common Mistakes to Avoid
- Confusing merchant banks with commercial banks; merchant banks cannot accept public deposits or issue chequebooks.
- Assuming stockbrokers trade for their own profit in retail orders; brokers act solely as commission-based agents.
- Confusing discretionary and non-discretionary portfolio management services.
- Overlooking the role of CDSC and Depository Participants in modern electronic trade settlements.
- Forgetting that the bid-ask spread is the primary gross profit margin earned by dealers and market makers.
