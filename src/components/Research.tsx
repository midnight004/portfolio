import { useInView } from "react-intersection-observer";
import {
  Brain, Bot, Network, Cpu, Wifi, Eye, Factory, SlidersHorizontal,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { researchInterests } from "../data/research";

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain size={22} />,
  bot: <Bot size={22} />,
  network: <Network size={22} />,
  cpu: <Cpu size={22} />,
  wifi: <Wifi size={22} />,
  eye: <Eye size={22} />,
  factory: <Factory size={22} />,
  sliders: <SlidersHorizontal size={22} />,
};

export default function Research() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="research" className="section-padding" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Research Interests"
          title="Areas of Interest"
          description="Technical domains I am actively studying and exploring — where computation, control and physical systems converge."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {researchInterests.map((interest, i) => (
            <div
              key={interest.id}
              className="card p-5 flex flex-col"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(24px)",
                transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}
                aria-hidden="true"
              >
                {iconMap[interest.icon] || <Brain size={22} />}
              </div>
              <h3 className="text-sm font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                {interest.title}
              </h3>
              <p className="text-xs leading-relaxed flex-1 mb-3" style={{ color: "var(--text-secondary)" }}>
                {interest.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {interest.keywords.map((kw) => (
                  <span key={kw} className="tag" style={{ fontSize: "0.65rem" }}>{kw}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
