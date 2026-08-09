export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  current: boolean;
  description?: string;
  highlights?: string[];
}

export const education: EducationItem[] = [
  {
    id: "master",
    degree: "Master",
    field: "Automation and Industrial Informatics",
    institution: "Université Ferhat Abbas Sétif 1",
    location: "Sétif, Algeria",
    period: "2025 – Present",
    current: true,
    description:
      "Advanced study in industrial automation, control systems, embedded systems and intelligent industrial systems.",
    highlights: [
      "Industrial control systems & PLC programming",
      "Embedded systems & real-time computing",
      "Industrial informatics & communication protocols",
      "Intelligent systems & AI in automation",
    ],
  },
  {
    id: "licence",
    degree: "Licence (Bachelor)",
    field: "Automation and Intelligent Systems",
    institution: "Université Ferhat Abbas Sétif 1",
    location: "Sétif, Algeria",
    period: "2023 – 2025",
    current: false,
    highlights: [
      "Control theory & system modeling",
      "Industrial networks & communication",
      "Signal processing fundamentals",
      "Software engineering for embedded systems",
    ],
  },
  {
    id: "preparatoire",
    degree: "Classes Préparatoires",
    field: "Mathematics & Physics (MP)",
    institution: "École Nationale Polytechnique d'Oran — Maurice Audin",
    location: "Oran, Algeria",
    period: "2020 – 2023",
    current: false,
    description:
      "Intensive two-year preparatory curriculum in mathematics, physics and engineering sciences, followed by integration into the engineering cycle.",
    highlights: [
      "Advanced mathematics & analysis",
      "Physics & mechanics",
      "Engineering sciences foundations",
      "Competitive entrance preparation",
    ],
  },
];
