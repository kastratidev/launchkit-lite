import { site } from "@/content/site";

/** Brand mark + wordmark. Replace the SVG with your own logo. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" className="fill-primary" />
        <path
          d="M11 21 21 11M13.5 11H21v7.5"
          fill="none"
          className="stroke-primary-fg"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="22" r="2.25" className="fill-highlight" />
      </svg>
      <span className="text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
    </span>
  );
}
