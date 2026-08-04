import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';

export const metadata: Metadata = {
  title: 'Documentation | Helios Pro Camera',
  description: 'Comprehensive technical documentation for HeliosCam covering color science, RAW processing pipeline, log profiles, film emulation, and manual controls.',
  keywords: ['helios log documentation', 'camera color science', 'raw pipeline', 'film emulation', 'log curve mathematics'],
  openGraph: {
    title: 'HeliosCam Documentation',
    description: 'Comprehensive technical documentation for HeliosCam covering color science, RAW processing pipeline, log profiles, film emulation, and manual controls.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HeliosCam Documentation',
    description: 'Comprehensive technical documentation for HeliosCam covering color science, RAW processing pipeline, log profiles, film emulation, and manual controls.',
  },
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-[#050505]">
      {/* Subtle film grain overlay */}
      <div 
        className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Content Container */}
      <div className="relative pt-24 px-6 max-w-7xl mx-auto min-h-screen">
        {children}
      </div>
    </div>
  );
}
