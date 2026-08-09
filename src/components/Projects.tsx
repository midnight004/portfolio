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

// Featured project banner — palletizing system
function FeaturedProject({ onView }: { onView: () => void }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div ref={ref} style={revealStyle(inView, 0)}>
      <div
        className="relative rounded-2xl border overflow-hidden mb-10 cursor-pointer group"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "rgba(59,130,246,0.35)",
          backgroundImage: "radial-gradient(ellipse 80% 60% at 0% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
        onClick={onView}
        tabIndex={0}
        role="button"
        aria-label="View Automated Palletizing System case study"
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onView(); }}
      >
        {/* Featured badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: "var(--accent)", color: "#fff" }}>
          <Star size={11} fill="currentColor" /> Featured Project
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* SVG diagram */}
          <div className="lg:w-1/2 overflow-hidden" style={{ backgroundColor: "var(--bg-secondary)", minHeight: "240px" }}>
            <img
              src="/projects/palletizing.svg"
              alt="Automated Palletizing System architecture diagram"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ minHeight: "240px" }}
            />
          </div>

          {/* Content */}
          <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className="tag">Industrial Automation</span>
              <span className="tag">PLC</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 leading-snug" style={{ color: "var(--text-primary)" }}>
              Automated Palletizing System
            </h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
              A fully automated palletizing system programmed in Siemens TIA Portal with Factory I/O simulation — implementing conveyor sequencing, box detection, counter-controlled layer logic and pallet management using Ladder Logic on an S7 PLC.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {["Siemens TIA Portal", "S7 PLC", "Ladder Logic", "Factory I/O", "Sensors", "Actuators"].map(t => (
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

  const featuredProject = projects.find(p => p.id === "palletizing-system")!;
  const filtered = activeFilter === "all"
    ? projects.filter(p => p.id !== "palletizing-system")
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

        {/* Featured project */}
        {showFeatured && (
          <FeaturedProject onView={() => setSelectedProject(featuredProject)} />
        )}

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Project category filter">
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

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetail={setSelectedProject}
              delay={i * 0.1}
              visible={inView}
            />
          ))}
        </div>

        {filtered.length === 0 && activeFilter !== "all" && (
          <div className="text-center py-16" style={{ color: "var(--text-muted)" }}>
            <p className="text-base">No projects in this category yet.</p>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
