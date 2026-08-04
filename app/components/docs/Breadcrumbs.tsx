'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

export function Breadcrumbs({ crumbs }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-mono mb-8">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight className="w-3.5 h-3.5 text-white/20 flex-shrink-0" />
            )}
            {isLast || !crumb.href ? (
              <span className={isLast ? 'text-[#FF9500]' : 'text-white/40'}>
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-white/50 hover:text-white/80 transition-colors duration-200"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
