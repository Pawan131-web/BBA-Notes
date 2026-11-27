## Unit overview
The technical infrastructure of the Internet, the World Wide Web, and mobile application ecosystems forms the technological foundation upon which all modern electronic commerce operates. This unit examines the history, architecture, and core protocols of the Internet, analyzing packet switching, TCP/IP, IP addressing (IPv4 vs. IPv6), and the Domain Name System (DNS). Students explore internet access technologies, multi-tier client-server web architectures, web markup standards (HTML5, CSS, JavaScript), cloud computing models, and the engineering dynamics of native versus hybrid mobile applications.

## Key terms
| Term | Simple Meaning |
| :--- | :--- |
| Packet Switching | Slicing digital messages into discrete packets, routing them along paths, and reassembling them at the destination. |
| TCP/IP | The core communications protocol suite establishing internet data transport (TCP) and addressing (IP). |
| Domain Name System (DNS) | The hierarchical distributed database that translates human-readable domain names into numerical IP addresses. |
| Cloud Computing | On-demand network access to a shared pool of configurable computing resources (servers, storage, apps). |
| Native App | A mobile application developed specifically for a single mobile operating system using platform-specific languages. |

## The Internet: Technology Background and Infrastructure Layers
The Internet is a global network of interconnected computers operating on open, non-proprietary communication standards. Its historical foundations trace back to the United States Department of Defense Advanced Research Projects Agency Network (ARPANET) in 1969.

![The Four Layers of Internet Infrastructure](/notes-media/tu-e-commerce/unit-03/fig-03-internet-infrastructure-layers.svg)

**The Three Foundational Concepts of Internet Architecture:**
1. **Packet Switching:** Unlike traditional circuit-switched telephone networks that require a dedicated physical wire connection between caller and receiver, packet switching slices digital messages into small discrete chunks called **packets** (typically 1,000 to 1,500 bytes). Each packet contains the sender address, destination address, sequence number, and error-checking checksum. Packets travel independently across multiple alternative network routers and are reassembled into the original message at the destination.
2. **TCP/IP Protocol Suite:**
   - **Transmission Control Protocol (TCP):** Operates at the transport layer; handles the assembly of packets at the transmitting end and their reassembly at the receiving end, checking for dropped packets and requesting automatic retransmission.
   - **Internet Protocol (IP):** Operates at the network layer; provides the logical addressing and packet-routing scheme across diverse computer networks.
3. **IP Addressing (IPv4 vs. IPv6):**
   - *IPv4:* Uses a 32-bit numerical address expressed as four octets (e.g., `192.168.1.1`), yielding approximately 4.3 billion unique addresses, which are now exhausted.
   - *IPv6:* Uses a 128-bit hexadecimal addressing format, providing $2^{128}$ (over 340 undecillion) unique addresses to support billions of mobile phones and Internet of Things (IoT) sensors.

| Layer | Primary Protocol / Technology | Function in E-Commerce Transaction |
| :--- | :--- | :--- |
| **Application Layer** | HTTP, HTTPS, SMTP, FTP, WebSockets | Encodes and presents web storefront interfaces and checkout forms |
| **Transport Layer** | TCP (reliable connection), UDP (streaming) | Ensures complete, error-free packet delivery of payment data |
| **Internet / Network Layer**| IP (IPv4, IPv6), BGP routing | Routes encrypted purchase packets across global router networks |
| **Physical Substrate Layer** | Fiber-optic undersea cables, 4G/5G, Wi-Fi | Transmits raw physical light pulses and radio waves across continents |

## Internet Access Providers, Protocols, and the World Wide Web
Access to the Internet infrastructure is distributed hierarchically:
- **Tier 1 Internet Service Providers (Backbone Providers):** Global telecommunications giants that own transcontinental fiber-optic backbones and peer with each other at Internet Exchange Points (IXPs) without paying transit fees.
- **Tier 2 & Tier 3 Regional ISPs:** Retail service providers (e.g., WorldLink, Nepal Telecom, Ncell) that purchase upstream bandwidth from Tier 1 backbones and distribute broadband access to retail businesses and households via Fiber-to-the-Home (FTTH) and 4G/5G wireless.

