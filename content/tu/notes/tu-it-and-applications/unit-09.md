This unit investigates computer security vulnerabilities, cyber threat landscapes, and protective cryptographic countermeasures in corporate enterprise networks. Students analyze unauthorized access vectors and identity theft mechanisms; evaluate computer crime categories including phishing, ransomware, denial-of-service, and intellectual property theft; examine malicious code structures spanning computer viruses, worms, and trojans; explore cyber law and legal frameworks under the Nepal Electronic Transactions Act; examine defense-in-depth network security architectures and multi-factor authentication; evaluate packet-filtering and stateful firewalls; and survey classical and modern cryptographic encryption methods.

| Term | Meaning |
| --- | --- |
| Cybersecurity | The practice of protecting computer networks, systems, devices, programs, and data from unauthorized digital attacks, damage, or unauthorized access. |
| CIA Triad | The foundational information security model comprising Confidentiality, Integrity, and Availability. |
| Phishing | A social engineering cyber attack where attackers disguise themselves as trustworthy entities via email or messaging to deceive victims into revealing sensitive credentials. |
| Ransomware | Malicious software that covertly encrypts an enterprise's data files and demands an extortion payment in exchange for the decryption key. |
| Denial of Service (DoS) | A cyber attack aimed at rendering a computer server, website, or network resource inaccessible to legitimate users by overwhelming it with flood traffic. |
| Firewall | A network security device or software filter that monitors and inspects incoming and outgoing network traffic based on predetermined security access rules. |
| Symmetric Encryption | A cryptographic method where the identical shared secret key is used to both encrypt and decrypt sensitive plaintext data. |
| Asymmetric Encryption | A public-key cryptographic method that utilizes a mathematically linked key pair: a public key for encryption and a private secret key for decryption. |

## Unauthorized Access and Identity Theft

**Unauthorized Access** occurs when an individual gains access to a computer system, private network, database, or confidential data file without legal permission or managerial authorization:

**Vectors of Unauthorized Intrusion**
1. **Password Compromise**: Attackers exploit weak passwords through automated brute-force dictionaries, credential stuffing (using leaked credentials from third-party data breaches), or keylogger software covertly recording keystrokes.
2. **Social Engineering**: Manipulating human cognitive biases rather than exploiting technical software bugs:
   - *Pretexting*: Creating an invented scenario (e.g., impersonating an internal corporate IT helpdesk technician) to persuade employees into disclosing access credentials.
   - *Baiting*: Leaving infected physical USB flash drives in enterprise parking lots or lobbies, enticing curious employees to plug them into internal network workstations.
3. **Identity Theft and Account Takeover**: The fraudulent acquisition and unauthorized utilization of another person's personal identifying data (citizenship numbers, social security records, bank account credentials, credit card details) to execute financial fraud, open unauthorized credit lines, or launder illicit funds.

## Computer Crime and Cyber Threats

**Computer Crime (Cybercrime)** encompasses illegal activities where computer systems and telecommunications networks act either as the primary target or as the instrumental weapon used to commit the offense:

**1. Financial Fraud and Phishing**
- *Spear Phishing*: Highly customized, researched fraudulent emails targeting specific corporate executives (e.g., fraudulent CEO wire transfer requests).
- *Smishing & Vishing*: Phishing executed over SMS mobile text messages or automated voice telephone calls, frequently tricking users into disclosing mobile banking OTP verification codes.

**2. Distributed Denial of Service (DDoS)**
Attackers hijack thousands of malware-infected internet devices (computers, vulnerable home routers, unsecured IoT cameras) into a coordinated **Botnet**. The command-and-control server instructs the botnet to flood the victim's web server with millions of junk HTTP or SYN requests simultaneously:
- Saturates the enterprise network bandwidth and exhausts web server CPU/RAM resources.
- Renders commercial banking portals, government sites, or e-commerce storefronts completely inaccessible to legitimate customers, causing severe financial losses and reputational harm.

