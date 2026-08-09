import { useEffect } from "react";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}
import type { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h3
        className="text-sm font-bold uppercase tracking-widest mb-3"
        style={{ color: "var(--accent)" }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

function TextBlock({ text }: { text: string }) {
  return (
    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
      {text}
    </p>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-2 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-3xl rounded-xl sm:rounded-2xl border shadow-2xl my-2 sm:my-8"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
          zIndex: 10,
        }}
      >
        {/* Header image */}
        <div
          className="relative rounded-t-2xl overflow-hidden"
          style={{ height: "160px", backgroundColor: "var(--bg-secondary)" }}
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover"
            onError={(e) => {
              const t = e.currentTarget;
              t.style.display = "none";
            }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)",
            }}
          />
          {/* Title overlay */}
          <div className="absolute bottom-4 left-6 right-16">
            <span
              className="text-xs font-semibold px-2 py-1 rounded-md mb-2 inline-block"
              style={{ backgroundColor: "rgba(37,99,235,0.9)", color: "#fff" }}
            >
              {project.categoryLabel}
            </span>
            <h2
              id="modal-title"
              className="text-xl font-bold text-white"
            >
              {project.title}
            </h2>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "#fff", border: "none", cursor: "pointer" }}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-7">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3 mb-7">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-sm py-1.5 px-3 no-underline"
              >
                <GithubIcon size={15} /> View Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-1.5 px-3 no-underline"
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
          </div>

          <Section title="Overview">
            <TextBlock text={project.detail.overview} />
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Problem</h3>
              <TextBlock text={project.detail.problem} />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Objective</h3>
              <TextBlock text={project.detail.objective} />
            </div>
          </div>

          {project.detail.architecture && (
            <Section title="System Architecture">
              <div
                className="rounded-lg p-4 border font-mono text-xs leading-relaxed"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                  whiteSpace: "pre-wrap",
                }}
              >
                {project.detail.architecture}
              </div>
            </Section>
          )}

          <Section title="Implementation">
            <TextBlock text={project.detail.implementation} />
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Challenges</h3>
              <TextBlock text={project.detail.challenges} />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Solution</h3>
              <TextBlock text={project.detail.solution} />
            </div>
          </div>

          <Section title="Results">
            <div
              className="flex items-start gap-3 p-4 rounded-lg border"
              style={{ backgroundColor: "var(--accent-bg)", borderColor: "rgba(59,130,246,0.2)" }}
            >
              <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
              <TextBlock text={project.detail.results} />
            </div>
          </Section>

          <Section title="What I Learned">
            <TextBlock text={project.detail.learnings} />
          </Section>
        </div>
      </div>
    </div>
  );
}
