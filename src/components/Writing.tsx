import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  X,
} from "lucide-react";
import { articles, type Article, type ArticleVisual } from "../data/content";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

export function Writing() {
  const [selected, setSelected] = useState<Article | null>(null);

  return (
    <section
      id="writing"
      className="relative overflow-hidden border-y border-line bg-[#ebe8dd] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-peach/20 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] font-medium text-forest">
              04
            </span>
            <span className="h-3 w-px bg-ink/20" />
            <span className="rule-label text-ink/65">Writing</span>
          </div>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ink/35">
            Field notes &amp; practical guides
          </span>
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-7 lg:mt-14 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="text-balance text-[clamp(2.35rem,4.7vw,4.2rem)] font-medium leading-[1.01] tracking-[-0.05em] text-ink">
              Notes from the{" "}
              <span className="font-serif font-normal italic text-forest">
                data desk.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-[0.9rem] leading-[1.75] text-ink/55 lg:text-right">
              Practical thinking on cleaner data, better dashboards, and
              experiments that survive contact with reality.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={index * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/12 bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-forest/35 hover:shadow-[0_22px_60px_rgba(16,32,26,0.09)]">
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4"
                  aria-label={`Read ${article.title}`}
                >
                  <span className="sr-only">Read essay</span>
                </button>

                <div className="relative m-2.5 h-[175px] overflow-hidden rounded-xl">
                  <ArticleVisualThumb variant={article.visual} />
                  <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/20 bg-ink/55 px-2.5 py-1 font-mono text-[0.51rem] uppercase tracking-[0.1em] text-cream backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
                  <div className="flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.08em] text-ink/35">
                    <span>{article.date}</span>
                    <span className="h-0.5 w-0.5 rounded-full bg-ink/25" />
                    <span className="inline-flex items-center gap-1">
                      <Clock size={10} />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[1.19rem] font-medium leading-[1.18] tracking-[-0.03em] text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-[0.81rem] leading-[1.65] text-ink/55">
                    {article.excerpt}
                  </p>
                  <span className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4 text-[0.71rem] font-semibold text-forest">
                    Read essay
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-6">
          <NewsletterCard />
        </Reveal>
      </div>

      {selected && (
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function ArticleVisualThumb({ variant }: { variant: ArticleVisual }) {
  return (
    <div
      className={cn(
        "h-full w-full",
        variant === "sql" && "bg-[#17372b]",
        variant === "bi" && "bg-[#eec4a7]",
        variant === "ab" && "bg-[#d9e3d1]",
      )}
      aria-hidden="true"
    >
      {variant === "sql" && <SqlThumb />}
      {variant === "bi" && <BiThumb />}
      {variant === "ab" && <AbThumb />}
    </div>
  );
}

function SqlThumb() {
  const lines = [
    "SELECT customer_id,",
    "       COUNT(*) AS orders",
    "FROM orders",
    "WHERE status = 'paid'",
    "GROUP BY 1",
    "ORDER BY orders DESC;",
  ];

  return (
    <div className="dot-grid relative flex h-full items-center justify-center px-3.5 py-4">
      <div className="w-full max-w-[300px] overflow-hidden rounded-lg border border-cream/10 bg-[#0e2019] shadow-lg">
        <div className="flex items-center justify-between border-b border-cream/10 px-3 py-2">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-peach/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-cream/25" />
          </div>
          <span className="font-mono text-[0.42rem] tracking-[0.05em] text-cream/35">
            clean_sales.sql
          </span>
        </div>
        <pre className="overflow-hidden px-3 py-2.5 font-mono text-[0.49rem] leading-[1.75]">
          {lines.map((line, index) => (
            <div key={line} className="flex gap-2.5">
              <span className="w-2 select-none text-right text-cream/20">
                {index + 1}
              </span>
              <span
                className={cn(
                  line.startsWith("SELECT") ||
                    line.includes("FROM") ||
                    line.includes("WHERE") ||
                    line.includes("GROUP") ||
                    line.includes("ORDER")
                    ? "text-lime/90"
                    : "text-cream/70",
                )}
              >
                {line}
              </span>
            </div>
          ))}
        </pre>
        <div className="flex items-center gap-1.5 border-t border-cream/10 bg-cream/[0.03] px-3 py-1.5">
          <Check size={9} className="text-lime" />
          <span className="font-mono text-[0.42rem] text-cream/40">
            2,184 duplicate rows flagged
          </span>
        </div>
      </div>
    </div>
  );
}

function BiThumb() {
  return (
    <div
      className="relative flex h-full items-center justify-center gap-2 px-4 py-5"
      style={{
        backgroundImage:
          "radial-gradient(rgba(16,32,26,0.11) 0.7px, transparent 0.7px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="w-[46%] -rotate-2 rounded-lg border border-ink/10 bg-[#faf7ed] p-2.5 text-ink shadow-md">
        <div className="flex items-center justify-between border-b border-ink/10 pb-1.5">
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.08em] text-ink/45">
            Power BI
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#f2c94c]" />
        </div>
        <div className="mt-2 flex h-10 items-end gap-1">
          {[50, 72, 42, 86, 62].map((height, index) => (
            <span
              key={height}
              className="flex-1 rounded-sm bg-[#f2c94c]"
              style={{ height: `${height}%`, opacity: 0.5 + index * 0.1 }}
            />
          ))}
        </div>
        <div className="mt-2 h-1 w-3/4 rounded-full bg-ink/10" />
        <div className="mt-1 h-1 w-1/2 rounded-full bg-ink/10" />
      </div>
      <div className="w-[46%] rotate-2 rounded-lg border border-ink/10 bg-[#faf7ed] p-2.5 text-ink shadow-md">
        <div className="flex items-center justify-between border-b border-ink/10 pb-1.5">
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.08em] text-ink/45">
            Tableau
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
        </div>
        <svg viewBox="0 0 80 40" className="mt-1.5 h-10 w-full">
          <path
            d="M2 32 C16 28 17 18 32 21 S51 28 58 15 S69 9 78 6"
            fill="none"
            stroke="#25473a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="58" cy="15" r="2.5" fill="#f2b99b" stroke="#25473a" strokeWidth="1" />
        </svg>
        <div className="mt-2 h-1 w-3/4 rounded-full bg-ink/10" />
        <div className="mt-1 h-1 w-1/2 rounded-full bg-ink/10" />
      </div>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink px-2.5 py-1 font-mono text-[0.4rem] uppercase tracking-[0.08em] text-lime">
        Which one fits?
      </span>
    </div>
  );
}

function AbThumb() {
  return (
    <div
      className="relative flex h-full items-center justify-center px-4 py-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(16,32,26,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(16,32,26,0.055) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="w-full max-w-[260px] rounded-lg border border-ink/10 bg-[#faf7ed] p-3 text-ink shadow-md">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.43rem] uppercase tracking-[0.08em] text-ink/45">
            Checkout test
          </span>
          <span className="rounded-full bg-[#dcefbd] px-1.5 py-0.5 font-mono text-[0.4rem] font-semibold text-[#2d5a2a]">
            +4.8%
          </span>
        </div>
        <div className="mt-2.5 space-y-2">
          {[
            { label: "Variant A", value: "71.0%", width: "71%" },
            { label: "Variant B", value: "74.8%", width: "74.8%" },
          ].map((row, index) => (
            <div key={row.label}>
              <div className="flex justify-between font-mono text-[0.42rem] text-ink/50">
                <span>{row.label}</span>
                <span className="font-semibold text-ink/70">{row.value}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div
                  className={cn(
                    "h-full rounded-full",
                    index === 0 ? "bg-[#a7b7a5]" : "bg-forest",
                  )}
                  style={{ width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-ink/10 pt-1.5">
          <span className="font-mono text-[0.38rem] text-ink/35">
            p = 0.08 · not enough
          </span>
          <span className="font-mono text-[0.38rem] text-ink/35">n = 18,024</span>
        </div>
      </div>
    </div>
  );
}

function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <div className="grain relative isolate overflow-hidden rounded-2xl bg-ink px-5 py-7 text-cream sm:px-7 sm:py-8">
      <div className="dot-grid absolute right-0 top-0 h-full w-1/2 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-md">
          <p className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-lime">
            <Mail size={12} /> The monthly memo
          </p>
          <h3 className="mt-2 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] sm:text-[1.7rem]">
            One useful data idea, once a month.
          </h3>
          <p className="mt-1.5 text-[0.79rem] leading-relaxed text-cream/45">
            Short, practical, and free. No dashboards in your inbox — just
            something worth thinking about.
          </p>
        </div>

        <div className="w-full md:max-w-sm">
          {status === "success" ? (
            <div
              className="flex items-start gap-3 rounded-xl border border-lime/25 bg-lime/[0.08] p-4"
              role="status"
              aria-live="polite"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                <Check size={14} />
              </span>
              <div>
                <p className="text-[0.83rem] font-medium">You&rsquo;re on the list.</p>
                <p className="mt-0.5 text-[0.7rem] text-cream/50">
                  Look out for the next memo at the start of the month.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="you@company.com"
                  aria-invalid={status === "error"}
                  aria-describedby={status === "error" ? "newsletter-error" : undefined}
                  className="min-w-0 flex-1 rounded-full border border-cream/20 bg-cream/[0.06] px-4 py-2.5 text-[0.8rem] text-cream placeholder:text-cream/30 focus:border-lime/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-4 py-2.5 text-[0.78rem] font-semibold text-ink transition-colors hover:bg-lime-bright"
                >
                  Subscribe
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </div>
              {status === "error" ? (
                <p id="newsletter-error" className="mt-2 text-[0.68rem] text-peach">
                  Please enter a valid email address.
                </p>
              ) : (
                <p className="mt-2 font-mono text-[0.53rem] uppercase tracking-[0.08em] text-cream/30">
                  No spam. Unsubscribe whenever.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function ArticleModal({
  article,
  onClose,
}: {
  article: Article;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `article-title-${article.id}`;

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
        className="animate-fade-up relative z-10 max-h-[94dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-2xl bg-paper shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl"
      >
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-paper/95 px-5 py-3 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            <span className="font-mono text-[0.57rem] uppercase tracking-[0.13em] text-ink/50">
              Essay / {article.category}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream"
            aria-label="Close essay"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-[38rem]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-ink/40">
              <span>{article.date}</span>
              <span className="h-0.5 w-0.5 rounded-full bg-ink/25" />
              <span className="inline-flex items-center gap-1">
                <Clock size={11} /> {article.readTime}
              </span>
            </div>

            <h2
              id={titleId}
              className="mt-3 text-balance text-[clamp(1.9rem,4.5vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.045em] text-ink"
            >
              {article.title}
            </h2>
            <p className="mt-4 text-[0.96rem] leading-[1.75] text-ink/55">
              {article.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-3 border-y border-ink/10 py-4">
              <span className="h-9 w-9 overflow-hidden rounded-full border border-ink/10 bg-[#ede9dd]">
                <img
                  src="/images/daniel-mwai.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[50%_18%]"
                  loading="lazy"
                />
              </span>
              <div>
                <p className="text-[0.78rem] font-semibold text-ink">Daniel Mwai</p>
                <p className="font-mono text-[0.51rem] uppercase tracking-[0.09em] text-ink/35">
                  Data analyst · writing from Nairobi
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {article.sections.map((section, index) => (
                <section key={section.heading}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-[1.2rem] italic text-forest/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[1.18rem] font-semibold leading-snug tracking-[-0.025em] text-ink">
                      {section.heading}
                    </h3>
                  </div>
                  <div className="mt-3 space-y-3 pl-0 sm:pl-8">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[0.9rem] leading-[1.85] text-ink/65"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink/60"
                          >
                            <span className="mt-[0.48rem] h-1 w-1 shrink-0 rounded-full bg-forest" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl bg-[#e9ebdd] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[0.84rem] font-semibold text-ink">
                  Curious how this applies to your data?
                </p>
                <p className="mt-0.5 text-[0.72rem] text-ink/50">
                  I&rsquo;m happy to talk through the practical version.
                </p>
              </div>
              <a
                href="#contact"
                onClick={onClose}
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.74rem] font-semibold text-cream transition-colors hover:bg-forest"
              >
                Get in touch
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
