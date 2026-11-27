This unit explores the architecture, operational protocols, and commercial services of the global Internet. Students examine the hierarchical physical infrastructure of Internet Service Providers and backbone routing; analyze Domain Name System distributed resolution; evaluate application-layer protocols including HTTP/HTTPS, SMTP, IMAP, POP3, and FTP; distinguish between the underlying Internet infrastructure and the World Wide Web; investigate electronic commerce frameworks and online payment gateways; contrast client-side static web authoring with database-driven dynamic server-side web applications; and evaluate secure enterprise Intranet and Extranet architectures.

| Term | Meaning |
| --- | --- |
| The Internet | A globally connected network of computers and private networks communicating over standardized TCP/IP protocol suites. |
| World Wide Web (WWW) | An information space of interlinked hypertext documents and multimedia resources accessible via the Internet through Uniform Resource Locators (URLs). |
| Domain Name System (DNS) | A hierarchical, distributed database system that translates human-memorable domain names into machine-routable numerical IP addresses. |
| Hypertext Transfer Protocol (HTTP) | The foundational stateless application protocol used for fetching hypertext documents, images, and API data across the web. |
| Uniform Resource Locator (URL) | A standardized string address specifying the network location of a web resource and the protocol used to access it. |
| Electronic Commerce (E-Commerce) | The buying and selling of commercial goods, services, and digital products over electronic computer networks. |
| Static Web Page | A web document with fixed HTML content stored on a web server that displays identically to every visitor. |
| Dynamic Web Page | An interactive web page whose content is generated on-demand by a server-side script in response to user inputs or database queries. |
| Intranet | A restricted, private enterprise network accessible exclusively by authorized internal employees to share corporate information. |
| Extranet | A controlled, private network extension permitting authenticated external stakeholders (suppliers, vendors, trusted partners) to access specific enterprise applications. |

## Internet Architecture and Global Infrastructure

The **Internet** is a decentralized, packet-switched global internetwork connecting millions of academic, commercial, government, and military computing networks:

**1. Historical Evolution**
The Internet originated in 1969 as **ARPANET (Advanced Research Projects Agency Network)**, sponsored by the United States Department of Defense, to design a fault-tolerant military communications network capable of surviving partial node failures through distributed packet switching. The formal adoption of the TCP/IP protocol suite on January 1, 1983, established the modern technical foundation of the Internet.

**2. The Hierarchical ISP Structure**
The global physical routing infrastructure of the Internet is arranged into three tiers of Internet Service Providers (ISPs):
- **Tier 1 ISPs (Global Backbone Providers)**: International telecommunication conglomerates (AT&T, Lumen, Tata Communications, Telia) that own transcontinental fiber-optic backbones and undersea submarine cables. Tier 1 providers peer with each other without paying transit fees.
- **Tier 2 ISPs (National / Regional Providers)**: Large telecommunication operators that purchase transit capacity from Tier 1 providers and maintain regional routing networks (such as Nepal Telecom and major national private ISPs in Nepal). They interconnect at local **Internet Exchange Points (IXPs)** to exchange domestic traffic locally without routing packets internationally.
- **Tier 3 ISPs (Local Access Providers)**: Retail consumer and commercial broadband providers that deliver last-mile internet connectivity to homes and offices via fiber-to-the-home (FTTH), cable, or mobile 4G/5G cellular data.

## Domain Name System Resolution and Name Servers

Computers routing packets across the Internet locate servers exclusively via numerical binary or decimal IP addresses (e.g., IPv4 `192.0.2.1` or IPv6 `2001:db8::1`). Because humans struggle to memorize strings of numbers, the **Domain Name System (DNS)** serves as the distributed "phonebook of the Internet", mapping alphanumeric domain names (e.g., `www.tu.edu.np`) to numerical IP addresses.

**The Hierarchical DNS Tree Structure**
1. **Root Name Servers**: Form the apex of the DNS hierarchy (managed across 13 root server IP clusters designated A through M). They direct queries to Top-Level Domain (TLD) servers.
2. **Top-Level Domain (TLD) Servers**: Manage registry records for specific domain extensions:
   - *Generic TLDs (gTLDs)*: `.com` (commercial), `.org` (non-profit), `.edu` (education), `.net` (networking).
   - *Country Code TLDs (ccTLDs)*: `.np` (Nepal), `.uk` (United Kingdom), `.in` (India).
