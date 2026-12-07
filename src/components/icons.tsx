import type { SVGProps } from "react";

/**
 * Small, original stroke icon set (24x24 grid, 1.75 stroke).
 * Add your own by extending the `paths` map below.
 */
const paths = {
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  chart: (
    <>
      <path d="M4 20h16" />
      <path d="M6 16.5 10 12l3 3 5-6.5" />
      <path d="M15 8.5h3v3" />
    </>
  ),
  layers: (
    <>
      <path d="m12 4 8 4.25-8 4.25-8-4.25L12 4Z" />
      <path d="m4 12.25 8 4.25 8-4.25" />
      <path d="m4 16 8 4.25L20 16" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.25-3 7.5-7 9-4-1.5-7-4.75-7-9V6l7-2.5Z" />
      <path d="m9 12 2.25 2.25L15.5 10" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z" />
      <path d="M18.5 16.5c.25 1.6 1 2.35 2.5 2.5-1.5.25-2.25 1-2.5 2.5-.25-1.5-1-2.25-2.5-2.5 1.5-.15 2.25-.9 2.5-2.5Z" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3.5v4M15 3.5v4" />
      <path d="M6.5 7.5h11v3a5.5 5.5 0 0 1-11 0v-3Z" />
      <path d="M12 16v4.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  menu: (
    <>
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </>
  ),
  moon: <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />,
  quote: (
    <>
      <path d="M10 7H6.5A1.5 1.5 0 0 0 5 8.5V12h5V7Z" />
      <path d="M10 12c0 3-1.5 4.5-4 5" />
      <path d="M19 7h-3.5A1.5 1.5 0 0 0 14 8.5V12h5V7Z" />
      <path d="M19 12c0 3-1.5 4.5-4 5" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ?? "size-5"}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
