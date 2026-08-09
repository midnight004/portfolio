import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import SectionHeader from "./SectionHeader";
import { profile, quickStats } from "../data/profile";
import { revealStyle } from "../hooks/useReveal";

// Architecture diagram
function SystemDiagram() {
  const layers = [
    { label: "Automation Layer", sub: "PLC · Control Systems · Factory I/O", color: "#2563eb" },
    { label: "Embedded Layer", sub: "Arduino · PIC · Raspberry Pi · Jetson", color: "#1d4ed8" },
    { label: "Connected Layer", sub: "Networking · IoT · Industrial Communication", color: "#1e40af" },
    { label: "Software Layer", sub: "Python · C/C++ · React · Node.js", color: "#1e3a8a" },
    { label: "Intelligence Layer", sub: "AI · Machine Learning · Computer Vision", color: "#1e3080" },
  ];
  return (
    <div className="rounded-xl border p-5 h-full" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--text-muted)" }}>
        Engineering Architecture
      </p>
      <div className="space-y-2">
        {layers.map((layer, i) => (
          <div key={i} className="flex items-stretch gap-3 group">
            <div className="w-1 rounded-full flex-shrink-0 transition-all duration-300 group-hover:w-1.5"
              style={{ backgroundColor: layer.color, opacity: 0.7 + i * 0.06 }} />
            <div className="flex-1 rounded-lg px-3 py-2.5 border transition-all duration-200 group-hover:scale-[1.01]"
              style={{ backgroundColor: `${layer.color}0d`, borderColor: `${layer.color}22` }}>
              <p className="text-sm font-semibold" style={{ color: layer.color }}>{layer.label}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{layer.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Animated counter
function Counter({ target, suffix = "", duration = 1800 }: { target: number; suffix?: string; duration?: number }) {
  const elRef = useRef<HTMLSpanElement>(null);
  const { ref: triggerRef, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current || !elRef.current) return;
    started.current = true;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      if (elRef.current) elRef.current.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, suffix, duration]);

  return (
    <span ref={triggerRef}>
      <span ref={elRef}>0{suffix}</span>
    </span>
  );
}

function LangBadge({ level }: { level: string }) {
  return (
    <span className="text-xs font-semibold px-1.5 py-0.5 rounded"
      style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent-light)", border: "1px solid rgba(59,130,246,0.2)" }}>
      {level}
    </span>
  );
}

// Stats with counters
const stats = [
  { value: 10, suffix: "+", label: "Projects built", sub: "Real technical work" },
  { value: 3, suffix: "", label: "Languages", sub: "Arabic · French · English" },
  { value: 10, suffix: "+", label: "Technologies", sub: "Across 5 domains" },
  { value: 3, suffix: "", label: "Engineering domains", sub: "Automation · Embedded · Software" },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader label="About Me" title="Background & Identity" description="Where I come from and what drives me technically." />

        {/* ── Stat counters row ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="card p-5 text-center" style={revealStyle(inView, i * 0.08)}>
              <p className="text-3xl font-bold mb-1" style={{ color: "var(--accent)" }}>
                <Counter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{stat.label}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* ── Main content row ── */}
        <div className="grid lg:grid-cols-5 gap-8 mb-10">

          {/* Left: photo + bio + info */}
          <div className="lg:col-span-3 flex flex-col gap-6" style={revealStyle(inView, 0.1)}>

            {/* Photo + bio row on desktop */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Photo */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="rounded-2xl overflow-hidden"
                    style={{
                      width: "clamp(100px, 18vw, 140px)",
                      height: "clamp(100px, 18vw, 140px)",
                      border: "2px solid var(--border)",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                    }}>
                    <img src="/pfp.png" alt="Rabah Bouguezel" className="w-full h-full object-cover object-top" />
                  </div>
                  {/* Online dot */}
                  <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2"
                    style={{ backgroundColor: "#22c55e", borderColor: "var(--bg-secondary)" }} />
                </div>
              </div>

              {/* Bio text */}
              <div className="flex-1 space-y-3">
                {profile.about.split("\n\n").map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Info cards */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border flex-1"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)", flexShrink: 0 }}>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Location</p>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--text-primary)" }}>Sétif, Algeria</p>
                </div>
              </div>
              <div className="flex items-start gap-3 px-4 py-3 rounded-xl border flex-1"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)", flexShrink: 0, marginTop: "2px" }}>
                  <path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" />
                  <path d="m22 22-5-10-5 10" /><path d="M14 18h6" />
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

          {/* Right: architecture diagram */}
          <div className="lg:col-span-2" style={revealStyle(inView, 0.25)}>
            <SystemDiagram />
          </div>
        </div>

        {/* ── Quick stats row ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, i) => (
            <div key={i} className="card p-5" style={revealStyle(inView, i * 0.08 + 0.3)}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
              <p className="text-base font-bold leading-tight" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{stat.sub}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
