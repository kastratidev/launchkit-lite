"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./icons";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { links, signIn, cta } = site.nav;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/60">
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" className="rounded-md" aria-label={`${site.name} home`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-subtle hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={signIn.href}
            className="hidden rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-fg md:inline-flex"
          >
            {signIn.label}
          </a>
          <a
            href={cta.href}
            className="hidden h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-fg transition-opacity hover:opacity-85 md:inline-flex"
          >
            {cta.label}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="size-[18px]" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-bg shadow-2xl md:hidden"
      >
        <ul className="container-x flex flex-col py-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-2 py-3 text-base text-fg hover:bg-subtle"
              >
                {link.label}
                <Icon name="arrowRight" className="size-4 text-faint" />
              </a>
            </li>
          ))}
          <li className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-4">
            <a
              href={signIn.href}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full border border-line-strong text-sm font-medium"
            >
              {signIn.label}
            </a>
            <a
              href={cta.href}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-fg"
            >
              {cta.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
