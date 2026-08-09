import { useEffect, useRef, useState } from "react";
import { Download, Mail, ArrowDown } from "lucide-react";
import { profile } from "../data/profile";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

// Subtle animated technical background
function TechBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ color: "var(--accent)" }}>
        <defs>
          <pattern id="tech-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.15" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tech-grid)" />
        <circle cx="15%" cy="20%" r="2.5" fill="currentColor" className="glow-dot" style={{ animationDelay: "0s" }} />
        <circle cx="45%" cy="35%" r="1.8" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.5s" }} />
        <circle cx="75%" cy="25%" r="2.5" fill="currentColor" className="glow-dot" style={{ animationDelay: "1s" }} />
        <circle cx="85%" cy="65%" r="1.8" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.3s" }} />
        <circle cx="25%" cy="70%" r="1.8" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.8s" }} />
        <line x1="15%" y1="20%" x2="45%" y2="35%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="45%" y1="35%" x2="75%" y2="25%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="75%" y1="25%" x2="85%" y2="65%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
        </line>
      </svg>
      {/* Radial glow */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 70% 60% at 20% 50%, rgba(59,130,246,0.06) 0%, transparent 70%)",
      }} />
    </div>
  );
}

// Typing effect
function useTypingEffect(phrases: string[], speed = 65, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = phrases[phraseIndex];
    if (!deleting && charIndex < current.length) {
      timeout.current = setTimeout(() => { setDisplayed(current.slice(0, charIndex + 1)); setCharIndex(c => c + 1); }, speed);
    } else if (!deleting && charIndex === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout.current = setTimeout(() => { setDisplayed(current.slice(0, charIndex - 1)); setCharIndex(c => c - 1); }, speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setPhraseIndex(i => (i + 1) % phrases.length);
    }
    return () => { if (timeout.current !== null) clearTimeout(timeout.current); };
  }, [charIndex, deleting, phraseIndex, phrases, speed, pause]);

  return displayed;
}

// Staggered entrance — items animate in sequentially on first load
function useEntrance() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);
  return ready;
}

function entranceStyle(ready: boolean, delay: number): React.CSSProperties {
  return {
    opacity: ready ? 1 : 0,
    transform: ready ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  };
}

export default function Hero() {
  const typedText = useTypingEffect([
    "Industrial Automation",
    "Embedded Systems",
    "Intelligent Systems",
    "Connected Devices & IoT",
    "Industrial AI",
  ]);
  const ready = useEntrance();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center tech-grid-bg overflow-hidden"
      style={{ paddingTop: "4rem" }}
    >
      <TechBackground />

      <div className="section-container relative z-10 w-full py-16 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 min-h-[calc(100vh-4rem)]">

          {/* ── LEFT: Text content ── */}
          <div className="flex-1 max-w-xl lg:max-w-2xl py-8 lg:py-20">

            {/* Name */}
            <div style={entranceStyle(ready, 0.1)}>
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-tight mb-2"
                style={{ color: "var(--text-primary)", letterSpacing: "-0.03em" }}
              >
                Rabah Bouguezel
              </h1>
            </div>

            {/* Title */}
            <div style={entranceStyle(ready, 0.2)}>
              <p className="text-lg sm:text-xl font-medium mb-4" style={{ color: "var(--text-secondary)" }}>
                Master — Automation &amp; Industrial Informatics
              </p>
            </div>

            {/* Typing */}
            <div style={entranceStyle(ready, 0.3)}>
              <div className="flex flex-wrap items-center gap-2 mb-5 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                <span>Working in</span>
                <span className="font-semibold" style={{ color: "var(--accent-light)" }} aria-live="polite">
                  {typedText}
                  <span className="cursor-blink ml-0.5" style={{ color: "var(--accent)" }}>|</span>
                </span>
              </div>
            </div>

            {/* Tagline */}
            <div style={entranceStyle(ready, 0.4)}>
              <p className="text-base sm:text-lg font-medium mb-4 leading-relaxed" style={{ color: "var(--text-primary)" }}>
                {profile.tagline}
              </p>
            </div>

            {/* Bio */}
            <div style={entranceStyle(ready, 0.5)}>
              <p className="text-sm sm:text-base leading-relaxed mb-7" style={{ color: "var(--text-secondary)" }}>
                {profile.shortBio}
              </p>
            </div>

            {/* CTA buttons */}
            <div style={entranceStyle(ready, 0.6)}>
              <div className="flex flex-wrap gap-3 mb-6">
                <a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="btn-primary"
                >
                  View My Projects
                </a>
                <a href={profile.cvFile} download className="btn-outline">
                  <Download size={15} />
                  Download CV
                </a>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="btn-outline"
                >
                  <Mail size={15} />
                  Contact
                </a>
              </div>
            </div>

            {/* Social */}
            <div style={entranceStyle(ready, 0.7)}>
              <div className="flex flex-wrap items-center gap-5">
                <a href={profile.github} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
                  aria-label="GitHub">
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
                  aria-label="LinkedIn">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
                  aria-label="Email">
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Photo ── */}
          <div
            className="flex-shrink-0 flex items-center justify-center lg:py-20"
            style={entranceStyle(ready, 0.3)}
          >
            <div className="relative">
              {/* Outer decorative ring */}
              <div
                className="absolute -inset-3 rounded-full opacity-20"
                style={{
                  background: "conic-gradient(from 0deg, var(--accent), transparent, var(--accent-light), transparent, var(--accent))",
                  animation: "spin 8s linear infinite",
                }}
                aria-hidden="true"
              />
              {/* Middle ring */}
              <div
                className="absolute -inset-1.5 rounded-full"
                style={{
                  border: "1px solid rgba(59,130,246,0.25)",
                }}
                aria-hidden="true"
              />
              {/* Photo */}
              <div
                className="relative rounded-full overflow-hidden"
                style={{
                  width: "clamp(200px, 28vw, 300px)",
                  height: "clamp(200px, 28vw, 300px)",
                  border: "2px solid rgba(59,130,246,0.4)",
                  boxShadow: "0 0 40px rgba(59,130,246,0.15), 0 20px 60px rgba(0,0,0,0.3)",
                }}
              >
                <img
                  src="/pfp.png"
                  alt="Rabah Bouguezel"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Small accent dots */}
              <div
                className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full border-2"
                style={{ backgroundColor: "var(--accent)", borderColor: "var(--bg-primary)" }}
                aria-hidden="true"
              />
              <div
                className="absolute -top-1 -left-3 w-3 h-3 rounded-full"
                style={{ backgroundColor: "var(--accent-light)", opacity: 0.6 }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
        style={{ color: "var(--text-muted)" }}
        aria-label="Scroll to About"
      >
        <span className="text-xs font-medium tracking-widest uppercase">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </button>
    </section>
  );
}