3. **Authoritative Name Servers**: The final naming authority hosting the definitive DNS records (A, AAAA, MX, CNAME) configured by the domain owner.

**The Recursive DNS Resolution Process**
When an office worker types a domain name into a browser:
1. The workstation checks its local browser and operating system DNS resolver cache.
2. If missing, the request queries the local ISP **Recursive DNS Resolver**.
3. The recursive resolver queries a **Root Server**, which returns the IP of the appropriate TLD server (`.np`).
4. The resolver queries the **TLD Server**, which returns the authoritative name server for the requested organization.
5. The resolver queries the **Authoritative Name Server**, which returns the exact destination IP address (A record).
6. The resolver caches the IP address according to its Time-to-Live (TTL) value and returns it to the client browser to initiate connection.

## Hypertext Transfer Protocol and Secure Web Transfer

**HTTP (Hypertext Transfer Protocol)** is the primary application-layer protocol powering information retrieval across the World Wide Web.

**Core Technical Characteristics of HTTP**
- **Client-Server Architecture**: Web browsers (clients) initiate TCP connections to port 80 and send standardized HTTP requests; web servers process the request and reply with HTTP responses.
- **Stateless Protocol**: Pure HTTP maintains zero memory across successive interactions; each request is handled as a completely independent transaction. To track user authentication and e-commerce shopping carts across sessions, modern websites employ HTTP cookies, session tokens, and local web storage.
- **HTTP Request Methods**:
  - `GET`: Requests data retrieval from a specified resource without altering server state.
  - `POST`: Submits user data (login credentials, web form fields) to the server to create or process records.
  - `PUT`: Updates an entire existing resource record.
  - `DELETE`: Removes a specified resource record.

**HTTPS (HTTP Secure) and SSL/TLS Encryption**
Standard HTTP transmits web pages, user credentials, and credit card numbers in clear, unencrypted plaintext, leaving traffic vulnerable to packet sniffing and man-in-the-middle attacks.
- **HTTPS** runs HTTP over an encrypted **Transport Layer Security (TLS)** cryptographic wrapper, traditionally over port 443.
- *TLS Handshake*: Authenticates the server's identity using a digital public-key certificate issued by a trusted Certificate Authority (CA) and negotiates an ephemeral symmetric session key (AES-256) to encrypt all transmitted data end-to-end.

## Electronic Mail Protocols and Client-Server Services

Electronic mail (email) is a distributed store-and-forward telecommunication service for exchanging digital messages, documents, and media attachments over computer networks:

**1. Simple Mail Transfer Protocol (SMTP)**
The universal protocol utilized to **transmit and relay outgoing email messages** between email clients and mail transfer agents (MTAs) across the Internet:
- Operates as a push protocol over TCP port 25, 587 (authenticated submission), or 465 (SMTPS).
- Handles message dispatch from sender to sender's mail server, and intermediate routing across mail servers to the destination recipient's mail server.

**2. Post Office Protocol version 3 (POP3)**
A legacy message-retrieval protocol operating over TCP port 110 (or 995 with SSL):
- Downloads incoming messages from the mail server to the local client computer and **deletes them from the server** by default.
- *Limitation*: Fails in multi-device modern workflows where users need to access synchronized inboxes across laptops, mobile phones, and tablets.

**3. Internet Message Access Protocol (IMAP4)**
The modern standard email retrieval protocol operating over TCP port 143 (or 993 with SSL):
- Keeps all email messages, drafts, and folder directories stored centrally on the mail server.
- Webmail and mobile email clients synchronize folder states in real time; marking an email as read or deleting a message on a smartphone immediately reflects on the office desktop workstation.

