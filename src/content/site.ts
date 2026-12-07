/**
 * ---------------------------------------------------------------------------
 *  Launchkit Lite content file
 * ---------------------------------------------------------------------------
 *  Every word, link, price and list on the landing page lives here.
 *  Edit this file, save, and the page updates. You do not need to touch
 *  the components for normal content changes.
 *
 *  Icons: use one of the names listed in `IconName` (see src/components/icons.tsx).
 * ---------------------------------------------------------------------------
 */

import type { IconName } from "@/components/icons";

export type NavLink = { label: string; href: string };

export type Feature = {
  icon: IconName;
  title: string;
  description: string;
};

export const site = {
  // -------------------------------------------------------------------------
  // Brand and SEO
  // -------------------------------------------------------------------------
  name: "Launchkit",
  url: "https://example.com",
  title: "Launchkit: ship your product page in an afternoon",
  description:
    "Launchkit is a fictional product used to demo this landing page template. Replace this sentence with a one-line pitch for your own product.",
  locale: "en",

  nav: {
    links: [{ label: "Features", href: "#features" }] satisfies NavLink[],
    signIn: { label: "Sign in", href: "#" },
    cta: { label: "Get started", href: "#features" },
  },

  // -------------------------------------------------------------------------
  // Hero
  // -------------------------------------------------------------------------
  hero: {
    eyebrow: { badge: "New", text: "Version 2.0 is here", href: "#features" },
    titleStart: "Turn your roadmap into",
    titleAccent: "shipped work",
    titleEnd: "without the chaos.",
    subtitle:
      "Launchkit brings planning, tracking and release notes into one calm workspace, so your team spends less time updating tools and more time building.",
    primaryCta: { label: "Start free trial", href: "#features" },
    secondaryCta: { label: "See features", href: "#features" },
    note: "No credit card required. Cancel anytime.",
  },

  // -------------------------------------------------------------------------
  // Features
  // -------------------------------------------------------------------------
  features: {
    eyebrow: "Features",
    title: "Everything your team needs to ship with confidence",
    subtitle:
      "One workspace replaces the patchwork of docs, boards and spreadsheets. Fast by default, flexible when you need it.",
    items: [
      {
        icon: "bolt",
        title: "Instant planning",
        description:
          "Draft a sprint in minutes with reusable templates and drag and drop priorities.",
      },
      {
        icon: "chart",
        title: "Live progress",
        description:
          "Real-time burn-up charts show exactly where every project stands, no status meeting needed.",
      },
      {
        icon: "layers",
        title: "Connected docs",
        description:
          "Specs, tasks and decisions link to each other, so context never gets lost.",
      },
      {
        icon: "shield",
        title: "Secure by design",
        description:
          "Granular roles, audit logs and single sign-on keep your work safe as you grow.",
      },
      {
        icon: "sparkle",
        title: "Smart summaries",
        description:
          "Automatic weekly digests turn hundreds of updates into a two-minute read.",
      },
      {
        icon: "plug",
        title: "Works with your stack",
        description:
          "Connect your code host, chat and calendar in a few clicks with built-in integrations.",
      },
    ] satisfies Feature[],
  },

  // -------------------------------------------------------------------------
  // Launchkit Pro note (Lite only). Set `show: false` to remove it from your
  // page. Keeping it is not required by the MIT license; it just helps.
  // -------------------------------------------------------------------------
  proCallout: {
    show: true,
    eyebrow: "Launchkit Lite",
    title: "Need the full landing page?",
    text: "This free Lite edition ships the navigation, hero, features and footer. Launchkit Pro adds a logo strip, a three-step how-it-works section, pricing with a monthly/yearly switch, testimonial placeholders, an accessible FAQ accordion and a final call to action.",
    cta: { label: "See Launchkit Pro", href: "https://florentkastrati.gumroad.com/l/jgobi" },
  },

  // -------------------------------------------------------------------------
  // Footer
  // -------------------------------------------------------------------------
  footer: {
    tagline: "The calm workspace for teams that ship.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "Changelog", href: "#" },
          { label: "Roadmap", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Blog", href: "#" },
          { label: "Careers", href: "#" },
          { label: "Contact", href: "mailto:hello@example.com" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "#" },
          { label: "Terms", href: "#" },
          { label: "Imprint", href: "#" },
        ],
      },
    ] satisfies { title: string; links: NavLink[] }[],
    copyright: "Launchkit. All rights reserved.",
    credit: { label: "Built with Launchkit Lite", href: "https://kastratidev.github.io/launchkit/" },
    backToTop: "Back to top ↑",
  },
};

export type Site = typeof site;