**The Domain Name System (DNS):**
Computers route packets using numerical IP addresses, but humans remember mnemonic text addresses (e.g., `www.bbaeasynotes.com`). The DNS is a globally distributed hierarchical database that resolves domain names into their corresponding numerical IP addresses in milliseconds.

**The World Wide Web (WWW):**
Invented by Tim Berners-Lee at CERN in 1989, the Web is an application that runs on top of the physical Internet infrastructure. It utilizes:
- **Hypertext Transfer Protocol (HTTP / HTTPS):** The client-server request-response protocol governing how web pages are transmitted. HTTPS encrypts communication using Transport Layer Security (TLS).
- **Uniform Resource Locator (URL):** The global address used to locate web resources (e.g., `https://www.site.com/products/item.html`).

## Web Features and Client-Server Architecture
E-commerce websites operate on multi-tier, distributed **Client-Server Architecture**:

![Multi-Tier Client/Server Web Architecture](/notes-media/tu-e-commerce/unit-03/fig-03-client-server-web-architecture.svg)

**Operational Tiers of an E-Commerce Web System:**
1. **Client Tier (Front-End User Interface):** The customer's web browser or mobile application rendering responsive HTML5, CSS3, and client-side JavaScript.
2. **Web Server Tier:** HTTP servers (such as Nginx or Apache) that handle incoming HTTPS requests, manage SSL/TLS encryption certificates, and serve static media assets (images, stylesheets).
3. **Application Server Tier:** Software engines that execute core commercial business logic—such as calculating shopping cart totals, verifying stock availability, connecting to third-party payment gateways, and generating dynamic web pages.
4. **Database Tier (Back-End Storage):** Relational database management systems (SQL, PostgreSQL) and ERP databases that permanently store customer profiles, product catalogs, order records, and inventory ledgers.

## Internet Services, Cloud Computing, and Mobile Apps
Modern e-commerce infrastructure relies on scalable cloud virtualization and mobile operating systems:
- **Cloud Computing Models:**
  - *Infrastructure-as-a-Service (IaaS):* Renting virtualized raw computing servers, storage, and networking (e.g., Amazon Web Services - AWS EC2, Google Cloud).
  - *Platform-as-a-Service (PaaS):* Cloud environments providing pre-configured operating systems and database tools for rapid developer app deployment.
  - *Software-as-a-Service (SaaS):* Fully hosted cloud business applications accessed via web browsers (e.g., Shopify, Salesforce CRM, Google Workspace).

**Mobile Application Architectures:**
- **Native Apps:** Programmed specifically for a single mobile operating system (Swift for iOS; Kotlin for Android). Delivers the fastest execution speed, rich animations, and full hardware access (camera, GPS, biometrics), but requires separate codebases.
- **Mobile Web Apps (Progressive Web Apps - PWAs):** Responsive websites written in HTML5/JavaScript that run within mobile browsers, offering cross-platform compatibility with zero app-store download requirements.
- **Hybrid Apps:** Combining a native container with embedded web views (e.g., React Native, Flutter), allowing developers to maintain a single cross-platform codebase.

> **Mnemonic:** Remember the 3 primary cloud computing delivery models with **S-P-I**: **S**aaS (software applications), **P**aaS (developer platforms), and **I**aaS (raw server infrastructure).

## Beyond the Syllabus
1. **Content Delivery Networks (CDNs):** Geographically distributed proxy servers (e.g., Cloudflare, Akamai) that cache web images and video close to users, cutting website page-load latency.
2. **5G Network Slicing and Edge Computing:** Processing e-commerce data on localized cell tower servers to enable sub-millisecond augmented reality (AR) virtual try-ons.
3. **Serverless Architecture (FaaS):** Cloud execution models (AWS Lambda) where server code executes only upon event triggers (e.g., clicking "Place Order"), charging merchants purely per millisecond of compute time.
4. **API-Driven Headless Commerce:** Decoupling the frontend user interface from the backend commerce database, allowing identical product catalogs to power websites, mobile apps, smart TVs, and IoT displays.

