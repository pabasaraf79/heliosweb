import { ArrowLeft, Download, Layers, Sliders, Gauge } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Footer } from '../components/Footer';

export default function RawVideoAndroidPage() {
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
                        True RAW Video Capture on Android
                    </h1>
                    <p className="font-serif italic text-[#CCCCCC] text-lg md:text-xl max-w-3xl">
                        Record uncompressed 8-bit and 10-bit RAW video directly on your Android phone, with full manual controls over ISO, shutter speed, white balance, and focus.
                    </p>
                </div>
            </section>

            {/* Content */}
            <main className="py-16 px-6">
                <div className="container mx-auto max-w-5xl">

                    {/* What is RAW video */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            What Is RAW Video Capture?
                        </h2>
                        <p className="text-[#CCCCCC] leading-relaxed mb-4">
                            RAW video capture records the sensor&apos;s image data directly to storage, without the aggressive in-camera processing and compression that standard phone video applies. Helios writes this data as <code className="text-[#FF9500]">.helios</code> RAW files &mdash; uncompressed 8-bit or 10-bit YUV footage, depending on your device &mdash; giving you far more room to adjust exposure, white balance, and color in post-production than a compressed MP4 ever could.
                        </p>
                        <p className="text-[#CCCCCC] leading-relaxed">
                            Because nothing is baked in during capture, RAW video on Android opens up the same non-destructive grading workflow filmmakers rely on with cinema cameras &mdash; just on the phone already in your pocket.
                        </p>
                    </div>

                    {/* Spec grid */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            RAW Recording Specs
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-5 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <Layers className="w-5 h-5 text-[#FF9500] mb-3" />
                                <div className="font-mono text-xs text-[#FF9500] mb-1">BIT DEPTH</div>
                                <div className="text-white font-medium mb-1">8-bit / 10-bit YUV</div>
                                <p className="text-[#999999] text-sm">1024 levels per channel in 10-bit mode (device dependent) for smoother gradients and cleaner grading.</p>
                            </div>
                            <div className="p-5 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <Gauge className="w-5 h-5 text-[#FF9500] mb-3" />
                                <div className="font-mono text-xs text-[#FF9500] mb-1">BITRATE</div>
                                <div className="text-white font-medium mb-1">Up to 500 Mbps</div>
                                <p className="text-[#999999] text-sm">High-bitrate capture preserves detail in shadows and highlights instead of crushing them to save space.</p>
                            </div>
                            <div className="p-5 bg-[#0E0E0E] rounded-lg border border-white/10">
                                <Sliders className="w-5 h-5 text-[#FF9500] mb-3" />
                                <div className="font-mono text-xs text-[#FF9500] mb-1">MANUAL CONTROL</div>
                                <div className="text-white font-medium mb-1">ISO, Shutter, WB, Focus</div>
                                <p className="text-[#999999] text-sm">Lock every exposure variable manually instead of letting auto-exposure fight your shot.</p>
                            </div>
                        </div>
                    </div>

                    {/* Workflow */}
                    <div className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            From RAW Capture to Finished Video
                        </h2>
                        <ol className="space-y-4">
                            <li className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10 flex gap-4">
                                <span className="font-mono text-[#FF9500] text-sm">01</span>
                                <div>
                                    <div className="text-white font-medium mb-1">Shoot RAW on HeliosCam</div>
                                    <p className="text-[#999999] text-sm">Enable RAW recording, set your bit depth, and dial in manual exposure using the built-in waveform, histogram, and zebra stripes.</p>
                                </div>
                            </li>
                            <li className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10 flex gap-4">
                                <span className="font-mono text-[#FF9500] text-sm">02</span>
                                <div>
                                    <div className="text-white font-medium mb-1">Transfer the .helios file</div>
                                    <p className="text-[#999999] text-sm">Move your RAW footage to a desktop or laptop for grading &mdash; RAW files are large, so fast storage is recommended.</p>
                                </div>
                            </li>
                            <li className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10 flex gap-4">
                                <span className="font-mono text-[#FF9500] text-sm">03</span>
                                <div>
                                    <div className="text-white font-medium mb-1">Grade in Helios Desktop Studio</div>
                                    <p className="text-[#999999] text-sm">Apply exposure, contrast, white balance, LUTs, and film grain, then export to H.264, H.265, ProRes, or DNxHR.</p>
                                </div>
                            </li>
                        </ol>
                    </div>

                    {/* CTA */}
                    <div className="p-8 md:p-12 bg-[#0E0E0E] rounded-2xl border border-white/10 text-center">
                        <h2 className="font-condensed text-2xl md:text-3xl text-white uppercase tracking-tight mb-3">
                            Shoot RAW Video on Your Android Phone
                        </h2>
                        <p className="text-[#999999] mb-8 max-w-xl mx-auto">
                            Free to download. Full manual controls, RAW recording, and professional scopes built in.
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
                        Curious how LOG profiles fit into this workflow? Read about <Link href="/log-profiles-mobile" className="text-[#FF9500] hover:underline">mobile LOG color profiles</Link>, or explore <Link href="/free-film-emulation" className="text-[#FF9500] hover:underline">free film emulation</Link> for your graded footage.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
