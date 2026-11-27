This unit examines the principles of data communications and telecommunication networking in enterprise environments. Students analyze the fundamental components and transmission modes of data communication systems; distinguish between guided copper/fiber and unguided wireless transmission media; evaluate network geographical scales from PAN to WAN; contrast physical and logical network topologies including bus, star, ring, mesh, and hybrid layouts; explore standardized network communication protocols across the 7-layer OSI Reference Model and the 4-layer TCP/IP suite; and classify network interconnectivity hardware including network interface cards, hubs, switches, routers, gateways, and modems.

| Term | Meaning |
| --- | --- |
| Computer Network | An interconnected collection of autonomous computing devices linked by communication channels to facilitate data exchange and hardware resource sharing. |
| Data Communication | The electronic transfer of binary digital data between two or more physical nodes via a transmission medium. |
| Bandwidth | The maximum data transfer capacity of a network transmission channel, measured in bits per second (bps, Mbps, Gbps). |
| Guided Media | Physical, bounded communication pathways that direct electromagnetic signals along a solid cable (twisted pair, coaxial, optical fiber). |
| Unguided Media | Wireless, unbounded communication channels that propagate electromagnetic waves through free space, air, or vacuum (radio, microwave, infrared). |
| Network Topology | The physical or logical geometric arrangement of nodes, links, and connecting lines within a telecommunication network. |
| Protocol | A standardized formal set of rules and formatting conventions governing data transmission, synchronization, error detection, and handshaking across a network. |
| Router | An intelligent Layer 3 network interconnectivity device that examines destination IP addresses and forwards data packets across disparate network subnets. |

## Networking Fundamentals and Data Communication Systems

A **Data Communication System** enables the electronic exchange of information between communicating endpoints. Every complete data communication model incorporates five indispensable components:
1. **Message**: The operational information or data to be transmitted (text, numerical records, audio waveforms, video frames, binary database records).
2. **Sender (Transmitter)**: The source computing node generating and transmitting the message (personal computer, workstation, mobile phone, web server).
3. **Receiver**: The destination node designated to receive the transmitted message.
4. **Transmission Medium**: The physical communication channel through which the message signal travels from sender to receiver.
5. **Protocol**: The mutually agreed-upon grammatical rule set governing the transmission format, timing, error control, and packet acknowledgment.

**Data Transmission Directions (Modes)**
- **Simplex Mode**: Unidirectional communication where data flows in strictly one direction; the transmitter can only send, and the receiver can only listen (e.g., traditional television broadcasting, keyboard-to-CPU signaling).
- **Half-Duplex Mode**: Bi-directional communication where both nodes can transmit and receive, but only one party can transmit at any single instant in time (e.g., walkie-talkie transceivers).
- **Full-Duplex Mode**: Simultaneous bi-directional communication where both connected nodes can transmit and receive data concurrently (e.g., modern switched Ethernet, mobile cellular telephone networks).

**Classification of Networks by Geographic Scope**
- **Personal Area Network (PAN)**: Short-range network centered around an individual workspace, typically within $10\text{ meters}$, utilizing Bluetooth or ultra-wideband (connecting laptops, wireless earphones, smartwatches).
- **Local Area Network (LAN)**: Privately owned high-speed network spanning a single room, office floor, commercial building, or academic campus (up to a few kilometers), operating at $1\text{ to }10\text{ Gbps}$ over Ethernet and Wi-Fi.
- **Metropolitan Area Network (MAN)**: High-speed municipal network interconnecting multiple corporate branches or government offices across an entire city or metropolitan valley (e.g., Kathmandu Valley optical ring networks).
- **Wide Area Network (WAN)**: Broad telecommunications network spanning large geographic distances across districts, nations, or continents, interconnected by leased fiber-optic trunklines, undersea cables, and orbital satellites; the global Internet represents the largest public WAN.

## Guided and Unguided Transmission Media

Transmission media represent the physical pathways that carry electromagnetic information signals between network nodes:

**1. Guided (Wired / Bounded) Transmission Media**
- **Twisted-Pair Cable**: Comprises pairs of insulated copper wires twisted helically around each other. Twisting significantly reduces electromagnetic interference (EMI) and crosstalk from adjacent pairs.
  - *Unshielded Twisted Pair (UTP)*: Cost-effective, flexible cable utilized universally in corporate office LANs (Category 5e, Category 6, Category 6A), terminating in modular RJ-45 plastic connectors. Bandwidth reaches $1\text{ to }10\text{ Gbps}$ over distances up to $100\text{ meters}$.
  - *Shielded Twisted Pair (STP)*: Incorporates braided metal foil shielding around wire pairs to provide heavy noise immunity in high-interference industrial manufacturing environments.
