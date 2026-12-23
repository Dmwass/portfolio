import { ArrowUpRight, MapPin, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const facts = [
  { label: "Based in", value: "Nairobi, Kenya" },
  { label: "Experience", value: "4+ years" },
  { label: "Focus", value: "BI & analytics" },
  { label: "Currently", value: "Open to work", live: true },
];

const principles = [
  {
    number: "01",
    title: "Start with the good question",
    body: "A polished chart is only useful if it answers the decision in front of the room.",
  },
  {
    number: "02",
    title: "Make the data trustworthy",
    body: "Clear definitions, clean sources, and an audit trail people can actually follow.",
  },
  {
    number: "03",
    title: "Design for the next action",
    body: "Every dashboard should make it obvious what to do next — not just what happened.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-line bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div
        className="absolute right-0 top-0 hidden h-full w-[34%] border-l border-ink/[0.055] bg-[linear-gradient(to_bottom,transparent,rgba(16,32,26,0.025))] lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] font-medium text-forest">
              01
            </span>
            <span className="h-3 w-px bg-ink/20" />
            <span className="rule-label text-ink/65">About</span>
          </div>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ink/35">
            The person behind the pivot tables
          </span>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="text-balance text-[clamp(2.35rem,4.7vw,4.2rem)] font-medium leading-[1.01] tracking-[-0.05em] text-ink">
              Analytical by training.
              <br />
              <span className="font-serif font-normal italic text-forest">
                Curious
              </span>{" "}
              by nature.
            </h2>

            <p className="mt-6 max-w-md text-[0.95rem] leading-[1.75] text-ink/60">
              I&rsquo;m Daniel — a data analyst with a soft spot for the moment
              a messy spreadsheet turns into a clear business decision.
            </p>

            <div className="mt-9 overflow-hidden rounded-xl border border-ink/12 bg-paper">
              <div className="flex items-center gap-4 border-b border-ink/10 p-4 sm:p-5">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-ink/10 bg-[#ede9dd]">
                  <img
                    src="/images/dan1.jpg"
                    alt=""
                    className="h-full w-full object-cover object-[50%_18%]"
                    loading="lazy"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.9rem] font-semibold tracking-[-0.015em]">
                    Daniel Mwai
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[0.72rem] text-ink/50">
                    Data analyst
                    <span className="h-0.5 w-0.5 rounded-full bg-ink/30" />
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={10} /> Nairobi
                    </span>
                  </p>
                </div>
                <a
                  href="#contact"
                  className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream"
                  aria-label="Get in touch with Daniel"
                >
                  <ArrowUpRight size={14} />
                </a>
              </div>
              <dl className="grid grid-cols-2 gap-px bg-ink/10">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-paper px-4 py-4 sm:px-5">
                    <dt className="font-mono text-[0.53rem] uppercase tracking-[0.13em] text-ink/40">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-ink/85">
                      {fact.live && (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute h-full w-full animate-ping rounded-full bg-forest/60" />
                          <span className="relative h-1.5 w-1.5 rounded-full bg-forest" />
                        </span>
                      )}
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 rounded-xl border border-ink/10 bg-paper/60 p-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/40">
                  Off the clock
                </p>
                <span className="font-mono text-[0.53rem] text-ink/25">
                  NBO / EAT
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Long-distance running",
                  "Swahili podcasts",
                  "Open datasets",
                  "Amateur typography",
                ].map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-ink/10 px-2 py-1 text-[0.66rem] text-ink/50"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10">
              {[
                { label: "Currently reading", value: "Thinking in Systems" },
                { label: "Favourite chart", value: "Slope graph" },
                { label: "Coffee order", value: "Black, no sugar" },
              ].map((detail) => (
                <div key={detail.label} className="bg-paper px-3 py-3">
                  <p className="font-mono text-[0.47rem] uppercase leading-relaxed tracking-[0.1em] text-ink/35">
                    {detail.label}
                  </p>
                  <p className="mt-1 text-[0.7rem] leading-snug font-medium text-ink/70">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <div className="space-y-5 text-[0.94rem] leading-[1.8] text-ink/65">
              <p>
                I&rsquo;m a results-driven analyst who enjoys the unglamorous
                part of the job: asking why a number looks the way it does,
                cleaning the source, and making sure the answer will survive
                scrutiny.
              </p>
              <p>
                Over the last three years, I&rsquo;ve helped teams in retail,
                SaaS, logistics, and marketing turn scattered data into
                clearer decisions. My sweet spot is where rigorous analysis
                meets a story a busy person can follow.
              </p>
            </div>

            <figure className="mt-7 rounded-xl border border-forest/15 bg-[#e9ebdd] p-5 sm:p-6">
              <Quote
                size={20}
                className="rotate-180 text-forest/50"
                aria-hidden="true"
              />
              <blockquote className="mt-3">
                <p className="font-serif text-[1.45rem] leading-[1.25] tracking-[-0.01em] text-ink sm:text-[1.6rem]">
                  &ldquo;A good dashboard doesn&rsquo;t just report the past. It
                  helps someone decide what to do next.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/45">
                How I measure good work
              </figcaption>
            </figure>

            <div className="mt-8 border-t border-ink/15 pt-5">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/40">
                How I work
              </p>
              <div className="mt-4 divide-y divide-ink/10">
                {principles.map((principle) => (
                  <div
                    key={principle.number}
                    className="group flex gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/15 font-mono text-[0.54rem] text-ink/50 transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="text-[0.82rem] font-semibold tracking-[-0.01em] text-ink">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-[0.77rem] leading-relaxed text-ink/50">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </Reveal>
        </div>
      </div>
    </section>
  );
}
