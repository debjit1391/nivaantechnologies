// Main service categories and their child services.
// Add or edit items here and the home section, list pages and detail pages update automatically.

export const serviceCategories = [
  {
    slug: "computer-hardware",
    title: "Computer Hardware Services",
    menuTitle: "Computer Repair",
    icon: "Cpu",
    image: "/services/computer-hardware-1.jpg",
    images: [
      "/services/computer-hardware-1.jpg",
      "/services/computer-hardware-2.jpg",
      "/services/computer-hardware-3.jpg",
    ],
    imageAlt: "Technician installing a RAM module in an open desktop computer",
    excerpt:
      "Desktop and laptop repair, part upgrades, chip-level motherboard fixes, OS installs and full maintenance for home and office.",
    intro:
      "From a slow laptop to a dead motherboard, we repair and upgrade all types of computers. Our technicians handle desktop and laptop hardware, chip-level board repairs and software setup at your doorstep or in our workshop.",
    children: [
      {
        slug: "assembly-repair-upgrades",
        title: "Assembly, Repair & Upgrades",
        summary:
          "Desktop and laptop assembly, CPU, RAM, storage, GPU and power supply swaps, thermal servicing and full diagnostics.",
        body:
          "We build new desktops from your chosen parts and upgrade existing systems. Our work covers component swaps, cleaning and thermal paste, plus complete hardware diagnostics to find the real fault.",
        includes: [
          "Custom desktop and laptop assembly",
          "CPU, RAM, SSD/HDD, GPU and PSU swaps",
          "Thermal paste and cooling servicing",
          "Full hardware diagnostics before repair",
        ],
      },
      {
        slug: "peripheral-print-support",
        title: "Peripheral & Print Support",
        summary:
          "Printer and scanner troubleshooting, setup and maintenance, including ink, tank and print head service workflows.",
        body:
          "We set up and repair printers, scanners and other computer peripherals. The service includes driver setup, connection fixes and routine care for ink and tank models.",
        includes: [
          "Printer and scanner installation",
          "Connection and driver troubleshooting",
          "Print head cleaning and ink/tank service",
          "Basic hardware care and maintenance",
        ],
      },
      {
        slug: "os-software-provisioning",
        title: "OS & Software Provisioning",
        summary:
          "Windows and Linux installation, driver updates, office suites and ready-to-use workstation imaging.",
        body:
          "We install a clean operating system and all required drivers and office software. For offices, we create one master image and apply it to many computers quickly.",
        includes: [
          "Windows and Linux installation",
          "Driver and update setup",
          "Office suite and essential software",
          "Workstation cloning and imaging",
        ],
      },
      {
        slug: "desktop-power-cooling",
        title: "Desktop Power & Cooling",
        summary:
          "SMPS/PSU testing and replacement, cabinet fan and airflow fixes, thermal paste and CPU cooler servicing.",
        body:
          "A weak power supply or blocked airflow can damage your desktop. We test the power unit, clean the cabinet and restore proper cooling.",
        includes: [
          "SMPS/PSU load testing and replacement",
          "Cabinet fan and airflow optimization",
          "Thermal paste reapplication",
          "CPU cooler and heatsink servicing",
        ],
      },
      {
        slug: "desktop-storage-memory",
        title: "Desktop Storage & Memory",
        summary:
          "RAM and NVMe/SATA SSD upgrades, hard disk health checks, drive cloning and data recovery.",
        body:
          "We upgrade memory and storage for faster performance without buying a new PC. Before any change, we check drive health and back up your data safely.",
        includes: [
          "RAM upgrades and compatibility check",
          "NVMe and SATA SSD installation",
          "HDD health and SMART diagnostics",
          "Drive cloning and data recovery",
        ],
      },
      {
        slug: "desktop-expansion-peripherals",
        title: "Desktop Expansion & Peripherals",
        summary:
          "GPU fitting, CMOS battery change, port and header checks, and keyboard, mouse and monitor service.",
        body:
          "We add new parts to your desktop and repair the small parts that stop working. This covers graphics cards, motherboard batteries and all common ports.",
        includes: [
          "GPU installation and seating check",
          "CMOS battery replacement",
          "USB, SATA, audio and LAN port checks",
          "Keyboard, mouse and monitor servicing",
        ],
      },
      {
        slug: "desktop-maintenance",
        title: "Desktop Maintenance & AMC",
        summary:
          "Dust removal, preventive AMC checkups, custom builds and OS, driver and BIOS baseline checks.",
        body:
          "Regular care keeps a desktop fast and reliable. Our maintenance visits cover deep cleaning, settings checks and planned support for offices.",
        includes: [
          "Full dust blowing and cleaning",
          "Preventive AMC checkup visits",
          "Custom PC build support",
          "OS, driver and BIOS baseline check",
        ],
      },
      {
        slug: "laptop-display-shell",
        title: "Laptop Display & Shell Repair",
        summary:
          "LCD, LED and OLED panel replacement, hinge, bezel and chassis repair, backlight and inverter checks.",
        body:
          "Cracked screens, broken hinges and damaged bodies are fixed at the component level. We test the panel and backlight before we replace any part.",
        includes: [
          "LCD, LED and OLED panel replacement",
          "Hinge, bezel and palmrest repair",
          "Body and chassis replacement",
          "Backlight and inverter checks",
        ],
      },
      {
        slug: "laptop-input-power",
        title: "Laptop Keyboard, Charging & Battery",
        summary:
          "Keyboard and trackpad repair, DC jack and charging port replacement, battery and adapter service.",
        body:
          "We fix typing and charging problems on all laptop brands. That includes keyboard swaps, trackpad repair, charging port replacement and battery change.",
        includes: [
          "Keyboard and trackpad replacement",
          "DC jack and charging port repair",
          "Battery replacement and testing",
          "Adapter and charging fault checks",
        ],
      },
      {
        slug: "laptop-internal-assemblies",
        title: "Laptop Internal Repair",
        summary:
          "Fan and heat-pipe cleaning, Wi-Fi/Bluetooth card swap, RAM/SSD upgrades, speaker, webcam and mic repair.",
        body:
          "Overheating, weak Wi-Fi or slow speed often start inside the laptop. We clean the cooling system, upgrade storage and replace faulty internal modules.",
        includes: [
          "Cooling fan and heat-pipe cleaning",
          "Wi-Fi and Bluetooth card replacement",
          "SSD and RAM upgrades",
          "Speaker, webcam and mic module repair",
        ],
      },
      {
        slug: "chip-level-diagnostics-power-rails",
        title: "Chip-Level Power & Diagnostics",
        summary:
          "Short-circuit tracing, DC-DC converter checks, VRM, MOSFET, capacitor, coil and fuse replacement, dead-board recovery.",
        body:
          "When a laptop or desktop shows no power, chip-level diagnosis finds the exact failed component. We trace power rails and repair the board instead of replacing it.",
        includes: [
          "Short-circuit tracing and fault finding",
          "DC-DC buck/boost converter checks",
          "VRM, MOSFET, capacitor, coil and fuse replacement",
          "No-power and dead-board recovery",
        ],
      },
      {
        slug: "chip-level-charging-embedded",
        title: "Charging IC & Embedded Control Repair",
        summary:
          "Charging IC replacement, battery-detection fault repair, EC/SIO controller diagnosis and replacement.",
        body:
          "Charging faults and battery detection errors often come from a failed chip on the board. We replace the charging IC and service embedded controllers.",
        includes: [
          "Charging IC replacement",
          "Battery detection fault repair",
          "EC/SIO (Super I/O) controller diagnostics",
          "Controller replacement and testing",
        ],
      },
      {
        slug: "chip-level-bios-firmware",
        title: "BIOS & Firmware Recovery",
        summary:
          "EEPROM/SPI BIOS flashing, corrupted BIOS recovery, ME/CSME region cleaning and programming.",
        body:
          "A failed BIOS update or firmware corruption can stop a computer from starting. We reprogram the BIOS chip and restore the correct firmware.",
        includes: [
          "EEPROM and SPI BIOS flashing",
          "Corrupted BIOS recovery",
          "ME/CSME region cleaning and programming",
          "Full boot and stability testing",
        ],
      },
      {
        slug: "chip-level-display-io-bga",
        title: "Display, I/O & BGA Board Repair",
        summary:
          "Backlight circuit repair, HDMI, USB-C and LAN IC repair, trace restoration, liquid-damage cleanup and BGA rework.",
        body:
          "We repair damaged display circuits, ports and board tracks. Liquid-damaged boards get full corrosion cleanup, and BGA work is done where viable.",
        includes: [
          "Backlight circuit repair",
          "HDMI, USB-C and LAN IC repair",
          "Trace and pad restoration",
          "Liquid-damage corrosion cleanup",
          "BGA reflow and reballing where viable",
        ],
      },
    ],
  },
  {
    slug: "network-infrastructure",
    title: "Network Infrastructure & Connectivity",
    menuTitle: "Networking",
    icon: "Network",
    image: "/services/network-infrastructure-1.jpg",
    images: [
      "/services/network-infrastructure-1.jpg",
      "/services/network-infrastructure-2.jpg",
      "/services/network-infrastructure-3.jpg",
    ],
    imageAlt: "Technician managing Ethernet cables in a network rack",
    excerpt:
      "Structured cabling, switches, routers, Wi-Fi setup and full LAN/WAN links for homes, shops and offices.",
    intro:
      "We plan, install and fix the wired and wireless network your business runs on. From one cable point to a full office network, our team handles the complete setup.",
    children: [
      {
        slug: "structured-cabling-media",
        title: "Structured Cabling & Media",
        summary:
          "Copper Ethernet (Cat 5e/6/6A/7/8), fiber optic, coaxial, patch panels, crimping and termination.",
        body:
          "Neat cabling makes a network fast and easy to maintain. We lay copper, fiber and coaxial lines, then terminate and test every point.",
        includes: [
          "Cat 5e/6/6A/7/8 Ethernet cabling",
          "Fiber optic and coaxial runs",
          "Patch panel installation",
          "Crimping, termination and testing",
        ],
      },
      {
        slug: "switching-routing-edge",
        title: "Switching, Routing & Edge Devices",
        summary:
          "L2/L3 switches, routers, modems, bridges, gateways, repeaters and network interface card setup.",
        body:
          "We supply, configure and repair the devices that connect your network. This includes managed switches, routers, gateways and NICs.",
        includes: [
          "L2/L3 switch setup and repair",
          "Router, modem and gateway configuration",
          "Bridge and repeater setup",
          "Network interface card installation",
        ],
      },
      {
        slug: "wireless-mobility",
        title: "Wireless & Mobility",
        summary:
          "Access point surveys and installation, Wi-Fi optimization and cellular/WAN integration.",
        body:
          "Weak Wi-Fi and dead zones slow down work. We survey your site, place access points correctly and tune the network for strong coverage.",
        includes: [
          "Wi-Fi site survey",
          "Access point installation",
          "Wi-Fi speed and coverage optimization",
          "Cellular and WAN integration",
        ],
      },
      {
        slug: "topology-scope-setup",
        title: "LAN, WAN & Site Links",
        summary:
          "LAN, CAN, MAN, WAN, intranet/extranet setup and site-to-site or branch-office links.",
        body:
          "We connect offices, branches and devices into one working network. Setup covers local networks, intranet and long-distance links between sites.",
        includes: [
          "LAN and CAN setup",
          "MAN and WAN links",
          "Intranet and extranet setup",
          "Site-to-site and branch-office links",
        ],
      },
    ],
  },
  {
    slug: "network-cloud-security",
    title: "Core Network, Cloud & Security Services",
    menuTitle: "Cloud & Security",
    icon: "ShieldCheck",
    image: "/services/network-cloud-security-1.jpg",
    images: [
      "/services/network-cloud-security-1.jpg",
      "/services/network-cloud-security-2.jpg",
      "/services/network-cloud-security-3.jpg",
    ],
    imageAlt: "Engineer monitoring network and cloud dashboards on two screens",
    excerpt:
      "DNS, DHCP, user access, file sharing, VPNs, firewalls and network monitoring for safe daily operations.",
    intro:
      "This is the core layer that keeps your network secure and organized. We set up user accounts, file and print sharing, remote access, firewalls and monitoring.",
    children: [
      {
        slug: "addressing-directory",
        title: "Addressing & Directory Services",
        summary:
          "DNS, DHCP, LDAP, authentication and authorization (RADIUS, OAuth, MFA) and accounting.",
        body:
          "Users and devices need a reliable way to find services and prove who they are. We set up name resolution, address assignment and secure login systems.",
        includes: [
          "DNS and DHCP configuration",
          "LDAP directory setup",
          "RADIUS, OAuth and MFA login",
          "User accounting and access records",
        ],
      },
      {
        slug: "file-print-application",
        title: "File, Print & Application Services",
        summary:
          "SMB/NFS/FTP/SFTP sharing, shared printers, database connectivity (SQL, ODBC/JDBC) and web/email hosting.",
        body:
          "Share files, printers and business applications across your team safely. We configure file services, database links and hosting as needed.",
        includes: [
          "SMB, NFS, FTP and SFTP file sharing",
          "Shared printer setup",
          "SQL, ODBC and JDBC connectivity",
          "Web and email hosting setup",
        ],
      },
      {
        slug: "remote-access-cloud",
        title: "Remote Access & Cloud",
        summary:
          "VPNs, virtual networks, private data center links and cloud connectivity.",
        body:
          "Work from anywhere and connect branch offices safely. We set up VPNs, virtual networks and private links to data centers and cloud services.",
        includes: [
          "VPN setup and support",
          "Virtual network configuration",
          "Private data center links",
          "Cloud connectivity setup",
        ],
      },
      {
        slug: "security-access-control",
        title: "Security & Access Control",
        summary:
          "Hardware and software firewalls, NAC, IDS/IPS and encryption (SSL/TLS, IPsec).",
        body:
          "We protect your network at every layer. Firewalls, access control and encryption keep out intruders and keep data private.",
        includes: [
          "Hardware and software firewall setup",
          "Network access control (NAC)",
          "IDS/IPS deployment",
          "SSL/TLS and IPsec encryption",
        ],
      },
      {
        slug: "monitoring-optimization",
        title: "Monitoring & Optimization",
        summary:
          "SNMP/telemetry monitoring, QoS, load balancing, capacity upgrades and AMC/preventive maintenance.",
        body:
          "We watch your network so small problems do not become outages. Monitoring, traffic control and regular visits keep performance steady.",
        includes: [
          "SNMP and telemetry monitoring",
          "QoS and traffic prioritization",
          "Load balancing",
          "Capacity upgrades and preventive AMC",
        ],
      },
    ],
  },
  {
    slug: "server-hardware-maintenance",
    title: "Core Server Hardware Maintenance",
    menuTitle: "Server Maintenance",
    icon: "Server",
    image: "/services/server-hardware-maintenance-1.jpg",
    images: [
      "/services/server-hardware-maintenance-1.jpg",
      "/services/server-hardware-maintenance-2.jpg",
      "/services/server-hardware-maintenance-3.jpg",
    ],
    imageAlt: "Technician checking a rack server in a data center",
    excerpt:
      "Rack setup, preventive cleaning, diagnostics, firmware updates, spare part swaps and failover checks.",
    intro:
      "Servers must stay online and healthy. We maintain rack and blade hardware with planned visits, health checks and fast replacement of failed parts.",
    children: [
      {
        slug: "installation-rack-setup",
        title: "Installation & Rack Setup",
        summary:
          "Hardware sizing, rack mounting, cabling and initial configuration with backup readiness.",
        body:
          "We plan and install servers to match your workload. The work includes rack mounting, cabling and first-time setup, with backup ready before go-live.",
        includes: [
          "Hardware sizing and planning",
          "Rack mounting and cable routing",
          "Initial configuration and setup",
          "Backup readiness check",
        ],
      },
      {
        slug: "preventive-physical-upkeep",
        title: "Preventive & Physical Upkeep",
        summary:
          "Cleaning dust from chassis, heatsinks, fans and air ducts, plus airflow, room temperature and cable checks.",
        body:
          "Dust and heat are the top causes of server failure. Regular cleaning and airflow checks keep the hardware cool and stable.",
        includes: [
          "Chassis, heatsink and fan cleaning",
          "Air duct and airflow checks",
          "Room temperature review",
          "Cable management tidy-up",
        ],
      },
      {
        slug: "hardware-diagnostics-monitoring",
        title: "Hardware Diagnostics & Monitoring",
        summary:
          "RAID, PSU, fan, SMART drive health, CPU/RAM/disk load and hardware error log checks.",
        body:
          "We check every critical part and read the logs before a fault grows. This gives you a clear picture of server health on each visit.",
        includes: [
          "RAID and PSU health checks",
          "Fan and SMART drive health review",
          "CPU, RAM and disk load checks",
          "Hardware error log analysis",
        ],
      },
      {
        slug: "firmware-bios-lifecycle",
        title: "Firmware & BIOS Lifecycle",
        summary:
          "Testing and applying BIOS, controller and driver updates inside planned maintenance windows.",
        body:
          "Updates fix bugs and security gaps, but they need care on a live server. We test and apply firmware in a planned window to avoid downtime.",
        includes: [
          "BIOS update testing and apply",
          "Controller and RAID firmware updates",
          "Driver compatibility checks",
          "Planned maintenance window scheduling",
        ],
      },
      {
        slug: "break-fix-spares",
        title: "Break-Fix & Spare Parts Replacement",
        summary:
          "Swapping failed drives, memory, power supplies, fans or NICs under on-site or SLA-backed AMC.",
        body:
          "When a part fails, fast replacement saves the day. We keep common spares ready and replace failed parts with clear AMC or SLA support.",
        includes: [
          "Failed drive replacement",
          "DIMM, PSU and fan replacement",
          "NIC card replacement",
          "On-site and SLA-backed AMC support",
        ],
      },
      {
        slug: "capacity-upgrades-decommissioning",
        title: "Capacity Upgrades & Decommissioning",
        summary:
          "Memory and storage expansion, hardware refresh, IMACD work and asset disposition.",
        body:
          "We help you grow or retire server hardware safely. That includes memory and storage upgrades, hardware refresh and secure disposal.",
        includes: [
          "Memory and storage expansion",
          "Hardware refresh planning",
          "IMACD: install, move, add, change, dispose",
          "Secure asset disposition",
        ],
      },
      {
        slug: "redundancy-dr-checks",
        title: "Redundancy & DR Hardware Checks",
        summary:
          "Failover power and network path checks, remote management consoles (iDRAC/iLO/IPMI) and restore readiness.",
        body:
          "A backup is only useful if it restores. We verify failover paths, remote management and restore steps so the system is ready for failure.",
        includes: [
          "Failover power and network path tests",
          "iDRAC/iLO/IPMI console checks",
          "Backup restore testing",
          "DR readiness review",
        ],
      },
    ],
  },
  {
    slug: "cctv-maintenance",
    title: "Core CCTV Maintenance Services",
    menuTitle: "CCTV Maintenance",
    icon: "Cctv",
    image: "/services/cctv-maintenance-1.jpg",
    images: [
      "/services/cctv-maintenance-1.jpg",
      "/services/cctv-maintenance-2.jpg",
      "/services/cctv-maintenance-3.jpg",
    ],
    imageAlt: "Technician cleaning a dome CCTV camera mounted on a wall",
    excerpt:
      "Camera cleaning, DVR/NVR health checks, cable and power repair, firmware updates and on-call breakdown support.",
    intro:
      "A CCTV system is useful only when it records clear, reliable footage. Our maintenance visits cover cameras, recorders, cabling, power and remote viewing.",
    children: [
      {
        slug: "lens-dome-cleaning",
        title: "Lens & Dome Cleaning",
        group: "Camera & Optics Maintenance",
        summary:
          "Wiping lenses, housings and IR windows with microfiber cloths and safe cleaners for clear images.",
        body:
          "Dust, cobwebs and water marks make footage blurry at night. We clean lenses, domes and IR windows with safe materials so images stay sharp.",
        includes: [
          "Lens and housing cleaning",
          "IR window cleaning",
          "Safe cleaners for polycarbonate domes",
          "Microfiber wipe-down of all cameras",
        ],
      },
      {
        slug: "angle-focus-ir-checks",
        title: "Angle, Focus & IR Checks",
        group: "Camera & Optics Maintenance",
        summary:
          "Re-aligning knocked cameras, checking iris focus and verifying night-vision clarity.",
        body:
          "A camera that moved a little can miss the gate or counter. We re-aim each camera, check focus and confirm night vision works well.",
        includes: [
          "Camera angle re-alignment",
          "Auto/manual iris and focus check",
          "Night-vision clarity test",
          "Cobweb and glare removal",
        ],
      },
      {
        slug: "mount-housing-inspection",
        title: "Mount & Housing Inspection",
        group: "Camera & Optics Maintenance",
        summary:
          "Checking brackets, screws, rust, cracks and moisture seals on outdoor cameras.",
        body:
          "Outdoor cameras face rain, sun and wind. We inspect mounts and housings for damage and seal them against water and dust.",
        includes: [
          "Bracket and screw tightness check",
          "Rust, crack and damage inspection",
          "Moisture seal check",
          "Weatherproofing fixes",
        ],
      },
      {
        slug: "recorder-dust-airflow",
        title: "DVR/NVR Dust Removal & Airflow",
        group: "Recorder (DVR/NVR) & Storage Services",
        summary:
          "Opening and cleaning vents, fans and racks so recorders stay cool and do not overheat.",
        body:
          "An overheating recorder can stop recording without warning. We open the unit, clean vents and fans, and check rack airflow.",
        includes: [
          "Internal dust removal",
          "Vent and fan cleaning",
          "Rack airflow check",
          "Temperature checks",
        ],
      },
      {
        slug: "hdd-health-recording-audit",
        title: "HDD Health & Recording Audit",
        group: "Recorder (DVR/NVR) & Storage Services",
        summary:
          "SMART checks, overwrite settings, retention days and clip export and playback tests.",
        body:
          "A dead disk means lost footage. We test drive health, check how long recordings are kept and confirm clip export works.",
        includes: [
          "SMART and drive health checks",
          "Overwrite and retention setting review",
          "Recording days verification",
          "Clip export and playback test",
        ],
      },
      {
        slug: "time-sync-verification",
        title: "Time & Sync Verification",
        group: "Recorder (DVR/NVR) & Storage Services",
        summary:
          "Checking date and time accuracy and NTP sync so footage stays valid as evidence.",
        body:
          "Wrong clock settings can make footage useless in a dispute. We set the correct time and check NTP sync on every recorder.",
        includes: [
          "Date and time accuracy check",
          "NTP time sync setup",
          "Time zone verification",
          "Clock drift fixes",
        ],
      },
      {
        slug: "cable-route-inspection",
        title: "Cable Route Inspection",
        group: "Cabling, Connectors & Power Supply",
        summary:
          "Checking coaxial/CAT6/3+1 runs for rodent bites, shutter crush marks, UV wear and loose ends.",
        body:
          "Most camera failures start in the cable. We walk every route and check for bites, crush marks, sun damage and loose joints.",
        includes: [
          "Cable route walk-through",
          "Rodent and crush damage check",
          "UV wear and insulation check",
          "Loose termination inspection",
        ],
      },
      {
        slug: "connector-junction-servicing",
        title: "Connector & Junction Box Servicing",
        group: "Cabling, Connectors & Power Supply",
        summary:
          "Re-crimping or replacing BNC, RJ45, balun and DC connectors and resealing outdoor junction boxes.",
        body:
          "Loose or corroded connectors cause black or flickering feeds. We replace bad connectors and seal boxes against water.",
        includes: [
          "BNC and RJ45 re-crimping or replacement",
          "Balun and DC connector replacement",
          "Junction box cleaning",
          "Outdoor box resealing",
        ],
      },
      {
        slug: "smps-poe-ups-testing",
        title: "SMPS, PoE & UPS Testing",
        group: "Cabling, Connectors & Power Supply",
        summary:
          "Measuring power output on SMPS and adapters, checking PoE switch ports and testing UPS failover.",
        body:
          "Power problems look like camera faults. We measure each supply, check PoE ports and test battery backup.",
        includes: [
          "Central SMPS output voltage test",
          "Adapter and DC supply checks",
          "PoE switch port testing",
          "UPS battery and failover test",
        ],
      },
      {
        slug: "firmware-updates",
        title: "Camera & Recorder Firmware Updates",
        group: "Network, Software & Security",
        summary:
          "Applying vetted firmware patches for cameras and DVR/NVR recorders.",
        body:
          "Firmware fixes security holes and device bugs. We test and apply safe updates to cameras and recorders.",
        includes: [
          "Camera firmware check and update",
          "DVR/NVR firmware update",
          "Update compatibility check",
          "Post-update function test",
        ],
      },
      {
        slug: "remote-viewing-app",
        title: "Remote Viewing & App Diagnostics",
        group: "Network, Software & Security",
        summary:
          "Fixing P2P and port issues, router changes and mobile app live or playback drops.",
        body:
          "Phone viewing should work from anywhere. We fix app drops, port issues and router changes so live and playback view stays smooth.",
        includes: [
          "P2P and port troubleshooting",
          "Router configuration for remote view",
          "Mobile app live view fix",
          "Playback stream diagnostics",
        ],
      },
      {
        slug: "access-credential-hygiene",
        title: "Access & Credential Hygiene",
        group: "Network, Software & Security",
        summary:
          "Rotating default passwords and removing ex-staff or unauthorized user accounts.",
        body:
          "Old passwords and unused accounts put your footage at risk. We change default logins and remove access for people who left.",
        includes: [
          "Default password change",
          "User account review",
          "Removal of ex-staff accounts",
          "Admin access cleanup",
        ],
      },
      {
        slug: "preventive-visits-logs",
        title: "Preventive Visits & Service Logs",
        group: "Reporting, Upgrades & On-Call Support",
        summary:
          "Scheduled quarterly or half-yearly checklists with written inspection reports.",
        body:
          "Planned visits catch problems before they cause a breakdown. Each visit follows a checklist and ends with a written report.",
        includes: [
          "Quarterly or half-yearly visits",
          "Checklist-based inspection",
          "Written service report",
          "Photo evidence of issues",
        ],
      },
      {
        slug: "breakdown-corrective-visits",
        title: "Breakdown & Corrective Visits",
        group: "Reporting, Upgrades & On-Call Support",
        summary:
          "Fast troubleshooting for black or striped feeds, beeping NVRs and missing recording windows.",
        body:
          "When a camera fails or the recorder beeps, we come quickly. We find the fault and restore recording in the same visit when possible.",
        includes: [
          "Rapid fault diagnosis",
          "Black and striped feed repair",
          "NVR alarm and beep troubleshooting",
          "Missing recording restoration",
        ],
      },
      {
        slug: "site-capacity-audits",
        title: "Site & Capacity Audits",
        group: "Reporting, Upgrades & On-Call Support",
        summary:
          "Reviewing blind spots after renovations and planning extra storage or cameras.",
        body:
          "Renovations and new shelves can create blind spots. We review your coverage and plan new cameras or storage as needed.",
        includes: [
          "Blind spot review",
          "Camera coverage mapping",
          "Storage capacity check",
          "Upgrade recommendation and quote",
        ],
      },
    ],
  },
  {
    slug: "printer-services",
    title: "Printer Services & AMC",
    menuTitle: "Printer Services",
    icon: "Printer",
    image: "/services/printer-services-1.jpg",
    images: [
      "/services/printer-services-1.jpg",
      "/services/printer-services-2.jpg",
      "/services/printer-services-3.jpg",
    ],
    imageAlt: "Technician servicing an open office laser printer",
    excerpt:
      "Inkjet, tank and laser printer repair, print head cleaning, roller replacement, scanner fixes and AMC plans.",
    intro:
      "We service inkjet, tank and laser printers and multifunction machines. From routine cleaning to board repair, our team keeps your printing running.",
    children: [
      {
        slug: "general-servicing-preventive",
        title: "General Servicing & Preventive Maintenance",
        group: "Routine Maintenance & Setup",
        summary:
          "Internal dusting, sensor checks, lubrication and calibration on a regular schedule.",
        body:
          "Regular servicing stops small print faults from growing. We dust inside the machine, check sensors, lubricate moving parts and calibrate.",
        includes: [
          "Internal dusting",
          "Sensor cleaning and checks",
          "Lubrication of moving parts",
          "Calibration and test prints",
        ],
      },
      {
        slug: "installation-connectivity",
        title: "Installation & Connectivity",
        group: "Routine Maintenance & Setup",
        summary:
          "USB and Wi-Fi setup, print server/network configuration, driver install and spooler fixes.",
        body:
          "We install the printer and connect it to your computer or office network. Driver and print spooler problems are fixed at the same time.",
        includes: [
          "Printer installation and setup",
          "USB and Wi-Fi connection",
          "Print server and network configuration",
          "Driver and spooler troubleshooting",
        ],
      },
      {
        slug: "print-quality-calibration",
        title: "Print Quality & Calibration",
        group: "Routine Maintenance & Setup",
        summary:
          "Alignment, banding and streaking fixes, color profiling and firmware updates.",
        body:
          "Lines, bands or faded colors spoil important documents. We adjust alignment, fix banding, set color profile and update firmware.",
        includes: [
          "Print alignment adjustment",
          "Banding and streaking fixes",
          "Color profiling",
          "Firmware updates",
        ],
      },
      {
        slug: "printhead-care",
        title: "Printhead Care",
        group: "Inkjet & Tank Printers",
        summary:
          "Cleaning cycles, manual flushing and printhead replacement for inkjet and tank printers.",
        body:
          "A blocked printhead causes blank lines and missing colors. We run cleaning cycles, flush the head and replace it when needed.",
        includes: [
          "Built-in cleaning cycles",
          "Manual printhead flushing",
          "Nozzle test and diagnosis",
          "Printhead replacement",
        ],
      },
      {
        slug: "ink-waste-management",
        title: "Ink & Waste Management",
        group: "Inkjet & Tank Printers",
        summary:
          "Cartridge and tank refills, CISS checks and waste ink pad replacement or reset.",
        body:
          "We refill and care for ink systems so printing costs stay low. The service covers CISS checks, waste pads and ink warnings.",
        includes: [
          "Cartridge and tank refilling",
          "CISS system check and repair",
          "Waste ink pad replacement",
          "Waste ink counter reset",
        ],
      },
      {
        slug: "imaging-fuser-work",
        title: "Toner, Drum & Fuser Repair",
        group: "Laser & Multifunction (MFP) Printers",
        summary:
          "Toner and drum replacement, toner powder refilling and fuser/heating unit repair for smudged or peeling prints.",
        body:
          "Smudged or peeling prints usually point to the fuser or drum. We replace worn parts, refill toner and repair the heating unit.",
        includes: [
          "Toner cartridge and drum replacement",
          "Toner powder refilling",
          "Fuser and heating unit repair",
          "Smudge and peeling print fixes",
        ],
      },
      {
        slug: "paper-path-feed",
        title: "Paper Path & Feed Repairs",
        group: "Laser & Multifunction (MFP) Printers",
        summary:
          "Pickup, feed, separation, pressure and Teflon roller replacement to clear chronic paper jams.",
        body:
          "Repeated paper jams wear out the rollers. We replace the worn rollers and clear the jam cause instead of just removing the paper.",
        includes: [
          "Pickup and feed roller replacement",
          "Separation and pressure roller replacement",
          "Teflon roller replacement",
          "Chronic paper jam troubleshooting",
        ],
      },
      {
        slug: "scanner-adf-repairs",
        title: "Scanner & ADF Repairs",
        group: "Laser & Multifunction (MFP) Printers",
        summary:
          "CIS/CCD lamp issues, flatbed glass alignment and ADF roller and hinge fixes.",
        body:
          "Scans that are dark, blurred or jammed can be repaired. We fix lamps, glass alignment and the document feeder.",
        includes: [
          "CIS/CCD lamp issue repair",
          "Flatbed glass alignment",
          "ADF roller and hinge repair",
          "Scan quality testing",
        ],
      },
      {
        slug: "board-power-electronics",
        title: "Board & Power Repair",
        group: "Board & Power Repairs",
        summary:
          "Formatter/logic board repair, SMPS power supply repair, USB/LAN port replacement and panel/display swaps.",
        body:
          "When the printer does not power on or the panel is dead, we repair the electronics. Board-level work saves the cost of a new machine.",
        includes: [
          "Formatter and logic board repair",
          "SMPS power supply repair",
          "USB and LAN port replacement",
          "Panel and display replacement",
        ],
      },
      {
        slug: "amc-annual-maintenance",
        title: "AMC – Annual Maintenance Contracts",
        group: "Board & Power Repairs",
        summary:
          "Scheduled visits, priority breakdown support and bundled spares for offices and institutions.",
        body:
          "An AMC gives you planned service and quick support all year. Choose a plan with scheduled visits, priority repairs and spare parts.",
        includes: [
          "Scheduled preventive visits",
          "Priority breakdown support",
          "Bundled spares option",
          "Support for offices and institutions",
        ],
      },
    ],
  },
];

export function getCategory(slug) {
  return serviceCategories.find((c) => c.slug === slug);
}

// Reuse the three photos of a category without showing the same photo on every page.
export function childImage(cat, index) {
  return cat.images[(index + Math.floor(index / 3)) % cat.images.length];
}