- **Coaxial Cable**: Features a central solid copper core surrounded by dielectric plastic insulation, a braided metallic shield, and a protective outer jacket.
  - *Applications*: Traditional cable television networks, broadband cable internet, and closed-circuit security camera (CCTV) cabling.
- **Optical Fiber Cable**: Transmits digital data as high-speed pulses of light generated by laser diodes or LEDs through ultra-pure microscopic strands of glass or silica plastic.
  - *Operating Principle*: Operates on the optical phenomenon of **Total Internal Reflection** at the boundary between the inner high-refractive-index glass core and the surrounding lower-refractive-index cladding.
  - *Advantages*: Immense bandwidth capacity ($100\text{ Gbps}$ to multiple terabits per second per strand); negligible signal attenuation allowing transmission over dozens of kilometers without signal amplification; complete electrical immunity to electromagnetic noise and lightning strikes; highly secure against physical wiretapping.

**2. Unguided (Wireless / Unbounded) Transmission Media**
- **Radio Waves**: Omnidirectional electromagnetic waves ($3\text{ kHz}$ to $1\text{ GHz}$) capable of penetrating physical walls and obstacles; utilized for commercial AM/FM radio broadcasting, cellular telephone communications, and Wi-Fi local networking (IEEE 802.11 standards).
- **Microwaves**: High-frequency directional signals ($1\text{ GHz}$ to $300\text{ GHz}$) that travel in strictly line-of-sight trajectories:
  - *Terrestrial Microwave*: Tower-mounted parabolic dish antennas spaced $30\text{ to }50\text{ km}$ apart across mountain ridges, widely utilized for telecommunication backhauls across Nepal's rugged terrain.
  - *Satellite Microwave*: Geostationary orbital satellites positioned approximately $35,786\text{ km}$ above the equator relay microwave signals between widely dispersed ground earth stations, providing global broadband and GPS positioning.
- **Infrared Waves**: Extremely high-frequency signals ($300\text{ GHz}$ to $400\text{ THz}$) that cannot penetrate physical walls, providing secure short-range line-of-sight communication (consumer television remote controls, optical wireless mice).

| Medium | Physical Mechanism | Bandwidth Throughput | Maximum Typical Segment Distance | Electromagnetic Interference (EMI) Susceptibility | Cost per Meter |
| --- | --- | --- | --- | --- | --- |
| **UTP Copper (Cat 6)** | Copper electrical pulses. | Up to $10\text{ Gbps}$ | $100\text{ meters}$ | Moderate (attenuated by twisting). | Low |
| **Coaxial Cable** | Copper electrical signals. | Up to $1\text{ Gbps}$ | $500\text{ meters}$ | Low (metallic outer braid shield). | Moderate |
| **Optical Fiber** | Laser light pulses in glass. | Multi-terabits/sec | Dozens to hundreds of kilometers. | Zero (immune to electromagnetic noise). | High |
| **Terrestrial Microwave** | Line-of-sight wireless beam. | Hundreds of Mbps to Gbps | $30 - 50\text{ km}$ (tower-to-tower). | Vulnerable to heavy rainfall / fog. | Moderate-High (tower setup). |
| **Satellite Wireless** | Orbital microwave relay. | Multi-Gbps transponders | Planetary coverage (latency $\approx 500\text{ ms}$). | Vulnerable to solar flares / storms. | Very High capital infrastructure. |

## Network Topologies and Physical Configurations

A network topology defines the geometric structure and interconnection layout of nodes and communication links:

**1. Bus Topology**
All network nodes attach to a single continuous central coaxial cable called the **backbone**.
- Both physical cable ends require resistive **terminators** (typically $50\text{ ohms}$) to absorb electrical signals and prevent destructive signal bounce reflections.
- *Advantage*: Minimal cabling required; economical and simple to install for small temporary offices.
- *Disadvantage*: A single break in the central backbone cable halts the entire network; packet collisions increase rapidly as additional nodes are connected.

**2. Star Topology**
Every network node connects via a dedicated point-to-point cable directly to a central networking device (a multiport network switch or hub).
- *Advantage*: Highly fault-tolerant; failure of any individual workstation cable isolates only that single node without affecting other users; simple to troubleshoot, expand, and manage.
- *Disadvantage*: High initial cabling consumption; total network failure occurs if the central switch hardware fails.
- *Current Status*: The dominant physical topology deployed in virtually all modern corporate LANs.

