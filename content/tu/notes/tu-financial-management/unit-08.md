## Unit overview
Multinational financial management examines the financial decisions of corporations operating across national boundaries in multiple currency regimes. In an interconnected global economy, financial managers must navigate foreign exchange volatility, sovereign political risk, international trade regulations, and global capital markets. In this concluding unit, we analyze the structure of multinational corporations (MNCs), study foreign exchange market mechanics (spot, forward, and futures contracts), master direct and indirect currency quotations including bid-ask spreads, calculate cross exchange rates and identify triangular arbitrage opportunities, and implement hedging strategies to manage transaction, economic, and translation risks.

## Key terms
| Key Term | Meaning |
| :--- | :--- |
| **Multinational Corporation (MNC)** | An enterprise registered and operating in a home country with productive assets and operations across two or more foreign nations. |
| **Foreign Exchange (Forex) Market** | The global decentralized over-the-counter market where national currencies are bought, sold, and exchanged. |
| **Spot Exchange Rate** | The current exchange rate quoted for immediate currency delivery (typically within two business days: $T+2$). |
| **Forward Contract** | A customized, legally binding agreement to exchange a specified amount of currency at an agreed future date and agreed forward rate. |
| **Bid-Ask Spread** | The percentage difference between the price at which a forex dealer sells currency (Ask) and buys currency (Bid). |
| **Cross Rate** | The exchange rate between two non-domestic currencies derived through their respective relationships with a third vehicle currency (usually USD). |
| **Transaction Exposure** | The risk that exchange rate fluctuations will alter the home-currency cash value of an already contracted, uncompleted foreign transaction. |
| **Pegged Exchange Rate** | An exchange rate regime where a country's currency is fixed to another major currency (e.g., Nepalese Rupee pegged to Indian Rupee at $1.60$). |

![The Three Types of Foreign Exchange Risk Exposure](/notes-media/tu-financial-management/unit-08/fig-08-fx-exposures.svg)

## Multinational Corporations (MNCs) and International Financial Environment
Multinational Corporations (MNCs) operate production facilities, sales networks, and research subsidiaries worldwide. Managing global corporate finance differs from domestic financial management in four crucial dimensions:

**1. Foreign Exchange Risk:** International cash inflows and outflows are denominated in multiple foreign currencies subject to continuous exchange rate volatility.

**2. Political and Sovereign Risk:** MNCs face potential government expropriation of physical plant, sudden imposition of foreign exchange transfer controls, punitive tariffs, or civil instability.

**3. Imperfect Global Markets:** Variations in national tax codes, labor laws, shipping costs, and trade treaties create market imperfections that MNCs exploit through international capital mobility and transfer pricing.

**4. Broadened Financing Opportunities:** MNCs can raise capital in global Eurocurrency and Eurobond markets, securing lower financing costs than are available in domestic capital markets.

## Foreign Exchange Markets: Spot, Forward, and Futures Markets
The foreign exchange market is the largest financial market in the world, operating 24 hours a day across major trading hubs (London, New York, Tokyo, Singapore):

**1. The Spot Market:**
Trades currencies for immediate settlement (conventionally two business days). Spot transactions satisfy immediate commercial import/export payments and tourist currency conversions.

**2. The Forward Market:**
Involves private over-the-counter (OTC) contracts between a corporation and a commercial bank to exchange currencies at a fixed rate on a specific future date (e.g., 30, 90, or 180 days).
The forward premium or discount is calculated on an annualized basis:

$$\text{Forward Premium / (Discount)} = \frac{F - S}{S} \times \frac{360}{n} \times 100\%$$

Where:
- $F$ = Forward exchange rate
- $S$ = Current spot exchange rate
- $n$ = Number of days to forward maturity

If $F > S$, the foreign currency trades at a **forward premium**; if $F < S$, it trades at a **forward discount**.

**3. The Currency Futures Market:**
Standardized contracts traded on organized public exchanges (such as the Chicago Mercantile Exchange - CME). Unlike customized forward contracts, futures require daily mark-to-market margin settlements and standardized contract sizes.

## Exchange Rate Quotations: Direct vs Indirect and Bid-Ask Spreads
Currency exchange rates represent the relative price of one national currency in terms of another:

**1. Direct Quotation:**
Expresses the number of units of domestic home currency needed to buy one unit of foreign currency:
$$\text{Direct Quote in Nepal: } \text{USD } 1 = \text{NPR } 134.50$$
Here, NPR is the quote/variable currency and USD is the base currency.

