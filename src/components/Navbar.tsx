import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { profile } from "../data/profile";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

// Minimal industrial robot / automation logo mark
function RobotLogo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Robot head */}
      <rect x="8" y="9" width="14" height="11" rx="2.5" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" strokeWidth="1.4"/>
      {/* Eyes */}
      <rect x="10.5" y="12" width="3" height="3" rx="1" fill="var(--accent)"/>
      <rect x="16.5" y="12" width="3" height="3" rx="1" fill="var(--accent)"/>
      {/* Antenna */}
      <line x1="15" y1="9" x2="15" y2="5.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="15" cy="4.5" r="1.5" fill="var(--accent)"/>
      {/* Neck */}
      <line x1="15" y1="20" x2="15" y2="22.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round"/>
      {/* Body / torso base */}
      <rect x="10" y="22.5" width="10" height="4" rx="1.5" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" strokeWidth="1.2"/>
      {/* Arms */}
      <line x1="8" y1="23" x2="5" y2="25.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="22" y1="23" x2="25" y2="25.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round"/>
      {/* Mouth line */}
      <line x1="11.5" y1="17" x2="18.5" y2="17" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      sections.unshift("home");
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "var(--bg-primary)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="section-container">
          <nav className="flex items-center justify-between h-16">

            {/* Logo: robot icon + name only */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
              className="flex items-center gap-2 no-underline"
              aria-label="Home"
            >
              <RobotLogo />
              <span
                className="font-semibold text-sm"
                style={{ color: "var(--text-primary)", letterSpacing: "-0.01em" }}
              >
                Rabah Bouguezel
              </span>
            </a>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-1 list-none">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 no-underline"
                      style={{
                        color: isActive ? "var(--accent)" : "var(--text-secondary)",
                        backgroundColor: isActive ? "var(--accent-bg)" : "transparent",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <a
                href={profile.cvFile}
                download
                className="hidden sm:inline-flex btn-primary text-xs py-2 px-3"
                aria-label="Download CV"
              >
                <Download size={14} />
                CV
              </a>
              <button
                onClick={toggleDarkMode}
                className="w-9 h-9 flex items-center justify-center rounded-lg transition-colors"
                style={{ color: "var(--text-secondary)", border: "1px solid var(--border)", backgroundColor: "transparent" }}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg"
                style={{ color: "var(--text-secondary)", border: "1px solid var(--border)", backgroundColor: "transparent" }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border)" }}>
            <div className="section-container py-3">
              <ul className="list-none space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className="block px-3 py-2 rounded-md text-sm font-medium no-underline"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.cvFile}
                    download
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium no-underline"
                    style={{ color: "var(--accent)" }}
                  >
                    <Download size={14} />
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
