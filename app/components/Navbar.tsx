'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X } from 'lucide-react';

interface MenuItem {
    label: string;
    href: string;
    isButton?: boolean;
}

export function Navbar() {
    const [scrollY, setScrollY] = useState(0);
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
    const [isSupportOpen, setIsSupportOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems: MenuItem[] = [
        { label: 'Documentation', href: '/docs' },
        { label: 'Tutorials', href: '/tutorial' },
        { label: 'RAW Video', href: '/raw-video-android' },
        { label: 'LOG Profiles', href: '/log-profiles-mobile' },
        { label: 'Film Emulation', href: '/free-film-emulation' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Support', href: '#', isButton: true },
    ];

    const isCompact = scrollY > 50;

    return (
        <>
            {/* Navigation Bar */}
            <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 transition-all duration-500 ease-out px-4">
                <nav 
                    className={`
                        flex items-center justify-between transition-all duration-500 ease-out font-sans
                        ${isCompact 
                            ? 'w-full max-w-[900px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-full py-2 px-6 shadow-[0_0_30px_rgba(0,0,0,0.8),0_0_2px_rgba(255,255,255,0.1)]' 
                            : 'w-full max-w-7xl py-4 px-6 border-b border-transparent bg-transparent'
                        }
                    `}
                >
                    {/* Logo & Brand */}
                    <Link href="/" className="flex items-center gap-3 hover:opacity-85 transition-opacity">
                        <Image src="/helios-logo.png" alt="Helios Logo" width={28} height={28} className="w-7 h-7" />
                        <span className="font-condensed text-xl text-white tracking-tight uppercase">HELIOS</span>
                    </Link>

                    {/* Navigation Items */}
                    <div className="flex items-center gap-1 relative">
                        {menuItems.map((item, idx) => {
                            const isHovered = hoveredIdx === idx;
                            return (
                                <div
                                    key={idx}
                                    className="relative"
                                    onMouseEnter={() => setHoveredIdx(idx)}
                                    onMouseLeave={() => setHoveredIdx(null)}
                                >
                                    {/* Liquid Glass Sliding Background Capsule */}
                                    <AnimatePresence>
                                        {isHovered && (
                                            <motion.div
                                                layoutId="liquidGlassBackdrop"
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ 
                                                    opacity: 1, 
                                                    scale: 1,
                                                    transition: { type: 'spring', stiffness: 380, damping: 30 }
                                                }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                className="absolute inset-0 bg-white/10 rounded-full backdrop-blur-md border border-white/5 shadow-[0_4px_12px_rgba(255,149,0,0.1)] pointer-events-none"
                                            />
                                        )}
                                    </AnimatePresence>

                                    {item.isButton ? (
                                        <button
                                            onClick={() => setIsSupportOpen(true)}
                                            className="relative z-10 px-4 py-2 text-xs md:text-sm font-mono text-[#CCCCCC] hover:text-[#FF9500] transition-colors duration-300 cursor-pointer"
                                        >
                                            {item.label}
                                        </button>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="relative z-10 px-4 py-2 text-xs md:text-sm font-mono text-[#CCCCCC] hover:text-[#FF9500] transition-colors duration-300 block"
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </nav>
            </div>

            {/* Support Modal (Triggered globally from Navbar) */}
            <AnimatePresence>
                {isSupportOpen && (
                    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSupportOpen(false)}
                            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="relative bg-[#0E0E0E] border border-white/10 rounded-2xl p-8 max-w-lg w-full shadow-2xl z-10"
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
                                onClick={() => setIsSupportOpen(false)}
                                className="absolute top-4 right-4 text-[#666666] hover:text-[#FF9500] transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-[#FF9500]/10 rounded-lg border border-[#FF9500]/20">
                                    <Mail className="w-6 h-6 text-[#FF9500]" />
                                </div>
                                <div>
                                    <h3 className="font-condensed text-2xl text-white tracking-wide uppercase">Helios Support</h3>
                                    <p className="font-serif italic text-xs text-[#999999]">We usually respond within 24 hours</p>
                                </div>
                            </div>

                            <p className="text-[#CCCCCC] text-sm mb-6 leading-relaxed">
                                Need help with camera configuration, film emulation profiles, or license verification?
                                Drop us an email and our development team will assist you.
                            </p>

                            <a
                                href="mailto:support@heliosprocamera.studio"
                                className="w-full flex items-center justify-center gap-2 bg-[#FF9500] hover:bg-[#FF9500]/90 text-black py-4 rounded-xl font-semibold transition-all duration-300"
                            >
                                <Mail className="w-5 h-5" />
                                <span>Email support@heliosprocamera.studio</span>
                            </a>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