**3. Intellectual Property Theft and Corporate Espionage**
Unauthorized exfiltration of proprietary business secrets, trade algorithms, client databases, patented engineering schematics, and confidential tender bid pricing by competing enterprises or state-sponsored advanced persistent threat (APT) syndicates.

## Computer Viruses and Infection Vectors

A **Computer Virus** is a type of malicious executable program that attaches itself to legitimate host files or system boot sectors:
- *Defining Characteristic*: A virus **cannot spread independently**; it requires human intervention to execute the host carrier file (e.g., opening an infected email attachment, running an infected pirated executable installer, or plugging in an infected USB drive).

**Lifecycle of a Computer Virus**
1. **Infection / Dormant Phase**: The virus embeds itself covertly within executable files (`.exe`, `.com`, macro-enabled office spreadsheets). It remains dormant to avoid detection by system administrators.
2. **Propagation Phase**: When the infected host file executes, the virus code activates, replicating itself by inserting copies of its malicious payload into other clean executable programs and operating system libraries.
3. **Triggering Phase**: An internal condition triggers the malicious payload (e.g., reaching a specific calendar date, reaching a predetermined system clock time, or executing a specific application).
4. **Execution / Payload Phase**: The virus executes its intended destructive action—corrupting master boot records, overwriting critical files, corrupting data tables, displaying annoying pop-up messages, or degrading system processing speed.

## Malware Categories: Worms, Trojans, and Ransomware

**Malware (Malicious Software)** is an umbrella term encompassing any software intentionally engineered to cause damage to a computer system, server, client, or network:

**1. Computer Worms**
Unlike viruses, a worm is a standalone, self-replicating program that **does not require a host file or human intervention** to spread:
- Exploits unpatched software vulnerabilities in network protocols and operating system network services.
- Traverses network subnets autonomously, scanning for other vulnerable networked computers and transmitting copies of itself over the wire.
- Consumes massive network bandwidth, saturates router routing tables, and degrades enterprise network performance.

**2. Trojan Horses (Trojans)**
A malicious program disguised as legitimate, harmless, or desirable software (e.g., a pirated photo editor, a utility game, or a fake antivirus scanner):
- Once the user willingly installs and executes the Trojan, it secretly deploys a malicious payload behind the scenes.
- Commonly installs a **Remote Access Trojan (RAT)** or backdoor, granting the remote attacker complete administrative control over the infected workstation and webcam.

**3. Ransomware**
The most financially devastating cyber threat facing modern corporations. Once inside an enterprise network, ransomware quietly traverses internal file shares and backup servers, utilizing military-grade AES-256 and RSA-4096 asymmetric encryption to encrypt all database records, document archives, and virtual machine images:
- Leaves an extortion ransom note demanding payment in untraceable cryptocurrencies (Bitcoin, Monero) within a strict deadline in exchange for the private decryption key.
- *Double Extortion*: Modern cybercrime cartels also exfiltrate confidential customer databases prior to encryption, threatening to publish trade secrets publicly if the ransom is not paid.

**4. Spyware and Adware**
- *Spyware*: Covertly monitors user online activity, browser search histories, keystrokes (keyloggers), and personal credentials, relaying the intelligence to remote advertising or criminal servers.
- *Adware*: Inundates user screens with unauthorized, intrusive pop-up advertisements and redirects web browser search engine defaults to commercial affiliate portals.

| Malware Type | Requires Host File? | Self-Replicating Autonomously? | Primary Method of Infection | Characteristic Destructive Behavior |
| --- | --- | --- | --- | --- |
| **Virus** | Yes (attaches to `.exe`, macros). | Replicates only when host file runs. | Executing infected files, shared USB drives. | Corrupts data files, degrades system performance. |
| **Worm** | No (independent executable). | Yes; self-propagates across networks. | Scans and exploits unpatched network ports. | Clogs network bandwidth, exhausts server sockets. |
| **Trojan** | No (masquerades as useful app).| No; relies on user deception. | Tricked downloads, cracked software torrents. | Installs backdoors, exfiltrates passwords, enables RATs. |
| **Ransomware** | Often packaged in Trojans / Phishing.| Often spreads laterally via worms. | Malicious email attachments, RDP exploits. | Silently encrypts enterprise files, demands ransom payment. |