| Protocol | Primary Function | Direction | Default Port | Storage Location | Multi-Device Synchronization |
| --- | --- | --- | --- | --- | --- |
| **SMTP** | Outgoing email transmission and server-to-server relay. | Push (Client to Server / Server to Server). | 25 / 587 | Transient transit queue. | N/A (Transmission only). |
| **POP3** | Incoming email retrieval and local download. | Pull (Server to Client). | 110 / 995 (SSL) | Local hard drive (deleted from server). | No; causes mailbox fragmentation across devices. |
| **IMAP4** | Interactive incoming email synchronization. | Pull / Bi-directional sync. | 143 / 993 (SSL) | Permanent central server storage. | Yes; full real-time folder synchronization. |

## File Transfer Protocol and Remote Data Exchange

**File Transfer Protocol (FTP)** is an application-layer protocol engineered to upload, download, and manage bulk files between a client computer and a remote network server.

**Dual-Connection Architecture of FTP**
Unlike most protocols that utilize a single connection, FTP establishes two separate TCP connections simultaneously:
1. **Control Connection (TCP Port 21)**: Remains open throughout the session to transmit administrative user commands (`USER`, `PASS`, `LIST`, `RETR`, `STOR`) and return numeric server status codes.
2. **Data Connection (TCP Port 20 or dynamic ephemeral ports)**: Opened on-demand exclusively to stream binary file data bytes during transfers, and closed immediately upon completion.

**FTP Modes and Security Enhancements**
- *Active Mode*: The client initiates the control connection, but the server initiates the data connection back to a client-specified port. Often blocked by corporate client firewalls.
- *Passive Mode (PASV)*: The client initiates both the control and data connections, resolving firewall traversal problems.
- *Security Vulnerability*: Plain FTP transmits authentication passwords and file contents unencrypted over the wire.
- *Secure Alternatives*:
  - **FTPS (FTP Secure)**: FTP encapsulated within SSL/TLS encryption.
  - **SFTP (SSH File Transfer Protocol)**: An entirely distinct file transfer subsystem operating over a single encrypted Secure Shell (SSH) connection on TCP port 22.

## The World Wide Web and Web Browsing

Although frequently used interchangeably in colloquial conversation, the **Internet** and the **World Wide Web (WWW)** represent fundamentally distinct technological layers:
- The **Internet** is the global physical and logical networking infrastructure (cables, routers, switches, IP addresses) that connects millions of computers.
- The **World Wide Web** is an application-layer information retrieval service operating on top of the Internet infrastructure, invented by Sir Tim Berners-Lee at CERN in 1989.

**Core Architectural Pillars of the World Wide Web**
1. **Uniform Resource Locator (URL)**: A global addressing format identifying resources on the web (e.g., `https://www.example.com:443/products/index.html?category=electronics#specs`):
   - *Protocol/Scheme*: `https://`
   - *Host / Domain Name*: `www.example.com`
   - *Port Number*: `:443` (often omitted for standard ports)
   - *Resource Path*: `/products/index.html`
   - *Query Parameters*: `?category=electronics`
   - *Fragment Identifier*: `#specs`
2. **Hypertext Markup Language (HTML)**: The universal declarative document formatting language structuring web pages through semantic tags.
3. **Web Browsers (User Agents)**: Client software applications (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge) that fetch HTML, CSS stylesheets, and JavaScript files from web servers, parse the code, construct the Document Object Model (DOM), and render interactive graphical pages.

## Electronic Commerce Frameworks and Transaction Models

**Electronic Commerce (E-Commerce)** refers to commercial financial transactions conducted electronically over telecommunication networks.

**Primary Business Models of E-Commerce**
- **Business-to-Consumer (B2C)**: Commercial retailers selling finished consumer goods and services directly to individual end consumers (e.g., Daraz, Amazon, retail online apparel stores).
- **Business-to-Business (B2B)**: Wholesale commercial transactions between corporations, manufacturers, distributors, and bulk raw material suppliers. B2B represents the largest segment of e-commerce by financial transaction volume.
- **Consumer-to-Consumer (C2C)**: Digital marketplaces that facilitate transactions between individual private citizens (e.g., Hamrobazar in Nepal, eBay). The platform typically earns revenue via escrow fees or listing advertising.
- **Consumer-to-Business (C2B)**: Individuals offering freelance professional services, digital media assets, or personal products to corporate buyers (freelance programming portals, stock photography platforms).
- **Business-to-Government (B2G)**: Enterprises supplying commercial software, infrastructure, and consulting to public governmental departments through digital procurement portals.

