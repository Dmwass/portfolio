import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, X } from "lucide-react";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "../data/content";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Analytics",
  "Modeling",
  "Strategy",
  "Visualization",
];

export function Projects() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div
        className="absolute left-0 top-24 h-px w-1/3 bg-gradient-to-r from-transparent via-ink/10 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] font-medium text-forest">
              03
            </span>
            <span className="h-3 w-px bg-ink/20" />
            <span className="rule-label text-ink/65">Selected work</span>
          </div>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ink/35">
            Case studies · 2024—2025
          </span>
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-7 lg:mt-14 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="text-balance text-[clamp(2.35rem,4.7vw,4.2rem)] font-medium leading-[1.01] tracking-[-0.05em] text-ink">
              Selected{" "}
              <span className="font-serif font-normal italic text-forest">
                case studies.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-[0.9rem] leading-[1.75] text-ink/55 lg:text-right">
              Real questions, tidy models, and decisions people actually made.
              Open a project to see the thinking behind the numbers.
            </p>
          </Reveal>
        </div>

        <Reveal
          className="mt-8 flex flex-wrap items-center gap-2"
          delay={60}
        >
          <span className="mr-1 font-mono text-[0.55rem] uppercase tracking-[0.13em] text-ink/35">
            Filter
          </span>
          {filters.map((item) => {
            const count =
              item === "All"
                ? projects.length
                : projects.filter((project) => project.category === item).length;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.72rem] font-medium transition-all duration-200",
                  filter === item
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 bg-transparent text-ink/55 hover:border-ink/35 hover:text-ink",
                )}
              >
                {item}
                <span
                  className={cn(
                    "font-mono text-[0.52rem]",
                    filter === item ? "text-lime/80" : "text-ink/30",
                  )}
                >
                  0{count}
                </span>
              </button>
            );
          })}
        </Reveal>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 80, 240)}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/12 bg-cream/40 transition-all duration-300 hover:-translate-y-1 hover:border-forest/35 hover:bg-cream hover:shadow-[0_22px_60px_rgba(16,32,26,0.09)]">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4"
                  aria-label={`Read the ${project.title} case study`}
                >
                  <span className="sr-only">Read case study</span>
                </button>

                <div className="relative m-2.5 h-[255px] overflow-hidden rounded-xl sm:h-[290px]">
                  <ProjectVisual
                    variant={project.visual}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-ink/70 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.11em] text-cream backdrop-blur-sm">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.11em] text-ink">
                        Featured
                      </span>
                    )}
                  </div>
                  <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/95 text-ink shadow-sm transition-all duration-300 group-hover:bg-lime">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-ink/40">
                      {project.client}
                    </p>
                    <p className="font-mono text-[0.56rem] text-ink/30">
                      {project.year}
                    </p>
                  </div>
                  <h3 className="mt-2.5 text-[1.4rem] font-medium leading-[1.12] tracking-[-0.035em] text-ink sm:text-[1.55rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[0.84rem] leading-[1.65] text-ink/55">
                    {project.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-ink/10 px-2 py-1 font-mono text-[0.55rem] text-ink/45"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-forest">
                      Read case study
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-5">
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-forest/15 bg-[#e9ebdd] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
              <div>
                <p className="text-[0.86rem] font-semibold text-ink">
                  Have a question that would benefit from a sharper answer?
                </p>
                <p className="mt-0.5 text-[0.75rem] text-ink/50">
                  I&rsquo;m always interested in a good data problem.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[0.74rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Start a conversation
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>

      {selected && (
        <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `case-study-${project.id}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-5">
      <div
        className="absolute inset-0 bg-ink/75 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-fade-up relative z-10 max-h-[94dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-2xl bg-paper shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl"
      >
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-paper/95 px-5 py-3 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            <span className="font-mono text-[0.57rem] uppercase tracking-[0.13em] text-ink/50">
              Case study / {project.category}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream"
            aria-label="Close case study"
          >
            <X size={16} />
          </button>
        </div>

        <div className="h-[250px] sm:h-[330px]">
          <ProjectVisual variant={project.visual} />
        </div>

        <div className="px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.58rem] uppercase tracking-[0.11em] text-ink/45">
            <span>{project.client}</span>
            <span className="h-0.5 w-0.5 rounded-full bg-ink/30" />
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={12} /> {project.year}
            </span>
            <span className="h-0.5 w-0.5 rounded-full bg-ink/30" />
            <span className="inline-flex items-center gap-1.5">
              <Clock size={12} /> {project.duration}
            </span>
          </div>

          <h2
            id={titleId}
            className="mt-3 text-balance text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.04] tracking-[-0.045em] text-ink"
          >
            {project.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[0.96rem] leading-[1.75] text-ink/60">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-ink/12 bg-cream px-2.5 py-1 font-mono text-[0.58rem] text-ink/55"
              >
                {tool}
              </span>
            ))}
            <span className="rounded-md bg-[#e9ebdd] px-2.5 py-1 font-mono text-[0.58rem] text-forest">
              {project.role}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-cream px-4 py-4 sm:px-5">
                <p className="text-[1.65rem] font-medium leading-none tracking-[-0.05em] text-ink">
                  {metric.value}
                </p>
                <p className="mt-1.5 font-mono text-[0.54rem] uppercase leading-relaxed tracking-[0.08em] text-ink/40">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <h3 className="rule-label text-forest">The challenge</h3>
              <p className="mt-3 text-[0.89rem] leading-[1.8] text-ink/60">
                {project.challenge}
              </p>
            </div>
            <div className="md:col-span-7">
              <h3 className="rule-label text-forest">What I did</h3>
              <ol className="mt-3 divide-y divide-ink/10">
                {project.approach.map((step, index) => (
                  <li key={step} className="flex gap-3 py-3 first:pt-0">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-forest/20 font-mono text-[0.5rem] text-forest">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.84rem] leading-[1.7] text-ink/60">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-ink p-5 text-cream sm:p-6">
            <p className="rule-label text-lime">The outcome</p>
            <p className="mt-3 max-w-2xl text-[0.92rem] leading-[1.8] text-cream/75">
              {project.outcome}
            </p>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-center">
            <p className="text-[0.78rem] text-ink/45">
              Want the full walkthrough, methodology, or dataset?
            </p>
            <a
              href="#contact"
              onClick={onClose}
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-[0.76rem] font-semibold text-cream transition-colors hover:bg-ink"
            >
              Ask me about this project
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
