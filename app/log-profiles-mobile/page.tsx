import { ArrowLeft, Download, Aperture, Palette, FileDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Footer } from '../components/Footer';

const compatibleProfiles = [
    { name: 'Sony S-Log2 / S-Log3', use: 'Sony cinema cameras' },
    { name: 'ARRI LogC3 / LogC4', use: 'ARRI ALEXA cameras' },
    { name: 'Panasonic V-Log', use: 'Lumix & Varicam' },
    { name: 'Canon C-Log / C-Log3', use: 'Canon cinema cameras' },
    { name: 'Fujifilm F-Log', use: 'Fujifilm X-series' },
    { name: 'DJI D-Log', use: 'DJI drones & cameras' },
    { name: 'Blackmagic Film Gen 4/5', use: 'Blackmagic cameras' },
    { name: 'RED Log3G10', use: 'RED cameras' },
];

export default function LogProfilesMobilePage() {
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
                        Mobile LOG Color Profiles for Android
                    </h1>
                    <p className="font-serif italic text-[#CCCCCC] text-lg md:text-xl max-w-3xl">
                        Shoot flat, low-contrast LOG footage on your phone with Helios LOG, then grade it alongside cinema camera footage using industry-standard LOG profiles in Helios Desktop Studio.
                    </p>
                </div>
            </section>

            {/* Content */}
            <main className="py-16 px-6">
                <div className="container mx-auto max-w-5xl">

                    {/* What is Helios LOG */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Helios LOG: A Mobile-First LOG Profile
                        </h2>
                        <p className="text-[#CCCCCC] leading-relaxed mb-4">
                            Most Android cameras crush your dynamic range with baked-in contrast and color before you ever get to edit. HeliosCam instead captures in <strong className="text-white">Helios LOG</strong>, a flat picture profile toned specifically for micro-four-thirds-style mobile sensors, designed to preserve maximum dynamic range and color information in the shadows and highlights.
                        </p>
                        <p className="text-[#CCCCCC] leading-relaxed">
                            That flat LOG image is the raw material for grading &mdash; it looks washed out straight out of camera on purpose, so you have room to push exposure, contrast, and color without banding or clipping.
                        </p>
                    </div>

                    {/* IDT card */}
                    <div className="mb-16 p-8 bg-[#0E0E0E] rounded-2xl border border-white/10 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-20 h-20 bg-[#FF2A2A]/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <FileDown className="w-10 h-10 text-[#FF2A2A]" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="font-condensed text-2xl text-white uppercase tracking-tight mb-2">
                                Helios Log to Rec.709 IDT
                            </h2>
                            <p className="text-[#999999] mb-4">
                                A free 33x33x33 .cube Input Device Transform that converts Helios LOG footage to a standard Rec.709 starting point &mdash; the same approach used with S-Log, LogC, and V-Log on professional cinema cameras.
                            </p>
                            <a
                                href="/helios%20log%20to%20rec709_1.2025-12-20-15-30-37-279.cube"
                                download
                                className="inline-flex items-center gap-2 bg-[#FF2A2A] hover:bg-[#D92020] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                            >
                                <Download className="w-4 h-4" />
                                <span>Download IDT</span>
                            </a>
                        </div>
                    </div>

                    {/* Compatible profiles */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Grade Alongside Cinema Camera LOG Footage
                        </h2>
                        <p className="text-[#CCCCCC] leading-relaxed mb-6">
                            Cutting phone footage into a project shot on cinema cameras? Helios Desktop Studio recognizes the LOG curves from major cinema camera systems, so you can color-match Helios LOG footage against them in the same timeline.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {compatibleProfiles.map((profile) => (
                                <div key={profile.name} className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10 flex items-center gap-3">
                                    <Aperture className="w-4 h-4 text-[#FF9500] flex-shrink-0" />
                                    <div>
                                        <div className="text-white text-sm font-medium">{profile.name}</div>
                                        <div className="text-[#666666] text-xs">{profile.use}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Grading workflow */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Grading Your LOG Footage
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">EXPOSURE</div>
                                <p className="text-[#999999] text-sm">-3.0 to +3.0 stops</p>
                            </div>
                            <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">CONTRAST</div>
                                <p className="text-[#999999] text-sm">0.5 to 2.0</p>
                            </div>
                            <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">WHITE BALANCE</div>
                                <p className="text-[#999999] text-sm">Temperature & tint</p>
                            </div>
                            <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <div className="font-mono text-xs text-[#FF9500] mb-1">CUSTOM LUTS</div>
                                <p className="text-[#999999] text-sm">.cube import</p>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="p-8 md:p-12 bg-[#0E0E0E] rounded-2xl border border-white/10 text-center">
                        <Palette className="w-8 h-8 text-[#FF9500] mx-auto mb-4" />
                        <h2 className="font-condensed text-2xl md:text-3xl text-white uppercase tracking-tight mb-3">
                            Start Shooting LOG on Android
                        </h2>
                        <p className="text-[#999999] mb-8 max-w-xl mx-auto">
                            Free to download. Helios LOG capture, professional scopes, and full manual controls built in.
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
                        LOG is just the starting point &mdash; pair it with <Link href="/raw-video-android" className="text-[#FF9500] hover:underline">RAW video capture</Link> for maximum flexibility, or finish your grade with <Link href="/free-film-emulation" className="text-[#FF9500] hover:underline">free film emulation</Link>.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
