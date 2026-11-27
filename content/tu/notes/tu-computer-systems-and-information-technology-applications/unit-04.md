This unit explores computer memory and storage devices, which retain instructions and business data both temporarily during processing and permanently for long-term archiving. It covers primary storage (RAM, ROM, and Cache memory), major secondary storage media (hard disks, optical disks, flash drives, and memory cards), practical storage applications, and the memory hierarchy that balances speed, capacity, and cost.

## Primary Storage Device (RAM and its type, ROM and its type and Cache Memory)

**Primary storage** (also called **main memory** or internal memory) is the semiconductor memory directly accessible by the Central Processing Unit (CPU). It holds the operating system, currently running application programs, active data being processed, and immediate results. Primary storage is much faster than secondary storage, though it offers smaller capacity and higher cost per gigabyte.

### RAM (Random Access Memory)

**RAM** is the computer's main working memory. It is called "random access" because the CPU can read or write any memory location directly in roughly equal time regardless of its physical position. RAM is **volatile**, meaning all data stored in it is erased immediately when power is turned off or the computer restarts.

RAM is divided into two main types:

1. **SRAM (Static RAM):** Stores each bit using a flip-flop circuit made of multiple transistors (typically 4 to 6 transistors per bit). It retains data as long as power is supplied without needing periodic refreshing.
   - **Characteristics:** Extremely fast, low latency, physically larger per bit, and expensive.
   - **Primary Use:** Used mainly to build **CPU Cache Memory** rather than bulk main memory.
2. **DRAM (Dynamic RAM):** Stores each bit as a tiny electrical charge in a microscopic capacitor paired with a single transistor. Because capacitors leak charge rapidly, DRAM must be electronically **refreshed** thousands of times per second to preserve data.
   - **Characteristics:** Slower than SRAM, very compact (high storage density), and significantly cheaper per gigabyte.
   - **Primary Use:** Serves as the main system memory (such as modern **DDR4** and **DDR5 SDRAM** modules) in desktops, laptops, and smartphones.

| Feature | SRAM (Static RAM) | DRAM (Dynamic RAM) |
| :--- | :--- | :--- |
| **Storage Element** | Flip-flop transistor circuits | Capacitor + one transistor |
| **Refresh Required?** | No | Yes (continuous refreshing) |
| **Speed** | Very fast | Slower than SRAM |
| **Cost and Density** | Expensive, lower density | Affordable, high density |
| **Typical Role** | CPU Cache memory | Main system RAM |

### ROM (Read-Only Memory)

**ROM** is **non-volatile** primary memory that retains its contents permanently even when electrical power is removed. It stores critical startup instructions—specifically **firmware** such as the **BIOS (Basic Input/Output System)** or **UEFI**—that test hardware components (POST: Power-On Self-Test) and load the operating system into RAM when the computer boots up.

Types of ROM include:
- **MROM (Masked ROM):** Permanently programmed by the chip manufacturer during fabrication; contents can never be changed afterward. Cheap for massive production runs.
- **PROM (Programmable ROM):** Manufactured blank and can be programmed **once** by a user or technician using a specialized PROM programmer device; once written, the data is permanent.
- **EPROM (Erasable Programmable ROM):** Can be erased completely by exposing a quartz window on the chip to strong **ultraviolet (UV) light** and then reprogrammed. Requires removing the chip from the motherboard.
- **EEPROM (Electrically Erasable Programmable ROM):** Can be erased and rewritten **electrically** byte by byte while still installed in the computer, without UV light. Modern computer firmware updates use EEPROM and its close descendant, flash memory.

### Cache Memory

**Cache memory** is a very small, ultra-high-speed semiconductor memory (built with SRAM) placed directly between the CPU and main RAM. Because the CPU operates far faster than DRAM, fetching every instruction straight from main RAM would force the processor to sit idle waiting for data.

