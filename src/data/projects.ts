export type ProjectCategory = "automation" | "embedded" | "software" | "ai" | "networking";

export interface ProjectDetail {
  overview: string;
  problem: string;
  objective: string;
  architecture?: string;
  implementation: string;
  challenges: string;
  solution: string;
  results: string;
  learnings: string;
  // Extra fields used by PLC/automation projects
  myContribution?: string;
  controlStrategy?: string;
  simulationSetup?: string;
  skills?: string[];
}

// Optional media gallery — images + video for full case study view
export interface ProjectMedia {
  images: { src: string; caption: string }[];
  video?: { src: string; poster?: string; label: string };
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  shortDescription: string;
  category: ProjectCategory;
  categoryLabel: string;
  technologies: string[];
  image: string;
  media?: ProjectMedia;
  github?: string;
  demo?: string;
  featured: boolean;
  detail: ProjectDetail;
}

export const projects: Project[] = [
  // ─── AUTOMATED PALLETIZING SYSTEM (upgraded with real media) ───────────────
  {
    id: "palletizing-system",
    title: "Automated Palletizing System",
    subtitle: "PLC-Based Industrial Palletizing Cell | Siemens S7-1500 · TIA Portal · S7-PLCSIM Advanced · Factory I/O",
    shortDescription:
      "PLC-controlled palletizing cell integrating conveyors, box handling, pallet positioning and coordinated machine sequencing using Siemens S7-1500, PLCSIM Advanced and Factory I/O.",
    category: "automation",
    categoryLabel: "Industrial Automation",
    technologies: [
      "Siemens TIA Portal",
      "S7-1500",
      "S7-PLCSIM Advanced",
      "Factory I/O",
      "Ladder Logic (LAD)",
      "FB / DB / OB1",
      "Timers",
      "CTU Counters",
      "Sequential Control",
    ],
    image: "/PALLEITIZER/pall-01.png",
    media: {
      images: [
        { src: "/PALLEITIZER/pall-01.png", caption: "Factory I/O — Complete palletizing cell overview" },
        { src: "/PALLEITIZER/pall-02.png", caption: "TIA Portal — PLC program with S7-PLCSIM Advanced running" },
        { src: "/PALLEITIZER/pall-03.png", caption: "Factory I/O — Sensor/actuator mapping with active PLC connection" },
      ],
      video: { src: "https://www.youtube.com/embed/KHRTs7Sx-lM", poster: "/PALLEITIZER/pall-01.png", label: "Live Factory I/O Simulation" },
    },
    featured: true,
    detail: {
      overview:
        "A complete PLC control solution for a virtual automated palletizing cell developed using Siemens TIA Portal, S7-1500 and S7-PLCSIM Advanced connected to a Factory I/O production environment. The system coordinates multiple material-handling mechanisms — box feeder, pallet feeder, conveyors, turntable, push mechanism, clamp, elevator and exit conveyor — executing a full palletizing sequence from box arrival to completed pallet exit.",
      problem:
        "Coordinating multiple independent mechanisms — conveyors, turntable, push mechanism, clamp and elevator — so that each operation begins only when the previous one is safely completed is a fundamental challenge in industrial automation. The system must handle the full palletizing sequence reliably across repeated cycles without conflicting actuator states.",
      objective:
        "Coordinate the complete palletizing process: pallet feeding and positioning, box feeding and detection, box transfer and orientation via turntable, pushing and clamping, elevator movement for layer stacking, and final pallet exit — all in the correct, interlocked sequence.",
      myContribution:
        "I designed and implemented the complete PLC control software and architecture. The Factory I/O palletizing cell is the simulation environment. My work covers the full PLC control logic, structured FB/DB architecture, sequencing, interlock design, counter and timer implementation, operator control structure, and simulation integration using S7-PLCSIM Advanced.",
      architecture:
        "Factory I/O (virtual production cell)\n  ↕  OPC communication\nS7-PLCSIM Advanced (virtual S7-1500 PLC)\n  ↕  TIA Portal download\nTIA Portal — PLC Program\n  OB1          → Main program coordination\n  Function Blocks (FBs) → Machine-specific control\n  Data Blocks (DBs)     → Persistent state data\n  Timers               → Timed actions and delays\n  CTU Counters         → Production event counting",
      controlStrategy:
        "The PLC program implements sequential process control coordinating all machine components. Timers ensure correct operation durations and sequencing delays. CTU counters track process events during the palletizing cycle. The operator control structure includes Start, Stop, Reset and Emergency Stop. Interlocks prevent conflicting actuator states. The system supports automatic process execution and manual control modes.",
      simulationSetup:
        "Factory I/O provides the 3D industrial simulation with realistic sensors and actuators. S7-PLCSIM Advanced runs a virtual Siemens S7-1500 on the PC. TIA Portal downloads the PLC program to the virtual controller. The Factory I/O I/O configuration is mapped to the PLC's input/output tags, establishing real-time communication between simulation and PLC logic.",
      implementation:
        "The PLC program was structured using OB1 for main coordination, with Function Blocks for machine-specific control logic and Data Blocks for persistent state data. Ladder Logic was used throughout. Timers coordinate timed operations and delays. CTU counters track palletizing events. The program was downloaded to S7-PLCSIM Advanced and tested against the Factory I/O simulation in a closed-loop virtual environment.",
      challenges:
        "The primary challenge was designing reliable interlocks so that each mechanism — turntable, push, clamp, elevator — only activates when the preceding operation is safely completed. Counter and timer logic needed to handle the complete palletizing cycle including detecting pallet-full conditions and triggering correct exit sequencing.",
      solution:
        "Used a structured state-based approach in Ladder Logic with SET/RESET coils ensuring each sequence step executes exactly once. Timers provide operation timeouts. Counters reset correctly at cycle boundaries. S7-PLCSIM Advanced allowed iterative testing of each sequence step before running the full cycle.",
      results:
        "The complete virtual palletizing cell was successfully controlled through the Siemens PLC program and validated in Factory I/O. The system coordinates all material-handling mechanisms and executes the palletizing process through the programmed automation sequence.",
      skills: [
        "Industrial Automation", "PLC Programming", "Siemens TIA Portal", "S7-1500",
        "S7-PLCSIM Advanced", "Factory I/O", "Sequential Control", "Conveyor Automation",
        "Timers & Counters", "Interlocks", "Machine Control", "Simulation & Validation",
      ],
      learnings:
        "This project developed my ability to coordinate complex multi-actuator industrial sequences, structure PLC programs using FB/DB architecture for maintainability, and validate automation logic in a closed-loop virtual environment before physical deployment.",
    },
  },

  // ─── AUTOMATED SORTING BY HEIGHT (new project) ────────────────────────────
  {
    id: "sorting-by-height",
    title: "Automated Sorting by Height",
    subtitle: "PLC-Based Sorting System | Siemens TIA Portal V19 · S7-1200 CPU 1214C · S7-PLCSIM V19 · Factory I/O",
    shortDescription:
      "PLC-based automated sorting system using Siemens TIA Portal, S7-PLCSIM and Factory I/O to classify and route boxes by height — complete control implementation on the Factory I/O 'Sorting by Height (Advanced)' scene.",
    category: "automation",
    categoryLabel: "Industrial Automation",
    technologies: [
      "Siemens TIA Portal V19",
      "S7-1200 CPU 1214C",
      "S7-PLCSIM V19",
      "Factory I/O",
      "Ladder Logic (LAD)",
      "FB / DB / OB1",
      "Sequential Control",
      "Sensor-Based Sorting",
    ],
    image: "/SORT BY HEIGHT ADV/sort-01.png",
    media: {
      images: [
        { src: "/SORT BY HEIGHT ADV/sort-01.png", caption: "Factory I/O — Complete sorting machine overview" },
        { src: "/SORT BY HEIGHT ADV/sort-02.png", caption: "TIA Portal — PLC program structure and Function Blocks" },
        { src: "/SORT BY HEIGHT ADV/sort-03.png", caption: "S7-PLCSIM V19 — Virtual PLC running the control program" },
        { src: "/SORT BY HEIGHT ADV/sort-04.png", caption: "Factory I/O — I/O mapping and simulation interface" },
      ],
      video: { src: "https://www.youtube.com/embed/8cwVARHYwYQ", poster: "/SORT BY HEIGHT ADV/sort-01.png", label: "Live Factory I/O Simulation" },
    },
    featured: false,
    detail: {
      overview:
        "A complete PLC control solution for an automated material-sorting process in which cardboard boxes are classified into two categories according to their height and automatically routed through a conveyor and turntable system. Developed using Siemens TIA Portal V19, S7-1200 CPU 1214C, S7-PLCSIM V19 and the Factory I/O 'Sorting by Height (Advanced)' scene. The Factory I/O scene is the simulation environment; the complete PLC control implementation was designed and programmed by me.",
      problem:
        "Automating a multi-category sorting process requires detecting incoming items, classifying them based on a physical property — here box height — and reliably routing each item to the correct output without errors across repeated cycles. Designing clean manual/automatic mode separation and reliable interlocks adds further complexity.",
      objective:
        "Automate the complete sorting cycle: detect an incoming box, determine height category, coordinate conveyor movement, control the turntable/diverting mechanism, route the box to the correct output conveyor, and return to ready state — reliably across repeated cycles.",
      myContribution:
        "I designed and implemented the complete PLC control software. The Factory I/O 'Sorting by Height (Advanced)' scene is the simulation environment. My contribution covers the full PLC control logic, structured FB/DB/OB1 architecture, Automatic and Manual operating modes, sequence logic, interlock design, safety functions and simulation integration using S7-PLCSIM V19.",
      architecture:
        "Factory I/O (virtual sorting machine)\n  ↕  OPC communication\nS7-PLCSIM V19 (virtual S7-1200 CPU 1214C)\n  ↕  TIA Portal V19 download\nTIA Portal V19 — PLC Program\n  OB1               → Main program execution\n  Function Blocks (FBs) → Modular machine control\n  Data Blocks (DBs)     → State and process data\n  Ladder Logic (LAD)    → All control rungs\n\nArchitecture structured for readability, maintainability,\ntestability and separation of machine functions.",
      controlStrategy:
        "Two operating modes: Automatic Mode — complete sorting sequence executes automatically based on sensor states and programmed logic; Manual Mode — operator controls the machine for commissioning and troubleshooting. Control functions: Start, Stop, Reset, Emergency Stop, sensor-based sequencing, interlocks, safe actuator sequencing and process-state management with recovery/reset behaviour. PLC inputs cover box detection, height classification, position feedback and operator commands. PLC outputs control the feeder conveyor, entry conveyor, turntable/diverting mechanism, left and right output conveyors, and status indicators.",
      simulationSetup:
        "Factory I/O renders the 3D sorting machine with realistic sensor and actuator signals. S7-PLCSIM V19 runs a virtual Siemens S7-1200 on the PC. TIA Portal V19 develops and downloads the PLC program to the virtual controller. Tested as a closed-loop virtual automation environment to ensure correct sorting across multiple cycles.",
      implementation:
        "The PLC program uses OB1 for main execution, Function Blocks for modular machine logic and Data Blocks for state data. Automatic and Manual modes are implemented as separate control paths within the ladder logic. The sorting sequence uses sensor-driven transitions: box detected → height classified → conveyor advances → turntable positions → box routed → system resets. All transitions are interlocked to prevent concurrent conflicting operations.",
      challenges:
        "Designing clean separation between Automatic and Manual modes within ladder logic required careful state management. Ensuring the turntable operated only when the box was correctly positioned — and the conveyor did not advance until the turntable completed movement — required reliable interlocking. Handling boxes arriving before the system fully reset also needed to be addressed.",
      solution:
        "Implemented explicit state variables to track operating mode and sequence position. Turntable movement is gated by a position confirmation input. Conveyor advance is gated by turntable completion. A reset sequence clears all state variables before accepting the next box. Tested edge cases in S7-PLCSIM V19 before running full cycles.",
      results:
        "The complete PLC control system was successfully connected to Factory I/O via S7-PLCSIM V19 and validated through simulation. The virtual machine executes the sorting cycle reliably — detecting boxes, classifying by height, routing to the correct output, and resetting for the next cycle.",
      skills: [
        "PLC Programming", "Industrial Automation", "Siemens TIA Portal V19", "S7-1200",
        "S7-PLCSIM V19", "Factory I/O", "Ladder Logic", "FB/DB Architecture",
        "Sequential Control", "Sensor-Based Sorting", "Manual/Automatic Modes",
        "Interlocking", "Industrial Simulation", "System Validation",
      ],
      learnings:
        "This project strengthened my ability to structure PLC programs for testability and maintainability, implement dual-mode machine control cleanly in ladder logic, and validate sorting logic systematically in a virtual environment.",
    },
  },

  // ─── GESTION STOCK PRO ────────────────────────────────────────────────────
  {
    id: "gestion-stock-pro",
    title: "Gestion Stock Pro",
    shortDescription:
      "A full-featured desktop inventory and point-of-sale management application built with Electron, React and SQLite — designed for small retail businesses with offline-first operation.",
    category: "software",
    categoryLabel: "Software Development",
    technologies: ["Electron", "React", "JavaScript", "Node.js", "SQLite", "Recharts", "IPC", "ESC/POS"],
    image: "/projects/gestion-stock.svg",
    featured: false,
    detail: {
      overview:
        "Gestion Stock Pro is a complete desktop application for inventory management and point-of-sale (POS) operations. Built for small retail businesses in Algeria, it operates fully offline with a local SQLite database, covering sales, purchases, stock tracking, supplier management, debt tracking and receipt printing.",
      problem:
        "Small retail businesses often rely on manual record-keeping or expensive cloud-based SaaS solutions with poor offline support. The goal was to build a complete, reliable and affordable desktop solution that works without internet connectivity.",
      objective:
        "Develop a production-ready desktop application providing full POS, inventory, purchasing, financial tracking and reporting functionality — packaged as an installable Windows application.",
      architecture:
        "Frontend (React) → Electron Main Process via IPC → Node.js business logic layer → SQLite local database. The UI layer communicates exclusively through IPC channels, keeping the database logic isolated in the main process. Recharts is used for dashboard analytics visualization.",
      implementation:
        "The application was built with Electron as the desktop shell. React handles the entire frontend UI including POS terminal, inventory grid, supplier/client management and reporting dashboards. SQLite provides persistent local storage for all business data. IPC bridges were defined for each data domain. Receipt printing uses ESC/POS protocol for thermal printer integration.",
      challenges:
        "Designing a reliable IPC communication layer for concurrent reads/writes, implementing ESC/POS receipt printing across printer models, and writing efficient SQL aggregation queries for the analytics dashboard.",
      solution:
        "Defined typed IPC channels per domain with synchronous SQLite transactions for write operations. Receipt printing abstracted into a printer service layer. SQL queries for analytics optimized with proper indexing.",
      results:
        "A fully functional installable Windows application covering POS terminal, inventory management, sales/purchase history, debt tracking, low-stock alerts, expiry management, supplier/client directories and dashboard analytics.",
      learnings:
        "This project gave me strong practical experience in full-stack desktop application development, multi-process Electron architecture, local database design and building complete production software.",
    },
  },

  // ─── EMBEDDED SENSOR SYSTEM ───────────────────────────────────────────────
  {
    id: "embedded-sensor-system",
    title: "Embedded Sensor Monitoring System",
    shortDescription:
      "A microcontroller-based sensor acquisition and display system built with PIC16F877A / Arduino, featuring ADC reading, LCD display, timer-based interrupts and threshold alerting.",
    category: "embedded",
    categoryLabel: "Embedded Systems",
    technologies: ["C", "PIC16F877A", "MikroC", "Arduino", "Proteus", "ADC", "Timers", "Interrupts", "LCD", "Sensors"],
    image: "/projects/embedded-sensor.svg",
    featured: false,
    detail: {
      overview:
        "A microcontroller-based embedded system that acquires sensor data, processes readings using ADC, displays values on a character LCD, triggers interrupt-driven threshold alerts and logs data periodically using timer-based routines.",
      problem:
        "Designing a reliable embedded acquisition system requires careful management of hardware resources: ADC timing, interrupt handling, LCD communication and power efficiency.",
      objective:
        "Implement a functional embedded monitoring system demonstrating ADC acquisition, interrupt-driven event handling, real-time LCD display and configurable threshold alerting on a PIC/Arduino platform.",
      architecture:
        "Sensor → ADC → Microcontroller (PIC16F877A / Arduino) → Data Processing → LCD Display + Alert Output. Timer interrupts drive periodic sampling.",
      implementation:
        "Written in C using MikroC for PIC. ADC configured for continuous sampling. Timer1 used for periodic interrupts. LCD interface uses 4-bit parallel mode. Threshold comparison runs in main loop. Validated in Proteus simulation before hardware implementation.",
      challenges:
        "Balancing ADC timing and LCD refresh without flickering or missed readings. Configuring interrupt priorities to prevent conflicts between timer and external interrupts.",
      solution:
        "Separated ADC sampling (interrupt-driven) from LCD refresh (main loop, rate-limited). Configured interrupt priorities correctly. Added debounce logic on external interrupt lines.",
      results:
        "Working embedded system that continuously acquires sensor data, displays real-time values on LCD and triggers threshold alerts. Validated in Proteus simulation and on hardware.",
      learnings:
        "Reinforced understanding of microcontroller peripheral configuration, interrupt-driven design and real-time embedded systems constraints.",
    },
  },

  // ─── ML CLASSIFICATION ────────────────────────────────────────────────────
  {
    id: "ml-classification",
    title: "Signal Classification with SVM",
    shortDescription:
      "A machine learning project applying Support Vector Machines with RBF kernel to classify industrial signal data, with feature extraction, model evaluation and performance visualization.",
    category: "ai",
    categoryLabel: "AI / Machine Learning",
    technologies: ["Python", "scikit-learn", "SVM", "RBF Kernel", "NumPy", "Pandas", "Matplotlib", "Signal Processing"],
    image: "/projects/ml-svm.svg",
    featured: false,
    detail: {
      overview:
        "A supervised ML project implementing SVM classification with Gaussian RBF kernel for signal/industrial dataset classification, covering dataset preparation, feature extraction, model training, hyperparameter tuning and evaluation.",
      problem:
        "Classifying signals or industrial data manually is time-consuming and error-prone. The goal was to apply a well-understood ML algorithm (SVM) to automate classification and evaluate its performance rigorously.",
      objective:
        "Build a complete ML pipeline from raw data to trained classifier, with proper train/test splitting, hyperparameter optimization (C, gamma), cross-validation and performance metrics.",
      architecture:
        "Raw Data → Preprocessing (normalization, feature extraction) → Train/Test Split → SVM (RBF) Training → Hyperparameter Tuning (Grid Search) → Evaluation → Visualization.",
      implementation:
        "Implemented using Python and scikit-learn. Data preprocessed with Pandas and NumPy. SVM with RBF kernel trained. Grid search with cross-validation used to find optimal C and gamma. Evaluated using accuracy, confusion matrix and classification report. Visualized using Matplotlib.",
      challenges:
        "Selecting meaningful features from raw signal data. Avoiding data leakage between train/test sets. Managing grid search computation time.",
      solution:
        "Used scikit-learn Pipeline objects to ensure preprocessing fitted only on training data. Feature selection guided by correlation analysis. Grid search limited to practical parameter range.",
      results:
        "Strong classification accuracy on the test set. Confusion matrix confirmed reliable class separation. Decision boundary visualization validated the trained model.",
      learnings:
        "Practical experience building ML pipelines, evaluating model performance rigorously, and understanding when SVM is appropriate compared to more complex models.",
    },
  },

  // ─── CCTV NETWORKING ──────────────────────────────────────────────────────
  {
    id: "cctv-networking",
    title: "IP Security System Deployment",
    shortDescription:
      "Design, installation and configuration of IP CCTV systems including camera placement, DVR/NVR setup, IP network configuration, remote access and system troubleshooting.",
    category: "networking",
    categoryLabel: "Networking & Systems",
    technologies: ["IP Cameras", "DVR / NVR", "TCP/IP", "Network Configuration", "CCTV", "Remote Access", "Troubleshooting"],
    image: "/projects/cctv.svg",
    featured: false,
    detail: {
      overview:
        "Professional installation and configuration of IP-based security systems, including camera placement, IP network setup, DVR/NVR configuration, remote monitoring and technical troubleshooting.",
      problem:
        "Deploying reliable IP security systems requires understanding both network architecture and hardware configuration: IP address conflicts, image quality optimization, remote access setup and multi-vendor hardware integration.",
      objective:
        "Deploy functional, reliable IP CCTV systems with proper network configuration, remote monitoring capability and documented troubleshooting procedures.",
      architecture:
        "IP Cameras → PoE Switch / DVR/NVR → Local Network → Router (port forwarding / DDNS) → Remote Monitoring via mobile/desktop client.",
      implementation:
        "Site surveys for optimal camera placement. Static IP addressing schemes configured. DVR/NVR units set up with recording schedules. Router port forwarding and DDNS configured for remote access. Cameras tested for image quality, motion detection and recording reliability.",
      challenges:
        "IP address conflicts between multi-vendor cameras. Varying RTSP stream formats. Remote access configuration through NAT environments.",
      solution:
        "Documented standard IP addressing per installation. Used ONVIF-compatible clients to normalize stream handling. Configured DDNS with router-side automation.",
      results:
        "Multiple fully operational IP security systems with remote monitoring, motion recording and appropriate camera coverage, delivered with client documentation.",
      learnings:
        "Strengthened practical understanding of IP networking in real environments — particularly the gap between theoretical network knowledge and field reality.",
    },
  },
];
