import { useEffect, useRef, useState } from "react";
import { X, ExternalLink, CheckCircle2, ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { Project } from "../data/projects";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

// ── Image gallery with thumbnails ────────────────────────────────────────────
function ImageGallery({ images }: { images: { src: string; caption: string }[] }) {
  const [current, setCurrent] = useState(0);
  if (!images.length) return null;

  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length);
  const next = () => setCurrent(c => (c + 1) % images.length);

  return (
    <div className="mb-5">
      {/* Main image */}
      <div className="relative rounded-xl overflow-hidden mb-2"
        style={{ backgroundColor: "var(--bg-secondary)", aspectRatio: "16/9" }}>
        <img
          src={images[current].src}
          alt={images[current].caption}
          className="w-full h-full object-contain"
          loading="lazy"
        />
        {images.length > 1 && (
          <>
            <button onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(0,0,0,0.55)", color: "#fff", border: "none", cursor: "pointer" }}
              aria-label="Previous image">
              <ChevronLeft size={16} />
            </button>
            <button onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(0,0,0,0.55)", color: "#fff", border: "none", cursor: "pointer" }}
              aria-label="Next image">
              <ChevronRight size={16} />
            </button>
            <span className="absolute bottom-2 right-3 text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "rgba(0,0,0,0.55)", color: "#fff" }}>
              {current + 1} / {images.length}
            </span>
          </>
        )}
      </div>
      {/* Caption */}
      <p className="text-xs text-center mb-2" style={{ color: "var(--text-muted)" }}>
        {images[current].caption}
      </p>
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className="flex-shrink-0 rounded-lg overflow-hidden"
              style={{
                width: "68px", height: "46px",
                border: `2px solid ${i === current ? "var(--accent)" : "var(--border)"}`,
                padding: 0, cursor: "pointer", background: "none",
              }}
              aria-label={`Image ${i + 1}`}>
              <img src={img.src} alt="" className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Video player — supports YouTube embed URLs and direct mp4 ────────────────
function VideoPlayer({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const isYouTube = src.includes("youtube.com/embed");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play();
    setPlaying(true);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--accent)" }} />
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          {label}
        </p>
      </div>
      <div className="relative rounded-xl overflow-hidden" style={{ backgroundColor: "#000", aspectRatio: "16/9" }}>
        {isYouTube ? (
          <iframe
            src={`${src}?rel=0&modestbranding=1`}
            title={label}
            className="w-full h-full"
            style={{ border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <>
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              className="w-full h-full object-contain"
              preload="metadata"
              playsInline
              controls
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            {!playing && (
              <button onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.3)", border: "none", cursor: "pointer" }}
                aria-label="Play video">
                <div className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--accent)", color: "#fff" }}>
                  <Play size={22} fill="currentColor" />
                </div>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────
function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>
      {title}
    </h3>
  );
}

function Para({ text }: { text: string }) {
  return <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{text}</p>;
}

function MonoBlock({ text }: { text: string }) {
  return (
    <div className="rounded-lg p-4 border font-mono text-xs leading-relaxed overflow-x-auto"
      style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border)", color: "var(--text-secondary)", whiteSpace: "pre" }}>
      {text}
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [project, onClose]);

  if (!project) return null;

  const hasMedia = !!(project.media?.images?.length || project.media?.video);
  const d = project.detail;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-2 sm:p-6"
      role="dialog" aria-modal="true" aria-labelledby="modal-title">

      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true"
        style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(5px)" }} />

      {/* Panel */}
      <div className="relative w-full max-w-4xl rounded-xl sm:rounded-2xl border shadow-2xl my-2 sm:my-8"
        style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)", zIndex: 10 }}>

        {/* ── Header ── */}
        <div className="relative px-5 sm:px-8 py-5 border-b rounded-t-xl sm:rounded-t-2xl overflow-hidden"
          style={{
            backgroundColor: "var(--bg-secondary)", borderColor: "var(--border)",
            backgroundImage: "radial-gradient(ellipse 80% 120% at 0% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
          }}>
          <div className="pr-10">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md inline-block mb-2"
              style={{ backgroundColor: "rgba(37,99,235,0.15)", color: "var(--accent)", border: "1px solid rgba(59,130,246,0.25)" }}>
              {project.categoryLabel}
            </span>
            <h2 id="modal-title" className="text-lg sm:text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{project.subtitle}</p>
            )}
          </div>
          <button onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.2)", color: "var(--text-secondary)", border: "1px solid var(--border)", cursor: "pointer" }}
            aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="p-4 sm:p-6 md:p-8">

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map(t => <span key={t} className="tag">{t}</span>)}
          </div>

          {/* Links */}
          {(project.github || project.demo) && (
            <div className="flex flex-wrap gap-3 mb-6">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm py-1.5 px-3 no-underline">
                  <GithubIcon size={14} /> View Code
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-1.5 px-3 no-underline">
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          )}

          {/* ── PLC/Automation projects: 2-col layout — text left, gallery right ── */}
          {hasMedia ? (
            <>
              <div className="grid lg:grid-cols-2 gap-6 mb-5">
                {/* Left: overview + objective + contribution */}
                <div className="space-y-5">
                  <div><SectionTitle title="Overview" /><Para text={d.overview} /></div>
                  <div><SectionTitle title="Objective" /><Para text={d.objective} /></div>
                  {d.myContribution && (
                    <div>
                      <SectionTitle title="My Contribution" />
                      <div className="p-3 rounded-lg border text-sm leading-relaxed"
                        style={{ backgroundColor: "var(--accent-bg)", borderColor: "rgba(59,130,246,0.2)", color: "var(--text-secondary)" }}>
                        {d.myContribution}
                      </div>
                    </div>
                  )}
                </div>
                {/* Right: image gallery */}
                <div>
                  {project.media?.images && <ImageGallery images={project.media.images} />}
                </div>
              </div>

              {/* Architecture */}
              {d.architecture && (
                <div className="mb-5"><SectionTitle title="System Architecture" /><MonoBlock text={d.architecture} /></div>
              )}

              {/* Control strategy */}
              {d.controlStrategy && (
                <div className="mb-5"><SectionTitle title="Control Strategy" /><Para text={d.controlStrategy} /></div>
              )}

              {/* Simulation setup */}
              {d.simulationSetup && (
                <div className="mb-5"><SectionTitle title="Simulation Environment" /><Para text={d.simulationSetup} /></div>
              )}

              {/* VIDEO — prominent */}
              {project.media?.video && (
                <VideoPlayer src={project.media.video.src} poster={project.media.video.poster} label={project.media.video.label} />
              )}

              {/* Challenges + Results side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div><SectionTitle title="Challenges" /><Para text={d.challenges} /></div>
                <div>
                  <SectionTitle title="Results" />
                  <div className="flex items-start gap-2 p-3 rounded-lg border"
                    style={{ backgroundColor: "var(--accent-bg)", borderColor: "rgba(59,130,246,0.2)" }}>
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                    <Para text={d.results} />
                  </div>
                </div>
              </div>

              {/* Skills */}
              {d.skills && d.skills.length > 0 && (
                <div className="mb-5">
                  <SectionTitle title="Skills Demonstrated" />
                  <div className="flex flex-wrap gap-1.5">
                    {d.skills.map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
              )}

              {/* Learnings */}
              <div className="mb-5"><SectionTitle title="What I Learned" /><Para text={d.learnings} /></div>
            </>
          ) : (
            /* ── Standard projects: original single-column layout ── */
            <>
              <div className="mb-5"><SectionTitle title="Overview" /><Para text={d.overview} /></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div><SectionTitle title="Problem" /><Para text={d.problem} /></div>
                <div><SectionTitle title="Objective" /><Para text={d.objective} /></div>
              </div>

              {d.architecture && (
                <div className="mb-5"><SectionTitle title="System Architecture" /><MonoBlock text={d.architecture} /></div>
              )}

              <div className="mb-5"><SectionTitle title="Implementation" /><Para text={d.implementation} /></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div><SectionTitle title="Challenges" /><Para text={d.challenges} /></div>
                <div><SectionTitle title="Solution" /><Para text={d.solution} /></div>
              </div>

              <div className="mb-5">
                <SectionTitle title="Results" />
                <div className="flex items-start gap-2 p-3 rounded-lg border"
                  style={{ backgroundColor: "var(--accent-bg)", borderColor: "rgba(59,130,246,0.2)" }}>
                  <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                  <Para text={d.results} />
                </div>
              </div>

              <div className="mb-5"><SectionTitle title="What I Learned" /><Para text={d.learnings} /></div>
            </>
          )}

          {/* Back */}
          <div className="pt-4 border-t" style={{ borderColor: "var(--border)" }}>
            <button onClick={onClose}
              className="text-sm font-medium"
              style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}>
              ← Back to Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