- **How It Works:** Cache stores copies of the **most frequently or recently used instructions and data** (based on the principle of locality of reference). When the CPU needs data, it checks the cache first. Finding the data there is a **cache hit** (near-instant execution); failing to find it is a **cache miss**, requiring a slower fetch from main RAM.
- **Cache Levels:**
  - **L1 (Level 1) Cache:** Smallest (typically tens of kilobytes per core) and fastest, built directly inside each CPU core.
  - **L2 (Level 2) Cache:** Larger (hundreds of kilobytes to a few megabytes) and slightly slower than L1, usually dedicated to each core.
  - **L3 (Level 3) Cache:** Largest (several megabytes) and shared across all CPU cores on the processor chip.

## Secondary Storage Devices (Hard Disk, Optical Disk, Flash Drive, Memory/SD card)

**Secondary storage** (also known as **auxiliary or external storage**) provides **non-volatile**, high-capacity, and cost-effective permanent storage for operating systems, software packages, databases, accounting ledgers, and multimedia archives. Unlike primary memory, the CPU does not execute programs directly from secondary storage; files must first be loaded into RAM.

### Hard Disk (HDD and Modern SSD Context)

A **Hard Disk Drive (HDD)** is a magnetic storage device containing one or more rigid aluminum or glass circular platters coated with magnetizable material, sealed inside a dust-free enclosure.

- **Working Principle:** The platters spin at high speeds (commonly 5,400 or 7,200 RPM). Moveable **read/write heads** mounted on actuator arms glide nanometers above the spinning surfaces, magnetizing microscopic regions to record binary 0s and 1s across concentric **tracks** divided into **sectors**.
- **Characteristics:** Offers very large capacity (from hundreds of gigabytes to multiple terabytes) at a very low cost per gigabyte, making it ideal for bulk archives, servers, and budget desktops. However, because it contains delicate moving mechanical parts, an HDD is slower and more vulnerable to physical shock than solid-state storage.
- **Note on SSDs:** Many modern laptops and corporate servers now use **Solid-State Drives (SSDs)**—which store data electronically on NAND flash chips with zero moving parts—for much faster boot times and durability, often paired with HDDs for cheap mass backups.

### Optical Disk

An **optical disk** is a flat, circular polycarbonate disc that stores data as microscopic indentations (**pits**) and flat areas (**lands**) along a continuous spiral track. A low-power **laser beam** inside an optical drive reads the disk by measuring variations in reflected light.

| Optical Disk Format | Typical Capacity | Key Characteristics and Variants |
| :--- | :--- | :--- |
| **CD (Compact Disc)** | ~700 MB | Uses infrared laser; available as CD-ROM (read-only), CD-R (write-once), and CD-RW (rewritable). |
| **DVD (Digital Versatile Disc)** | 4.7 GB (single-layer) to 8.5 GB (dual-layer) | Uses narrower red laser for tighter tracks; widely used for software installers and standard video. |
| **Blu-ray Disc (BD)** | 25 GB (single-layer) to 50 GB (dual-layer) | Uses shorter-wavelength blue-violet laser; suited for high-definition video and large archival backups. |

Optical disks are inexpensive to distribute and immune to magnetic interference, though they scratch easily, have slower transfer speeds, and are steadily being replaced by USB flash drives and cloud storage.

### Flash Drive (USB Pen Drive)

A **USB flash drive** (commonly called a pen drive or thumb drive) is a pocket-sized, portable, **solid-state** storage device that uses **NAND flash memory** (a form of EEPROM) and plugs directly into a computer's USB port.

- **Advantages:** Lightweight and compact, contains no moving mechanical parts (highly resistant to drops and vibration), plug-and-play across operating systems, silent, low power draw, and available in capacities from a few gigabytes up to 1 TB or more.
- **Limitations:** Small physical size makes them easy to misplace or steal (creating data-security risks if unencrypted), and flash cells have a finite number of write/erase cycles over many years.

### Memory / SD Card

A **Memory Card**—most widely standardized as the **SD (Secure Digital) card** and its smaller **microSD** variant—is an ultra-compact solid-state flash storage medium designed primarily for portable electronic devices.

