'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Play } from 'lucide-react';
import Link from 'next/link';

export default function TutorialPage() {
    return (
        <div className="min-h-screen bg-[#050505] relative overflow-hidden">
            {/* Film grain texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'3.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                }}
            />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 py-12 md:py-20">
                {/* Back button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[#999999] hover:text-[#FF9500] transition-colors duration-300 font-mono text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Home</span>
                    </Link>
                </motion.div>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="font-condensed text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-tighter mb-6 text-white uppercase">
                        Tutorial
                    </h1>
                    <p className="font-serif italic text-[#CCCCCC] text-lg md:text-xl max-w-2xl mx-auto">
                        Master the art of cinematic mobile filmmaking with Helios
                    </p>
                </motion.div>

                {/* Video Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="relative group">
                        {/* Video wrapper with 16:9 aspect ratio */}
                        <div className="relative w-full pb-[56.25%] bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/BnIgn769Poo"
                                title="Helios Tutorial"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>

                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-2xl bg-[#FF9500]/5 blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Video info */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-8 text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E0E0E]/50 border border-white/10 rounded-full backdrop-blur-sm">
                            <Play className="w-4 h-4 text-[#FF9500]" />
                            <span className="font-mono text-xs text-[#999999]">
                                HD Quality • Full Tutorial
                            </span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Additional info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-20 text-center"
                >
                    <p className="font-serif italic text-[#666666] text-sm max-w-xl mx-auto">
                        Learn professional techniques, advanced settings, and creative workflows to unlock the full potential of Helios
                    </p>
                </motion.div>
            </div>

            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
        </div>
    );
}
