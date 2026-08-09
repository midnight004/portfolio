export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  type: "work" | "freelance";
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "tech-installation",
    title: "Technical Installer — Electronic Security Systems",
    company: "IPS — Informatics Plus Security",
    period: "2023 – Present",
    type: "work",
    description:
      "Installation, configuration and maintenance of IP-based CCTV systems and electronic security infrastructure for commercial and residential clients.",
    responsibilities: [
      "Installation and configuration of IP cameras, DVR/NVR systems and access control equipment",
      "IP network configuration including static addressing, switch setup and router configuration",
      "Remote access setup via port forwarding, DDNS and mobile client configuration",
      "Hardware diagnostics and troubleshooting of network and camera connectivity issues",
      "Cable routing, mounting and site preparation for security installations",
      "Client-facing technical documentation and system handover",
    ],
    technologies: ["IP Cameras", "DVR/NVR", "TCP/IP Networking", "PoE Switches", "CCTV", "Network Configuration"],
  },
  {
    id: "technician-maintenance",
    title: "Technician — Hardware Maintenance",
    company: "Parc Mall Sétif",
    period: "2024 – 2025",
    type: "work",
    description:
      "Technical maintenance and repair of electronic entertainment machines, requiring combined hardware and software diagnostic skills.",
    responsibilities: [
      "Electronic diagnostics and repair of hardware faults in arcade and entertainment machines",
      "PCB-level inspection and component identification for fault isolation",
      "Software and firmware troubleshooting including boot failures and configuration issues",
      "Preventive maintenance scheduling and routine inspection procedures",
      "Spare parts management and repair documentation",
    ],
    technologies: ["Electronics", "PCB Diagnostics", "Hardware Troubleshooting", "Firmware", "Maintenance"],
  },
  {
    id: "freelance-dev",
    title: "Freelance Web Developer",
    company: "Independent",
    period: "2021 – 2024",
    type: "freelance",
    description:
      "Frontend and full-stack web development for small business clients, delivering custom web applications and desktop tools.",
    responsibilities: [
      "Frontend development using React for client-facing web applications",
      "Backend API development with Node.js and RESTful architecture",
      "Database design and integration (SQLite, local storage solutions)",
      "Client requirement gathering, technical planning and project delivery",
      "Desktop application development using Electron for offline use cases",
    ],
    technologies: ["React", "Node.js", "JavaScript", "Electron", "SQLite", "REST APIs", "CSS/Tailwind"],
  },
];