**2. Indirect Quotation:**
Expresses the number of units of foreign currency needed to buy one unit of domestic home currency:
$$\text{Indirect Quote in Nepal: } \text{NPR } 1 = \text{USD } 0.007435$$
Notice that $\text{Indirect Quote} = \frac{1}{\text{Direct Quote}}$.

**3. Bid-Ask Spread:**
Forex dealers quote two prices simultaneously:
- **Bid Price:** The price at which the bank/dealer will **buy** the foreign base currency from the customer.
- **Ask (Offer) Price:** The higher price at which the bank/dealer will **sell** the foreign base currency to the customer.

$$\text{Bid-Ask Spread } \% = \frac{\text{Ask Price} - \text{Bid Price}}{\text{Ask Price}} \times 100\%$$

The spread represents the commercial bank's compensation for providing liquidity and bearing inventory risk.

![Cross Rate Calculation and Currency Triangular Arbitrage](/notes-media/tu-financial-management/unit-08/fig-08-cross-rates.svg)

## Cross Rates Calculation and Currency Arbitrage
When exchange rates between two non-dollar currencies are not directly quoted in financial markets, the rate must be calculated via their common exchange rate against a vehicle currency (the US Dollar).

**Calculating Cross Rates:**
Suppose the quotes in Kathmandu are:
- $\text{USD } 1 = \text{NPR } 134.00$
- $\text{USD } 1 = \text{EUR } 0.9200$ (or equivalently $\text{EUR } 1 = \text{USD } 1.0870$)

To find the direct cross rate of the Euro in terms of Nepalese Rupees ($\text{NPR} / \text{EUR}$):

$$\text{NPR per EUR} = \frac{\text{NPR per USD}}{\text{EUR per USD}} = \frac{134.00}{0.9200} \approx \text{NPR } 145.65$$

Or via the European term: $\text{NPR per EUR} = 1.086956 \times 134.00 = \text{NPR } 145.65$.

**Currency Triangular Arbitrage:**
Triangular arbitrage occurs when the quoted cross rate between two currencies in a secondary market diverges from the theoretical cross rate calculated from their dollar rates:
- If a dealer quotes $\text{EUR } 1 = \text{NPR } 148.00$ while the cross rate is $\text{NPR } 145.65$, the Euro is overpriced in NPR terms.
- A trader uses NPR 134,000 to buy USD 1,000, converts USD 1,000 into EUR 920, and sells EUR 920 in Kathmandu at NPR 148 per EUR to collect:
  $$920 \times 148 = \text{NPR } 136,160$$
- The trader pockets a riskless profit of $\text{NPR } 2,160$ ($136,160 - 134,000$) with zero net capital commitment. Market buying and selling rapidly forces prices back to equilibrium.

## Currency Risk Management: Transaction, Economic, and Translation Exposures
Foreign exchange risk is categorized into three distinct exposures:

**1. Transaction Exposure:**
Measures the cash flow sensitivity of existing, uncompleted contractual obligations denominated in a foreign currency (e.g., an import bill of USD 100,000 due in 90 days).
**Hedging Strategies:**
- **Forward Contract Hedge:** Lock in a fixed forward exchange rate today with a commercial bank.
- **Money Market Hedge:** Borrow in foreign currency today, convert to local currency, and repay the foreign loan when export cash arrives.
- **Currency Options:** Buy a currency call option to place a ceiling on import costs while retaining the benefit if the foreign currency weakens.

**2. Economic (Operating) Exposure:**
Measures the long-term impact of unanticipated real exchange rate shifts on the future competitiveness, operating cash flows, and market value of the enterprise.
**Hedging Strategies:**
- Diversifying manufacturing facilities across multiple currency zones.
- Sourcing raw materials from the countries where finished goods are sold (operational matching).

**3. Translation (Accounting) Exposure:**
Arises when an MNC consolidates the financial statements of its foreign subsidiaries into the parent company's home reporting currency. Gains or losses are paper accounting adjustments recorded in cumulative translation reserve equity accounts, not immediate cash losses.

| Exposure Type | Nature | Time Horizon | Primary Hedging Tools |
| :--- | :--- | :--- | :--- |
| **Transaction** | Contractual cash flow gains/losses | Short-term ($< 1$ year) | Forward contracts, money market hedges, options |
| **Economic** | Competitive position and future operating profits | Long-term ($> 1$ year) | Plant diversification, flexible supply chains |
| **Translation** | Accounting consolidation on balance sheet | Annual fiscal reporting | Balance sheet hedging (matching FX assets and liabilities) |