**Digital Payment Gateways and Infrastructure in Nepal**
Electronic commerce requires secure digital settlement infrastructure. Modern payment systems in Nepal include:
- Digital mobile wallets (eSewa, Khalti, IME Pay) enabling instant micro-transactions via QR codes.
- Automated Clearing Houses and interbank retail payment systems (ConnectIPS, national payment switches) linking bank checking accounts directly to e-commerce checkout portals.
- International credit/debit card processing gateways utilizing 3D-Secure two-factor SMS OTP authentication.

## Static Web Pages and Client-Side Scripting

A **Static Web Page** is a pre-built web document stored as a physical file on a web server filesystem:
- When a client browser requests a static page, the web server (Apache, Nginx) reads the file directly from secondary storage and sends it across the network without executing any computational processing on the server.
- Every visitor requesting the page receives the exact same pre-rendered HTML, CSS, and media assets.

**Client-Side Scripting**
To introduce interactive functionality without querying the web server repeatedly, browsers execute code directly on the user's computer:
- **HTML (Hypertext Markup Language)**: Defines structural semantics (headings, paragraphs, tables, forms).
- **CSS (Cascading Style Sheets)**: Governs visual presentation, responsive layout grids, fonts, and responsive media queries.
- **JavaScript**: A client-side programming language that executes inside the browser's JavaScript engine (V8, SpiderMonkey) to validate form fields prior to submission, animate UI components, and handle user click events without reloading the full page.
- *Advantages of Static Pages*: Extremely rapid loading speeds, minimal web server CPU overhead, low financial hosting costs, and high security (zero server-side database to exploit via SQL injection).
- *Disadvantages*: Inability to display personalized user data, real-time product inventories, or dynamic search results.

## Dynamic Web Pages and Server-Side Applications

