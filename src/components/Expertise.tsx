import { ArrowUpRight, BarChart3, Database, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const skillGroups = [
  {
    number: "01",
    icon: Database,
    label: "Query & model",
    title: "A reliable foundation",
    body: "I turn scattered sources into clean, documented datasets — so every number downstream can be trusted.",
    tags: ["SQL", "PostgreSQL", "MySQL", "Python", "pandas", "NumPy", "dbt"],
    footer: "From raw tables to a single source of truth",
  },
  {
    number: "02",
    icon: BarChart3,
    label: "Visualise & tell",
    title: "Dashboards with a point of view",
    body: "Reporting that respects attention: clean layouts, honest charts, and the two or three numbers that actually matter.",
    tags: ["Power BI", "Tableau", "Looker Studio", "DAX", "Advanced Excel"],
    footer: "Designed for stakeholders, not screenshots",
  },
  {
    number: "03",
    icon: Sparkles,
    label: "Analyse & advise",
    title: "Insight that becomes action",
    body: "Exploratory analysis, experimentation, and modelling translated into a clear recommendation your team can run with.",
    tags: ["EDA", "A/B testing", "Forecasting", "Cohort analysis", "Storytelling"],
    footer: "From “interesting” to “let’s do this”",
  },
];

const rhythm = [
  { step: "Ask", detail: "Frame the real decision" },
  { step: "Wrangle", detail: "Clean, validate, connect" },
  { step: "Visualise", detail: "Make the pattern obvious" },
  { step: "Advise", detail: "Land the next action" },
];

export function Expertise() {
  return (
    <section
      id="expertise"
      className="grain relative isolate overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      <div
        className="dot-grid absolute right-0 top-0 h-[65%] w-[60%] opacity-35 [mask-image:linear-gradient(to_bottom_left,black,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-lime/[0.06] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] font-medium text-lime">
              02
            </span>
            <span className="h-3 w-px bg-cream/20" />
            <span className="rule-label text-cream/65">Expertise</span>
          </div>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-cream/35">
            Skills, tools &amp; ways of thinking
          </span>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-balance text-[clamp(2.35rem,4.8vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.05em]">
              The full data journey,{" "}
              <span className="font-serif font-normal italic text-lime">
                covered.
              </span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={100}>
            <p className="max-w-sm text-[0.9rem] leading-[1.75] text-cream/55 lg:ml-auto">
              One analyst from first question to final recommendation. I work
              across the stack — and stay close to the people making the
              decision.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.number} delay={index * 90}>
                <article className="group relative flex h-full min-h-[355px] flex-col overflow-hidden rounded-xl border border-cream/12 bg-cream/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-lime/35 hover:bg-cream/[0.055] sm:p-6">
                  <span
                    className="absolute left-6 top-0 h-px w-12 bg-lime/60 transition-all duration-500 group-hover:w-24"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.15em] text-cream/35">
                      {group.number} / {group.label}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-lime transition-colors duration-300 group-hover:border-lime/40 group-hover:bg-lime group-hover:text-ink">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                  </div>

                  <h3 className="mt-10 text-[1.3rem] font-medium leading-tight tracking-[-0.03em] text-cream sm:text-[1.45rem]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-[0.83rem] leading-[1.7] text-cream/55">
                    {group.body}
                  </p>

                  <div className="mt-auto pt-7">
                    <div className="flex flex-wrap gap-1.5">
                      {group.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-cream/12 bg-cream/[0.04] px-2 py-1 font-mono text-[0.57rem] tracking-[0.02em] text-cream/60 transition-colors group-hover:border-cream/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 border-t border-cream/10 pt-3.5 text-[0.66rem] italic text-cream/35">
                      {group.footer}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80} className="mt-4">
          <div className="overflow-hidden rounded-xl border border-cream/12 bg-[#0d1f18]">
            <div className="flex flex-col gap-4 border-b border-cream/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-cream/65">
                  My working rhythm
                </p>
              </div>
              <p className="text-[0.7rem] text-cream/35">
                Clear questions in. Confident decisions out.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {rhythm.map((item, index) => (
                <div
                  key={item.step}
                  className="group flex items-center gap-4 border-b border-cream/10 px-5 py-5 transition-colors hover:bg-cream/[0.03] last:border-b-0 sm:border-r sm:nth-[2n]:border-r-0 lg:border-b-0 lg:nth-[2n]:border-r lg:nth-[4n]:border-r-0 sm:px-6"
                >
                  <span className="font-serif text-[1.5rem] italic text-lime/45 transition-colors group-hover:text-lime">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-[0.85rem] font-medium text-cream/90">
                      {item.step}
                    </p>
                    <p className="mt-0.5 text-[0.67rem] text-cream/35">
                      {item.detail}
                    </p>
                  </div>
                  {index < rhythm.length - 1 && (
                    <ArrowUpRight
                      size={13}
                      className="ml-auto hidden rotate-45 text-cream/15 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
