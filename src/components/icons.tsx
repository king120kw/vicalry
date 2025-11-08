import type { SVGProps } from "react";

export const AppLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
    <path d="M7 13.5s1.5 1.5 5 1.5 5-1.5 5-1.5" />
    <path d="M8 9.5A1.5 1.5 0 0 1 9.5 8h.01A1.5 1.5 0 0 1 11 9.5v0A1.5 1.5 0 0 1 9.5 11h-.01A1.5 1.5 0 0 1 8 9.5z" />
    <path d="M13 9.5A1.5 1.5 0 0 1 14.5 8h.01A1.5 1.5 0 0 1 16 9.5v0A1.5 1.5 0 0 1 14.5 11h-.01A1.5 1.5 0 0 1 13 9.5z" />
    <path d="M16.5 16.5c0-1.5-2-3-4.5-3s-4.5 1.5-4.5 3" />
  </svg>
);
