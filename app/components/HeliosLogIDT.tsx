'use client';

import { motion } from 'framer-motion';
import { Download, FileDown } from 'lucide-react';

const PRO_IDTS = [
    {
        name: 'DaVinci Wide Gamut Intermediate',
        subtitle: 'AWG3 → DWG · DaVinci Intermediate log',
        url: '/idt-luts/HeliosLog_to_DaVinciWG_Intermediate.cube',
    },
    {
        name: 'ACEScct (AP1)',
        subtitle: 'AWG3 → AP1 · quasi-log grading space',
        url: '/idt-luts/HeliosLog_to_ACEScct_AP1.cube',
    },
    {
        name: 'ACEScg (AP1, linear)',
        subtitle: 'AWG3 → AP1 · scene-linear, extended range',
        url: '/idt-luts/HeliosLog_to_ACEScg_AP1_linear.cube',
    },
    {
        name: 'ACES2065-1 (AP0, linear)',
        subtitle: 'AWG3 → AP0 · archival, extended range',
        url: '/idt-luts/HeliosLog_to_ACES2065-1_AP0_linear.cube',
    },
];

export function HeliosLogIDT() {
    const downloadUrl = '/helios log to rec709_1.2025-12-20-15-30-37-279.cube';

    return (
        <section className="py-24 px-6 bg-gradient-to-b from-[#050505] to-[#0A0A0A]">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Left Side: Description */}
                    <div className="space-y-8">
                        <h2 className="font-condensed text-[clamp(2.5rem,5vw,4rem)] leading-[0.9] tracking-tighter text-white uppercase">
                            A Helios <span className="text-[#FF2A2A]">LOG IDT</span>
                        </h2>

                        <div className="space-y-6">
                            <p className="font-serif italic text-[#CCCCCC] text-xl leading-relaxed max-w-xl">
                                Helios log is toned to most micro four third mobile phone sensor.
                            </p>
                            <p className="font-sans text-[#999999] text-base leading-relaxed max-w-xl">
                                Designed to maximize dynamic range and color flexibility, this Input Device Transform (IDT) provides the perfect starting point for grading footage captured on mobile sensors. It bridges the gap between smartphone capture and professional grading workflows.
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Download Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-[#0E0E0E] border border-white/10 rounded-2xl p-8 md:p-12 text-center group hover:border-[#FF2A2A]/50 transition-colors duration-500"
                    >
                        <div className="w-20 h-20 bg-[#FF2A2A]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#FF2A2A]/20 transition-colors duration-300">
                            <FileDown className="w-10 h-10 text-[#FF2A2A]" />
                        </div>

                        <h3 className="text-2xl text-white font-medium mb-2">Helios Log to Rec.709</h3>
                        <p className="text-[#888888] font-mono text-sm mb-8">.cube Format • 33x33x33</p>

                        <a
                            href={downloadUrl}
                            download
                            className="inline-flex items-center gap-2 bg-[#FF2A2A] hover:bg-[#D92020] text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                        >
                            <Download className="w-5 h-5" />
                            <span>Download IDT</span>
                        </a>
                    </motion.div>
                </motion.div>

                {/* Professional grading IDTs: DaVinci Wide Gamut / ACES */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mt-16"
                >
                    <h3 className="font-condensed text-2xl tracking-tight text-white uppercase mb-2">
                        Professional Grading <span className="text-[#FF2A2A]">IDTs</span>
                    </h3>
                    <p className="font-sans text-[#999999] text-sm leading-relaxed max-w-2xl mb-8">
                        For scene-referred pipelines: take Helios Log (AWG3 primaries) directly into DaVinci Wide Gamut/Intermediate
                        or ACES instead of round-tripping through Rec.709 first. Apply as the first node in your color pipeline.
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {PRO_IDTS.map((idt) => (
                            <div
                                key={idt.url}
                                className="bg-[#0E0E0E] border border-white/10 rounded-xl p-6 group hover:border-[#FF2A2A]/50 transition-colors duration-300"
                            >
                                <div className="w-12 h-12 bg-[#FF2A2A]/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF2A2A]/20 transition-colors duration-300">
                                    <FileDown className="w-6 h-6 text-[#FF2A2A]" />
                                </div>
                                <h4 className="text-white font-medium mb-1">{idt.name}</h4>
                                <p className="text-[#888888] font-mono text-xs mb-6">{idt.subtitle}</p>
                                <a
                                    href={idt.url}
                                    download
                                    className="inline-flex items-center gap-2 text-[#FF2A2A] hover:text-white text-sm font-medium transition-colors duration-300"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>Download .cube</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
