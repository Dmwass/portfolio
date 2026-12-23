import { useEffect, useState } from "react";
import { ArrowUpRight, FileDown, Mail, Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { cn } from "../utils/cn";

const EMAIL = "dmuriithi851@gmail.com";
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&tf=0&to=${EMAIL}&su=${encodeURIComponent(
  "Hello from your portfolio",
)}&body=${encodeURIComponent(
  "Hi Daniel,\n\nI saw your portfolio and would like to get in touch.\n\nBest regards",
)}`;
const CV_PATH = "/Daniel-Mwai-CV.pdf";

const navLinks = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollTop > 8);
      setProgress(maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0);

      let current = "home";
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        if (scrollTop + 160 >= section.offsetTop) current = link.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 isolate border-b bg-cream transition-colors duration-300",
        scrolled
          ? "border-line shadow-[0_8px_30px_rgba(16,32,26,0.06)]"
          : "border-ink/10",
      )}
    >
      <div className="relative mx-auto flex h-[74px] w-full max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3 rounded-sm"
          aria-label="Daniel Mwai — back to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-ink font-serif text-[1.15rem] leading-none text-lime transition-transform duration-300 group-hover:-rotate-6">
            DM
          </span>
          <span className="flex flex-col">
            <span className="text-[0.94rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Daniel Mwai
            </span>
            <span className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-ink/50">
              Data analyst
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={cn(
                "relative rounded-full px-4 py-2 text-[0.83rem] font-medium transition-colors duration-200",
                active === link.id
                  ? "text-ink"
                  : "text-ink/55 hover:bg-ink/[0.045] hover:text-ink",
              )}
            >
              {link.label}
              <span
                className={cn(
                  "absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-forest transition-opacity",
                  active === link.id ? "opacity-100" : "opacity-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* FIX 1: Email icon for desktop/tablet - was mobile-only before */}
          <a
            href={GMAIL_LINK}
            target="_blank"
            rel="noreferrer"
            aria-label="Email Daniel via Gmail"
            className="hidden h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream sm:flex"
          >
            <Mail size={16} />
          </a>

          <a
            href={CV_PATH}
            download="Daniel-Mwai-CV.pdf"
            className="hidden items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[0.8rem] font-medium whitespace-nowrap text-ink transition-colors hover:bg-ink hover:text-cream md:inline-flex"
          >
            <FileDown size={15} />
            Download CV
          </a>

          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-3 text-[0.8rem] font-medium whitespace-nowrap text-cream transition-colors hover:bg-forest sm:inline-flex"
          >
            Let&rsquo;s talk
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink/5 lg:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        <span
          className="absolute bottom-0 left-0 h-[2px] bg-forest transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-74px)] overflow-y-auto border-b border-line bg-paper shadow-xl lg:hidden"
        >
          <nav className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8" aria-label="Mobile">
            <p className="rule-label mb-4 text-ink/40">Navigate</p>
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-line/80 py-4 text-ink"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.65rem] text-ink/40">
                      0{index + 1}
                    </span>
                    <span className="text-2xl font-medium tracking-[-0.03em]">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-ink/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                  />
                </a>
              ))}
            </div>

            {/* FIX 2: Restored BOTH buttons. Stack on small phone, side-by-side from 430px */}
            <div className="mt-6 border-t border-line pt-5">
              <div className="grid grid-cols-1 min-[430px]:grid-cols-2 gap-3">
                <a
                  href={GMAIL_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-medium whitespace-nowrap text-cream transition-colors hover:bg-forest"
                >
                  <Mail size={15} /> Email me
                </a>
                <a
                  href={CV_PATH}
                  download="Daniel_Mwai_CV.pdf"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:bg-ink hover:text-cream"
                >
                  <FileDown size={15} /> Download CV
                </a>
              </div>

              {/* FIX 3: Email row was truncating on mobile. Now stacks on small screens. */}
              <div className="mt-5 flex flex-col gap-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
                <a
                  href={GMAIL_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 break-all text-sm font-medium text-ink/60 hover:text-ink"
                >
                  {EMAIL}
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  {[
                    { icon: LinkedInIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-mwai" },
                    { icon: GitHubIcon, label: "GitHub", href: "https://github.com/dmwass" },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}