## Cyber Law and the Nepal Electronic Transactions Act

As commercial enterprise and public administration transitioned to digital networks, legal frameworks evolved to criminalize digital fraud, protect intellectual property, and grant legal recognition to electronic records:

**The Nepal Electronic Transactions Act (ETA), 2063 (2006)**
The primary statutory framework governing cyber activities and computer crime in Nepal [VERIFY: provisions enacted under Electronic Transactions Act 2063]:
1. **Legal Validity of Electronic Records and Digital Signatures**: Grants electronic records, digital signatures, and electronic communications the identical legal standing and admissibility as physical ink-signed paper documents in judicial proceedings.
2. **Designation of Certifying Authorities**: Establishes the office of the Controller of Certifying Authorities to regulate, license, and audit digital signature certification service providers across Nepal.
3. **Criminalization of Computer and Cyber Offenses**:
   - *Hacking and Unauthorized Access*: Altering, deleting, or damaging computer data or programs without authorization.
   - *Computer Source Code Tampering*: Intentionally concealing, destroying, or altering computer source code required to be maintained by law.
   - *Cyber Harassment and Defamation*: Disseminating obscene, defamatory, or prohibited materials through electronic media.
   - *Financial Fraud via Electronic Means*: Stealing or embezzling funds using electronic instruments or computer networks.
   - *Penalties*: Establishes custodial prison sentences (ranging up to several years) and substantial financial fines depending on the severity of the offense.
4. **Establishment of the IT Tribunal**: Formulates specialized quasi-judicial appellate bodies to hear and adjudicate cybercrime complaints and intellectual property disputes.

## Network Security Architecture and Access Controls

A robust enterprise security posture relies on **Defense-in-Depth**—deploying multiple concentric layers of security controls so that if one defensive mechanism fails, secondary barriers halt the intrusion:

**1. The CIA Triad**
The three foundational pillars of information security:
- **Confidentiality**: Ensuring that sensitive information is accessible only to authorized personnel and concealed from unauthorized observers.
- **Integrity**: Guaranteeing that data remains accurate, complete, and uncorrupted by unauthorized modification, deletion, or transmission noise.
- **Availability**: Ensuring that authorized users have timely, reliable access to critical operational systems, applications, and databases whenever required.

**2. Authentication, Authorization, and Accounting (AAA)**
- **Authentication**: Verifying the claimed identity of a user or system:
  - *Something you know*: Passwords, PINs, security questions.
  - *Something you have*: Smart cards, hardware security tokens, SMS OTPs, authenticator app time-based tokens.
  - *Something you are (Biometrics)*: Fingerprint scans, facial recognition, iris patterns, voice recognition.
  - **Multi-Factor Authentication (MFA)**: Requiring at least two distinct categories of authentication credentials, defeating credential theft.
- **Authorization**: Defining what specific network resources, tables, and files an authenticated user is permitted to view, edit, or execute (Role-Based Access Control).
- **Accounting (Auditing)**: Maintaining immutable, time-stamped digital log trails recording who accessed which resource, what commands were executed, and when the session terminated.

## Firewalls and Intrusion Prevention Systems

A **Firewall** represents the first line of perimeter defense separating a trusted internal private enterprise LAN from the untrusted external public Internet:

**Firewall Technologies and Generations**
1. **Packet-Filtering Firewalls (Stateless - Layer 3/4)**:
   Inspects individual data packet headers against a predetermined list of Access Control Rules (ACLs). Filters packets based strictly on:
   - Source and Destination IP Addresses.
   - Source and Destination Port Numbers (e.g., permitting port 443 for HTTPS, blocking port 23 for Telnet).
   - Protocol types (TCP, UDP, ICMP).
   - *Limitation*: Stateless; examines each packet in total isolation without awareness of connection state, leaving it vulnerable to IP spoofing.
