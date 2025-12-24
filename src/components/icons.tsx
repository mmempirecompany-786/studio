import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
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
      <path d="M4 11a8 8 0 0 1 16 0" />
      <path d="M4 11v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      <path d="M7 11V9a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2" />
      <path d="M9 15h6" />
    </svg>
  ),
};