## Quick Revision Box
- The Internet is a global network of networks operating on TCP/IP packet switching.
- Packet switching breaks messages into discrete packets that travel independent routes and reassemble at the destination.
- TCP handles packet slicing, error checking, and reassembly; IP handles logical addressing and routing.
- IPv4 uses 32-bit addresses (4.3B addresses); IPv6 uses 128-bit addresses supporting massive IoT expansion.
- DNS resolves human-readable domain names into numerical IP addresses.
- The Web is an application running on the Internet, invented by Tim Berners-Lee using HTTP, HTML, and URLs.
- Multi-tier web architecture separates Client, Web Server, Application Server, and Database tiers.
- Cloud models: IaaS (raw compute), PaaS (developer tools), SaaS (hosted applications).
- Mobile apps: Native (high performance, platform-specific), Mobile Web / PWA (browser-based), Hybrid (cross-platform).

## Exam-Style Questions
### Short questions
1. What is packet switching and how does it differ from circuit switching?
2. Distinguish between the roles of TCP and IP in the TCP/IP protocol suite.
3. What is the primary difference between IPv4 and IPv6 addressing?
4. Define the Domain Name System (DNS).
5. Name the four tiers of a multi-tier e-commerce web architecture.
6. Differentiate between a native mobile app and a mobile web app.

### 5-mark questions
1. Explain the four architectural layers of the Internet infrastructure, providing examples of protocols operating at each layer.
2. Describe the multi-tier client-server architecture of an e-commerce website, detailing the role of each tier during a checkout transaction.
3. Compare the three cloud computing service models (IaaS, PaaS, SaaS) from an e-commerce startup perspective.
4. Explain how the Domain Name System (DNS) resolves a web address when a user navigates to an online retail store.

### 10-mark questions
1. Critically examine the technological foundation of electronic commerce. Explain the mechanisms of packet switching, the TCP/IP protocol suite, and client-server architecture, and discuss how cloud computing has democratized e-commerce infrastructure for small enterprises.
2. What are mobile commerce platforms? Compare the architectural designs, development costs, performance benchmarks, and user experience of Native Mobile Apps versus Progressive Web Apps (PWAs) for a scaling e-commerce enterprise.

## Model Answers
**Model Answer 1 (Short Question):**
Distinguish between the roles of TCP and IP in the TCP/IP protocol suite.
In the foundational TCP/IP protocol suite:
1. **Transmission Control Protocol (TCP):** Operates at the Transport Layer. It is responsible for establishing a reliable connection between sender and receiver. TCP takes large application data streams and breaks them down into numbered packets at the transmitting end. At the receiving end, it verifies that all packets arrived without corruption, requests retransmission of dropped packets, and reassembles them into the original message.
2. **Internet Protocol (IP):** Operates at the Network Layer. It is responsible for logical packet addressing and routing. IP attaches sender and destination IP addresses to each packet header and routes those packets across intermediate network routers, ensuring they reach the correct destination network.

**Model Answer 2 (5-Mark Question):**
Compare the three cloud computing service models (IaaS, PaaS, SaaS) from an e-commerce startup perspective.
Cloud computing provides scalable on-demand computing resources across three service tiers:
| Cloud Model | Definition &amp; Scope | Management Responsibility | E-Commerce Startup Application |
| :--- | :--- | :--- | :--- |
| **IaaS (Infrastructure-as-a-Service)**| Renting virtual servers, raw storage, and networking hardware | Cloud provider manages hardware; startup manages OS, database, and apps | Hosting custom e-commerce applications on AWS EC2 or Google Cloud |
| **PaaS (Platform-as-a-Service)** | Renting pre-configured operating systems and application development frameworks | Provider manages hardware and OS; startup manages only application code | Deploying web APIs on Heroku or Google App Engine without server management |
| **SaaS (Software-as-a-Service)** | Complete turnkey software applications hosted and delivered over the web | Cloud provider manages entire hardware, software, security, and maintenance | Using Shopify, Salesforce CRM, or Google Workspace for monthly subscription |

