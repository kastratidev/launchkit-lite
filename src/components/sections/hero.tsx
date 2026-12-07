import { site } from "@/content/site";
import { Icon } from "../icons";
import { ProductMockup } from "../product-mockup";
import { ButtonLink } from "../ui";

export function Hero() {
  const h = site.hero;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Background: grid + soft color glow */}
      <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-12rem] -z-10 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
      />

      <div className="container-x pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <a
            href={h.eyebrow.href}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-elevated/80 py-1 pl-1 pr-3 text-xs text-muted shadow-sm backdrop-blur transition-colors hover:border-line-strong hover:text-fg sm:text-sm"
          >
            <span className="rounded-full bg-highlight px-2 py-0.5 text-[11px] font-semibold text-[#0e0e12]">
              {h.eyebrow.badge}
            </span>
            {h.eyebrow.text}
            <Icon name="arrowRight" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            id="hero-title"
            className="mt-7 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[4.5rem]"
          >
            {h.titleStart}{" "}
            <span className="font-display text-[1.08em] font-normal italic tracking-[-0.02em] text-accent">
              {h.titleAccent}
            </span>{" "}
            {h.titleEnd}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {h.subtitle}
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={h.primaryCta.href} arrow>
              {h.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={h.secondaryCta.href} variant="secondary">
              {h.secondaryCta.label}
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs text-faint sm:text-sm">{h.note}</p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl sm:mt-16">
          <ProductMockup />
        </div>
      </div>
    </section>
  );
}
