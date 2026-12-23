import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";

const tools = [
  "SQL",
  "Python",
  "Power BI",
  "Tableau",
  "Looker Studio",
  "Advanced Excel",
  "dbt",
  "R",
];

const metrics = [
  { value: "4+", label: "years in analytics" },
  { value: "30+", label: "dashboards shipped" },
  { value: "12%", label: "avg. efficiency gained" },
  { value: "8", label: "industries explored" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daniel-mwai",
    Icon: LinkedInIcon,
  },
  { label: "GitHub", href: "https://github.com/danielmwai", Icon: GitHubIcon },
  { label: "X (Twitter)", href: "https://x.com/danielmwai", Icon: XIcon },
  { label: "Email Daniel", href: "https://mail.google.com/mail/?view=cm&fs=1&to=dmuriithi851@gmail.com", Icon: Mail },
];

export function Hero() {
  return (
    <section
      id="home"
      className="grain relative isolate overflow-hidden bg-ink text-cream"
    >
      <div
        className="dot-grid absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-44 top-12 h-[430px] w-[430px] rounded-full bg-lime/[0.07] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-20 top-1/3 h-72 w-72 rounded-full border border-peach/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-0 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-3.5 py-1.5 font-mono text-[0.61rem] font-medium uppercase tracking-[0.16em] text-lime">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                </span>
                Open to opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.61rem] uppercase tracking-[0.15em] text-cream/45">
                <MapPin size={12} /> Nairobi, Kenya
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(2.8rem,7vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.055em] text-cream">
              <span className="block">I turn messy</span>
              <span className="block">data into</span>
              <span className="block font-serif font-normal italic tracking-[-0.025em] text-peach">
                clear decisions.
              </span>
            </h1>

            <p className="mt-7 max-w-[33rem] text-[0.98rem] leading-[1.75] text-cream/65 sm:text-[1.04rem]">
              Hi, I&rsquo;m Daniel Mwai, a data analyst who finds the signal in
              the noise. I use SQL, Python, and Power BI to build clean models,
              honest dashboards, and stories that help teams move forward with
              confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime px-6 py-3.5 text-[0.84rem] font-semibold text-ink transition-colors hover:bg-lime-bright"
              >
                Explore my work
                <ArrowUpRight
                  size={17}
                  strokeWidth={2.3}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="/Daniel-Mwai-CV.pdf"
                download
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/20 px-6 py-3.5 text-[0.84rem] font-medium text-cream transition-colors hover:border-cream/45 hover:bg-cream/[0.06]"
              >
                <Download
                  size={16}
                  className="text-cream/60 transition-colors group-hover:text-lime"
                />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
              <div className="flex items-center gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
                  >
                    {Icon ? <Icon size={15} /> : <Mail size={15} />}
                  </a>
                ))}
              </div>
              <span className="hidden h-4 w-px bg-cream/15 sm:block" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-cream/40">
                <Check size={12} className="text-lime" /> Replies within 2
                business days, usually sooner.
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[360px] pb-10 sm:max-w-[400px] lg:max-w-[430px] lg:pb-0">
            <div
              className="absolute -right-4 -top-5 h-28 w-28 rounded-full border border-lime/20 sm:-right-7"
              aria-hidden="true"
            />
            <div
              className="absolute -left-3 top-1/3 h-14 w-14 rounded-full bg-peach/15 blur-sm"
              aria-hidden="true"
            />

            <span className="absolute -right-10 top-24 hidden font-mono text-[0.55rem] uppercase tracking-[0.3em] text-cream/30 [writing-mode:vertical-rl] xl:block">
              Portfolio / 2026 /2027
            </span>
<img
  src="/images/dand.jpg"
  alt="Daniel Mwai smiling, wearing glasses and a black turtleneck"
  className="block h-[410px] w-full object-cover object-[50%_22%] sm:h-[470px] lg:h-[505px]"
  width={1000}
  height={1400}
  fetchPriority="high"
  decoding="async"
/>
            <div className="absolute -left-2 top-7 z-20 flex items-center gap-2 rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-ink shadow-[0_12px_30px_rgba(0,0,0,0.2)] sm:-left-7">
              <Sparkles size={12} className="text-forest" />
              <span className="font-mono text-[0.54rem] font-medium uppercase tracking-[0.13em]">
                Analyst · storyteller
              </span>
            </div>

            <div className="absolute -bottom-3 -left-2 w-[220px] rotate-[-3deg] rounded-xl bg-lime p-4 text-ink shadow-[0_24px_55px_rgba(0,0,0,0.32)] transition-transform duration-500 hover:rotate-0 sm:-left-8 sm:w-[238px]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.54rem] font-medium uppercase tracking-[0.15em] text-ink/60">
                  Recent impact
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/10">
                  <TrendingUp size={12} />
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[2rem] font-medium leading-none tracking-[-0.05em]">
                  12%
                </span>
                <span className="text-[0.67rem] font-semibold text-ink/65">
                  fewer delays
                </span>
              </div>
              <p className="mt-1.5 text-[0.66rem] leading-relaxed text-ink/60">
                after a last-mile operations deep-dive
              </p>
            </div>

            <a
              href="#about"
              aria-label="Scroll to the about section"
              className="absolute -bottom-5 right-0 z-20 hidden h-16 w-16 items-center justify-center rounded-full border border-cream/20 bg-ink-soft text-cream transition-colors hover:border-lime/50 hover:text-lime sm:flex"
            >
              <ArrowDown size={18} className="animate-float" />
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 border-t border-cream/15 sm:mt-24 sm:grid-cols-4 sm:divide-x sm:divide-cream/10">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-b border-cream/10 py-6 pr-4 sm:border-b-0 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="text-[1.9rem] font-medium leading-none tracking-[-0.05em] text-cream sm:text-[2.2rem]">
                {metric.value}
              </p>
              <p className="mt-2 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.12em] text-cream/40">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee relative mt-2 overflow-hidden border-t border-cream/10 bg-[#0b1914] py-3.5">
        <div className="marquee-track items-center">
          {[...tools, ...tools].map((tool, index) => (
            <span
              key={`${tool}-${index}`}
              className="flex items-center gap-7 pr-7 font-mono text-[0.64rem] font-medium uppercase tracking-[0.17em] text-cream/45"
              aria-hidden={index >= tools.length}
            >
              {tool}
              <span className="text-[0.52rem] text-lime/60">✦</span>
            </span>
          ))}
        </div>
        <span className="sr-only">Tools I work with: {tools.join(", ")}</span>
      </div>
    </section>
  );
}
