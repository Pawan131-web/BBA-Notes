This unit introduces the foundational concepts of a computer system, including its definition, core functional architecture, defining characteristics, and historical evolution across generations. It also classifies computers by operating principle, processing capacity, and form factor so business students can match the right computing device to organizational needs.

## Definition of Computer with Architecture and its Features

A **computer** is an electronic, programmable data-processing machine that accepts raw data and instructions as input, processes them according to stored programs, stores data and intermediate results, and produces meaningful information as output. The word "computer" comes from the Latin word *computare*, meaning to calculate, though modern computers handle text, audio, video, financial transactions, and complex analytics far beyond arithmetic.

### Basic Computer Architecture (Von Neumann Architecture)

Modern general-purpose computers are built on the **stored-program concept** proposed by mathematician John von Neumann in the mid-1940s. Under this architecture, both program instructions and data reside in the same main memory, and the system operates through the **Input-Process-Output-Storage (IPOS)** cycle. Rather than relying on a visual diagram, the architecture can be understood through five interconnected functional units and how data and control signals move among them:

| Functional Unit | Core Role | Flow of Data and Control |
| :--- | :--- | :--- |
| **Input Unit** | Accepts raw data and instructions from external users or sensors and converts them into binary form (0s and 1s). | Sends binary data to primary memory under the direction of the Control Unit. |
| **Memory Unit (Primary Storage)** | Temporarily holds input data, active program instructions, intermediate calculations, and output ready for display. | Exchanges data and instructions bidirectionally with the CPU and passes final results to the Output Unit. |
| **Control Unit (CU)** | Acts as the nervous system of the computer; fetches instructions from memory, decodes them, and coordinates all other units. | Sends timing and control signals to the Input Unit, ALU, Memory Unit, and Output Unit. |
| **Arithmetic and Logic Unit (ALU)** | Performs all arithmetic operations (addition, subtraction, multiplication, division) and logical comparisons (greater than, less than, equal to). | Receives operands from memory or registers, computes results, and returns them to registers or memory. |
| **Output Unit** | Converts processed binary results back into human-readable form (text, tables, charts, audio, printed reports). | Receives processed data from primary memory and delivers it to monitors, printers, or speakers. |

In addition to these five units, **secondary storage** (such as hard disks or solid-state drives) connects to the system to retain programs and files permanently when power is switched off. The CU and ALU together form the **Central Processing Unit (CPU)**, which is the brain of the computer.

### Key Features (Characteristics) of a Computer

Computers have become indispensable in Nepali banks, corporate offices, universities, and retail businesses because of the following core characteristics:

- **Speed:** Computers execute millions to billions of instructions per second. Speed is measured in milliseconds (10^-3 s), microseconds (10^-6 s), nanoseconds (10^-9 s), and picoseconds (10^-12 s). A task such as calculating monthly payroll for 500 employees takes seconds rather than days.
- **Accuracy:** Given correct input and error-free software, a computer produces highly accurate results. Errors almost always stem from human mistakes in data entry or programming, summarized by the principle **GIGO (Garbage In, Garbage Out)**.
- **Diligence:** Unlike human workers, a computer does not suffer from fatigue, boredom, or loss of concentration. It performs the millionth calculation with the same speed and precision as the first.
- **Versatility:** A single computer can prepare financial statements in the morning, run inventory software at noon, and edit marketing presentations in the afternoon simply by switching application programs.
- **High Storage Capacity:** Computers store enormous volumes of structured records, multimedia files, and historical business archives in compact physical spaces, and retrieve any specific record almost instantaneously.
- **Automation:** Once a program is loaded and started, the computer executes instructions sequentially without continuous human intervention until the task finishes.
- **No IQ and No Feelings:** A computer has zero independent intelligence or emotional judgment; it strictly follows instructions written by humans (even modern AI systems operate on mathematical algorithms and training data rather than human consciousness).

## History of Computer

The evolution of computers progressed from simple manual counting aids to mechanical calculators, electromechanical machines, and finally electronic digital systems organized into five major generations.

