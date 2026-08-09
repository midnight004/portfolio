import { ExternalLink, ArrowRight, Settings2, Code2, Wifi, Brain, Cpu } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}
import type { Project } from "../data/projects";

const categoryColors: Record<string, string> = {
  automation: "#2563eb",
  embedded: "#7c3aed",
  software: "#059669",
  ai: "#d97706",
  networking: "#0891b2",
};

const categoryIcons: Record<string, React.ReactNode> = {
  automation: <Settings2 size={13} />,
  embedded: <Cpu size={13} />,
  software: <Code2 size={13} />,
  ai: <Brain size={13} />,
  networking: <Wifi size={13} />,
};

interface ProjectCardProps {
  project: Project;
  onViewDetail: (project: Project) => void;
  delay?: number;
  visible?: boolean;
}

export default function ProjectCard({ project, onViewDetail, delay = 0, visible = true }: ProjectCardProps) {
  const accentColor = categoryColors[project.category] || "#2563eb";

  return (
    <article
      className="card flex flex-col overflow-hidden cursor-pointer group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
      }}
      onClick={() => onViewDetail(project)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onViewDetail(project); }}
    >
      {/* Image area */}
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "var(--bg-secondary)", height: "180px" }}
      >
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // Fallback: show a styled placeholder if image doesn't exist
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement!;
            parent.style.display = "flex";
            parent.style.alignItems = "center";
            parent.style.justifyContent = "center";
            const placeholder = document.createElement("div");
            placeholder.style.cssText = `
              width:60px;height:60px;border-radius:50%;
              background:${accentColor}1a;
              display:flex;align-items:center;justify-content:center;
              color:${accentColor};font-size:1.5rem;font-weight:700;
            `;
            placeholder.textContent = project.title.charAt(0);
            parent.appendChild(placeholder);
          }}
        />
        {/* Category badge overlay */}
        <span
          className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold"
          style={{
            backgroundColor: `${accentColor}dd`,
            color: "#fff",
            backdropFilter: "blur(4px)",
          }}
        >
          {categoryIcons[project.category]}
          {project.categoryLabel}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="text-base font-bold mb-2 leading-snug group-hover:text-blue-500 transition-colors"
          style={{ color: "var(--text-primary)" }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed flex-1 mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.shortDescription}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
          {project.technologies.length > 5 && (
            <span className="tag">+{project.technologies.length - 5}</span>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium transition-colors no-underline"
                style={{ color: "var(--text-muted)" }}
                onClick={(e) => e.stopPropagation()}
                aria-label={`GitHub repository for ${project.title}`}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
              >
                <GithubIcon size={14} /> Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium transition-colors no-underline"
                style={{ color: "var(--text-muted)" }}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Live demo for ${project.title}`}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
              >
                <ExternalLink size={14} /> Demo
              </a>
            )}
          </div>
          <button
            className="inline-flex items-center gap-1 text-xs font-semibold transition-colors"
            style={{ color: "var(--accent)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
            aria-label={`View case study for ${project.title}`}
          >
            Case Study <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}
