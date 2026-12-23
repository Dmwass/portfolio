import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

const EMAIL = "dmuriithi851@gmail.com";

type FormFields = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const initialForm: FormFields = {
  name: "",
  email: "",
  topic: "Full-time opportunity",
  message: "",
};

const topics = [
  "Full-time opportunity",
  "Dashboard / BI project",
  "Data analysis / audit",
  "Speaking or collaboration",
  "Something else",
];

const contactDetails = [
  { label: "Location", value: "Nairobi, Kenya", note: "EAT · UTC+3" },
  { label: "Availability", value: "Open to work", note: "Full-time & freelance" },
  { label: "Response time", value: "Within 2 days", note: "Usually sooner" },
];

const socials = [
  {
    label: "LinkedIn",
    handle: "in/daniel-mwai",
    href: "https://www.linkedin.com/in/daniel-mwai",
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    handle: "@danielmwai",
    href: "https://github.com/danielmwai",
    Icon: GitHubIcon,
  },
  {
    label: "X",
    handle: "@danielmwai",
    href: "https://x.com/danielmwai",
    Icon: XIcon,
  },
];

export function Contact() {
  const [form, setForm] = useState<FormFields>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [copied, setCopied] = useState(false);

  const update =
    (field: keyof FormFields) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      if (errors[field]) {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }
    };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Please share your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "A little more detail would help (at least 10 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    await new Promise((resolve) => window.setTimeout(resolve, 650));

    const subject = `${form.topic} — note from ${form.name.trim()}`;
    const body = [
      `Hi Daniel,`,
      "",
      form.message.trim(),
      "",
      "—",
      form.name.trim(),
      form.email.trim(),
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("success");
  };

  const firstName = form.name.trim().split(" ")[0] || "there";

  return (
    <section
      id="contact"
      className="grain relative isolate overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      <div
        className="dot-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_95%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-lime/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] font-medium text-lime">
              05
            </span>
            <span className="h-3 w-px bg-cream/20" />
            <span className="rule-label text-cream/65">Contact</span>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-cream/35">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-lime/60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            Taking on new work
          </span>
        </Reveal>

        <div className="mt-11 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 className="text-balance text-[clamp(2.45rem,5vw,4.3rem)] font-medium leading-[1.01] tracking-[-0.05em]">
              Have a data problem worth{" "}
              <span className="font-serif font-normal italic text-lime">
                solving?
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[0.94rem] leading-[1.8] text-cream/55">
              Whether you&rsquo;re hiring, wrestling with a stubborn dashboard,
              or need a second pair of eyes on the numbers — I&rsquo;d love to
              hear about it.
            </p>

            <div className="mt-8">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-cream/35">
                The simplest way to reach me
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-2.5 text-[1.05rem] font-medium tracking-[-0.02em] text-cream transition-colors hover:text-lime sm:text-[1.2rem]"
                >
                  {EMAIL}
                  <ArrowUpRight
                    size={17}
                    className="text-cream/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                  />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/15 text-cream/45 transition-colors hover:border-lime/40 hover:text-lime"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check size={13} className="text-lime" /> : <Copy size={13} />}
                </button>
                <span
                  className={cn(
                    "text-[0.66rem] text-lime transition-opacity duration-200",
                    copied ? "opacity-100" : "opacity-0",
                  )}
                  aria-live="polite"
                >
                  Copied
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-cream/12 bg-cream/10 sm:grid-cols-3">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="bg-[#10251d] px-4 py-4">
                  <p className="font-mono text-[0.51rem] uppercase tracking-[0.11em] text-cream/35">
                    {detail.label}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-cream/85">
                    {detail.label === "Availability" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    )}
                    {detail.value}
                  </p>
                  <p className="mt-0.5 text-[0.63rem] text-cream/30">{detail.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-cream/35">
                Elsewhere
              </p>
              <div className="mt-3 space-y-1">
                {socials.map(({ label, handle, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-cream/[0.05]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/12 text-cream/50 transition-colors group-hover:border-lime/35 group-hover:text-lime">
                      <Icon size={14} />
                    </span>
                    <span className="text-[0.78rem] text-cream/70 transition-colors group-hover:text-cream">
                      {label}
                    </span>
                    <span className="font-mono text-[0.6rem] text-cream/30">
                      {handle}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="ml-auto text-cream/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="rounded-2xl bg-paper p-5 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.22)] sm:p-7 lg:p-8">
              {status === "success" ? (
                <div
                  className="flex min-h-[420px] flex-col items-center justify-center py-10 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e9ebdd] text-forest">
                    <Check size={26} strokeWidth={2} />
                  </span>
                  <p className="mt-5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-forest">
                    Draft ready
                  </p>
                  <h3 className="mt-2 text-[1.8rem] font-medium tracking-[-0.04em]">
                    Thanks, {firstName}.
                  </h3>
                  <p className="mt-2 max-w-sm text-[0.86rem] leading-relaxed text-ink/55">
                    Your email app should have opened with a complete draft. If
                    it didn&rsquo;t, use the direct email button below — Daniel
                    usually replies within two business days.
                  </p>
                  <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.78rem] font-semibold text-cream transition-colors hover:bg-forest"
                    >
                      <Mail size={14} /> Email Daniel directly
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setErrors({});
                        setStatus("idle");
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-[0.78rem] font-medium text-ink/60 transition-colors hover:border-ink/30 hover:text-ink"
                    >
                      Send another note
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-5">
                    <div>
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-forest">
                        Send a note
                      </p>
                      <h3 className="mt-1.5 text-[1.4rem] font-medium tracking-[-0.035em] text-ink">
                        Tell me what you&rsquo;re working on.
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-ink/45">
                      <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                      Replies in ~2 days
                    </span>
                  </div>

                  <form onSubmit={onSubmit} noValidate className="mt-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Your name"
                        htmlFor="contact-name"
                        error={errors.name}
                      >
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={update("name")}
                          placeholder="Jane Wanjiku"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          className={inputClass(Boolean(errors.name))}
                        />
                      </Field>
                      <Field
                        label="Email address"
                        htmlFor="contact-email"
                        error={errors.email}
                      >
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={update("email")}
                          placeholder="jane@company.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          className={inputClass(Boolean(errors.email))}
                        />
                      </Field>
                    </div>

                    <div className="mt-4">
                      <Field label="What can I help with?" htmlFor="contact-topic">
                        <div className="relative">
                          <select
                            id="contact-topic"
                            name="topic"
                            value={form.topic}
                            onChange={update("topic")}
                            className={cn(
                              inputClass(false),
                              "cursor-pointer appearance-none pr-9",
                            )}
                          >
                            {topics.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                          <span
                            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/35"
                            aria-hidden="true"
                          >
                            <svg width="11" height="7" viewBox="0 0 11 7" fill="none">
                              <path
                                d="m1 1 4.5 4.5L10 1"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </Field>
                    </div>

                    <div className="mt-4">
                      <Field
                        label="A little context"
                        htmlFor="contact-message"
                        error={errors.message}
                        optional
                      >
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={update("message")}
                          placeholder="The question you're trying to answer, the data you have, and what a good outcome looks like…"
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? "contact-message-error" : undefined
                          }
                          className={cn(
                            inputClass(Boolean(errors.message)),
                            "resize-y",
                          )}
                        />
                      </Field>
                    </div>

                    <div className="mt-5 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex max-w-[19rem] items-start gap-1.5 text-[0.65rem] leading-relaxed text-ink/35">
                        <Sparkles size={11} className="mt-0.5 shrink-0" />
                        No newsletters, no sales sequences — just a reply from
                        me.
                      </p>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[0.8rem] font-semibold text-cream transition-colors hover:bg-forest disabled:cursor-wait disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 size={15} className="animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send message
                            <Send
                              size={14}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-[#f4f1e8]/80 px-3.5 py-3 text-[0.82rem] text-ink placeholder:text-ink/25 transition-colors focus:border-forest focus:bg-[#f4f1e8] focus:outline-none focus:ring-2 focus:ring-forest/10",
    hasError ? "border-[#b86a4a]" : "border-ink/12",
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.1em] text-ink/55"
        >
          {label}
        </label>
        {optional && (
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.06em] text-ink/25">
            Optional
          </span>
        )}
      </div>
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-1.5 text-[0.68rem] text-[#9c5437]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
