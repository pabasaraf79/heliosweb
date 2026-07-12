'use client';

import { motion, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Layers, Palette, Activity } from 'lucide-react';
import { useRef, useEffect } from 'react';
import Link from 'next/link';

// User's film grain demo image
const grainImage = '/grain-demo.png';
// User's cinematic halation demo image
const halationImage = '/halation-demo.png';

const features = [
    {
        id: 1,
        title: 'True Film Grain',
        description: 'Authentic 35mm emulsion patterns recreated at the molecular level',
        icon: Layers,
        size: 'large',
    },
    {
        id: 2,
        title: 'Color Grade',
        description: 'Professional LOG to cinema-grade color transformation',
        icon: Palette,
        image: 'https://images.unsplash.com/photo-1671902715190-b3f42d5228e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBjb2xvciUyMGdyYWRpbmd8ZW58MXx8fHwxNzY1ODEyMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        size: 'medium',
    },
    {
        id: 3,
        title: 'Professional Scopes',
        description: 'Real-time waveform, vectorscope, and histogram analysis',
        icon: Activity,
        image: null,
        size: 'medium',
    },
];

// Horizontal scroll feature card component
function GrainHalationCard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollX = useMotionValue(0);
    const smoothScrollX = useSpring(scrollX, { stiffness: 100, damping: 30 });
    const translateX = useTransform(smoothScrollX, [0, 1], ['0%', '-50%']);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            const delta = e.deltaY || e.deltaX;
            const newValue = Math.max(0, Math.min(1, scrollX.get() + delta * 0.002));
            scrollX.set(newValue);
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        return () => container.removeEventListener('wheel', handleWheel);
    }, [scrollX]);

    const Icon1 = features[0].icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2"
        >
            <div
                ref={containerRef}
                className="relative group bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/10 h-[500px] cursor-ew-resize"
            >
                {/* Horizontally scrolling images container */}
                <motion.div
                    className="absolute inset-0 flex w-[200%]"
                    style={{ x: translateX }}
                >
                    {/* Film Grain Image */}
                    <div className="w-1/2 h-full relative">
                        {/* Base clean image (visible through the mask) */}
                        <img
                            src={grainImage}
                            alt="Film Grain Demo"
                            className="w-full h-full object-cover"
                        />

                        {/* Film grain overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                backgroundColor: 'rgba(20,15,10,0.7)',
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='6' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
                                backgroundBlendMode: 'overlay',
                                opacity: 0.85,
                            }}
                        />

                        {/* Vignette overlay for cinematic look */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)',
                            }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />

                        <div className="absolute top-4 left-4 font-mono text-xs text-white/60 bg-black/60 px-2 py-1 rounded backdrop-blur-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
                            GRAIN TEXTURE
                        </div>


                    </div>

                    {/* Halation Demo Image */}
                    <div className="w-1/2 h-full relative">
                        <img
                            src={halationImage}
                            alt="Halation Effect Demo"
                            className="w-full h-full object-cover"
                        />

                        {/* Static halation glows on light sources */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                            {/* Bottom right lights (bridge/city lights) */}
                            <div className="absolute bottom-[15%] right-[5%] w-[60%] h-16">
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/40 via-red-500/30 to-orange-400/35 blur-2xl animate-pulse" style={{ animationDuration: '3s' }} />
                            </div>

                            {/* Sunset glow on horizon */}
                            <div className="absolute bottom-[25%] left-[10%] w-[40%] h-24">
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-600/25 via-red-500/20 to-transparent blur-3xl" />
                            </div>

                            {/* Tree silhouette warm glow */}
                            <div className="absolute top-[30%] left-[5%] w-24 h-32">
                                <div className="absolute inset-0 bg-orange-500/15 blur-2xl" />
                            </div>
                        </div>



                        {/* Warm film overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 via-transparent to-red-900/10 mix-blend-overlay pointer-events-none" />

                        {/* Halation bloom on edges */}
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-orange-500/10 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-red-500/15 via-orange-500/10 to-transparent" />
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                        <div className="absolute top-4 right-4 font-mono text-xs text-[#FF9500] bg-black/60 px-2 py-1 rounded backdrop-blur-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                            HALATION EFFECT
                        </div>


                    </div>
                </motion.div>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                    <div className="flex items-start gap-4 mb-4">
                        <div className="p-3 bg-[#FF9500]/10 rounded-lg border border-[#FF9500]/20">
                            <Icon1 className="w-6 h-6 text-[#FF9500]" />
                        </div>
                        <div>
                            <h3 className="text-white text-2xl mb-2 font-medium">{features[0].title}</h3>
                            <p className="font-serif text-[#CCCCCC] text-base italic">{features[0].description}</p>
                            <Link
                                href="/free-film-emulation"
                                className="relative z-20 inline-block mt-2 font-mono text-xs text-[#FF9500] hover:underline"
                            >
                                Free film emulation on Android →
                            </Link>
                        </div>
                    </div>
                    <div className="font-mono text-xs text-[#FF9500] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                        <span>← SCROLL TO EXPLORE →</span>
                    </div>
                </div>

                {/* Scroll progress indicator */}
                <motion.div
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1 bg-white/20 rounded-full overflow-hidden w-24"
                >
                    <motion.div
                        className="h-full bg-[#FF9500] rounded-full"
                        style={{ width: useTransform(smoothScrollX, [0, 1], ['0%', '100%']) }}
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}