**Comprehensive Worked Numerical Example:**
> **Example:** A Nepalese trading company imports machinery worth USD 50,000 from Germany with payment due in 90 days. The current spot rate is $\text{USD } 1 = \text{NPR } 134.00$. The 90-day forward rate quoted by Nabil Bank is $\text{USD } 1 = \text{NPR } 135.20$.
> 
> Let us calculate the forward premium/discount on the USD and analyze the hedge:
> 
> **Step 1: Compute Annualized Forward Premium on USD:**
> 
> $$\text{Premium} = \frac{F - S}{S} \times \frac{360}{n} \times 100\% = \frac{135.20 - 134.00}{134.00} \times \frac{360}{90} \times 100\%$$
> 
> $$\text{Premium} = \frac{1.20}{134.00} \times 4 \times 100\% = 0.008955 \times 4 \times 100\% = 3.58\% \text{ annualized}$$
> 
> The US Dollar is trading at an annualized forward premium of $3.58\%$.
> 
> **Step 2: Cost of the Forward Hedge:**
> By booking the forward contract, the importer locks the total rupee payment:
> 
> $$\text{Locked Payment} = 50,000 \times 135.20 = \text{NPR } 6,760,000$$
> 
> If the importer did not hedge and the US Dollar surged to NPR 140.00 after 90 days, the unhedged cost would be:
> 
> $$\text{Unhedged Payment} = 50,000 \times 140.00 = \text{NPR } 7,000,000$$
> 
> Hedging saves the importer $\text{NPR } 240,000$ and completely removes currency risk.

> **Mnemonic:** Remember the 3 foreign exchange risk exposures with **T-E-T**: **T**ransaction (contracts), **E**conomic (long-term cash flows), **T**ranslation (accounting consolidation).

## Beyond the Syllabus
1. **Purchasing Power Parity (PPP):** Economic theory stating that exchange rates between currencies are in equilibrium when their purchasing power is equal: $\frac{S_1}{S_0} = \frac{1 + I_h}{1 + I_f}$.
2. **Interest Rate Parity (IRP):** The forward premium or discount must equal the nominal interest rate differential between two nations: $\frac{F}{S} = \frac{1 + r_h}{1 + r_f}$.
3. **Cross-Border Transfer Pricing:** Internal pricing mechanisms used by MNCs to transfer goods and intellectual property between global subsidiaries to optimize overall corporate tax burdens.

## Quick Revision Box
1. Multinational financial management deals with multi-currency operations and sovereign risk.
2. The spot market settles transactions within two business days ($T+2$).
3. The forward market locks in a binding future exchange rate, eliminating transaction risk.
4. A direct quotation expresses the price of one unit of foreign currency in domestic currency.
5. Bid is the rate at which dealers buy; Ask is the higher rate at which dealers sell.
6. The bid-ask spread equals $\frac{\text{Ask} - \text{Bid}}{\text{Ask}} \times 100\%$.
7. Cross rates calculate the exchange rate between two currencies using their dollar values.
8. Triangular arbitrage exploits pricing discrepancies between three currencies to earn riskless profits.
9. Transaction exposure affects contracted cash flows; economic exposure affects future competitiveness.
10. Translation exposure reflects accounting consolidation adjustments with zero immediate cash effect.

## Exam-Style Questions
### Short questions
1. Define a multinational corporation (MNC).
2. Differentiate between spot exchange rate and forward exchange rate.
3. What is a direct quotation? Give an example in Nepal.
4. Define bid-ask spread.
5. What is currency triangular arbitrage?
6. Name the three types of foreign exchange risk exposure.

### 5-mark questions
1. Differentiate between transaction exposure, economic exposure, and translation exposure with suitable examples.
2. Explain the calculation of cross rates and describe how triangular arbitrage restores equilibrium in foreign exchange markets.
3. If the spot rate is $\text{USD } 1 = \text{NPR } 133.00$ and the 180-day forward rate is $\text{USD } 1 = \text{NPR } 135.50$, calculate the annualized forward premium or discount on the USD.
4. Discuss how an importer can use forward contracts and currency options to hedge against currency depreciation.

### 10-mark questions
1. "Managing foreign exchange risk is vital for corporate survival in global commerce." Critically analyze this statement. Define transaction, economic, and translation exposures. Compare forward market hedges, money market hedges, and operational hedges in mitigating foreign exchange volatility.
2. Explain the structure of the international foreign exchange market. Detail direct and indirect quotations, bid-ask spreads, and cross rate determinations. Provide a comprehensive numerical illustration showing how a currency trader executes triangular arbitrage to capitalize on a cross-rate pricing discrepancy.

