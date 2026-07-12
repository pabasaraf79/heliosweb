'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export function Footer() {
    const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

    return (
        <>
            <footer className="relative py-20 px-6 bg-[#050505] border-t border-white/10">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        {/* Logo */}
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Image src="/helios-logo.png" alt="Helios" width={32} height={32} className="w-8 h-8" />
                            <span className="font-condensed text-3xl text-white tracking-tight">HELIOS</span>
                        </div>

                        {/* Tagline */}
                        <p className="font-serif italic text-[#999999] text-lg mb-8">
                            Built for Filmmakers. Powered by Helios.
                        </p>

                        {/* Links */}
                        <div className="flex flex-wrap justify-center gap-6 mb-12 font-mono text-sm">
                            <Link href="/docs" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                Documentation
                            </Link>
                            <Link href="/tutorial" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                Tutorials
                            </Link>
                            <Link href="/raw-video-android" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                RAW Video
                            </Link>
                            <Link href="/log-profiles-mobile" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                LOG Profiles
                            </Link>
                            <Link href="/free-film-emulation" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                Film Emulation
                            </Link>
                            <Link href="/privacy" className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300">
                                Privacy
                            </Link>
                            <button
                                onClick={() => setIsSupportModalOpen(true)}
                                className="text-[#666666] hover:text-[#FF9500] transition-colors duration-300"
                            >
                                Support
                            </button>
                        </div>

                        {/* Technical Specs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
                            <div className="border border-white/10 rounded-lg p-4 bg-[#0E0E0E]/50">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">RAW VIDEO</div>
                                <div className="text-white font-medium">8/10-bit YUV</div>
                            </div>
                            <div className="border border-white/10 rounded-lg p-4 bg-[#0E0E0E]/50">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">FRAME RATE</div>
                                <div className="text-white font-medium">15-120 fps</div>
                            </div>
                            <div className="border border-white/10 rounded-lg p-4 bg-[#0E0E0E]/50">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">COLOR SPACE</div>
                                <div className="text-white font-medium">709 / P3 / 2020</div>
                            </div>
                            <div className="border border-white/10 rounded-lg p-4 bg-[#0E0E0E]/50">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">CODEC</div>
                                <div className="text-white font-medium">H.264 / H.265</div>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="font-mono text-xs text-[#666666]">
                            © 2025 Helios. All rights reserved. Made with precision for the art of cinema.
                        </div>

                        {/* Decorative Element */}
                        <div className="mt-12 flex justify-center">
                            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#FF9500]/50 to-transparent" />
                        </div>
                    </motion.div>
                </div>
            </footer>

            {/* Support Modal */}
            <AnimatePresence>
                {isSupportModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSupportModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="relative bg-[#0E0E0E] border border-white/10 rounded-2xl p-8 max-w-lg w-full shadow-2xl"
                        >
                            {/* Film grain overlay */}
                            <div
                                className="absolute inset-0 opacity-[0.03] pointer-events-none rounded-2xl"
                                style={{
                                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'3.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                                }}
                            />

                            {/* Close button */}
                            <button
                                onClick={() => setIsSupportModalOpen(false)}
                                className="absolute top-4 right-4 text-[#666666] hover:text-[#FF9500] transition-colors duration-300"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Content */}
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-[#FF9500]/10 rounded-lg border border-[#FF9500]/20">
                                        <Mail className="w-6 h-6 text-[#FF9500]" />
                                    </div>
                                    <div>
                                        <h2 className="font-condensed text-2xl text-white uppercase tracking-tight">Support</h2>
                                        <p className="font-serif italic text-[#999999] text-sm">Get help from our team</p>
                                    </div>
                                </div>

                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        const formData = new FormData(e.currentTarget);
                                        const email = formData.get('email');
                                        const message = formData.get('message');
                                        const subject = 'Helios Support Request';
                                        window.location.href = `mailto:support@helios.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${email}\n\n${message}`)}`;
                                        setIsSupportModalOpen(false);
                                    }}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="block font-mono text-xs text-[#999999] mb-2">YOUR EMAIL</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            placeholder="filmmaker@example.com"
                                            className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:border-[#FF9500] focus:outline-none transition-colors duration-300"
                                        />
                                    </div>

                                    <div>
                                        <label className="block font-mono text-xs text-[#999999] mb-2">MESSAGE</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows={5}
                                            placeholder="How can we help you?"
                                            className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:border-[#FF9500] focus:outline-none transition-colors duration-300 resize-none"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsSupportModalOpen(false)}
                                            className="flex-1 px-6 py-3 border border-white/20 rounded-lg text-[#999999] hover:text-white hover:border-white/40 transition-all duration-300 font-mono text-sm"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 px-6 py-3 bg-[#FF9500] hover:bg-[#FF9500]/90 rounded-lg text-[#050505] font-medium transition-all duration-300 shadow-lg hover:shadow-[#FF9500]/50"
                                        >
                                            Send Email
                                        </button>
                                    </div>
                                </form>

                                <p className="mt-4 text-center font-mono text-xs text-[#666666]">
                                    We typically respond within 24 hours
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