export function FeatureGrid() {
    const Icon2 = features[1].icon;
    const Icon3 = features[2].icon;

    return (
        <section className="py-24 px-6 bg-[#050505]">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="font-condensed text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] tracking-tighter mb-4 text-white uppercase">
                        Dense.<br />Organic.
                    </h2>
                    <p className="font-serif italic text-[#999999] text-lg max-w-2xl mx-auto">
                        Every frame crafted with the obsessive detail of analog cinema
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Feature 1 - Grain/Halation with horizontal scroll */}
                    <GrainHalationCard />

                    {/* Feature 2 - Medium */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="relative group bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/10 h-[400px]">
                            {/* Split Image for Color Grade */}
                            <div className="absolute inset-0 flex">
                                <div className="w-1/2 relative">
                                    <img
                                        src={features[1].image || ''}
                                        alt="Before"
                                        className="w-full h-full object-cover grayscale brightness-75"
                                    />
                                    <div className="absolute bottom-4 left-4 font-mono text-xs text-white/60">LOG</div>
                                </div>
                                <div className="w-1/2 relative">
                                    <img
                                        src={features[1].image || ''}
                                        alt="After"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-4 right-4 font-mono text-xs text-[#FF9500]">GRADED</div>
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-6">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#FF9500]/10 rounded-lg border border-[#FF9500]/20">
                                        <Icon2 className="w-5 h-5 text-[#FF9500]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white text-xl mb-1 font-medium">{features[1].title}</h3>
                                        <p className="font-serif text-[#CCCCCC] text-sm italic">{features[1].description}</p>
                                        <Link
                                            href="/log-profiles-mobile"
                                            className="relative z-20 inline-block mt-2 font-mono text-xs text-[#FF9500] hover:underline"
                                        >
                                            Mobile LOG color profiles →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Feature 3 - Technical Scopes */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="group"
                    >
                        <div className="relative bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/10 h-[400px] p-6">
                            {/* Technical Wireframe Graphics */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-full h-full p-8" viewBox="0 0 400 400">
                                    {/* Waveform */}
                                    <g className="opacity-60">
                                        <rect x="20" y="200" width="160" height="120" fill="none" stroke="#00FF00" strokeWidth="1" />
                                        <path
                                            d="M 30,260 Q 50,240 70,250 T 110,255 T 150,240 L 170,230"
                                            fill="none"
                                            stroke="#00FF00"
                                            strokeWidth="2"
                                        />
                                        <text x="30" y="195" fill="#00FF00" fontSize="10" fontFamily="monospace">WAVEFORM</text>
                                    </g>


                                    {/* False Color */}
                                    <g className="opacity-60">
                                        <rect x="200" y="200" width="80" height="120" fill="none" stroke="#00FFFF" strokeWidth="1" />

                                        {/* False color gradient representing exposure zones */}
                                        <defs>
                                            <linearGradient id="falseColorGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                                                <stop offset="0%" stopColor="#8B00FF" />
                                                <stop offset="20%" stopColor="#0000FF" />
                                                <stop offset="40%" stopColor="#00FF00" />
                                                <stop offset="60%" stopColor="#FFFF00" />
                                                <stop offset="80%" stopColor="#FF8800" />
                                                <stop offset="100%" stopColor="#FF0000" />
                                            </linearGradient>
                                        </defs>
                                        <rect x="210" y="210" width="30" height="100" fill="url(#falseColorGradient)" opacity="0.8" />
                                        <rect x="245" y="230" width="25" height="60" fill="url(#falseColorGradient)" opacity="0.6" />

                                        <text x="200" y="195" fill="#00FFFF" fontSize="10" fontFamily="monospace">FALSE COLOR</text>
                                    </g>

                                    {/* Zebra Stripes */}
                                    <g className="opacity-60">
                                        <rect x="300" y="200" width="80" height="120" fill="none" stroke="#FF00FF" strokeWidth="1" />

                                        {/* Diagonal zebra pattern for overexposure */}
                                        <defs>
                                            <pattern id="zebraPattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                                <rect x="0" y="0" width="4" height="8" fill="#FF00FF" />
                                                <rect x="4" y="0" width="4" height="8" fill="transparent" />
                                            </pattern>
                                        </defs>

                                        {/* Areas with zebra stripes indicating overexposure */}
                                        <rect x="310" y="210" width="60" height="25" fill="url(#zebraPattern)" opacity="0.7" />
                                        <rect x="320" y="250" width="40" height="20" fill="url(#zebraPattern)" opacity="0.7" />
                                        <rect x="315" y="285" width="50" height="25" fill="url(#zebraPattern)" opacity="0.7" />

                                        <text x="300" y="195" fill="#FF00FF" fontSize="10" fontFamily="monospace">ZEBRA</text>
                                    </g>


                                    {/* Histogram */}
                                    <g className="opacity-60">
                                        <rect x="20" y="50" width="160" height="100" fill="none" stroke="#FFD700" strokeWidth="1" />
                                        <path
                                            d="M 30,140 L 40,120 L 50,100 L 60,80 L 70,60 L 80,70 L 90,90 L 100,110 L 110,100 L 120,115 L 130,125 L 140,135 L 150,140 L 160,145 L 170,148"
                                            fill="rgba(255, 215, 0, 0.2)"
                                            stroke="#FFD700"
                                            strokeWidth="2"
                                        />
                                        <text x="30" y="45" fill="#FFD700" fontSize="10" fontFamily="monospace">HISTOGRAM</text>
                                    </g>
                                </svg>
                            </div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#FF9500]/10 rounded-lg border border-[#FF9500]/20">
                                        <Icon3 className="w-5 h-5 text-[#FF9500]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white text-xl mb-1 font-medium">{features[2].title}</h3>
                                        <p className="font-serif text-[#CCCCCC] text-sm italic">{features[2].description}</p>
                                    </div>
                                </div>
                                <Link
                                    href="/raw-video-android"
                                    className="relative z-20 inline-block font-mono text-xs text-[#FF9500] mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:underline"
                                >
                                    RAW video capture on Android →
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
