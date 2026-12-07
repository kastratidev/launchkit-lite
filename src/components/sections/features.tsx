import { site } from "@/content/site";
import { Icon } from "../icons";
import { SectionHeading } from "../ui";

export function Features() {
  const f = site.features;
  return (
    <section id="features" aria-labelledby="features-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="features-title" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {f.items.map((item, i) => (
            <li key={item.title} className="group relative bg-elevated p-7 transition-colors hover:bg-bg sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-bg text-accent shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs text-faint" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
