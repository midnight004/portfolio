import { useInView } from "react-intersection-observer";
import SectionHeader from "./SectionHeader";
import { profile, quickStats } from "../data/profile";

// Architecture diagram
function SystemDiagram() {
  const layers = [
    { label: "Automation Layer", sub: "PLC · Control Systems · Factory I/O", color: "#2563eb" },
    { label: "Embedded Layer", sub: "Arduino · PIC · Raspberry Pi · Jetson", color: "#1d4ed8" },
    { label: "Connected Layer", sub: "Networking · IoT · Industrial Communication", color: "#1e40af" },
    { label: "Software Layer", sub: "Python · C/C++ · React · Node.js", color: "#1e3a8a" },
    { label: "Intelligence Layer", sub: "AI · Machine Learning · Computer Vision", color: "#172554" },
  ];

  return (
    <div
      className="rounded-xl border p-5 h-full"
      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
      aria-label="Technical competency architecture diagram"
    >
      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--text-muted)" }}>
        Engineering Architecture
      </p>
      <div className="space-y-2">
        {layers.map((layer, i) => (
          <div key={i} className="flex items-stretch gap-3 group">
            <div
              className="w-1 rounded-full flex-shrink-0 transition-all duration-300 group-hover:w-1.5"
              style={{ backgroundColor: layer.color, opacity: 0.6 + i * 0.08 }}
            />
            <div
              className="flex-1 rounded-lg px-3 py-2.5 border transition-all duration-200"
              style={{
                backgroundColor: `${layer.color}0d`,
                borderColor: `${layer.color}22`,
              }}
            >
              <p className="text-sm font-semibold" style={{ color: layer.color }}>
                {layer.label}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                {layer.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs mt-4 text-center" style={{ color: "var(--text-muted)" }}>
        Integrated engineering perspective across all layers
      </p>
    </div>
  );
}

// Clean language level badge
function LangBadge({ level }: { level: string }) {
  return (
    <span
      className="text-xs font-semibold px-1.5 py-0.5 rounded"
      style={{
        backgroundColor: "var(--accent-bg)",
        color: "var(--accent-light)",
        border: "1px solid rgba(59,130,246,0.2)",
      }}
    >
      {level}
    </span>
  );
}

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="About Me"
          title="Background & Identity"
          description="Where I come from and what drives me technically."
        />

        <div className="grid lg:grid-cols-5 gap-8 mb-12">
          {/* Left: About text */}
          <div
            className="lg:col-span-3 flex flex-col gap-6"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="space-y-4">
              {profile.about.split("\n\n").map((para, i) => (
                <p key={i} className="leading-relaxed text-base" style={{ color: "var(--text-secondary)" }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Info row — location + languages side by side */}
            <div className="flex flex-col sm:flex-row gap-3">

              {/* Location */}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl border flex-1"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)", flexShrink: 0 }} aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Location</p>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--text-primary)" }}>Sétif, Algeria</p>
                </div>
              </div>

              {/* Languages */}
              <div
                className="flex items-start gap-3 px-4 py-3 rounded-xl border flex-1"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true">
                  <path d="m5 8 6 6"/>
                  <path d="m4 14 6-6 2-3"/>
                  <path d="M2 5h12"/>
                  <path d="M7 2h1"/>
                  <path d="m22 22-5-10-5 10"/>
                  <path d="M14 18h6"/>
                </svg>
                <div className="flex flex-col gap-1.5">
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Languages</p>
                  {profile.languages.map((l) => (
                    <div key={l.name} className="flex items-center gap-2">
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{l.name}</span>
                      <LangBadge level={l.level} />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right: Architecture diagram */}
          <div
            className="lg:col-span-2"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(20px)",
              transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
            }}
          >
            <SystemDiagram />
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, i) => (
            <div
              key={i}
              className="card p-5"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(16px)",
                transition: `opacity 0.5s ease ${i * 0.1 + 0.3}s, transform 0.5s ease ${i * 0.1 + 0.3}s`,
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
              <p className="text-base font-bold leading-tight" style={{ color: "var(--text-primary)" }}>
                {stat.value}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