2. **Stateful Inspection Firewalls (Stateful - Layer 3/4/5)**:
   Maintains a dynamic internal **State Table** tracking active TCP three-way handshakes and connection sessions:
   - Verifies whether an incoming packet is a legitimate response to an internal outgoing connection request previously initiated by an authorized internal workstation.
   - Drops unsolicited incoming packets that do not correspond to an established internal session.
3. **Application-Level Gateways (Proxy Firewalls - Layer 7)**:
   Operates at the application layer, terminating the network connection and completely reconstructing the data payload. Inspects the actual application commands and content (inspecting HTTP headers, filtering specific URLs, blocking forbidden file extensions).
4. **Next-Generation Firewalls (NGFW) & Intrusion Prevention Systems (IPS)**:
   Integrates stateful inspection with **Deep Packet Inspection (DPI)**, real-time threat intelligence feeds, inline antivirus scanning, and automated anomaly detection to block zero-day exploits and malware payloads in flight.

## Cryptography and Encryption Methods

**Cryptography** is the science of securing communications and data by transforming readable information into an unreadable mathematical format:
- **Plaintext ($P$)**: The original, human-readable message or data.
- **Ciphertext ($C$)**: The scrambled, unreadable encrypted message.
- **Encryption Algorithm ($E$)**: The mathematical cipher function used to encrypt: $C = E(P, K)$.
- **Decryption Algorithm ($D$)**: The mathematical function used to recover plaintext: $P = D(C, K)$.
- **Key ($K$)**: The secret binary parameter required to encrypt or decrypt.

**1. Symmetric (Secret-Key) Encryption**
Uses the **identical shared secret key** for both encryption and decryption:
- *Core Advantage*: Extremely high computational execution speed; ideal for encrypting massive files, databases, and continuous bulk network traffic.
- *Core Challenge (Key Distribution Problem)*: How to securely transmit the secret key between sender and receiver across an untrusted network without an eavesdropper intercepting it.
- *Standard Algorithms*: Advanced Encryption Standard (**AES**-128, AES-256), Triple-DES (3DES), Blowfish.

**2. Asymmetric (Public-Key) Encryption**
Solves the key distribution dilemma by utilizing a **mathematically linked key pair**:
- **Public Key**: Distributed openly to the world; anyone can use it to encrypt a message intended for the owner.
- **Private Key**: Kept strictly confidential and secret by the owner; only the private key can decrypt messages encrypted with the matching public key.
- *Mathematical Foundation*: Built upon computationally difficult mathematical problems (e.g., prime factorization of huge numbers, discrete logarithms, elliptic curve mathematics).
- *Standard Algorithms*: **RSA** (Rivest-Shamir-Adleman), Diffie-Hellman, Elliptic Curve Cryptography (**ECC**).

| Cryptographic Attribute | Symmetric Key Encryption | Asymmetric Key Encryption (Public-Key) |
| --- | --- | --- |
| Number of Keys | Exactly one shared secret key used for both encryption and decryption. | A mathematically linked key pair: one Public Key and one Private Key. |
| Computational Speed | Extremely fast; minimal CPU processing overhead. | Substantially slower ($100\text{ to }1000\times$ slower than symmetric ciphers). |
| Key Distribution | Difficult; requires a secure out-of-band channel to exchange the key. | Simple; the public key is freely published; private key remains confidential. |
| Primary Application | Encrypting hard drives (BitLocker), database tables, and bulk data streams. | Digital signatures, identity authentication, secure SSL/TLS session key exchange. |
| Dominant Standards | AES-128, AES-256, ChaCha20. | RSA-2048/4096, ECC, Diffie-Hellman. |

**Digital Signatures and Hashing**
- **Cryptographic Hash Function (SHA-256)**: Converts any arbitrary-length input data into a fixed-length mathematical string (fingerprint). Hashes are irreversible (one-way) and collision-resistant; altering a single character in the original file completely scrambles the hash output (Avalanche Effect).
- **Digital Signatures**: The sender hashes a document and encrypts the resulting hash with their **private key**. The receiver decrypts the signature using the sender's **public key** and compares hashes:
  - Guarantees **Authentication** (proves sender identity).
  - Guarantees **Integrity** (proves the document was not altered in transit).
  - Guarantees **Non-Repudiation** (the sender cannot deny having signed the document).

