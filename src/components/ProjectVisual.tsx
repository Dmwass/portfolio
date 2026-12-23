import { useId } from "react";
import type { ProjectVisualKey } from "../data/content";
import { cn } from "../utils/cn";

type Props = {
  variant: ProjectVisualKey;
  className?: string;
};

export function ProjectVisual({ variant, className }: Props) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden",
        variant === "sales" && "bg-[#17372b]",
        variant === "churn" && "bg-[#efc4a6]",
        variant === "supply" && "bg-[#cbd6c3]",
        variant === "marketing" && "bg-[#e9e4d4]",
        className,
      )}
      aria-hidden="true"
    >
      {variant === "sales" && <SalesVisual />}
      {variant === "churn" && <ChurnVisual />}
      {variant === "supply" && <SupplyVisual />}
      {variant === "marketing" && <MarketingVisual />}
    </div>
  );
}

function SalesVisual() {
  const gradientId = `sales-fill-${useId().replace(/:/g, "")}`;

  return (
    <>
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-lime/20" />
      <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-lime/10" />
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
        <div className="w-full max-w-[480px] rounded-lg bg-[#f7f4ea] p-3.5 text-ink shadow-[0_22px_60px_rgba(0,0,0,0.3)] sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.43rem] uppercase tracking-[0.16em] text-ink/40 sm:text-[0.5rem]">
                Revenue overview
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <p className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] sm:text-[1.35rem]">
                  KSh 24.8M
                </p>
                <span className="rounded-full bg-[#dcefbd] px-1.5 py-0.5 font-mono text-[0.4rem] font-semibold text-[#2d5a2a] sm:text-[0.48rem]">
                  ↑ 15.2%
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-full border border-ink/10 px-2 py-1">
              <span className="h-1 w-1 rounded-full bg-forest" />
              <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-ink/45 sm:text-[0.47rem]">
                Live
              </span>
            </div>
          </div>

          <div className="mt-2.5 border-t border-ink/10 pt-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-ink/35 sm:text-[0.46rem]">
                Monthly revenue
              </p>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1 font-mono text-[0.4rem] text-ink/40 sm:text-[0.46rem]">
                  <span className="h-1 w-1 rounded-full bg-forest" /> 2025
                </span>
                <span className="flex items-center gap-1 font-mono text-[0.4rem] text-ink/40 sm:text-[0.46rem]">
                  <span className="h-1 w-1 rounded-full bg-ink/20" /> 2024
                </span>
              </div>
            </div>
            <svg
              viewBox="0 0 320 82"
              className="mt-1.5 h-[72px] w-full sm:h-[82px]"
              role="presentation"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2f5b43" stopOpacity="0.23" />
                  <stop offset="100%" stopColor="#2f5b43" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[16, 40, 64].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="320"
                  y1={y}
                  y2={y}
                  stroke="#10201a"
                  strokeOpacity="0.07"
                  strokeDasharray="3 4"
                />
              ))}
              <path
                d="M0 67 C30 62 42 56 65 58 S105 45 125 46 S165 34 185 37 S225 24 250 27 S290 14 320 10 L320 82 L0 82 Z"
                fill={`url(#${gradientId})`}
              />
              <path
                d="M0 67 C30 62 42 56 65 58 S105 45 125 46 S165 34 185 37 S225 24 250 27 S290 14 320 10"
                fill="none"
                stroke="#2f5b43"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="250" cy="27" r="3.5" fill="#f7f4ea" stroke="#2f5b43" strokeWidth="1.8" />
            </svg>
          </div>

          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            <MiniStat label="Top category" value="Outdoor" />
            <MiniStat label="Peak month" value="December" />
            <MiniStat label="Avg. margin" value="38.6%" accent />
          </div>
        </div>
      </div>
    </>
  );
}

