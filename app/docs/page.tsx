'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const CARDS = [
  {
    icon: '🎛️',
    title: 'UI & Controls',
    description: 'Manual camera controls, video scopes, focus peaking, recording modes, and Desktop Studio grading tools.',
    href: '/docs/ui',
    color: '#4FC3F7',
  },
  {
    icon: '📈',
    title: 'Helios Log',
    description: 'Log gamma curve mathematics, color primaries, gamut matrices, IDT specification, and NLE workflow guides for DaVinci Resolve & Premiere.',
    href: '/docs/helios-log',
    color: '#FF9500',
  },
  {
    icon: '🎞️',
    title: 'RAW Pipeline',
    description: 'Complete sensor-to-display processing: demosaic, white balance, Hable tone mapping, OETF encoding, and 4-stage architecture.',
    href: '/docs/raw',
    color: '#FF4081',
  },
  {
    icon: '🎬',
    title: 'Film Emulation',
    description: 'Parametric film stocks, crosstalk matrices, density curves, organic grain physics, cinematic halation, and custom LUT import.',
    href: '/docs/film-emulation',
    color: '#69F0AE',
  },
];

const SPECS = [
  { label: 'Log Profiles', value: '8 supported (Helios Log, LogC3/4, S-Log3, ACEScct, Cineon, REDLog, BMD, C-Log2)' },
  { label: 'Color Spaces', value: '5 output gamuts (Rec.709, Rec.2020, DCI-P3, ACES AP0, ACES AP1)' },
  { label: 'Bit Depths', value: '8-bit / 10-bit YUV RAW' },
  { label: 'Frame Rates', value: '15–120 fps' },
  { label: 'Film Stocks', value: '11 parametric + 10 LUT' },
  { label: 'Codecs', value: 'H.264, H.265, ProRes, DNxHR' },
  { label: 'Max Bitrate', value: '500 Mbps' },
  { label: 'Manual Controls', value: 'ISO 50–3200, SS 1/8000–1s, WB 2500K–8000K' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function DocsHubPage() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center max-w-3xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          Documentation
        </h1>
        <p className="text-lg text-white/60">
          Deep dive into HeliosCam's color science, RAW pipeline, and film emulation engine
        </p>
      </motion.section>

      {/* Category Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24"
      >
        {CARDS.map((card, i) => (
          <motion.div key={i} variants={itemVariants} className="h-full">
            <Link 
              href={card.href}
              className="group relative flex flex-col h-full bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
            >
              {/* Top Accent Line */}
              <div 
                className="absolute top-0 left-0 right-0 h-1 opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: card.color, boxShadow: `0 0 10px ${card.color}` }}
              />
              
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{card.icon}</span>
                <svg 
                  className="w-5 h-5 text-white/30 group-hover:text-white transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              
              <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, #FFF, ${card.color})` }}>
                {card.title}
              </h2>
              
              <p className="text-white/60 leading-relaxed text-sm">
                {card.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Reference */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold mb-6 text-white text-center">
          Technical Specifications at a Glance
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPECS.map((spec, i) => (
            <div key={i} className="bg-[#0D0D0D]/50 border border-white/[0.04] rounded-lg p-4 flex flex-col justify-center">
              <span className="text-xs font-semibold text-[#FF9500] uppercase tracking-wider mb-1">
                {spec.label}
              </span>
              <span className="text-sm text-white/80 leading-snug">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
