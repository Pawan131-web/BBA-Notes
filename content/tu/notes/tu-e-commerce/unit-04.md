## Unit overview
Securing digital transactions and establishing trustworthy electronic payment systems are critical imperatives for the sustainable growth of electronic commerce. This unit analyzes the multi-dimensional e-commerce security environment, examining six core security dimensions: integrity, non-repudiation, authenticity, confidentiality, privacy, and availability. Students evaluate prominent cyber threats—including malware, ransomware, phishing, man-in-the-middle attacks, and Distributed Denial of Service (DDoS)—alongside technological countermeasures such as public-key cryptography, digital certificates, and firewalls. Furthermore, the unit details organizational security policies, digital payment gateways, mobile wallets, and relevant statutory cyber laws (including Nepal's Electronic Transactions Act).

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Public Key Cryptography | Encryption system utilizing a mathematically linked pair of keys: a public key and a private key. |
| Digital Signature | An encrypted electronic code attached to a document verifying its authenticity and integrity. |
| Phishing | Deceptive communication designed to trick individuals into revealing sensitive passwords or financial credentials. |
| DDoS Attack | Flooding a web server with massive artificial traffic from a botnet to cause system crashes and denial of service. |
| Payment Gateway | An authorized e-commerce application service that encrypts, authorizes, and processes electronic payment transfers. |

## The E-Commerce Security Environment, Threats, and Technology Solutions
E-commerce security is a continuous arms race between digital merchants and malicious cyber adversaries. Security is not purely a technical challenge; it requires coordinating technology solutions with organizational policies and public laws.

![Six Dimensions of E-Commerce Security](/notes-media/tu-e-commerce/unit-04/fig-04-ecommerce-security-dimensions.svg)

**The Six Core Dimensions of E-Commerce Security:**
1. **Integrity:** Ensuring that transmitted information has not been altered, tampered with, or modified in transit by an unauthorized third party.
2. **Non-Repudiation:** Ensuring that transacting e-commerce participants cannot deny their contractual actions, order placements, or payments after the fact.
3. **Authenticity:** Verifying the genuine, verified identity of the person, business entity, or computer server with whom one is transacting.
4. **Confidentiality:** Preventing unauthorized third parties from viewing, intercepting, or reading private commercial messages and payment data.
5. **Privacy:** Controlling the collection, storage, commercial sharing, and processing of personal consumer information by the merchant.
6. **Availability:** Ensuring that the online storefront, databases, and payment systems remain accessible and fully operational 24/7 without downtime.

| Security Threat | Technical Mechanism | Primary Vulnerability | Technological Countermeasure |
| :--- | :--- | :--- | :--- |
| **Malware &amp; Ransomware** | Malicious executable code encrypting server data | Unpatched operating systems, compromised links | Antivirus, immutable offsite backups, sandboxing |
| **Phishing / Social Eng.** | Fraudulent duplicate websites harvesting passwords | Human deception and lack of authentication | Multi-Factor Authentication (MFA), domain filtering |
| **DDoS Attacks** | Botnet traffic overwhelming server bandwidth | Open web server ports, lack of traffic filtering | Cloudflare CDN filtering, DDoS scrubbing centers |
| **SQL Injection (SQLi)** | Malicious SQL commands entered into web form fields| Lack of backend database input sanitization | Parameterized queries, Web Application Firewalls (WAF)|

**Cryptographic Solutions:**
- **Symmetric Key Cryptography (AES):** The sender and receiver share a single identical secret key for encryption and decryption. Highly efficient for bulk data, but vulnerable to key-exchange interception.
- **Public Key Cryptography (Asymmetric - RSA):** Uses two mathematically linked keys: a **Public Key** widely distributed to encrypt messages, and a secret **Private Key** kept solely by the owner to decrypt messages.
- **Digital Certificates and Public Key Infrastructure (PKI):** Digital identity credentials issued by a trusted third-party Certification Authority (CA) verifying that a public key belongs to a specific merchant.
- **Secure Sockets Layer / Transport Layer Security (TLS):** Encrypts all communication channels between a user's web browser and the merchant server (displayed as `https://` and a padlock icon).

## Management Policies, Business Procedures, and Risk Governance
Technology alone cannot guarantee security if organizational protocols are flawed:
- **Security Policy:** A formal written document articulating the enterprise's digital assets, acceptable usage rules, employee authorization levels, and disciplinary penalties for security breaches.
- **Risk Assessment:** Systematically calculating the probability and monetary damage of potential security vulnerabilities:
$$\text{Expected Annual Loss (EAL)} = \text{Single Loss Expectancy (SLE)} \times \text{Annual Rate of Occurrence (ARO)}$$
- **Access Controls & Multi-Factor Authentication (MFA):** Enforcing biometric and time-based one-time password (TOTP) verification for all administrative database access.
- **Disaster Recovery & Business Continuity Planning:** Establishing redundant offsite cloud backups and emergency failover protocols to restore operations within hours of a catastrophic event.

## Public Laws, Compliance, and Electronic Payment Systems
Security compliance is enforced through statutory legislation and financial payment architectures.

![Online Payment Gateway Flow](/notes-media/tu-e-commerce/unit-04/fig-04-online-payment-gateway-flow.svg)

**Online Payment Gateway and Card Settlement Workflow:**
1. **Customer Order:** The buyer enters credit card or digital wallet credentials on an encrypted checkout page.
2. **Merchant to Payment Gateway:** The merchant server routes the encrypted transaction token to an authorized **Payment Gateway** (e.g., eSewa, Khalti, Fonepay, Stripe).
3. **Acquiring Bank:** The gateway forwards the transaction to the merchant's **Acquiring Bank**.
4. **Card Association Network:** The transaction is routed across card networks (Visa, Mastercard, Nepal Payment Network) to the customer's **Issuing Bank**.
5. **Authorization Response:** The issuing bank verifies account funds, fraud risk, and blocks the amount, routing an authorization approval back through the loop within two seconds.
6. **Clearing & Settlement:** Batch interbank funds are settled within 24 to 48 hours ($T+1$ or $T+2$).

**Electronic Payment Systems in Nepal:**
- **Digital Wallets (Payment Service Providers - PSPs):** Licensed by Nepal Rastra Bank under National Payment System regulations (e.g., eSewa, Khalti, IME Pay), enabling mobile QR-code scanning and bank account linking.
- **Retail Payment Switches (Payment Service Operators - PSOs):** Interbank payment switches (e.g., Nepal Clearing House Limited - NCHL / connectIPS, Fonepay) facilitating real-time interbank account-to-account funds transfers.
- **Cash on Delivery (COD):** Remains a significant payment method in Nepal due to cash preference and customer desire to inspect physical goods prior to payment, though COD increases merchant logistics return costs.

**Legal Framework in Nepal:**
- **Electronic Transactions Act 2063 BS (2006):** Provides formal legal recognition to electronic records, digital signatures, and electronic contracting in Nepal. It establishes criminal penalties for computer hacking, electronic fraud, identity theft, and unauthorized data tampering, adjudicated through a dedicated IT Tribunal.

> **Mnemonic:** Remember the 6 dimensions of e-commerce security using **I-N-A-C-P-A**: **I**ntegrity, **N**on-repudiation, **A**uthenticity, **C**onfidentiality, **P**rivacy, and **A**vailability.

## Beyond the Syllabus
1. **PCI-DSS (Payment Card Industry Data Security Standard):** Strict international information security standards mandated for all merchants handling major credit card data.
2. **Zero Trust Architecture (ZTA):** A modern cybersecurity framework operating on the principle of *"never trust, always verify"*, requiring continuous authentication across all internal corporate network requests.
3. **Biometric Payment Authentication:** Utilizing facial recognition and fingerprint scanning (e.g., Apple Pay, UPI biometric authentication) to replace vulnerable text passwords.
4. **Central Bank Digital Currencies (CBDC):** The ongoing exploration by central banks (including Nepal Rastra Bank) to issue sovereign digital fiat currencies operating alongside retail banking systems.

## Quick Revision Box
- E-commerce security balances 6 dimensions: Integrity, Non-repudiation, Authenticity, Confidentiality, Privacy, Availability.
- Symmetric encryption uses 1 shared key; Asymmetric (public-key) encryption uses a public/private key pair.
- TLS/SSL encrypts HTTP web traffic between browser and server (HTTPS).
- Digital certificates issued by Certification Authorities (CAs) verify server and merchant authenticity.
- Common cyber threats: Malware, Phishing, Ransomware, Man-in-the-Middle, SQL Injection, DDoS attacks.
- Security requires three pillars: Technology solutions, Management policies, and Public laws.
- Payment workflow involves Customer, Merchant, Payment Gateway, Acquiring Bank, Card Network, and Issuing Bank.
- In Nepal, electronic transactions and digital signatures are legally governed by the Electronic Transactions Act 2063.
- NRB regulates digital payment systems through licensed PSPs (wallets) and PSOs (payment switches like NCHL).

## Exam-Style Questions
### Short questions
1. State the six core dimensions of e-commerce security.
2. What is the fundamental difference between symmetric and asymmetric key cryptography?
3. What is a Distributed Denial of Service (DDoS) attack?
4. Define non-repudiation in electronic commerce.
5. What is the primary function of a Payment Gateway?
6. Which statutory act legally recognizes digital signatures and electronic records in Nepal?

### 5-mark questions
1. Explain how public-key cryptography and digital certificates establish confidentiality and authenticity in online transactions.
2. Describe the step-by-step workflow of an online payment transaction from customer checkout to bank settlement.
3. Discuss the primary cyber threats confronting e-commerce merchants and the technological solutions used to mitigate them.
4. Explain the legal provisions and penalties established under Nepal Electronic Transactions Act 2063 BS.

### 10-mark questions
1. Critically analyze the e-commerce security environment. Detail the six essential dimensions of security and explain how cryptographic algorithms, firewalls, and digital certificates protect transactional integrity and confidentiality.
2. What are electronic payment systems? Comprehensively examine the architectural roles of payment service providers (PSPs), payment service operators (PSOs), acquiring banks, and card networks. Assess the opportunities and security risks of digital payments in Nepal.

## Model Answers
**Model Answer 1 (Short Question):**
What is the fundamental difference between symmetric and asymmetric key cryptography?
The fundamental difference lies in key architecture and distribution:
1. **Symmetric Key Cryptography (Secret-Key Encryption):** The sender and receiver utilize a single identical secret key to both encrypt and decrypt the message (e.g., AES standard). While computationally fast and suited for bulk data, it suffers from a major vulnerability: the secret key must somehow be transmitted between parties without interception.
2. **Asymmetric Key Cryptography (Public-Key Encryption):** Employs a mathematically linked pair of two distinct keys: a **Public Key** that can be published openly to anyone for encrypting messages, and a private, secret **Private Key** kept strictly by the recipient to decrypt those messages (e.g., RSA algorithm). This completely eliminates the dangerous requirement of transmitting private decryption keys across unsecure public networks.

**Model Answer 2 (5-Mark Question):**
Describe the step-by-step workflow of an online payment transaction from customer checkout to bank settlement.
An online payment card or wallet transaction proceeds through a highly secure, automated six-step clearing workflow:
1. **Order Initiation:** The consumer selects items, enters payment card or digital wallet credentials on the merchant's TLS-encrypted checkout webpage, and clicks "Pay Now".
2. **Transmission to Payment Gateway:** The merchant server forwards the encrypted payment token to an authorized **Payment Gateway** (e.g., Fonepay, eSewa, Stripe), which acts as a secure intermediary.
3. **Routing to Acquiring Bank:** The payment gateway securely routes the transaction details to the merchant's financial institution, known as the **Acquiring Bank**.
4. **Card Network Verification:** The acquiring bank transmits the transaction data across international or domestic card association networks (Visa, Mastercard, Nepal Payment Network) to the consumer's **Issuing Bank**.
5. **Authorization Decision:** The issuing bank verifies that the account has sufficient funds, runs automated fraud detection algorithms, places a hold on the purchase amount, and generates an approval authorization code.
6. **Confirmation & Settlement:** The approval authorization routes back through the network to the merchant website in under two seconds, confirming the order to the customer. Funds are formally cleared and transferred to the merchant bank account during daily batch interbank settlements ($T+1$ or $T+2$).

**Model Answer 3 (10-Mark Question):**
Critically analyze the e-commerce security environment. Detail the six essential dimensions of security and explain how cryptographic algorithms, firewalls, and digital certificates protect transactional integrity and confidentiality.
The e-commerce security environment is an intricate, multi-dimensional ecosystem designed to protect commercial value, user privacy, and institutional assets from relentless cyber threats.

**The Six Essential Dimensions of E-Commerce Security (Laudon Framework):**
1. **Integrity:** The assurance that data has not been altered, modified, or deleted during transit. If an order for 2 laptops is intercepted and changed to 20 laptops, transactional integrity is shattered.
2. **Non-Repudiation:** The guarantee that transacting parties cannot deny having sent a message or authorized a transaction. E-commerce platforms require legal proof that an order was placed by the registered user.
3. **Authenticity:** The ability to verify the true identity of the transacting parties. Buyers must know they are transacting with the genuine merchant rather than a fraudulent phishing clone.
4. **Confidentiality:** Ensuring that private commercial messages and financial credentials are readable only by authorized recipients, preventing eavesdropping.
5. **Privacy:** The ethical and legal control over how personal consumer data (browsing histories, physical addresses) is collected, shared, and stored by digital platforms.
6. **Availability:** Ensuring the e-commerce infrastructure, databases, and payment gateways remain operational 24/7/365 without denial-of-service outages.

**Technological Solutions Protecting Integrity and Confidentiality:**
- **Public-Key Encryption (Asymmetric Cryptography):** Guarantees confidentiality across unsecure networks. A merchant generates a public key and a private key. When a customer purchases goods, the browser encrypts card details using the merchant's public key. Once encrypted, the data cannot be read by any hacker—even if intercepted—because it can only be decrypted using the merchant's secret private key.
- **Hash Functions & Digital Signatures (Integrity & Non-Repudiation):** Cryptographic hash functions (e.g., SHA-256) generate a unique mathematical fingerprint of a digital message. The sender encrypts this hash with their private key to create a **Digital Signature**. If even a single punctuation mark is altered in the message, the recipient's calculated hash will not match, immediately exposing data tampering.
- **Digital Certificates and Public Key Infrastructure (PKI):** Solves the authenticity challenge. A trusted third-party Certification Authority (CA) issues a digital certificate binding a company's legal identity to its public key, establishing the encrypted **TLS/HTTPS** protocol displayed by web browsers.
- **Web Application Firewalls (WAF) & Network Defense:** Firewalls filter incoming packet traffic, blocking malicious SQL injections and detecting distributed botnets before they can exhaust server bandwidth during DDoS attacks.

**Conclusion:**
Technology alone is insufficient. Comprehensive security governance requires combining cryptographic engineering with strict employee access policies (MFA, principle of least privilege) and enforcement under cyber legislation (such as Nepal's Electronic Transactions Act 2063), building a trusted digital commerce ecosystem.

## Common Mistakes to Avoid
- Confusing confidentiality (keeping messages secret) with privacy (controlling how personal data is collected and used).
- Believing that encryption alone guarantees security; poor password management or social engineering bypasses encryption completely.
- Confusing an acquiring bank (merchant bank) with an issuing bank (consumer bank).
- Assuming digital signatures are scanned handwritten signatures; digital signatures are complex cryptographic hashes encrypted with private keys.
- Forgetting that the Electronic Transactions Act 2063 BS is the primary cyber law in Nepal.
