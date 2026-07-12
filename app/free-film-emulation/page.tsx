import { ArrowLeft, Download, Film, Sparkles, Sun } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Footer } from '../components/Footer';

const filmStocks = [
    { name: 'Kodak Vision3 50D', note: 'Clean, low-grain daylight' },
    { name: 'Kodak Vision3 250D', note: 'Versatile daylight stock' },
    { name: 'Kodak Vision3 500T', note: 'Warm tungsten stock' },
    { name: 'Fujifilm Eterna Vivid', note: 'Punchy, vibrant colors' },
    { name: 'CineStill 50D', note: 'Clean, modern daylight' },
    { name: 'CineStill 800T', note: 'Halation glow, tungsten warmth' },
];

export default function FreeFilmEmulationPage() {
    return (
        <div className="min-h-screen bg-[#050505]">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-lg border-b border-white/10">
                <div className="container mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <Image src="/helios-logo.png" alt="Helios" width={24} height={24} className="w-6 h-6" />
                        <span className="font-condensed text-xl text-white tracking-tight">HELIOS</span>
                    </Link>
                    <nav className="flex gap-6 font-mono text-sm">
                        <Link href="/" className="text-[#999999] hover:text-white transition-colors flex items-center gap-1">
                            <ArrowLeft className="w-3 h-3" /> Home
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section className="py-16 px-6 border-b border-white/10">
                <div className="container mx-auto max-w-5xl">
                    <h1 className="font-condensed text-[clamp(2rem,6vw,4.25rem)] leading-[1] tracking-tighter mb-6 text-white uppercase">
                        Free Film Emulation App for Android
                    </h1>
                    <p className="font-serif italic text-[#CCCCCC] text-lg md:text-xl max-w-3xl">
                        Shoot with authentic Kodak, CineStill, and Fujifilm stock looks, real-time 35mm grain, and halation &mdash; free on Android, no subscription required.
                    </p>
                </div>
            </section>

            {/* Content */}
            <main className="py-16 px-6">
                <div className="container mx-auto max-w-5xl">

                    {/* Intro */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Real Film Stock Looks, Free
                        </h2>
                        <p className="text-[#CCCCCC] leading-relaxed mb-4">
                            HeliosCam applies its film emulation in real time through the viewfinder, so you can see and shoot the look instead of guessing how a filter will affect your footage in post. Every emulation is free and included in the app &mdash; no in-app purchases required to unlock the film stocks below.
                        </p>
                    </div>

                    {/* Film stocks grid */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Built-in Film Stocks
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {filmStocks.map((stock) => (
                                <div key={stock.name} className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <Film className="w-4 h-4 text-[#FF9500] mb-2" />
                                    <div className="text-white text-sm font-medium">{stock.name}</div>
                                    <div className="text-[#666666] text-xs mt-1">{stock.note}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Grain & Halation */}
                    <div className="mb-16 grid md:grid-cols-2 gap-6">
                        <div className="p-6 bg-[#0E0E0E] rounded-2xl border border-white/10">
                            <Sparkles className="w-6 h-6 text-[#FF9500] mb-3" />
                            <h2 className="font-condensed text-2xl text-white uppercase tracking-tight mb-2">True Film Grain</h2>
                            <p className="text-[#999999] text-sm leading-relaxed">
                                Authentic 35mm emulsion grain, rendered in real time and adjustable in strength from 0 to 100%, instead of a flat noise overlay.
                            </p>
                        </div>
                        <div className="p-6 bg-[#0E0E0E] rounded-2xl border border-white/10">
                            <Sun className="w-6 h-6 text-[#FF9500] mb-3" />
                            <h2 className="font-condensed text-2xl text-white uppercase tracking-tight mb-2">Halation Effect</h2>
                            <p className="text-[#999999] text-sm leading-relaxed">
                                The warm glow that bleeds around bright highlights on real film stock, most visible with CineStill 800T&apos;s tungsten warmth.
                            </p>
                        </div>
                    </div>

                    {/* Custom LUTs */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Bring Your Own Look
                        </h2>
                        <p className="text-[#CCCCCC] leading-relaxed">
                            Prefer a custom look? Import your own 3D LUT (<code className="text-[#FF9500]">.cube</code> file) directly into HeliosCam and blend its strength from 0&ndash;100%, applied either before or after your other adjustments.
                        </p>
                    </div>

                    {/* CTA */}
                    <div className="p-8 md:p-12 bg-[#0E0E0E] rounded-2xl border border-white/10 text-center">
                        <Film className="w-8 h-8 text-[#FF9500] mx-auto mb-4" />
                        <h2 className="font-condensed text-2xl md:text-3xl text-white uppercase tracking-tight mb-3">
                            Shoot Film-Look Video for Free
                        </h2>
                        <p className="text-[#999999] mb-8 max-w-xl mx-auto">
                            Download HeliosCam and start shooting with real film stock emulation today.
                        </p>
                        <a
                            href="https://play.google.com/store/apps/details?id=com.helioscam.app&pcampaignid=web_share"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex bg-[#FF9500] hover:bg-[#FF9500]/90 text-[#050505] px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#FF9500]/50 items-center gap-2 font-medium"
                        >
                            <Download className="w-5 h-5" />
                            <span>Download for Android</span>
                        </a>
                    </div>

                    <p className="mt-8 text-center text-[#666666] text-sm">
                        Want more control before you grade? Shoot in <Link href="/log-profiles-mobile" className="text-[#FF9500] hover:underline">mobile LOG</Link> or capture <Link href="/raw-video-android" className="text-[#FF9500] hover:underline">RAW video</Link> first, then apply film emulation on top.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