**3. Ring Topology**
Each computing node connects to exactly two adjacent neighbors, forming an unbroken closed continuous circular loop.
- Data packets travel unidirectionally from node to node around the ring, with each station acting as a repeater to regenerate weak signals. Token Ring architectures circulate a special 3-byte token; a workstation can transmit only when it captures the free token.
- *Advantage*: Deterministic, collision-free data transmission even under heavy network traffic loads.
- *Disadvantage*: Unidirectional ring failure: a single broken cable or severed node disconnects the entire network unless expensive dual counter-rotating fiber rings (such as FDDI) are deployed.

**4. Mesh Topology**
Every network node connects to other nodes through dedicated point-to-point links.
- In a **Full Mesh**, every single node has a direct physical link to every other node in the network. For a network of $n$ nodes, the number of physical links required is:
$$\text{Number of Links} = \frac{n(n - 1)}{2}$$
- *Advantage*: Maximum fault tolerance, absolute redundancy, and dedicated throughput with zero traffic contention.
- *Disadvantage*: Exponentially expensive cabling costs and excessive network interface ports; impractical for large office LANs.
- *Application*: Telecommunication WAN backbones, military defense networks, and critical internet core routing nodes.

**5. Tree / Hierarchical Topology**
A scalable topology where multiple star-configured branch switches connect hierarchically to a central root backbone switch, reflecting corporate organizational hierarchies.

**6. Hybrid Topology**
The combination of two or more distinct topological architectures within the same enterprise (e.g., star-wired bus or star-ring), combining the modularity of star networks with the broad reach of backbone infrastructure.

## Communication Protocols and the OSI/TCP-IP Models

A communication protocol provides the standardized syntactical and semantic rules enabling diverse computer systems from different manufacturers to interoperate seamlessly.

**The OSI 7-Layer Reference Model (ISO/IEC 7498)**
Formulated by the International Organization for Standardization (ISO), the Open Systems Interconnection (OSI) model decomposes telecommunications into seven distinct modular layers:

```
[ Layer 7: Application Layer ]  - User network interfaces (HTTP, DNS, SMTP, FTP)
[ Layer 6: Presentation Layer ] - Data formatting, ASCII/Unicode, encryption, compression
[ Layer 5: Session Layer ]      - Dialogue control, session establishment, synchronization
[ Layer 4: Transport Layer ]    - End-to-end segmentation, flow control, reliability (TCP, UDP)
[ Layer 3: Network Layer ]      - Logical addressing, routing across subnets (IP, ICMP)
[ Layer 2: Data Link Layer ]    - Framing, physical MAC addressing, error detection (Ethernet)
[ Layer 1: Physical Layer ]     - Raw bitstream transmission, voltages, cables, radio signals
```

**The TCP/IP 4-Layer Protocol Suite**
While the OSI model provides a conceptual architectural framework, the **TCP/IP model** serves as the practical, operational protocol foundation of the global Internet:

| TCP/IP Layer | Corresponding OSI Layers | Primary Protocols | Key Functional Responsibilities |
| --- | --- | --- | --- |
| **Application Layer** | Application, Presentation, Session (Layers 5, 6, 7) | HTTP, HTTPS, FTP, SMTP, DNS, DHCP, SSH. | Delivers network services directly to end-user software applications; handles encryption and formatting. |
| **Transport Layer** | Transport (Layer 4) | TCP (Transmission Control Protocol), UDP (User Datagram Protocol). | Provides process-to-process communication via port numbers; TCP delivers reliable, ordered, byte-stream delivery; UDP provides lightweight, connectionless delivery. |
| **Internet Layer** | Network (Layer 3) | IPv4, IPv6, ICMP, ARP. | Handles logical packet addressing and routes IP datagrams across interconnected heterogeneous networks. |
| **Network Access (Link) Layer** | Data Link, Physical (Layers 1, 2) | Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), PPP. | Manages physical frame delivery over specific transmission media using 48-bit MAC hardware addresses. |

## Network Hardware and Interconnectivity Devices

Interconnectivity hardware links physical transmission media and routes data across disparate network segments:

**1. Network Interface Card (NIC)**
A physical circuit board or embedded chip installed in every networked device providing the hardware interface to the network medium.
- Every NIC is assigned a permanent, globally unique **Media Access Control (MAC) Address** burned into its read-only memory during manufacturing (e.g., `00:1A:2B:3C:4D:5E`, a 48-bit hexadecimal identifier operating at Layer 2).

**2. Network Hub (Layer 1 - Physical)**
A legacy multiport hardware device that connects multiple copper Ethernet lines:
- Operates as a passive electrical signal repeater. When a data packet arrives at one port, the hub broadcasts it blindly out to **all other ports**, generating heavy network collision domains and security vulnerabilities.

