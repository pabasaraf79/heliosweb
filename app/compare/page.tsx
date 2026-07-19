import { Check, X, Shield, Star, DollarSign, Smartphone } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface CompareRow {
    feature: string;
    helios: { text: string; available: boolean; highlight?: string };
    filmic: { text: string; available: boolean };
    motion: { text: string; available: boolean };
}

const comparisonData: CompareRow[] = [
    {
        feature: "Platform",
        helios: { text: "Android", available: true, highlight: "Primary Focus" },
        filmic: { text: "iOS & Android", available: true },
        motion: { text: "Android", available: true },
    },
    {
        feature: "Price",
        helios: { text: "Free (RAW + film emulation: $10 one-time)", available: true, highlight: "Best Value" },
        filmic: { text: "~$19.99 one-time + paid add-ons", available: true },
        motion: { text: "~$7.99 one-time", available: true },
    },
    {
        feature: "RAW video",
        helios: { text: "✅ (one-time unlock)", available: true },
        filmic: { text: "❌ (RAW photo only)", available: false },
        motion: { text: "✅", available: true },
    },
    {
        feature: "Log profile",
        helios: { text: "✅ Free", available: true },
        filmic: { text: "✅ (paid add-on)", available: true },
        motion: { text: "❌", available: false },
    },
    {
        feature: "Manual controls",
        helios: { text: "✅ Free", available: true },
        filmic: { text: "✅", available: true },
        motion: { text: "✅", available: true },
    },
    {
        feature: "Film emulation / LUTs",
        helios: { text: "✅ (one-time unlock)", available: true },
        filmic: { text: "✅ (paid add-on)", available: true },
        motion: { text: "❌", available: false },
    },
    {
        feature: "Waveform / vectorscope / histogram",
        helios: { text: "✅ Free", available: true },
        filmic: { text: "✅", available: true },
        motion: { text: "❌", available: false },
    },
    {
        feature: "Wireless desktop monitoring",
        helios: { text: "✅ Free", available: true },
        filmic: { text: "✅ (paid add-on)", available: true },
        motion: { text: "❌", available: false },
    },
    {
        feature: "Subscriptions",
        helios: { text: "None", available: true, highlight: "Lifetime" },
        filmic: { text: "Some features subscription-based", available: false },
        motion: { text: "None", available: true },
    },
    {
        feature: "Ads",
        helios: { text: "None", available: true },
        filmic: { text: "None", available: true },
        motion: { text: "None", available: true },
    },
];