A **Dynamic Web Page** does not exist as a pre-written static file on the server. Instead, the page is programmatically synthesized on-the-fly in response to specific user requests:
- When a user enters search terms or logs into an account, a server-side web application program (written in Python, PHP, Node.js, Java, or C#) executes on the web server.
- The script connects to an enterprise database (MySQL, PostgreSQL, MongoDB), queries the requested records, injects the dynamic data into HTML presentation templates, and returns the assembled HTML document back to the client browser.

| Dimension | Static Web Page | Dynamic Web Page |
| --- | --- | --- |
| Page Generation | Pre-written; stored permanently as static files on the server. | Assembled dynamically on-the-fly by server-side scripts for each request. |
| Server Processing | Low; web server merely reads file from disk and streams bytes. | High; executes server application code and queries relational databases. |
| User Personalization | Identical content displayed to every visiting user. | Highly customized based on user profile, session state, and search filters. |
| Database Integration | Zero direct interaction with server databases. | Continuous querying and updating of backend database records. |
| Implementation Stack | HTML, CSS, client-side JavaScript. | Server-side languages (PHP, Python, Java, Node.js) + SQL/NoSQL databases. |
| Business Applications | Corporate brochure sites, terms of service, documentation. | Core banking portals, e-commerce stores, social media feeds, ERPs. |

## Intranet and Extranet Enterprise Deployments

Organizations utilize specialized network architectures to compartmentalize operational data according to user authorization:

**1. Intranet**
A restricted, private computer network that utilizes standard Internet protocols (TCP/IP, HTTP, SMTP) but is accessible **exclusively by authorized internal corporate personnel**:
- *Security Perimeter*: Shielded behind internal corporate firewalls, proxy servers, and private enterprise IP subnets. External public Internet traffic cannot penetrate the intranet.
- *Enterprise Applications*: Internal corporate policy handbooks, employee leave application portals, proprietary knowledge management wikis, and departmental telephone directories.

**2. Extranet**
A secure, controlled private network extension that grants authenticated **external business partners, trusted suppliers, logistics vendors, and enterprise clients** access to specific internal operational systems:
- *Access Mechanism*: External partners connect across the public Internet via encrypted **Virtual Private Networks (VPNs)**, requiring multi-factor authentication and strict role-based access control.
- *Enterprise Applications*: Supply chain inventory procurement portals, joint manufacturing design repositories, and wholesale distributor ordering systems.

**3. The Three Concentric Network Zones**
- **Internet**: Public, open to the entire global population; zero authentication required for public pages.
- **Extranet**: Semi-private, collaborative zone restricted to authenticated external commercial partners.
- **Intranet**: Strictly private, highly restricted internal zone exclusive to enterprise employees.

## Quick revision

- The Internet originated as the US military ARPANET in 1969; TCP/IP was formally adopted as its foundation in 1983.
- The global Internet is structured across Tier 1 (global backbone), Tier 2 (regional/national), and Tier 3 (last-mile retail access) ISPs.
- The Domain Name System (DNS) translates alphanumeric domain names into numerical IP addresses through a distributed hierarchical tree.
- HTTP is a stateless client-server protocol operating on port 80; HTTPS wraps HTTP within TLS encryption on port 443.
- SMTP sends and relays outgoing email; POP3 downloads and deletes email locally; IMAP synchronizes central server mailboxes across multiple devices.
- FTP establishes two simultaneous connections: Control (port 21) and Data (port 20); SFTP replaces FTP with SSH encryption.
- The Internet is physical network infrastructure; the World Wide Web is an application-layer information retrieval system of interlinked hypertext documents.
- Major e-commerce models include B2C (retail), B2B (wholesale), C2C (peer marketplaces), and C2B (freelance).
- Static web pages serve pre-rendered fixed files; dynamic pages are synthesized on-demand by server scripts querying backend databases.
- An Intranet is accessible exclusively to internal employees; an Extranet provides secure VPN access to external business partners; the Internet is open to the public.

## Answer-writing outlines

- **10-Mark Question: Describe the Technical Architecture of the World Wide Web, Contrasting Static and Dynamic Web Pages and Explaining the Client-Server Web Request Cycle**
  - **Introduction**: Distinguish the World Wide Web (information service) from the underlying Internet (networking infrastructure); reference Tim Berners-Lee.
  - **The Three Core WWW Standards**: URL addressing, HTML document structure, HTTP/HTTPS communication protocol.
  - **The Client-Server Request Cycle**:
    - User types URL; DNS resolution converts hostname to IP.
    - Browser establishes TCP/TLS connection to web server port 443.
    - Browser sends HTTP `GET` request.
    - Server processes request (static file retrieval or dynamic database execution) and returns HTTP 200 response with HTML/CSS.
    - Browser parses DOM, executes client JavaScript, and renders visual screen.
  - **Static Versus Dynamic Web Pages**:
    - Comprehensive comparison table (page generation, database integration, server load, customization).
  - **Conclusion**: Explain how dynamic web pages power modern e-commerce and interactive cloud applications.

- **5-Mark Question: Differentiate Between an Intranet, an Extranet, and the Public Internet with Regard to Accessibility, Security, and Commercial Applications**
  - **Intranet**: Internal corporate staff only; behind corporate firewalls; employee HR portals, internal company memos.
  - **Extranet**: Authenticated external partners, suppliers, distributors; secured via encrypted VPN tunnels; supply chain replenishment, joint project CAD files.
  - **Internet**: Global public population; unrestricted public access; public e-commerce shopping portals, corporate marketing sites.

## Practice questions

1. Trace the technological evolution of the Internet from its origins as ARPANET to modern commercial deployment.
2. Step-by-step, explain what occurs when a user types a web address like `www.example.com` into a browser, detailing DNS resolution and HTTP request generation.
3. Compare the three primary email protocols: SMTP, POP3, and IMAP4. Why is IMAP4 necessary for modern multi-device corporate communication?
4. Differentiate between B2B and B2C electronic commerce models. Why does B2B e-commerce exceed B2C in total financial transaction value?
5. What are the security vulnerabilities associated with plain File Transfer Protocol (FTP)? How do FTPS and SFTP resolve these vulnerabilities?
