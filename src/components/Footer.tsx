import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daniel-mwai",
    Icon: LinkedInIcon,
  },
  { label: "GitHub", href: "https://github.com/danielmwai", Icon: GitHubIcon },
  { label: "X", href: "https://x.com/danielmwai", Icon: XIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-[#0a1712] text-cream">
      <div className="mx-auto w-full max-w-[1240px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-cream/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-lime font-serif text-[1.15rem] leading-none text-ink transition-transform duration-300 group-hover:-rotate-6">
                DM
              </span>
              <span className="flex flex-col">
                <span className="text-[0.95rem] font-semibold leading-tight tracking-[-0.02em]">
                  Daniel Mwai
                </span>
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-cream/40">
                  Data analyst
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[0.8rem] leading-relaxed text-cream/40">
              Turning messy data into clear decisions — one good question at a
              time.
            </p>
            <a
              href="mailto:hello@danielmwai.com"
              className="mt-4 inline-flex items-center gap-2 text-[0.81rem] text-cream/65 transition-colors hover:text-lime"
            >
              <Mail size={14} className="text-cream/35" />
              dmuriithi851@gmail.com
            </a>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-cream/30">
              Explore
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-6">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="fine-underline w-fit py-1.5 text-[0.8rem] text-cream/60 transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-cream/30">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/12 text-cream/50 transition-all hover:-translate-y-0.5 hover:border-lime/40 hover:text-lime"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 text-[0.8rem] font-medium text-lime"
            >
              Start a conversation
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-cream/25">
            © 2026/2027 Daniel Mwai. Built with curiosity &amp; clean data.
          </p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-cream/25">
              Nairobi · EAT
            </p>
            <a
              href="#home"
              className="group inline-flex items-center gap-1.5 rounded-full border border-cream/12 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.08em] text-cream/45 transition-colors hover:border-lime/40 hover:text-lime"
            >
              Back to top
              <ArrowUp
                size={11}
                className="transition-transform group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
