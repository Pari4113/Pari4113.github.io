import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import GithubMark from "./icons/GithubMark";
import { projects, type Project } from "../data/resume";

const slides: Array<{ kind: "project"; project: Project } | { kind: "more" }> = [
  ...projects.map((project) => ({ kind: "project" as const, project })),
  { kind: "more" as const },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-accent-top group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-6 shadow-card transition-shadow hover:shadow-card-hover">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors group-hover:border-[var(--color-brand)] group-hover:text-[var(--color-brand)]"
            >
              <GithubMark size={15} />
            </a>
          )}
        </div>
        <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{project.description}</p>

        <ul className="mt-4 space-y-2">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-[var(--color-bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-fg-muted)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="absolute inset-0"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </article>
  );
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollToIndex(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[i] as HTMLElement | undefined;
    if (!child) return;
    track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    const trackLeft = track.scrollLeft;
    let closest = 0;
    let closestDist = Infinity;
    children.forEach((child, i) => {
      const dist = Math.abs(child.offsetLeft - track.offsetLeft - trackLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setActive(closest);
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <motion.div
            key={slide.kind === "project" ? slide.project.title : "more"}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            className="w-[85%] shrink-0 snap-center sm:w-[420px]"
          >
            {slide.kind === "project" ? (
              <ProjectCard project={slide.project} />
            ) : (
              <a
                href="https://github.com/Pari4113?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col items-start justify-center gap-2 rounded-2xl border border-dashed border-[var(--color-border)] p-6 text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
              >
                <span className="inline-flex items-center gap-1 font-display text-lg font-semibold">
                  More on GitHub
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="text-sm">Browse the rest of my repositories</span>
              </a>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {slides.map((_slide, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                active === i
                  ? "w-6 bg-[var(--color-brand)]"
                  : "w-1.5 bg-[var(--color-border)] hover:bg-[var(--color-fg-muted)]"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Previous project"
            onClick={() => scrollToIndex(Math.max(0, active - 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] disabled:opacity-30"
            disabled={active === 0}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            aria-label="Next project"
            onClick={() => scrollToIndex(Math.min(slides.length - 1, active + 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] disabled:opacity-30"
            disabled={active === slides.length - 1}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
