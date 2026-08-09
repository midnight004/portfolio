import { useInView } from "react-intersection-observer";
import { Cpu, Code2, Wifi, Brain, Settings2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/skills";

const iconMap: Record<string, React.ReactNode> = {
  cpu: <Cpu size={20} />,
  microchip: <Settings2 size={20} />,
  code: <Code2 size={20} />,
  network: <Wifi size={20} />,
  brain: <Brain size={20} />,
};

interface SkillChipProps {
  name: string;
  context: string;
  delay: number;
  visible: boolean;
}

function SkillChip({ name, context, delay, visible }: SkillChipProps) {
  return (
    <div
      className="flex items-start gap-2 px-3 py-2.5 rounded-lg border group transition-all duration-200"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border)",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(8px)",
        transition: `opacity 0.4s ease ${delay}s, transform 0.4s ease ${delay}s, border-color 0.2s ease, background-color 0.2s ease`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
        (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent-bg)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.backgroundColor = "var(--bg-secondary)";
      }}
    >
      <div>
        <p className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
          {name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          {context}
        </p>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="skills" className="section-padding" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Technical Skills"
          title="Competencies & Tools"
          description="Organized by domain — each skill listed represents genuine study or hands-on application."
        />

        <div className="space-y-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.id}
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: `opacity 0.5s ease ${catIndex * 0.1}s, transform 0.5s ease ${catIndex * 0.1}s`,
              }}
            >
              {/* Category header */}
              <div
                className="flex items-center gap-3 px-5 py-4 border-b"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}
                >
                  {iconMap[category.icon] || <Cpu size={20} />}
                </div>
                <div>
                  <h3 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                    {category.title}
                  </h3>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills grid */}
              <div className="p-5 grid sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {category.skills.map((skill, skillIndex) => (
                  <SkillChip
                    key={skill.name}
                    name={skill.name}
                    context={skill.context}
                    delay={(catIndex * 0.1) + (skillIndex * 0.05)}
                    visible={inView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
