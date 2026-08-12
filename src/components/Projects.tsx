import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Star } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, type Project, type ProjectCategory } from "../data/projects";
import { revealStyle } from "../hooks/useReveal";

type FilterOption = "all" | ProjectCategory;

const filters: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All" },
  { value: "automation", label: "Automation" },
  { value: "embedded", label: "Embedded" },
  { value: "software", label: "Software" },
  { value: "ai", label: "AI / ML" },
  { value: "networking", label: "Networking" },
];

// IDs that get the wide featured banner treatment
const FEATURED_IDS = ["palletizing-system", "sorting-by-height"];

function FeaturedBanner({ project, onView, delay }: { project: Project; onView: () => void; delay: number }) {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  const thumbSrc = project.media?.images?.[0]?.src ?? project.image;

  return (
    <div ref={ref} style={revealStyle(inView, delay)} className="mb-6">
      <div
        className="relative rounded-2xl border overflow-hidden cursor-pointer group"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "rgba(59,130,246,0.3)",
          backgroundImage: "radial-gradient(ellipse 70% 60% at 0% 50%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
        onClick={onView}
        tabIndex={0}
        role="button"
        aria-label={`View ${project.title} case study`}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onView(); }}
      >
        {/* Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: "var(--accent)", color: "#fff" }}>
          <Star size={11} fill="currentColor" /> Featured Project
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Image */}
          <div className="lg:w-[45%] flex-shrink-0 overflow-hidden"
            style={{ backgroundColor: "var(--bg-secondary)", minHeight: "220px" }}>
            <img
              src={thumbSrc}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ minHeight: "220px" }}
              loading="lazy"
            />
          </div>
          {/* Content */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
            {project.subtitle && (
              <p className="text-xs font-medium mb-2" style={{ color: "var(--text-muted)" }}>{project.subtitle}</p>
            )}
            <h3 className="text-xl sm:text-2xl font-bold mb-3 leading-snug" style={{ color: "var(--text-primary)" }}>
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              {project.shortDescription}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.technologies.slice(0, 6).map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <button
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
              style={{ color: "var(--accent)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              View Case Study <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const featuredProjects = projects.filter(p => FEATURED_IDS.includes(p.id));
  const filtered = activeFilter === "all"
    ? projects.filter(p => !FEATURED_IDS.includes(p.id))
    : projects.filter(p => p.category === activeFilter);

  const showFeatured = activeFilter === "all";

  return (
    <section id="projects" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Projects"
          title="Technical Work"
          description="Engineering and software projects — each with a detailed case study explaining the problem, approach and result."
        />

        {/* Featured banners — both PLC projects */}
        {showFeatured && featuredProjects.map((p, i) => (
          <FeaturedBanner
            key={p.id}
            project={p}
            onView={() => setSelectedProject(p)}
            delay={i * 0.12}
          />
        ))}

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8 mt-2" role="tablist" aria-label="Project category filter">
          {filters.map((filter) => (
            <button
              key={filter.value}
              role="tab"
              aria-selected={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
              style={{
                backgroundColor: activeFilter === filter.value ? "var(--accent)" : "transparent",
                color: activeFilter === filter.value ? "#fff" : "var(--text-secondary)",
                borderColor: activeFilter === filter.value ? "var(--accent)" : "var(--border)",
                cursor: "pointer",
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid — non-featured projects (or filtered results) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetail={setSelectedProject}
              delay={i * 0.08}
              visible={inView}
            />
          ))}
          {/* When filtering by automation, show featured ones as cards too */}
          {activeFilter === "automation" && featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              onViewDetail={setSelectedProject}
              delay={(filtered.length + i) * 0.08}
              visible={inView}
            />
          ))}
        </div>

        {filtered.length === 0 && !["all", "automation"].includes(activeFilter) && (
          <div className="text-center py-16" style={{ color: "var(--text-muted)" }}>
            <p className="text-base">No projects in this category yet.</p>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
