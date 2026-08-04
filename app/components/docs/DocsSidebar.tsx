'use client';

import { useEffect, useState, useRef } from 'react';

export interface SidebarSection {
  id: string;
  label: string;
  level?: number; // 1 = top, 2 = sub-section
}

interface DocsSidebarProps {
  sections: SidebarSection[];
}

export function DocsSidebar({ sections }: DocsSidebarProps) {
  const [activeId, setActiveId] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Find the first intersecting entry from the top
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0.1,
      }
    );

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];

    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [sections]);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Offset for fixed navbar
      setTimeout(() => {
        window.scrollBy({ top: -80, behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <aside className="hidden xl:block w-56 flex-shrink-0">
      <nav className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto scrollbar-hide">
        <div className="border-l border-white/10 pl-4 space-y-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-mono mb-3">
            On this page
          </p>
          {sections.map((section) => {
            const isActive = activeId === section.id;
            const isSubLevel = (section.level ?? 1) >= 2;

            return (
              <button
                key={section.id}
                onClick={() => handleClick(section.id)}
                className={`
                  block w-full text-left text-[13px] leading-relaxed py-1 transition-all duration-200
                  ${isSubLevel ? 'pl-3' : 'pl-0'}
                  ${isActive
                    ? 'text-[#FF9500] font-medium'
                    : 'text-white/40 hover:text-white/70'
                  }
                `}
              >
                {section.label}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
