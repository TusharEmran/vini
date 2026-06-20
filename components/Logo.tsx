import React from 'react';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
      {/* VVE Stylized Typographic Mark */}
      <svg
        viewBox="0 0 152 40"
        className="h-7 md:h-8 w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter">
          {/* Decorative Slashes */}
          <path d="M 12 34 L 20 6" stroke="var(--color-accent)" />
          <path d="M 26 34 L 34 6" stroke="var(--color-accent-alt)" />
          
          {/* V 1 */}
          <path d="M 46 8 L 60 32 L 74 8" stroke="var(--color-foreground)" />
          
          {/* V 2 */}
          <path d="M 86 8 L 100 32 L 114 8" stroke="var(--color-foreground)" />
          
          {/* E Stencil */}
          <path d="M 144 8 L 126 8 L 126 14" stroke="var(--color-foreground)" />
          <path d="M 126 26 L 126 32 L 144 32" stroke="var(--color-foreground)" />
          <path d="M 132 20 L 142 20" stroke="var(--color-accent)" />
        </g>
      </svg>

      {/* Full Team Name */}
      <div className="font-[family-name:var(--font-heading)] font-extrabold tracking-tighter text-lg leading-none hidden sm:flex items-center">
        <span className="text-foreground">VENI</span>
        <span className="text-accent mx-0.5 opacity-60">_</span>
        <span className="text-foreground">VIDI</span>
        <span className="text-accent mx-0.5 opacity-60">_</span>
        <span className="gradient-text">EXPLOIT</span>
      </div>
    </div>
  );
}
