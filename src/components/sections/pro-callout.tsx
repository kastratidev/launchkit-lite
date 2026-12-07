import { site } from "@/content/site";
import { ButtonLink } from "../ui";

// Small, honest pointer to the paid edition. Turn it off in src/content/site.ts
// (proCallout.show = false) or delete this file and its import in page.tsx.
export function ProCallout() {
  const p = site.proCallout;
  if (!p.show) return null;
  return (
    <section aria-labelledby="pro-title" className="pb-24 sm:pb-32">
      <div className="container-x">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 rounded-3xl border border-line bg-elevated p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{p.eyebrow}</p>
            <h2 id="pro-title" className="mt-3 text-2xl font-semibold tracking-tight">
              {p.title}
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
          </div>
          <ButtonLink href={p.cta.href} variant="secondary" arrow className="shrink-0">
            {p.cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