**3. Network Switch (Layer 2 - Data Link)**
An intelligent multiport networking device that replaces hubs in modern local area networks:
- Maintains an internal **MAC Address Table**. The switch inspects the destination MAC address of incoming data frames and forwards the frame **only to the specific physical port** attached to the intended recipient, eliminating packet collisions and optimizing bandwidth.

**4. Router (Layer 3 - Network)**
An intelligent computing appliance connecting two or more independent subnets or heterogeneous networks (such as connecting a corporate private LAN to the public Internet):
- Examines destination **IP Addresses** (Layer 3 logical addresses).
- Utilizes dynamic routing tables and algorithms (OSPF, BGP) to determine the mathematically optimal, least-cost transmission path across the internetwork.

**5. Gateway (All Layers / Layer 7)**
A sophisticated network translation device or software proxy that connects two networks operating on fundamentally dissimilar communication protocol architectures, performing protocol and data format conversions.

**6. Modem (Modulator-Demodulator)**
Converts digital binary signals from a computer into analog high-frequency carrier waveforms for transmission over analog copper telephone or coaxial cable lines (modulation), and reverses the process at the receiving end (demodulation).

## Quick revision

- Data communication requires five components: Message, Sender, Receiver, Transmission Medium, and Protocol.
- Transmission modes include Simplex (one-way), Half-Duplex (alternate two-way), and Full-Duplex (simultaneous two-way).
- Networks are classified geographically into PAN (workspace), LAN (building), MAN (city), and WAN (global internet).
- Guided media include UTP copper (office LANs), Coaxial (cable broadband), and Optical Fiber (total internal reflection of light pulses).
- Unguided media include Radio waves (omnidirectional), Terrestrial/Satellite Microwaves (line-of-sight), and Infrared (short-range).
- Network topologies: Bus (central backbone with terminators), Star (central switch, dominant LAN standard), Ring (closed loop), and Mesh (maximum redundancy, $n(n-1)/2$ links).
- The OSI model defines 7 conceptual layers; the TCP/IP model defines 4 operational layers (Application, Transport, Internet, Network Access).
- Network Interface Cards (NICs) possess unique physical 48-bit MAC addresses.
- Switches forward frames intelligently based on Layer 2 MAC addresses; Routers route packets across subnets based on Layer 3 IP addresses.

## Answer-writing outlines

- **10-Mark Question: Describe the OSI 7-Layer Model and Compare It with the 4-Layer TCP/IP Protocol Suite, Detailing Key Protocols at Each Layer**
  - **Introduction**: Define layered network architectures and state the purpose of standardized protocol stacks (interoperability).
  - **The 7 Layers of the OSI Model**:
    - *Physical & Data Link*: Bit transmission, MAC addressing, framing, error detection.
    - *Network*: IP addressing, packet routing across subnets.
    - *Transport*: End-to-end reliability (TCP flow control, acknowledgments) and UDP.
    - *Session, Presentation, Application*: Dialog management, encryption/formatting, user applications.
  - **Comparison with TCP/IP**:
    - Show layer mapping (OSI 5,6,7 $\to$ TCP/IP Application; OSI 1,2 $\to$ Network Access).
    - Contrast theoretical reference (OSI) vs. implementation standard (TCP/IP).
  - **Summary Table**: Side-by-side table listing layer names, layer functions, and associated protocol examples (HTTP, TCP, IP, Ethernet).
  - **Conclusion**: Explain why TCP/IP emerged as the de facto operational standard of the global Internet.

- **5-Mark Question: Distinguish Between a Network Hub, a Network Switch, and a Router with Regard to OSI Operating Layer and Data Forwarding**
  - **Hub**: Layer 1 (Physical); dumb broadcast repeater; sends incoming signals to all ports; high collisions.
  - **Switch**: Layer 2 (Data Link); inspects MAC addresses; forwards frames selectively to the destination port; dedicated bandwidth.
  - **Router**: Layer 3 (Network); inspects IP addresses; routes packets across different subnets and WANs; determines optimal paths.

## Practice questions

1. State and describe the five essential components of a data communication system.
2. Differentiate between Guided and Unguided transmission media. Explain why optical fiber cables have largely replaced copper coaxial lines in long-distance telecommunications.
3. Compare the physical Star topology with the physical Bus topology. Why is the Star topology the universal standard for modern commercial enterprise LANs?
4. What is the fundamental difference between a MAC address and an IP address? Which networking devices operate on MAC addresses, and which operate on IP addresses?
5. How does Transmission Control Protocol (TCP) differ from User Datagram Protocol (UDP)? Under what business circumstances would an enterprise application utilize UDP over TCP?
