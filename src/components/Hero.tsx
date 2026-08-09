import { useEffect, useRef, useState } from "react";
import { Download, Mail, ArrowDown } from "lucide-react";

// Custom SVG icons for social platforms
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
import { profile } from "../data/profile";

// Subtle animated circuit/node SVG background
function TechBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.18]"
        xmlns="http://www.w3.org/2000/svg"
        style={{ color: "var(--accent)" }}
      >
        <defs>
          <pattern id="tech-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tech-grid)" />
        {/* Animated nodes */}
        <circle cx="15%" cy="20%" r="3" fill="currentColor" className="glow-dot" style={{ animationDelay: "0s" }} />
        <circle cx="45%" cy="35%" r="2" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.5s" }} />
        <circle cx="75%" cy="25%" r="3" fill="currentColor" className="glow-dot" style={{ animationDelay: "1s" }} />
        <circle cx="85%" cy="65%" r="2" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.3s" }} />
        <circle cx="25%" cy="70%" r="2" fill="currentColor" className="glow-dot" style={{ animationDelay: "0.8s" }} />
        <circle cx="60%" cy="80%" r="3" fill="currentColor" className="glow-dot" style={{ animationDelay: "1.2s" }} />

        {/* Connection lines */}
        <line x1="15%" y1="20%" x2="45%" y2="35%" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="45%" y1="35%" x2="75%" y2="25%" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="75%" y1="25%" x2="85%" y2="65%" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="25%" y1="70%" x2="45%" y2="35%" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="60%" y1="80%" x2="85%" y2="65%" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2.2s" repeatCount="indefinite" />
        </line>
      </svg>
    </div>
  );
}

// Typing effect hook
function useTypingEffect(phrases: string[], speed = 60, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = phrases[phraseIndex];
    if (!deleting && charIndex < current.length) {
      timeout.current = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, speed);
    } else if (!deleting && charIndex === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout.current = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }
    return () => { if (timeout.current !== null) clearTimeout(timeout.current); };
  }, [charIndex, deleting, phraseIndex, phrases, speed, pause]);

  return displayed;
}

export default function Hero() {
  const typedText = useTypingEffect([
    "Industrial Automation",
    "Embedded Systems",
    "Intelligent Systems",
    "Connected Devices & IoT",
    "Industrial AI",
  ]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center tech-grid-bg"
      style={{ paddingTop: "4rem" }}
    >
      <TechBackground />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="section-container relative z-10 py-20">
        <div className="max-w-3xl">

          {/* Name */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-2"
            style={{ color: "var(--text-primary)", letterSpacing: "-0.03em" }}
          >
            Rabah Bouguezel
          </h1>

          {/* Title */}
          <p
            className="text-lg sm:text-xl font-medium mb-5"
            style={{ color: "var(--text-secondary)" }}
          >
            Master 2 — Automation &amp; Industrial Informatics
          </p>

          {/* Typed specialization */}
          <div
            className="flex flex-wrap items-center gap-2 mb-6 text-sm font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            <span>Working in</span>
            <span
              className="font-semibold"
              style={{ color: "var(--accent-light)", minWidth: "0", wordBreak: "break-word" }}
              aria-live="polite"
            >
              {typedText}
              <span className="cursor-blink ml-0.5" style={{ color: "var(--accent)" }}>|</span>
            </span>
          </div>

          {/* Tagline */}
          <p
            className="text-lg sm:text-xl font-medium mb-5 leading-snug max-w-2xl"
            style={{ color: "var(--text-primary)" }}
          >
            {profile.tagline}
          </p>

          {/* Short bio */}
          <p
            className="text-base leading-relaxed mb-8 max-w-2xl"
            style={{ color: "var(--text-secondary)" }}
          >
            {profile.shortBio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 mb-8">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-primary justify-center"
            >
              View My Projects
            </a>
            <a href={profile.cvFile} download className="btn-outline justify-center">
              <Download size={16} />
              Download CV
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-outline justify-center"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors no-underline"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
              aria-label="GitHub profile"
            >
              <GithubIcon size={18} />
              GitHub
            </a>
            <span style={{ color: "var(--border)" }}>·</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors no-underline"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={18} />
              LinkedIn
            </a>
            <span style={{ color: "var(--border)" }}>·</span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors no-underline"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
              aria-label="Send email"
            >
              <Mail size={18} />
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 transition-opacity hover:opacity-100 opacity-60"
        style={{ color: "var(--text-muted)" }}
        aria-label="Scroll to About section"
      >
        <span className="text-xs font-medium tracking-widest uppercase">scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
