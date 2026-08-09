export interface Skill {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "automation",
    title: "Industrial Automation",
    icon: "cpu",
    description: "PLC programming, industrial control systems and simulation environments.",
    skills: [
      { name: "Siemens TIA Portal", context: "PLC Programming · S7" },
      { name: "PLC Programming", context: "Ladder Logic · FBD" },
      { name: "S7 PLCs", context: "Industrial Control" },
      { name: "Factory I/O", context: "Simulation · Testing" },
      { name: "Control Systems", context: "Sequencing · Automation" },
      { name: "Industrial Automation", context: "Process Control" },
    ],
  },
  {
    id: "embedded",
    title: "Embedded Systems",
    icon: "microchip",
    description: "Microcontroller programming, hardware interfacing and embedded platform development.",
    skills: [
      { name: "C / C++", context: "Embedded Systems · Microcontrollers" },
      { name: "Arduino", context: "Prototyping · Sensors" },
      { name: "PIC16F877A", context: "Microcontroller · MikroC" },
      { name: "Raspberry Pi", context: "Linux · Edge Computing" },
      { name: "NVIDIA Jetson", context: "AI Edge · Vision" },
      { name: "Sensors & Actuators", context: "Hardware Interfacing" },
    ],
  },
  {
    id: "software",
    title: "Software Development",
    icon: "code",
    description: "Full-stack and desktop application development.",
    skills: [
      { name: "Python", context: "Automation · Data · Scripting" },
      { name: "JavaScript / TypeScript", context: "Frontend · Backend" },
      { name: "React", context: "Frontend Development" },
      { name: "Node.js", context: "Backend · REST APIs" },
      { name: "Electron", context: "Desktop Applications" },
      { name: "SQLite", context: "Local Database" },
    ],
  },
  {
    id: "networking",
    title: "Networking & Connected Systems",
    icon: "network",
    description: "IP networking, industrial communication protocols and IoT architectures.",
    skills: [
      { name: "TCP/IP Networking", context: "Network Configuration" },
      { name: "Industrial Communication", context: "Fieldbus · Protocols" },
      { name: "IoT", context: "Connected Devices · MQTT" },
      { name: "IP Cameras / CCTV", context: "Network Configuration" },
      { name: "DVR / NVR Systems", context: "Technical Installation" },
      { name: "Network Troubleshooting", context: "Diagnostics · Configuration" },
    ],
  },
  {
    id: "ai",
    title: "AI / Intelligent Systems",
    icon: "brain",
    description: "Machine learning foundations, computer vision and data analysis applied to engineering problems.",
    skills: [
      { name: "Machine Learning", context: "Supervised Learning · SVM" },
      { name: "Computer Vision", context: "Image Processing · OpenCV" },
      { name: "Signal Processing", context: "Data Analysis" },
      { name: "scikit-learn", context: "ML Development" },
      { name: "NumPy / Pandas", context: "Data Processing" },
      { name: "Matplotlib", context: "Visualization" },
    ],
  },
];
