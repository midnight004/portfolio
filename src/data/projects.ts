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
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  categoryLabel: string;
  technologies: string[];
  image: string; // Path to image in /public/projects/
  github?: string;
  demo?: string;
  featured: boolean;
  detail: ProjectDetail;
}

export const projects: Project[] = [
  {
    id: "palletizing-system",
    title: "Automated Palletizing System",
    shortDescription:
      "A fully automated palletizing system programmed in Siemens TIA Portal with Factory I/O simulation, implementing conveyor sequencing, box detection and pallet management.",
    category: "automation",
    categoryLabel: "Industrial Automation",
    technologies: [
      "Siemens TIA Portal",
      "S7 PLC",
      "Ladder Logic",
      "Factory I/O",
      "Sensors",
      "Actuators",
      "Counters",
    ],
    image: "/projects/palletizing.svg",
    featured: true,
    detail: {
      overview:
        "An automated palletizing system designed to handle box sorting, conveyor control, counting and pallet stacking. The system is programmed using Siemens TIA Portal and tested in Factory I/O simulation environment, demonstrating a complete industrial automation workflow.",
      problem:
        "Manual palletizing in industrial environments is inefficient, error-prone and unsustainable at production scale. The challenge was to design a reliable automated system that could detect, count and arrange boxes on pallets in a defined sequence without human intervention.",
      objective:
        "Design and program a PLC-controlled palletizing system that integrates conveyor control, part detection, counting logic and pallet positioning into a reliable, sequenced automation workflow.",
      architecture:
        "The system follows a layered automation architecture: Physical sensors detect box positions on the conveyor → PLC processes inputs and executes ladder logic sequences → Actuators (conveyors, pushers, stoppers) carry out the physical operations → Counters track boxes per layer and layers per pallet → System resets for the next cycle.",
      implementation:
        "The PLC program was structured into functional blocks handling: conveyor start/stop logic, sensor-triggered box detection, counter-controlled layer completion, and pallet position management. TIA Portal's LAD (Ladder Logic) was used for all sequencing. Factory I/O provided the 3D simulation environment connected via OPC DA to TIA Portal, enabling real-time hardware-in-the-loop testing.",
      challenges:
        "The primary challenge was synchronizing multiple conveyor belts and actuators without race conditions. Counter logic needed to correctly track boxes per row and rows per pallet, then reset the pallet conveyor at the right moment. Edge cases such as sensor noise and simultaneous triggers required careful debounce logic.",
      solution:
        "Implemented a state-machine approach in ladder logic with clearly defined steps, using SET/RESET coils to ensure each sequence step executed exactly once. Counters were structured with proper reset conditions. OPC connectivity between TIA Portal and Factory I/O was verified step by step.",
      results:
        "The system successfully completed full palletizing cycles in simulation: detecting boxes, arranging them in configurable rows and layers, completing pallet stacking and resetting for the next cycle. The logic was validated against several edge cases including partial pallets and sensor interruptions.",
      learnings:
        "This project deepened my understanding of industrial PLC programming best practices, ladder logic structuring for complex sequences, and the importance of hardware-in-the-loop simulation for validating automation logic before deployment.",
    },
  },
  {
    id: "gestion-stock-pro",
    title: "Gestion Stock Pro",
    shortDescription:
      "A full-featured desktop inventory and point-of-sale management application built with Electron, React and SQLite — designed for small retail businesses with offline-first operation.",
    category: "software",
    categoryLabel: "Software Development",
    technologies: [
      "Electron",
      "React",
      "JavaScript",
      "Node.js",
      "SQLite",
      "Recharts",
      "IPC",
      "ESC/POS",
    ],
    image: "/projects/gestion-stock.svg",
    github: "https://github.com/rabah-bouguezel/gestion-stock-pro", // Update with real URL
    featured: true,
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
        "The application was built with Electron as the desktop shell. React handles the entire frontend UI including POS terminal, inventory grid, supplier/client management and reporting dashboards. SQLite provides persistent local storage for all business data. IPC bridges were defined for each data domain (products, sales, purchases, clients, suppliers). Receipt printing uses ESC/POS protocol for thermal printer integration. Low-stock alerts and expiry tracking run as background checks on application launch.",
      challenges:
        "The most complex aspect was designing a reliable IPC communication layer that handled concurrent reads/writes without data corruption, particularly during peak POS usage. Implementing ESC/POS receipt printing required handling different printer configurations. The analytics module required efficient SQL aggregation queries to avoid UI lag.",
      solution:
        "Defined typed IPC channels per domain with synchronous SQLite transactions for write operations. Receipt printing was abstracted into a printer service layer supporting multiple printer models. SQL queries for analytics were optimized with proper indexing and limited to required date ranges.",
      results:
        "A fully functional, installable desktop application covering all targeted features: POS terminal, inventory management, sales/purchase history, debt tracking, low-stock alerts, expiry date management, supplier/client directories, and a dashboard with sales analytics charts.",
      learnings:
        "This project gave me strong practical experience in full-stack desktop application development, multi-process Electron architecture, local database design and the challenge of building complete production software outside of an academic environment.",
    },
  },
  {
    id: "embedded-sensor-system",
    title: "Embedded Sensor Monitoring System",
    shortDescription:
      "A microcontroller-based sensor acquisition and display system built with PIC16F877A / Arduino, featuring ADC reading, LCD display, timer-based interrupts and threshold alerting.",
    category: "embedded",
    categoryLabel: "Embedded Systems",
    technologies: [
      "C",
      "PIC16F877A",
      "MikroC",
      "Arduino",
      "Proteus",
      "ADC",
      "Timers",
      "Interrupts",
      "LCD",
      "Sensors",
    ],
    image: "/projects/embedded-sensor.svg",
    featured: true,
    detail: {
      overview:
        "A microcontroller-based embedded system that acquires sensor data (temperature, analog inputs), processes readings using ADC, displays values on a character LCD, triggers interrupt-driven threshold alerts and logs data periodically using timer-based routines.",
      problem:
        "Designing a reliable embedded acquisition system requires careful management of hardware resources: ADC timing, interrupt handling, LCD communication and power efficiency. The challenge was to build a real-time system that remains responsive under continuous sensor acquisition.",
      objective:
        "Implement a functional embedded monitoring system demonstrating ADC acquisition, interrupt-driven event handling, real-time LCD display and configurable threshold alerting on a PIC/Arduino platform.",
      architecture:
        "Sensor → ADC → Microcontroller (PIC16F877A / Arduino) → Data Processing → LCD Display + Alert Output. Timer interrupts drive periodic sampling. External interrupt lines handle alert conditions.",
      implementation:
        "The system was written in C using MikroC for PIC development. The ADC module was configured for continuous sampling. Timer1 was used for periodic interrupts to trigger sensor reads. The LCD interface used a 4-bit parallel mode for efficiency. Threshold comparison logic ran in the main loop, with interrupt handlers managing alert output states. The design was validated in Proteus simulation before hardware implementation.",
      challenges:
        "ADC timing and LCD refresh needed to be balanced without introducing visible flickering or missed sensor readings. Interrupt nesting required careful priority configuration to avoid conflicts between timer and external interrupts.",
      solution:
        "Separated ADC sampling (interrupt-driven) from LCD refresh (main loop, rate-limited) to avoid contention. Configured interrupt priorities correctly in the PIC configuration registers. Added debounce logic on external interrupt lines.",
      results:
        "A working embedded system that continuously acquires sensor data, displays real-time values on LCD, and correctly triggers threshold alerts. Validated in Proteus simulation and on hardware.",
      learnings:
        "This project reinforced my understanding of microcontroller peripheral configuration, interrupt-driven design patterns, and the challenges of real-time embedded systems where every clock cycle matters.",
    },
  },
  {
    id: "ml-classification",
    title: "Signal Classification with SVM",
    shortDescription:
      "A machine learning project applying Support Vector Machines with RBF kernel to classify industrial or signal data, with feature extraction, model evaluation and performance visualization.",
    category: "ai",
    categoryLabel: "AI / Machine Learning",
    technologies: [
      "Python",
      "scikit-learn",
      "SVM",
      "RBF Kernel",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Signal Processing",
    ],
    image: "/projects/ml-svm.svg",
    featured: false,
    detail: {
      overview:
        "A supervised machine learning project implementing SVM classification with Gaussian RBF kernel for signal or industrial dataset classification. The project covers dataset preparation, feature extraction, model training, hyperparameter tuning and evaluation with visualization.",
      problem:
        "Classifying signals or industrial data manually is time-consuming and error-prone. The goal was to apply a well-understood ML algorithm (SVM) to automate classification and evaluate its performance rigorously.",
      objective:
        "Build a complete ML pipeline from raw data to trained classifier, with proper train/test splitting, hyperparameter optimization (C, gamma), cross-validation and performance metrics.",
      architecture:
        "Raw Data → Preprocessing (normalization, feature extraction) → Train/Test Split → SVM (RBF) Training → Hyperparameter Tuning (Grid Search) → Evaluation (accuracy, confusion matrix, classification report) → Visualization.",
      implementation:
        "Implemented using Python and scikit-learn. Data was loaded and preprocessed using Pandas and NumPy. Features were extracted and normalized. An SVM classifier with RBF kernel was trained. Grid search with cross-validation was used to find optimal C and gamma values. The model was evaluated using accuracy score, confusion matrix and classification report. Results were visualized using Matplotlib.",
      challenges:
        "Selecting meaningful features from raw signal data required domain knowledge. Hyperparameter tuning via grid search was computationally expensive. Ensuring there was no data leakage between train and test sets required careful pipeline design.",
      solution:
        "Used scikit-learn Pipeline objects to ensure preprocessing was fitted only on training data. Feature selection was guided by correlation analysis. Grid search was limited to a reasonable parameter grid to keep compute time practical.",
      results:
        "The trained SVM achieved strong classification accuracy on the test set. Confusion matrix analysis identified the most common misclassification pairs. Decision boundary visualization confirmed the model learned meaningful class separations.",
      learnings:
        "This project gave me practical experience building ML pipelines, evaluating model performance rigorously (beyond simple accuracy), and understanding when SVM is an appropriate choice compared to more complex models.",
    },
  },
  {
    id: "cctv-networking",
    title: "IP Security System Deployment",
    shortDescription:
      "Design, installation and configuration of IP CCTV systems including camera placement, DVR/NVR setup, IP network configuration, remote access and system troubleshooting.",
    category: "networking",
    categoryLabel: "Networking & Systems",
    technologies: [
      "IP Cameras",
      "DVR / NVR",
      "TCP/IP",
      "Network Configuration",
      "CCTV",
      "Remote Access",
      "Troubleshooting",
    ],
    image: "/projects/cctv.svg",
    featured: false,
    detail: {
      overview:
        "Professional installation and configuration of IP-based security systems, including camera placement, IP network setup, DVR/NVR configuration, remote monitoring and ongoing technical troubleshooting.",
      problem:
        "Deploying reliable IP security systems requires understanding both network architecture and hardware configuration. Common challenges include IP address conflicts, image quality optimization, remote access setup and hardware integration with varying vendor equipment.",
      objective:
        "Deploy functional, reliable IP CCTV systems with proper network configuration, remote monitoring capability and documented troubleshooting procedures.",
      architecture:
        "IP Cameras → PoE Switch / DVR/NVR → Local Network → Router (port forwarding / DDNS) → Remote Monitoring via mobile/desktop client.",
      implementation:
        "Performed site surveys to determine optimal camera placement for coverage. Configured static IP addressing schemes for camera networks. Set up DVR/NVR units with appropriate recording schedules and retention policies. Configured router port forwarding and DDNS for remote access. Tested all cameras for image quality, motion detection and recording reliability.",
      challenges:
        "IP address conflicts between cameras from different vendors. Varying RTSP stream formats requiring codec compatibility checks. Remote access configuration through firewalls and NAT environments.",
      solution:
        "Documented standard IP addressing schemes per installation. Used ONVIF-compatible clients to normalize stream handling. Configured DDNS with router-side automation for reliable remote access.",
      results:
        "Multiple fully operational IP security systems with remote monitoring, motion recording and appropriate camera coverage. All installations delivered with basic documentation for client reference.",
      learnings:
        "Strengthened practical understanding of IP networking in real environments — particularly the gap between theoretical network knowledge and the reality of configuring diverse hardware under field conditions.",
    },
  },
];