function ChurnVisual() {
  return (
    <>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent, transparent 24px, rgba(16,32,26,0.06) 24px, rgba(16,32,26,0.06) 25px)",
        }}
      />
      <div className="absolute -right-4 bottom-3 h-24 w-24 rounded-full border border-ink/10" />
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
        <div className="w-full max-w-[470px] rounded-lg bg-[#faf7ed] p-3.5 text-ink shadow-[0_22px_60px_rgba(71,39,20,0.24)] sm:p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[0.43rem] uppercase tracking-[0.16em] text-ink/40 sm:text-[0.5rem]">
                Retention snapshot
              </p>
              <p className="mt-1 text-[0.9rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1rem]">
                Why customers stay
              </p>
            </div>
            <span className="rounded-full bg-[#dcefbd] px-2 py-1 font-mono text-[0.42rem] font-medium uppercase tracking-[0.08em] text-[#2d5a2a] sm:text-[0.48rem]">
              50k records
            </span>
          </div>

          <div className="mt-3 grid grid-cols-[84px_1fr] items-center gap-3 sm:grid-cols-[96px_1fr] sm:gap-4">
            <div className="relative mx-auto flex h-[80px] w-[80px] items-center justify-center rounded-full sm:h-[92px] sm:w-[92px]">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(#25473a 0 76%, #e8e4d6 76% 100%)",
                }}
              />
              <div className="relative flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full bg-[#faf7ed] sm:h-[70px] sm:w-[70px]">
                <span className="text-[1rem] font-semibold leading-none tracking-[-0.04em] sm:text-[1.15rem]">
                  76%
                </span>
                <span className="mt-0.5 font-mono text-[0.35rem] uppercase tracking-[0.08em] text-ink/40 sm:text-[0.4rem]">
                  retained
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-ink/35 sm:text-[0.43rem]">
                Top churn drivers
              </p>
              {[
                { label: "Late onboarding", width: "84%" },
                { label: "Low usage", width: "62%" },
                { label: "Support wait", width: "43%" },
              ].map((driver) => (
                <div key={driver.label}>
                  <div className="flex items-center justify-between">
                    <span className="text-[0.45rem] font-medium text-ink/65 sm:text-[0.51rem]">
                      {driver.label}
                    </span>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className="h-full rounded-full bg-[#d38f69]"
                      style={{ width: driver.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-2.5">
            <p className="font-mono text-[0.38rem] uppercase tracking-[0.1em] text-ink/35 sm:text-[0.43rem]">
              Early-warning score
            </p>
            <span className="flex items-center gap-1 rounded-full bg-ink px-2 py-1 font-mono text-[0.4rem] font-medium text-lime sm:text-[0.46rem]">
              ↓ 8% monthly churn
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function SupplyVisual() {
  return (
    <>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,32,26,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(16,32,26,0.07) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute -left-4 top-6 h-16 w-16 rounded-full border border-forest/15" />
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
        <div className="w-full max-w-[470px] rounded-lg bg-[#f8f6ed] p-3.5 text-ink shadow-[0_22px_60px_rgba(35,53,34,0.24)] sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.43rem] uppercase tracking-[0.16em] text-ink/40 sm:text-[0.5rem]">
                Operations control tower
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <p className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] sm:text-[1.35rem]">
                  92.4%
                </p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.08em] text-ink/40 sm:text-[0.46rem]">
                  on time
                </span>
              </div>
            </div>
            <span className="rounded-full bg-[#dcefbd] px-2 py-1 font-mono text-[0.42rem] font-medium text-[#2d5a2a] sm:text-[0.48rem]">
              ↑ 12%
            </span>
          </div>

          <div className="relative mt-2.5 h-[84px] w-full overflow-hidden rounded-md border border-ink/[0.08] bg-[#eef0e4] sm:h-[94px]">
            <svg viewBox="0 0 320 86" className="h-full w-full" role="presentation">
              {[18, 42, 66].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="320"
                  y1={y}
                  y2={y}
                  stroke="#25473a"
                  strokeOpacity="0.1"
                  strokeDasharray="2 4"
                />
              ))}
              {[60, 140, 220, 280].map((x) => (
                <line
                  key={x}
                  x1={x}
                  x2={x}
                  y1="0"
                  y2="86"
                  stroke="#25473a"
                  strokeOpacity="0.07"
                />
              ))}
              <path
                d="M14 68 C58 68 54 28 106 31 S176 60 214 43 S264 18 306 22"
                fill="none"
                stroke="#25473a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 0"
              />
              {[
                { x: 14, y: 68, label: "NBO" },
                { x: 106, y: 31, label: "MSA" },
                { x: 214, y: 43, label: "KSM" },
                { x: 306, y: 22, label: "ELD" },
              ].map((hub) => (
                <g key={hub.label}>
                  <circle cx={hub.x} cy={hub.y} r="6.5" fill="#dff88f" stroke="#25473a" strokeWidth="1.4" />
                  <circle cx={hub.x} cy={hub.y} r="2" fill="#25473a" />
                  <text
                    x={hub.x}
                    y={hub.y - 11}
                    textAnchor="middle"
                    fontSize="6"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="0.5"
                    fill="#10201a"
                    opacity="0.55"
                  >
                    {hub.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <MiniStat label="Nairobi hub" value="96.1%" accent />
            <MiniStat label="Mombasa hub" value="88.7%" />
            <MiniStat label="Open exceptions" value="04" />
          </div>
        </div>
      </div>
    </>
  );
}

function MarketingVisual() {
  return (
    <>
      <div className="dot-grid-dark absolute inset-0 opacity-50" />
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#dff88f]/60" />
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
        <div className="w-full max-w-[470px] rounded-lg bg-[#152820] p-3.5 text-cream shadow-[0_22px_60px_rgba(38,36,26,0.28)] sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.43rem] uppercase tracking-[0.16em] text-cream/40 sm:text-[0.5rem]">
                Media mix
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <p className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] sm:text-[1.35rem]">
                  4.8×
                </p>
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.08em] text-cream/40 sm:text-[0.46rem]">
                  blended ROAS
                </span>
              </div>
            </div>
            <span className="rounded-full border border-lime/25 bg-lime/10 px-2 py-1 font-mono text-[0.42rem] font-medium text-lime sm:text-[0.48rem]">
              22% shifted
            </span>
          </div>

          <div className="mt-3 grid grid-cols-[1fr_68px] items-center gap-3 sm:grid-cols-[1fr_76px]">
            <div className="space-y-2">
              {[
                { label: "Paid search", width: "88%", color: "#dff88f" },
                { label: "Social", width: "66%", color: "#f2b99b" },
                { label: "Email", width: "51%", color: "#a7b7a5" },
                { label: "Display", width: "29%", color: "#f7f4ea" },
              ].map((channel) => (
                <div key={channel.label}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.4rem] text-cream/55 sm:text-[0.45rem]">
                      {channel.label}
                    </span>
                    <span className="font-mono text-[0.38rem] text-cream/30 sm:text-[0.42rem]">
                      {channel.width}
                    </span>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-cream/10">
                    <div
                      className="h-full rounded-full"
                      style={{ width: channel.width, background: channel.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="relative mx-auto flex h-[60px] w-[60px] items-center justify-center rounded-full sm:h-[68px] sm:w-[68px]">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(#dff88f 0 36%, #f2b99b 36% 62%, #a7b7a5 62% 82%, #f7f4ea 82% 100%)",
                }}
              />
              <div className="relative flex h-[44px] w-[44px] flex-col items-center justify-center rounded-full bg-[#152820] sm:h-[50px] sm:w-[50px]">
                <span className="text-[0.7rem] font-semibold leading-none">7</span>
                <span className="mt-0.5 font-mono text-[0.28rem] uppercase tracking-[0.06em] text-cream/40">
                  channels
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-cream/10 pt-2.5">
            <p className="font-mono text-[0.38rem] uppercase tracking-[0.1em] text-cream/35 sm:text-[0.43rem]">
              Payback window
            </p>
            <p className="font-mono text-[0.45rem] text-lime sm:text-[0.51rem]">
              3.2 months
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function MiniStat({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[4px] border px-1.5 py-1.5",
        accent
          ? "border-[#c8dca8] bg-[#eaf1da]"
          : "border-ink/10 bg-ink/[0.025]",
      )}
    >
      <p className="font-mono text-[0.34rem] uppercase tracking-[0.06em] text-ink/35 sm:text-[0.38rem]">
        {label}
      </p>
      <p className="mt-0.5 truncate text-[0.46rem] font-semibold text-ink/80 sm:text-[0.51rem]">
        {value}
      </p>
    </div>
  );
}