- **Common Formats and Capacities:** Standard SD (up to 2 GB), **SDHC** (High Capacity, up to 32 GB), **SDXC** (Extended Capacity, up to 2 TB), and **SDUC** (Ultra Capacity). Speed classes indicate minimum sustained write speeds needed for HD/4K video recording.
- **Typical Devices:** Smartphones, digital cameras, action cameras, drones, audio recorders, and handheld POS or data-collection devices.

### Comparison of Primary and Secondary Storage

| Criterion | Primary Storage (RAM / Cache) | Secondary Storage (HDD / Flash / Optical) |
| :--- | :--- | :--- |
| **Volatility** | RAM and Cache are volatile (ROM is non-volatile) | Non-volatile (retains data without power) |
| **CPU Access** | Directly accessed by CPU | Indirectly accessed (loaded into RAM first) |
| **Speed** | Very fast (nanoseconds) | Slower (microseconds to milliseconds) |
| **Capacity** | Smaller (MBs to tens of GBs) | Very large (GBs to multiple TBs) |
| **Cost per GB** | High | Low |

## Uses of storage devices and Memory Hierarchy.

### Practical Business Uses of Storage Devices

- **Active Transaction Processing:** **CPU Cache** and **RAM** enable accounting software, banking portals, and large Excel models to calculate and respond smoothly without lag. Increasing RAM is one of the easiest ways to speed up multitasking in office PCs.
- **System Booting and Hardware Control:** **ROM (BIOS/UEFI)** ensures computers, ATMs, routers, and POS terminals start reliably every morning with verified firmware.
- **Enterprise Databases and File Servers:** **Hard Disk Drives (HDDs)** and **SSDs** store multi-year sales histories, VAT records, payroll databases, and ERP software across company servers and workstations.
- **Portable File Transfer and Presentations:** **USB Flash Drives** allow students, auditors, and sales teams to carry presentations, proposals, and backup files securely between offices even without internet access.
- **Field Media and Mobile Data Capture:** **SD / microSD cards** expand smartphone storage and store high-resolution product photos, site inspection videos, and CCTV security footage in retail stores and warehouses.
- **Archival Distribution and Offline Backups:** **Optical disks** and external hard drives serve as read-only legal archives or offline backup copies to protect businesses against ransomware or accidental deletion.

### Memory Hierarchy

No single memory technology is simultaneously the fastest, the largest in capacity, and the cheapest per gigabyte. To deliver high performance at an affordable total system price, computer architects organize storage into a layered **Memory Hierarchy**.

Rather than a visual pyramid, the hierarchy can be traced cleanly from the **top (closest to the CPU)** down to the **bottom (farthest from the CPU)**:

| Hierarchy Level | Example Media | Relative Speed | Typical Capacity | Cost per Byte | Volatility |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Level 1 (Top)** | **CPU Registers** | Fastest (sub-nanosecond) | Few bytes to kilobytes | Highest | Volatile |
| **Level 2** | **Cache Memory (L1, L2, L3)** | Very fast (nanoseconds) | Kilobytes to tens of MB | Very high | Volatile |
| **Level 3** | **Main Memory (RAM)** | Fast (tens of nanoseconds) | 4 GB to 128+ GB | Moderate | Volatile |
| **Level 4** | **Online Secondary Storage (SSD / HDD)** | Moderate (microseconds to milliseconds) | 256 GB to multiple TB | Low | Non-volatile |
| **Level 5 (Bottom)** | **Offline / Archival Storage (Optical Disks, External Drives, Magnetic Tape)** | Slowest | GBs to petabytes (enterprise) | Lowest | Non-volatile |

**Core Trade-Off Rule of the Memory Hierarchy:**
- As you move **down** the hierarchy (from Registers toward Archival Storage): **storage capacity increases**, **cost per bit decreases**, and **access time slows down** (speed decreases).
- As you move **up** the hierarchy (from Archival Storage toward Registers): **access speed increases**, **cost per bit increases**, and **storage capacity decreases**.

