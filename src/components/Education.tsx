import { useInView } from "react-intersection-observer";
import { GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { education } from "../data/education";

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="education" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Education"
          title="Academic Background"
          description="Engineering studies at Université Ferhat Abbas Sétif 1, Algeria."
        />

        <div className="relative max-w-2xl">
          {/* Timeline line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          <div className="space-y-6">
            {education.map((item, i) => (
              <div
                key={item.id}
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
                    backgroundColor: item.current ? "var(--accent)" : "var(--bg-secondary)",
                    borderColor: "var(--accent)",
                    transform: "translateX(-50%)",
                  }}
                />

                <div
                  className="card p-5"
                  style={item.current ? { borderColor: "rgba(59,130,246,0.4)" } : {}}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}
                      >
                        <GraduationCap size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                            {item.degree}
                          </h3>
                          {item.current && (
                            <span
                              className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                              style={{
                                backgroundColor: "rgba(59,130,246,0.1)",
                                color: "var(--accent)",
                                border: "1px solid rgba(59,130,246,0.3)",
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                          {item.field}
                        </p>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          {item.institution} · {item.location}
                        </p>
                        <span
                          className="inline-block mt-1.5 text-xs font-medium px-2 py-0.5 rounded-md sm:hidden"
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            color: "var(--text-muted)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {item.period}
                        </span>
                      </div>
                    </div>
                    <span
                      className="hidden sm:inline text-xs font-medium px-2 py-1 rounded-md flex-shrink-0"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--text-muted)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {item.period}
                    </span>
                  </div>

                  {item.description && (
                    <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
                      {item.description}
                    </p>
                  )}

                  {item.highlights && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((h) => (
                        <span key={h} className="tag">{h}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