### Early Computing Devices (Pre-Electronic Era)

- **Abacus:** One of the earliest known counting tools, used in ancient civilizations for basic addition and subtraction through beads sliding on rods.
- **Napier's Bones (early 1600s):** Developed by Scottish mathematician John Napier, using numbered ivory or wooden rods to simplify multiplication and division.
- **Pascaline (1642):** Built by Blaise Pascal, this mechanical gear-driven calculator performed addition and subtraction automatically.
- **Leibniz Calculator (late 1600s):** Improved by Gottfried Wilhelm Leibniz to perform multiplication, division, and square roots using a stepped drum mechanism.
- **Jacquard Loom (early 1800s):** Invented by Joseph Marie Jacquard, it used **punched cards** to automate weaving patterns, introducing the idea of programmable instructions.
- **Difference Engine and Analytical Engine (1820s–1830s):** Designed by **Charles Babbage**, widely recognized as the "Father of the Computer." The Analytical Engine included a store (memory), mill (processor), input reader, and output printer—anticipating modern computer architecture. **Ada Lovelace** wrote an algorithm for the Analytical Engine and is regarded as the first computer programmer.
- **Hollerith's Tabulating Machine (1890):** Created by Herman Hollerith using punched cards to process the U.S. census rapidly; his company later became part of IBM.
- **Mark I (1944):** An early electromechanical computer developed at Harvard in collaboration with IBM.

### Five Generations of Electronic Computers

Textbook year boundaries for computer generations vary slightly, so the ranges below represent widely accepted historical periods:

| Generation | Approximate Period | Core Technology | Key Characteristics and Examples |
| :--- | :--- | :--- | :--- |
| **First Generation** | 1940s – mid-1950s | **Vacuum Tubes** | Huge room-sized machines, consumed massive electricity, generated intense heat, unreliable, programmed in machine language using punched cards. Examples: ENIAC, EDVAC, UNIVAC I. |
| **Second Generation** | Mid-1950s – mid-1960s | **Transistors** | Smaller, faster, more reliable, and cooler than vacuum tubes; used magnetic core memory and magnetic tape; introduced assembly language and early high-level languages like COBOL and FORTRAN. Examples: IBM 1401, IBM 7094. |
| **Third Generation** | Mid-1960s – early 1970s | **Integrated Circuits (ICs)** | Multiple transistors packed onto a single silicon chip; dramatically reduced size and cost; supported keyboards, monitors, operating systems, and time-sharing. Example: IBM System/360. |
| **Fourth Generation** | Early 1970s – present | **Microprocessors (VLSI / ULSI)** | Placed an entire CPU on one chip using Very Large Scale Integration (VLSI) and Ultra Large Scale Integration (ULSI); enabled personal computers, graphical user interfaces (GUIs), local networks, and the Internet. Examples: Apple Macintosh, IBM PC, modern desktops and laptops. |
| **Fifth Generation** | Present and beyond | **Artificial Intelligence (AI), Parallel Processing, ULSI / Bio-chips** | Focuses on natural language understanding, machine learning, expert systems, voice recognition, robotics, and massively parallel or quantum computing concepts. |

In Nepal's context, computer adoption began when an IBM 1401 mainframe was brought in to process the 1971 (2028 BS) national population census [VERIFY: confirm exact BS year and model usage in Nepal's 1971 census]. Today, digital computers power Nepal's commercial banking, mobile wallets, e-governance portals, and retail point-of-sale systems.

## Types of Computer (analog, digital (super, mainframe, mini and micro) and hybrid)

Computers are classified primarily on the basis of **working principle (data representation)** into analog, digital, and hybrid computers, and digital computers are further subdivided by **size, speed, and processing capacity**.

### Classification by Working Principle