By keeping the currently needed tiny slice of data near the top (Registers and Cache) and keeping massive inactive archives near the bottom (Hard Disks and Optical/External backups), a computer achieves near-cache speed at near-disk cost.

## Quick revision

- **Primary storage** (RAM, ROM, Cache) is internal semiconductor memory accessed directly by the CPU.
- **RAM** is volatile working memory split into **SRAM** (fast, expensive, no refresh—used for Cache) and **DRAM** (slower, cheaper, needs constant refresh—used as main RAM).
- **ROM** is non-volatile memory holding boot firmware (BIOS/UEFI); its variants are **MROM, PROM, EPROM** (UV-erased), and **EEPROM** (electrically erased).
- **Cache memory** (L1, L2, L3) bridges the speed gap between the fast CPU and slower main RAM by storing frequently accessed data.
- **Secondary storage** is non-volatile, high-capacity permanent storage that must transfer files into RAM before CPU execution.
- **Hard Disk Drives (HDDs)** store large volumes of data magnetically on spinning platters at low cost per GB, while **SSDs** use faster, shock-resistant flash chips.
- **Optical disks** (CD ~700 MB, DVD 4.7–8.5 GB, Blu-ray 25–50 GB) use laser beams to read pits and lands on polycarbonate discs.
- **USB Flash Drives** and **SD/microSD memory cards** are compact, solid-state, durable portable storage devices powered by NAND flash memory.
- The **Memory Hierarchy** ranks storage from top to bottom as: **Registers -> Cache -> Main Memory (RAM) -> Secondary Storage (SSD/HDD) -> Offline Archival Storage**.
- Moving down the memory hierarchy increases capacity and lowers cost per bit, while reducing access speed.

## Likely long-answer outline

**Sample Question:** Explain the concept of Memory Hierarchy in a computer system. Differentiate between primary and secondary storage, and describe the types of RAM, ROM, and major secondary storage devices.

1. **Introduction:** Define computer memory/storage and explain why computers require multiple storage layers instead of a single memory type.
2. **Primary Storage Devices:**
   - **RAM:** Define volatility; compare **SRAM** and **DRAM**.
   - **ROM:** Define non-volatility and firmware role; briefly explain **MROM, PROM, EPROM, and EEPROM**.
   - **Cache Memory:** Explain L1, L2, L3 levels and cache hit/miss behavior.
3. **Secondary Storage Devices:**
   - Explain working principle, capacity, pros, and business uses of **Hard Disks**, **Optical Disks (CD/DVD/Blu-ray)**, **USB Flash Drives**, and **SD Memory Cards**.
4. **Memory Hierarchy:**
   - Present the five levels from Registers down to Archival Storage in a structured table.
   - Clearly explain the inverse trade-off among **speed, capacity, and cost per byte**.
5. **Conclusion:** Summarize how an optimized memory hierarchy maximizes system responsiveness while keeping business hardware budgets manageable.

## Practice questions

1. Why is RAM called volatile memory while ROM is called non-volatile memory? *(2 marks)*
2. Differentiate between SRAM and DRAM on the basis of circuitry, refresh requirement, speed, cost, and typical use. *(5 marks)*
3. Explain the four types of ROM (MROM, PROM, EPROM, and EEPROM) and explain the role of Cache Memory in improving CPU performance. *(10 marks)*
4. Compare Hard Disk Drives, Optical Disks, USB Flash Drives, and SD Cards in terms of storage mechanism, capacity, portability, and business applications. *(10 marks)*
5. Explain the Memory Hierarchy from CPU registers to offline archival storage, highlighting how speed, capacity, and cost per bit change across levels. *(5 marks)*
6. A small accounting firm in Pokhara needs reliable storage for daily operations, client presentations, and secure five-year tax archives. Recommend a suitable mix of primary and secondary storage devices. *(5 marks)*
7. What is the difference between a cache hit and a cache miss? *(2 marks)*
