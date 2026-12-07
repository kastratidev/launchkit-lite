/**
 * Product screenshot built entirely from HTML, CSS and inline SVG.
 * No image files: it stays sharp at every size and follows the theme colors.
 * Swap it for a real screenshot of your product when you have one.
 */

const kpis = [
  { label: "Shipped", value: "128", delta: "+12%" },
  { label: "In progress", value: "34", delta: "+4" },
  { label: "Cycle time", value: "2.4d", delta: "-18%" },
];

const tasks = [
  { title: "Onboarding checklist", status: "Done", tone: "bg-emerald-500", width: "w-full" },
  { title: "Billing settings page", status: "Review", tone: "bg-amber-400", width: "w-4/5" },
  { title: "Team invites v2", status: "Building", tone: "bg-accent", width: "w-3/5" },
  { title: "Usage analytics", status: "Planned", tone: "bg-faint", width: "w-1/4" },
];

const sidebar = ["Inbox", "Roadmap", "Sprints", "Docs", "Releases"];

const line =
  "M0 128 C 30 122, 50 124, 80 108 S 130 96, 160 86 S 215 92, 245 70 S 300 48, 330 40 S 380 22, 400 16";

export function ProductMockup() {
  return (
    <div className="relative">
      {/* Glow behind the window */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-8 -top-10 bottom-0 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_30%,var(--accent-soft),transparent_70%)] blur-2xl"
      />

      <figure
        role="img"
        aria-label="Preview of the product dashboard showing roadmap progress, key numbers and a task list"
        className="overflow-hidden rounded-2xl border border-line-strong bg-elevated shadow-[0_40px_80px_-32px_rgb(14_14_18/0.35),0_0_0_1px_rgb(255_255_255/0.04)_inset] sm:rounded-[1.25rem]"
      >
        {/* Window bar */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="mx-auto flex h-7 w-full max-w-xs items-center justify-between rounded-md border border-line bg-subtle px-2.5 text-[11px] text-faint">
            <span>Search or jump to…</span>
            <span className="hidden rounded border border-line bg-elevated px-1 font-mono text-[10px] sm:inline">
              Ctrl K
            </span>
          </div>
          <div className="w-10" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr]">
          {/* Sidebar */}
          <aside className="hidden border-r border-line p-3 md:block" aria-hidden="true">
            <div className="mb-4 flex items-center gap-2 px-2 pt-1">
              <span className="size-5 rounded-md bg-gradient-to-br from-accent to-highlight" />
              <span className="text-xs font-semibold">My workspace</span>
            </div>
            <ul className="space-y-0.5 text-xs">
              {sidebar.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                    i === 1 ? "bg-subtle font-medium text-fg" : "text-muted"
                  }`}
                >
                  <span className={`size-3 rounded-[4px] border ${i === 1 ? "border-accent bg-accent-soft" : "border-line-strong"}`} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 px-2 font-mono text-[10px] uppercase tracking-wider text-faint">Projects</div>
            <ul className="mt-2 space-y-2 px-2">
              {["bg-accent", "bg-emerald-500", "bg-amber-400"].map((c, i) => (
                <li key={c} className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${c}`} />
                  <span className={`h-1.5 rounded-full bg-line-strong ${["w-16", "w-20", "w-12"][i]}`} />
                </li>
              ))}
            </ul>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-faint">Roadmap · Q3</p>
                <p className="mt-1 text-base font-semibold tracking-tight sm:text-lg">Release overview</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2" aria-hidden="true">
                  {["from-accent to-fuchsia-400", "from-highlight to-emerald-400", "from-amber-300 to-rose-400"].map((g) => (
                    <span key={g} className={`size-6 rounded-full border-2 border-elevated bg-gradient-to-br ${g}`} />
                  ))}
                </div>
                <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-medium text-primary-fg">Share</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-xl border border-line bg-bg/60 p-2.5 sm:p-3.5">
                  <p className="truncate text-[10px] text-muted sm:text-xs">{k.label}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">{k.value}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">{k.delta}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
              {/* Chart */}
              <div className="rounded-xl border border-line bg-bg/60 p-3.5 sm:p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium">Work shipped</p>
                  <div className="flex items-center gap-3 text-[10px] text-muted">
                    <span className="flex items-center gap-1">
                      <span className="h-0.5 w-3 rounded bg-accent" /> Actual
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-0.5 w-3 rounded border-t border-dashed border-faint" /> Plan
                    </span>
                  </div>
                </div>
                <svg viewBox="0 0 400 150" className="mt-3 h-28 w-full sm:h-36" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="mockup-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0.28 }} />
                      <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
                    </linearGradient>
                  </defs>
                  {[30, 65, 100, 135].map((y) => (
                    <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  ))}
                  <path d="M0 140 L400 46" stroke="var(--faint)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" vectorEffect="non-scaling-stroke" />
                  <path d={`${line} L400 150 L0 150 Z`} fill="url(#mockup-area)" />
                  <path d={line} stroke="var(--accent)" strokeWidth="2.25" fill="none" className="animate-draw" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>

              {/* Task list */}
              <div className="rounded-xl border border-line bg-bg/60 p-3.5 sm:p-4">
                <p className="text-xs font-medium">This sprint</p>
                <ul className="mt-3 space-y-3">
                  {tasks.map((t) => (
                    <li key={t.title} className="text-[11px] sm:text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">{t.title}</span>
                        <span className="flex shrink-0 items-center gap-1.5 text-muted">
                          <span className={`size-1.5 rounded-full ${t.tone}`} />
                          {t.status}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 rounded-full bg-subtle">
                        <div className={`h-1 rounded-full ${t.tone} ${t.width}`} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </figure>

      {/* Floating cards (desktop only) */}
      <div
        aria-hidden="true"
        className="animate-float absolute -left-6 top-[58%] hidden w-56 rounded-2xl border border-line-strong bg-elevated/95 p-3.5 shadow-xl backdrop-blur lg:block xl:-left-24"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-highlight text-[#0e0e12]">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-semibold">Release 2.4 shipped</p>
            <p className="text-[11px] text-muted">Notes sent to 3 channels</p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="animate-float absolute -bottom-8 -right-6 hidden rounded-2xl border border-line-strong bg-elevated/95 p-3.5 shadow-xl backdrop-blur [animation-delay:-3s] lg:block xl:-right-20"
      >
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="size-10 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--subtle)" strokeWidth="4" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="22" />
          </svg>
          <div>
            <p className="text-xs font-semibold">Sprint 18</p>
            <p className="text-[11px] text-muted">76% complete · 3 days left</p>
          </div>
        </div>
      </div>
    </div>
  );
}