1. **Analog Computers:** Process continuous physical quantities such as voltage, temperature, pressure, or rotational speed rather than discrete numbers. They are fast for real-time physical simulations but offer lower precision than digital systems. Examples include traditional analog speedometers, mercury-style electronic thermometers, and flight-control analog simulators.
2. **Digital Computers:** Operate on discrete binary data (0s and 1s). They count and compute numerically with very high accuracy, easy programmability, and massive storage capability. Almost all business, educational, and personal computers are digital.
3. **Hybrid Computers:** Combine the speed and continuous measurement capability of analog computers with the high accuracy, memory, and logical decision-making of digital computers. They are widely used in specialized fields such as hospital intensive care units (measuring continuous heartbeats and blood pressure, then displaying digital readings), weather forecasting, and automated industrial refineries.

### Types of Digital Computers (Based on Size and Power)

| Type | Processing Power and Capacity | Typical Users and Business Applications |
| :--- | :--- | :--- |
| **Supercomputer** | Fastest and most expensive computers; perform trillions of calculations per second (FLOPS) using thousands of parallel processors. | Climate modeling, space research, nuclear simulations, genomic analysis, and large-scale AI research. |
| **Mainframe Computer** | Very large, highly reliable multi-user systems built for massive transaction throughput and uninterrupted 24/7 operation. | Core banking transaction processing, national airlines reservation systems, tax authorities, and large insurance companies. |
| **Minicomputer (Midrange Computer)** | Medium-sized multi-user systems positioned between mainframes and microcomputers; support dozens to hundreds of simultaneous users. | Mid-sized manufacturing plants, departmental servers, university administrative systems, and hospital management networks. |
| **Microcomputer** | Single-user general-purpose computers built around a single microprocessor chip; affordable, compact, and versatile. | Offices, retail shops, schools, homes, and mobile professionals for accounting, office suites, communication, and browsing. |

## Classification of Micro Computer (Desktop, Laptop and Hand Held devices).

Microcomputers—commonly known as **Personal Computers (PCs)**—are the most widespread category of digital computers. Based on portability, size, and usage style, they are grouped into three main categories.

### Desktop Computers

A **desktop computer** is a stationary personal computer designed to sit on or under a desk. It consists of separate components: a system unit (tower or cabinet housing the motherboard, CPU, RAM, and drives), monitor, keyboard, and mouse.

- **Advantages:** Lower cost for equal performance compared to laptops, superior cooling, larger screens, ergonomic full-sized keyboards, and easy hardware upgrades or repairs (adding RAM, storage, or graphics cards).
- **Limitations:** Requires continuous AC mains power (or a UPS during power outages) and cannot be carried easily.
- **Common Business Uses:** Bank teller counters, accounting offices, college computer labs, graphic design workstations, and retail billing desks.

### Laptop Computers (Notebooks)

A **laptop** (or notebook) is a compact, portable microcomputer that integrates the display screen, keyboard, touchpad, speakers, battery, and internal components into a single hinged clamshell case.

- **Advantages:** Lightweight and portable; built-in rechargeable battery allows uninterrupted work during travel or brief power cuts; built-in Wi-Fi and webcam support remote meetings and presentations.
- **Limitations:** More expensive than desktops with comparable specifications, harder to upgrade internally, smaller screen size, and higher risk of physical damage or theft during travel.
- **Common Business Uses:** Field sales executives, corporate managers, BBA students preparing reports and presentations, and remote consultants.

### Hand Held Devices

**Hand held devices** are ultra-portable, pocket-sized microcomputers designed to be held and operated in one or both hands, typically relying on touchscreens instead of full physical keyboards.

- **Smartphones:** Combine mobile cellular telephony with full microcomputer capabilities—running office apps, mobile banking, email, GPS navigation, and e-commerce applications.
- **Tablets:** Slightly larger touchscreen devices positioned between smartphones and laptops; ideal for reading digital documents, giving client demonstrations, collecting field survey data, and running point-of-sale billing in cafes and retail stores.
- **Personal Digital Assistants (PDAs) and Specialized Handheld Scanners:** Earlier PDAs handled calendars and contacts (largely replaced by smartphones), while ruggedized handheld computers remain widely used in warehouse inventory tracking, courier parcel delivery, and utility meter reading.

