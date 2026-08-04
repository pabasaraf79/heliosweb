'use client';

import { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathBlockProps {
  /** LaTeX expression string */
  tex: string;
  /** If true, render inline; otherwise render as display (centered block) */
  inline?: boolean;
  /** Additional CSS class names */
  className?: string;
}

/**
 * Client-side KaTeX math renderer. Renders LaTeX math as HTML.
 * Uses `katex.renderToString` and sets innerHTML for performance.
 */
export function MathBlock({ tex, inline = false, className = '' }: MathBlockProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      try {
        ref.current.innerHTML = katex.renderToString(tex, {
          displayMode: !inline,
          throwOnError: false,
          trust: true,
          strict: false,
        });
      } catch {
        ref.current.textContent = tex;
      }
    }
  }, [tex, inline]);

  if (inline) {
    return <span ref={ref} className={`katex-inline ${className}`} />;
  }

  return (
    <div className={`my-6 overflow-x-auto ${className}`}>
      <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl px-6 py-5">
        <span ref={ref} className="katex-display-wrapper" />
      </div>
    </div>
  );
}
