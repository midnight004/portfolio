export interface ResearchInterest {
  id: string;
  title: string;
  icon: string;
  description: string;
  keywords: string[];
}

export const researchInterests: ResearchInterest[] = [
  {
    id: "industrial-ai",
    title: "Industrial AI",
    icon: "brain",
    description:
      "Applying machine learning and intelligent algorithms to automation, predictive maintenance and industrial process optimization.",
    keywords: ["Predictive Maintenance", "Anomaly Detection", "Industrial ML", "Process Optimization"],
  },
  {
    id: "robotics",
    title: "Robotics",
    icon: "bot",
    description:
      "Interested in industrial robot programming, motion planning, human-robot interaction and robotic system integration within manufacturing environments.",
    keywords: ["Industrial Robots", "Motion Planning", "HRI", "Robot Programming"],
  },
  {
    id: "cyber-physical",
    title: "Cyber-Physical Systems",
    icon: "network",
    description:
      "Systems combining sensing, computation, communication and physical processes for intelligent, responsive industrial applications.",
    keywords: ["CPS", "Embedded Control", "Real-Time Systems", "Sensor Fusion"],
  },
  {
    id: "embedded-systems",
    title: "Embedded & Real-Time Systems",
    icon: "cpu",
    description:
      "Resource-constrained computing, real-time operating systems and reliable embedded software for industrial and safety-critical applications.",
    keywords: ["RTOS", "Microcontrollers", "Embedded Linux", "Real-Time Control"],
  },
  {
    id: "iot-industry",
    title: "Industrial IoT",
    icon: "wifi",
    description:
      "Connected industrial devices, sensor networks, data acquisition pipelines and edge computing architectures for smart manufacturing.",
    keywords: ["IIoT", "MQTT", "Edge Computing", "Sensor Networks"],
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    icon: "eye",
    description:
      "Image-based inspection, object detection and visual quality control systems for industrial and automation applications.",
    keywords: ["Object Detection", "Visual Inspection", "OpenCV", "Image Processing"],
  },
  {
    id: "industry40",
    title: "Industry 4.0 & Smart Manufacturing",
    icon: "factory",
    description:
      "Digital transformation of manufacturing through connected systems, digital twins, real-time monitoring and data-driven production management.",
    keywords: ["Digital Twins", "Smart Factory", "MES", "Data-Driven Manufacturing"],
  },
  {
    id: "control-systems",
    title: "Advanced Control Systems",
    icon: "sliders",
    description:
      "Model-based control, adaptive control strategies and modern control theory applied to industrial automation and robotic systems.",
    keywords: ["PID Control", "Model Predictive Control", "Adaptive Control", "System Identification"],
  },
];