| Microcomputer Type | Portability | Power Source | Upgradeability | Ideal Business Scenario |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | Low (stationary) | AC mains / UPS | High | High-volume accounting, data entry, and office workstations |
| **Laptop** | High | Rechargeable battery + AC | Moderate to low | Business travel, presentations, and flexible office work |
| **Hand Held Device** | Very high (pocket-sized) | Rechargeable battery | Very low | Instant communication, field sales, delivery tracking, mobile banking |

## Quick revision

- A computer is an electronic programmable machine that follows the **Input-Process-Output-Storage (IPOS)** cycle to convert raw data into useful information.
- **Von Neumann architecture** consists of five functional units: Input Unit, Memory Unit, Control Unit (CU), Arithmetic and Logic Unit (ALU), and Output Unit.
- The **CU and ALU** together form the Central Processing Unit (CPU).
- Key computer features are **speed, accuracy (GIGO principle), diligence, versatility, high storage capacity, and automation**, while its main limitations are lack of IQ and lack of feelings.
- **Charles Babbage** is known as the Father of the Computer for designing the Analytical Engine, and **Ada Lovelace** is recognized as the first programmer.
- The **five generations** of computers progressed through Vacuum Tubes (1st), Transistors (2nd), Integrated Circuits (3rd), Microprocessors/VLSI (4th), and Artificial Intelligence/parallel systems (5th).
- By working principle, computers are **analog** (continuous signals), **digital** (discrete binary 0s and 1s), or **hybrid** (combining both, as in ICU monitors).
- Digital computers by size rank from largest to smallest: **Supercomputer, Mainframe, Minicomputer, and Microcomputer**.
- Microcomputers are classified into **Desktops** (stationary, easily upgradeable), **Laptops** (portable clamshell with battery), and **Hand Held devices** (smartphones, tablets, and field scanners).
- Selecting the right computer category in business depends on transaction volume, mobility requirements, budget, and upgrade needs.

## Likely long-answer outline

**Sample Question:** Explain the functional architecture of a digital computer system and classify digital computers based on their size, processing capacity, and business applications.

1. **Introduction:** Define a computer system and briefly introduce the IPOS cycle and Von Neumann stored-program concept.
2. **Core Architecture (Five Functional Units):**
   - Explain the **Input Unit** (role and binary conversion).
   - Explain the **Central Processing Unit**, clearly distinguishing the **Control Unit (CU)** and **Arithmetic and Logic Unit (ALU)**.
   - Explain the **Memory Unit** (primary vs. secondary storage roles).
   - Explain the **Output Unit** (binary-to-human conversion).
   - Describe the flow of data and control signals among these five components.
3. **Key Characteristics:** Briefly highlight speed, accuracy (GIGO), diligence, versatility, and storage capacity.
4. **Classification of Digital Computers by Size:**
   - **Supercomputers:** Architecture, ultra-high speed, scientific/research uses.
   - **Mainframe Computers:** High-throughput transaction processing in banks and governments.
   - **Minicomputers:** Departmental multi-user business servers.
   - **Microcomputers:** Subdivide into Desktop, Laptop, and Hand Held devices with practical business examples.
5. **Conclusion:** Summarize how understanding architecture and computer classes helps business managers make cost-effective IT procurement decisions.

## Practice questions

1. Define a computer system and explain the meaning of the GIGO principle. *(2 marks)*
2. Differentiate between analog, digital, and hybrid computers with one practical example of each. *(5 marks)*
3. Explain the functional architecture of a computer system, clearly describing the roles of the Input Unit, Memory Unit, Control Unit, ALU, and Output Unit. *(10 marks)*
4. Trace the evolution of computers across the five generations, highlighting the core hardware technology and key characteristics of each generation. *(10 marks)*
5. Compare desktop computers, laptops, and hand held devices on the basis of portability, cost, upgradeability, and suitability for a Nepali retail or banking business. *(5 marks)*
6. Why are mainframe computers still preferred by large banks and airlines even though microcomputers are much cheaper? *(5 marks)*
7. State two major limitations of a computer system compared to human decision-makers. *(2 marks)*
