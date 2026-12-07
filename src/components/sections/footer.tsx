import { site } from "@/content/site";
import { Logo } from "../logo";

export function Footer() {
  const f = site.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{f.tagline}</p>
        </div>
        {f.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {f.copyright}{" "}
            <a href={f.credit.href} className="underline-offset-4 transition-colors hover:text-fg hover:underline">
              {f.credit.label}
            </a>
          </p>
          <a href="#top" className="transition-colors hover:text-fg">
            {f.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