## Model Answers
**Model Answer 1 (Short Question): What is a direct quotation? Give an example in Nepal.**
A direct quotation is a foreign exchange rate quote that expresses the number of units of the domestic home currency required to purchase one unit of a foreign base currency. In Nepal, a direct quotation expresses how many Nepalese Rupees (NPR) are needed to buy one unit of a foreign currency, such as:

$$\text{USD } 1 = \text{NPR } 134.50$$

Here, the foreign currency (USD) is the fixed base unit and the domestic currency (NPR) is the variable quote currency.

**Model Answer 2 (5-mark Question): Calculation of Annualized Forward Premium**
Given parameters:
- Spot Rate ($S$): $\text{USD } 1 = \text{NPR } 133.00$
- Forward Rate ($F$): $\text{USD } 1 = \text{NPR } 135.50$
- Forward Horizon ($n$): 180 days

Step 1: Formula for Annualized Forward Premium:
$$\text{Premium / (Discount)} = \frac{F - S}{S} \times \frac{360}{n} \times 100\%$$

Step 2: Substitution:
$$\text{Premium} = \frac{135.50 - 133.00}{133.00} \times \frac{360}{180} \times 100\%$$

$$\text{Premium} = \frac{2.50}{133.00} \times 2 \times 100\% = 0.018797 \times 2 \times 100\% = 3.76\%$$

Conclusion: The US Dollar is trading at an annualized forward premium of **$3.76\%$** against the Nepalese Rupee over the 180-day horizon.

**Model Answer 3 (10-mark Question): Comprehensive Analysis of Foreign Exchange Risk Exposures**
Multinational business operations are subject to foreign exchange risk arising from unforeseen fluctuations in exchange rates. Corporate financial officers categorize foreign exchange risk into three distinct exposures:

**1. Transaction Exposure:**
- **Definition:** Transaction exposure arises from contractual, uncompleted financial obligations denominated in a foreign currency entered into in the past that will be settled in the future.
- **Example:** A Nepalese hydroelectric contractor purchases turbine equipment worth EUR 1,000,000 from France on 90-day credit. If the Euro appreciates against NPR during the 90 days, the contractor must pay significantly more rupees to purchase EUR 1,000,000, suffering an immediate cash loss.
- **Hedging Techniques:**
  1. *Forward Market Hedge:* Enter a forward contract with a commercial bank to buy EUR 1,000,000 at a fixed forward rate, removing all uncertainty.
  2. *Money Market Hedge:* Borrow in NPR, convert to EUR immediately at spot rates, place EUR on deposit, and use the deposit to settle the payable at maturity.
  3. *Currency Call Options:* Pay an upfront premium for the right (not obligation) to buy EUR at a ceiling strike price, retaining gains if the Euro depreciates.

**2. Economic (Operating) Exposure:**
- **Definition:** Measures the degree to which long-term changes in real exchange rates alter the competitive position, future operating cash flows, and overall enterprise valuation of the firm.
- **Example:** If the Indian Rupee depreciates significantly while the Nepalese Rupee remains pegged, Indian manufacturers become much cheaper, eroding the competitive market share of Nepalese domestic producers even if the Nepalese firms conduct no direct foreign transactions.
- **Mitigation:** Strategic plant location diversification, international brand differentiation, and operational supply chain matching.

**3. Translation (Accounting) Exposure:**
- **Definition:** Arises from the necessity of translating the balance sheets and income statements of foreign subsidiaries from their local functional currencies into the parent company's reporting currency (e.g., consolidating a Dubai sales branch into Kathmandu parent books).
- **Accounting Treatment:** Under modern accounting standards (such as NFRS / IAS 21), translation gains and losses are not recognized on the profit and loss statement as immediate cash gains, but are recorded as a separate component of equity (Foreign Currency Translation Reserve).

## Common Mistakes to Avoid
- Confusing direct quotation with indirect quotation; in Nepal, direct is NPR per foreign unit.
- Misinterpreting forward premiums: when $F > S$, the foreign currency trades at a premium, not a discount.
- Treating translation exposure as an immediate cash drain; translation exposure is an accounting paper adjustment on consolidated balance sheets.
- Forgetting to annualize forward premiums by multiplying by $360/n$ (or $365/n$).
- Assuming bid price is what customer buys at; bank buys at bid and sells at ask.