export default function ComparePage() {
    return (
        <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden font-sans">
            {/* Ambient Background Glow (Parallax Target via Custom CSS) */}
            <div 
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                    backgroundImage: `
                        radial-gradient(circle at 10% 20%, rgba(255, 149, 0, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 90% 80%, rgba(255, 149, 0, 0.1) 0%, transparent 50%)
                    `,
                    backgroundAttachment: 'fixed',
                }}
            />

            {/* Film Grain Texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'3.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                    backgroundAttachment: 'fixed',
                }}
            />

            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-lg border-b border-white/10">
                <div className="container mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <Image src="/helios-logo.png" alt="Helios" width={24} height={24} className="w-6 h-6" />
                        <span className="font-condensed text-xl text-white tracking-tight">HELIOS</span>
                    </Link>
                    <nav className="flex gap-6 font-mono text-sm">
                        <Link href="/" className="text-[#999999] hover:text-white transition-colors font-mono">Home</Link>
                        <span className="text-[#FF9500] font-mono">Compare</span>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto max-w-6xl px-6 py-16 md:py-24 relative z-10">
                {/* Hero Section */}
                <div className="text-center mb-16 md:mb-24">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF9500] px-3 py-1.5 bg-[#FF9500]/10 rounded-full border border-[#FF9500]/20 mb-4 inline-block animate-pulse">
                        Feature Comparison
                    </span>
                    <h1 className="font-condensed text-[clamp(2.5rem,8vw,6rem)] leading-[0.95] tracking-tighter uppercase mb-6 bg-gradient-to-r from-white via-white to-[#FF9500]/60 bg-clip-text text-transparent">
                        Choose the Ultimate <br className="hidden sm:inline" />Cinema App
                    </h1>
                    <p className="font-serif italic text-lg md:text-xl text-[#999999] max-w-3xl mx-auto">
                        See how HeliosCam Pro stacks up against industry leaders in price, features, and workflow efficiency.
                    </p>
                </div>

                {/* Table Container with Premium styling */}
                <div className="relative rounded-2xl border border-white/10 bg-[#0D0D0D]/60 backdrop-blur-md overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-white/[0.02]">
                                    <th className="p-6 font-mono text-sm uppercase tracking-wider text-[#999999] min-w-[200px]">Feature</th>
                                    <th className="p-6 text-center min-w-[220px] bg-[#FF9500]/5 border-x border-[#FF9500]/10">
                                        <div className="font-condensed text-xl text-[#FF9500] tracking-wider font-semibold">HELIOSCAM PRO</div>
                                        <div className="font-mono text-[10px] text-white/40 mt-1 uppercase tracking-widest">Our App</div>
                                    </th>
                                    <th className="p-6 text-center min-w-[200px] text-[#CCCCCC]">
                                        <div className="font-condensed text-xl tracking-wider">FILMIC PRO</div>
                                        <div className="font-mono text-[10px] text-white/40 mt-1 uppercase tracking-widest">Competitor</div>
                                    </th>
                                    <th className="p-6 text-center min-w-[200px] text-[#CCCCCC]">
                                        <div className="font-condensed text-xl tracking-wider">MOTIONCAM PRO</div>
                                        <div className="font-mono text-[10px] text-white/40 mt-1 uppercase tracking-widest">Competitor</div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonData.map((row, idx) => (
                                    <tr 
                                        key={idx} 
                                        className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors duration-200 group"
                                    >
                                        <td className="p-6 font-medium text-white/80 group-hover:text-white transition-colors text-sm md:text-base">
                                            {row.feature}
                                        </td>
                                        
                                        {/* Helios column with special highlight styling */}
                                        <td className="p-6 text-center bg-[#FF9500]/[0.02] border-x border-[#FF9500]/10 group-hover:bg-[#FF9500]/[0.04] transition-colors">
                                            <div className="flex flex-col items-center justify-center gap-1">
                                                <span className="text-sm font-semibold text-white">
                                                    {row.helios.text}
                                                </span>
                                                {row.helios.highlight && (
                                                    <span className="font-mono text-[9px] bg-[#FF9500] text-black px-2 py-0.5 rounded font-bold uppercase tracking-wider scale-95">
                                                        {row.helios.highlight}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        
                                        {/* Filmic column */}
                                        <td className="p-6 text-center text-sm text-white/60">
                                            {row.filmic.text}
                                        </td>
                                        
                                        {/* MotionCam column */}
                                        <td className="p-6 text-center text-sm text-white/60">
                                            {row.motion.text}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Subtext info cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-12">
                    <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] backdrop-blur hover:border-white/10 transition-all duration-300">
                        <div className="flex items-center gap-3 mb-3">
                            <DollarSign className="w-5 h-5 text-[#FF9500]" />
                            <h3 className="font-semibold text-white">No Monthly Fees</h3>
                        </div>
                        <p className="text-sm text-[#999999]">
                            Tired of subscriptions? HeliosCam Pro features free core features and a single one-time lifetime license.
                        </p>
                    </div>

                    <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] backdrop-blur hover:border-white/10 transition-all duration-300">
                        <div className="flex items-center gap-3 mb-3">
                            <Smartphone className="w-5 h-5 text-[#FF9500]" />
                            <h3 className="font-semibold text-white">Android-Optimized</h3>
                        </div>
                        <p className="text-sm text-[#999999]">
                            Built explicitly to unlock the deepest hardware access on Android sensors, including 10-bit color pipelines.
                        </p>
                    </div>

                    <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] backdrop-blur hover:border-white/10 transition-all duration-300">
                        <div className="flex items-center gap-3 mb-3">
                            <Shield className="w-5 h-5 text-[#FF9500]" />
                            <h3 className="font-semibold text-white">Desktop companion</h3>
                        </div>
                        <p className="text-sm text-[#999999]">
                            Seamlessly stream camera feeds to your PC for real-time monitoring and advanced workflow controls.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="text-center mt-20">
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-[#FF9500] hover:bg-[#FF9500]/95 text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#FF9500]/25 transform hover:-translate-y-0.5"
                    >
                        <span>Download HeliosCam Now</span>
                    </Link>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-white/10 mt-20">
                <div className="container mx-auto max-w-4xl text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-[#999999] hover:text-white transition-colors font-mono text-sm">
                        ← Back to Home
                    </Link>
                    <p className="mt-6 font-mono text-xs text-[#666666]">
                        © 2025 Helios. Precision comparison of filmmaking software features.
                    </p>
                </div>
            </footer>
        </div>
    );
}
