import { useState } from "react";
import { useInView } from "react-intersection-observer";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, type Project, type ProjectCategory } from "../data/projects";

type FilterOption = "all" | ProjectCategory;

const filters: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All" },
  { value: "automation", label: "Automation" },
  { value: "embedded", label: "Embedded" },
  { value: "software", label: "Software" },
  { value: "ai", label: "AI / ML" },
  { value: "networking", label: "Networking" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Projects"
          title="Technical Work"
          description="Engineering and software projects — each with a detailed case study explaining the problem, approach and result."
        />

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

        {filtered.length === 0 && (
          <div className="text-center py-16" style={{ color: "var(--text-muted)" }}>
            <p className="text-base">No projects in this category yet.</p>
          </div>
        )}
      </div>

      {/* Project detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
