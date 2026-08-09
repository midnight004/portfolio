import { useInView } from "react-intersection-observer";
import { Briefcase, Code2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experiences } from "../data/experience";

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="section-padding" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Experience"
          title="Professional Background"
          description="Hands-on technical and engineering experience outside of the academic environment."
        />

        <div className="relative">
          {/* Timeline vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className="relative sm:pl-14"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateX(-20px)",
                  transition: `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`,
                }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-3.5 top-5 w-3 h-3 rounded-full border-2 hidden sm:block"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: "var(--accent)",
                    transform: "translateX(-50%)",
                  }}
                />

                <div className="card p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}
                      >
                        {exp.type === "freelance" ? <Code2 size={18} /> : <Briefcase size={18} />}
                      </div>
                      <div>
                        <h3 className="text-base font-bold leading-snug" style={{ color: "var(--text-primary)" }}>
                          {exp.title}
                        </h3>
                        <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className="text-xs font-medium px-2 py-1 rounded-md"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--text-muted)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {exp.period}
                      </span>
                      <span
                        className="text-xs font-medium px-2 py-1 rounded-md capitalize"
                        style={{
                          backgroundColor: exp.type === "freelance" ? "rgba(5,150,105,0.1)" : "var(--accent-bg)",
                          color: exp.type === "freelance" ? "#059669" : "var(--accent)",
                          border: `1px solid ${exp.type === "freelance" ? "rgba(5,150,105,0.2)" : "rgba(59,130,246,0.2)"}`,
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.responsibilities.map((resp, ri) => (
                      <li key={ri} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                        {resp}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
