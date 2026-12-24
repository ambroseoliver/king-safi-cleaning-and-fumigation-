import type { SVGProps } from 'react';

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        d="M16 6.4a9.6 9.6 0 0 0-8.18 14.62l.22.35-.8 2.9 2.98-.78.34.2A9.6 9.6 0 1 0 16 6.4Z"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        fill="#fff"
        d="M11.05 9.55c-.55 0-1 .45-1 1 0 3 2.4 5.4 5.4 5.4.55 0 1-.45 1-1v-1.1l-1.7-.5-.8.8c-1-.5-1.7-1.2-2.2-2.2l.8-.8-.5-1.6h-1Z"
      />
    </svg>
  );
}