## Quick revision

- The CIA Triad defines core security objectives: Confidentiality (privacy), Integrity (accuracy), and Availability (accessibility).
- Unauthorized access exploits password theft, brute force, and social engineering (phishing, pretexting, baiting).
- Cyber threats include spear phishing, Distributed Denial of Service (DDoS) botnets, ransomware, and corporate espionage.
- A computer virus requires a host executable file and human intervention to propagate; a worm self-replicates autonomously over networks.
- A Trojan horse masquerades as benign software to secretly deploy backdoors and Remote Access Trojans (RATs).
- Ransomware encrypts enterprise databases and files, demanding cryptocurrency ransoms for decryption keys.
- The Nepal Electronic Transactions Act 2063 provides legal validity for digital signatures and criminalizes computer hacking and cyber fraud.
- Multi-Factor Authentication (MFA) requires credentials from multiple categories: something you know, have, or are.
- Firewalls filter traffic via Stateless Packet Filtering, Stateful Inspection, Application Gateways, and Next-Generation Deep Packet Inspection.
- Symmetric encryption (AES) uses one shared secret key for high-speed bulk encryption; Asymmetric encryption (RSA, ECC) uses public/private key pairs for authentication and key exchange.

## Answer-writing outlines

- **10-Mark Question: Analyze the Major Classes of Malicious Software (Viruses, Worms, Trojans, and Ransomware) and Describe Effective Defensive Countermeasures**
  - **Introduction**: Define malware as intentionally malicious software designed to compromise the CIA triad.
  - **Categorical Breakdown**:
    - *Viruses*: Requires host file and human trigger; propagation lifecycle (dormant, propagation, triggering, execution).
    - *Worms*: Standalone self-propagator; exploits network vulnerabilities; saturates bandwidth.
    - *Trojans*: Deceptive guise; installs covert backdoors and RATs; zero self-replication.
    - *Ransomware*: Silent cryptographic encryption of business files; double extortion; cryptocurrency ransom demands.
  - **Comparative Table**: Cross-compare on host requirement, replication mechanism, infection vectors, and typical payloads.
  - **Enterprise Countermeasures**:
    - Centralized endpoint detection and response (EDR) antivirus suites.
    - Automated operating system vulnerability patch management.
    - Air-gapped immutable secondary backups (the 3-2-1 backup strategy).
    - Mandatory employee cybersecurity phishing awareness training.
  - **Conclusion**: Emphasize that technological tools must be paired with human vigilance to maintain enterprise security.

- **5-Mark Question: Contrast Symmetric Encryption with Asymmetric Encryption, Highlighting How Both Are Combined in Modern HTTPS / SSL Communications**
  - **Symmetric Encryption**: Single shared key; fast bulk processing (AES-256); key distribution problem.
  - **Asymmetric Encryption**: Public/private key pair (RSA, ECC); slower; solves key exchange; enables digital signatures.
  - **Hybrid Combination in HTTPS**:
    - The client and server utilize asymmetric public-key cryptography (RSA/ECC) during the initial TLS handshake to authenticate the server and securely exchange a one-time session key.
    - Once exchanged, the connection switches immediately to high-speed symmetric encryption (AES) using that session key to encrypt all subsequent web data traffic.

## Practice questions

1. Define the CIA Triad of information security. Give an example of a security breach that violates each component.
2. Differentiate between a Computer Virus and a Computer Worm with respect to propagation mechanism and operational impact on enterprise networks.
3. How does a Distributed Denial of Service (DDoS) attack function? What defensive measures can an enterprise deploy to mitigate DDoS traffic?
4. What are the key provisions of the Nepal Electronic Transactions Act (ETA) 2063 with regard to digital signatures and computer crime penalties?
5. Explain the mathematical concept of public-key cryptography. How does a digital signature guarantee both document integrity and non-repudiation?