For early-stage startups, **SaaS** platforms like Shopify minimize upfront technical engineering, while scaling enterprises transition to **IaaS** for complete control and custom software architecture.

**Model Answer 3 (10-Mark Question):**
Critically examine the technological foundation of electronic commerce. Explain the mechanisms of packet switching, the TCP/IP protocol suite, and client-server architecture, and discuss how cloud computing has democratized e-commerce infrastructure for small enterprises.
Electronic commerce is made possible by an intricate, layered technological infrastructure that connects billions of computing devices worldwide through open, standardized protocols.

**The Mechanism of Packet Switching:**
Traditional telecommunications relied on circuit switching, dedicating an entire physical line exclusively between two points. Packet switching revolutionizes data transport:
- Digital commercial messages (such as credit card payment requests) are decomposed into small standardized chunks called **packets** (typically 1,000 to 1,500 bytes).
- Each packet contains a payload of data alongside header metadata: sender IP, destination IP, sequence number, and error-detecting checksums.
- Packets travel independently through alternative paths across global routers, avoiding congested bottlenecks. Upon arrival, the receiving server reassembles the packets in proper numerical order. This architecture maximizes network bandwidth capacity and ensures robust resilience against individual line failures.

**The TCP/IP Communications Protocol Suite:**
TCP/IP provides the universal language of the Internet across four layered tiers:
- *Application Layer (HTTP/HTTPS):* Presents the interactive digital storefront and secures transaction forms using TLS encryption.
- *Transport Layer (TCP):* Guarantees reliable data transmission by tracking packet delivery and requesting automatic retransmissions of dropped packets.
- *Network Layer (IP):* Assigns 32-bit (IPv4) or 128-bit (IPv6) addresses and routes packets across diverse network boundaries.
- *Physical Substrate Layer:* Carries raw electrical, optical, and radio signals across undersea fiber cables, satellites, and mobile wireless networks.

**Multi-Tier Client-Server Architecture:**
Enterprise e-commerce systems separate functional duties across specialized server tiers:
1. *Client Tier:* Web browsers and mobile apps that render HTML5/CSS and capture user interactions.
2. *Web Server Tier:* Servers (Nginx/Apache) that terminate SSL encryption, handle HTTPS connections, and deliver static product images.
3. *Application Server Tier:* Executes business logic: shopping cart state management, dynamic discount calculations, and payment gateway API communications.
4. *Database Tier:* Relational databases (PostgreSQL/SQL) maintaining authoritative records of user credentials, product inventories, and financial ledger balances.

**How Cloud Computing Democratized E-Commerce:**
Historically, launching an e-commerce enterprise required hundreds of thousands of dollars in upfront capital expenditure (CapEx) to purchase physical rack servers, configure air-conditioned data centers, and hire systems engineers.
Cloud computing (IaaS, PaaS, SaaS) fundamentally changed this landscape:
- **Zero Upfront CapEx:** Startups launch digital stores using turnkey SaaS (e.g., Shopify) or on-demand cloud servers (AWS, Google Cloud) for negligible monthly operating expenses (OpEx).
- **Elastic Auto-Scaling:** During seasonal holiday shopping surges (e.g., Dashain sales), cloud servers automatically spin up virtual computing instances to handle traffic spikes, then scale down when traffic normalizes.
- **Global High Availability:** Small businesses deploy Content Delivery Networks (CDNs) and multi-region database backups, achieving 99.99% uptime and enterprise-grade cybersecurity previously accessible only to multinational corporations.

## Common Mistakes to Avoid
- Confusing the Internet (the physical network infrastructure) with the World Wide Web (an application running on the Internet).
- Believing that packet switching requires a dedicated physical line; packet switching routes independent packets across shared dynamic paths.
- Stating that IPv4 has unlimited addresses; IPv4 has 4.3 billion addresses and is exhausted, necessitating IPv6.
- Confusing client-side processing (in browser) with server-side processing (on application and database servers).
- Forgetting that DNS translates text domain names into numerical IP addresses.
