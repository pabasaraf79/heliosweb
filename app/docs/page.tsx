import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface SectionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}

function Section({ title, children, defaultOpen = false }: SectionProps) {
    return (
        <details 
            open={defaultOpen} 
            className="group border border-white/10 rounded-lg overflow-hidden mb-4 [&_summary::-webkit-details-marker]:hidden [&_summary::marker]:hidden"
        >
            <summary 
                className="w-full flex items-center justify-between p-4 bg-[#0E0E0E] hover:bg-[#1A1A1A] transition-colors cursor-pointer list-none"
            >
                <h2 className="text-xl font-medium text-white">{title}</h2>
                <ChevronRight className="w-5 h-5 text-[#FF9500] transition-transform duration-300 group-open:rotate-90" />
            </summary>
            <div className="p-6 bg-[#0A0A0A] prose prose-invert max-w-none border-t border-white/10">
                {children}
            </div>
        </details>
    );
}

export default function DocsPage() {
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
                        <Link href="/" className="text-[#999999] hover:text-white transition-colors">Home</Link>
                        <span className="text-[#FF9500]">Documentation</span>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section className="py-16 px-6 border-b border-white/10">
                <div className="container mx-auto max-w-7xl">
                    <div>
                        <h1 className="font-condensed text-[clamp(2rem,6vw,4rem)] leading-[1] tracking-tighter mb-4 text-white uppercase">
                            Documentation
                        </h1>
                        <p className="font-serif italic text-[#999999] text-lg max-w-3xl">
                            Complete guides for Helios Desktop Studio and HeliosCam mobile application
                        </p>
                    </div>
                </div>
            </section>

            {/* Content */}
            <main className="py-12 px-6">
                <div className="container mx-auto max-w-4xl">
                    {/* App Selector Tabs */}
                    <div className="flex gap-4 mb-8">
                        <a href="#helios-desktop" className="px-6 py-3 bg-[#FF9500]/10 border border-[#FF9500]/30 text-[#FF9500] rounded-lg font-mono text-sm hover:bg-[#FF9500]/20 transition-colors">
                            Helios Desktop
                        </a>
                        <a href="#helioscam" className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-lg font-mono text-sm hover:bg-white/10 transition-colors">
                            HeliosCam Mobile
                        </a>
                    </div>

                    {/* Helios Desktop Section */}
                    <div id="helios-desktop" className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            Helios Desktop Studio
                        </h2>

                        <Section title="What is Helios?" defaultOpen={true}>
                            <p className="text-[#CCCCCC] mb-4">
                                <strong className="text-white">Helios</strong> is a professional RAW video converter designed to transform <code className="text-[#FF9500]">.helios</code> RAW video files into high-quality, color-graded videos ready for sharing or further editing.
                            </p>
                            <p className="text-[#CCCCCC] mb-4">
                                Think of it as a digital darkroom for your videos—just like photographers process RAW photos to bring out the best in their images, Helios allows you to process RAW videos with complete creative control over colors, exposure, and visual aesthetics.
                            </p>
                            <h4 className="text-white font-medium mt-6 mb-2">What are .helios files?</h4>
                            <p className="text-[#CCCCCC]">
                                <code className="text-[#FF9500]">.helios</code> files are RAW video files captured directly from a camera sensor without any processing or compression. They contain pure, unprocessed image data that gives you maximum flexibility when adjusting colors and exposure in post-production.
                            </p>
                        </Section>

                        <Section title="Getting Started">
                            <h4 className="text-white font-medium mb-3">Opening Your First File</h4>
                            <p className="text-[#CCCCCC] mb-4">When you launch Helios, you'll see the main application window with several panels:</p>
                            <ol className="list-decimal list-inside text-[#CCCCCC] space-y-2 mb-4">
                                <li><strong className="text-white">File List Panel</strong> (left side) - Shows all the RAW files you're working with</li>
                                <li><strong className="text-white">Preview Panel</strong> (center) - Displays your video with real-time color adjustments</li>
                                <li><strong className="text-white">Grading Panel</strong> (right side) - Contains all color correction controls</li>
                                <li><strong className="text-white">Export Panel</strong> (right side, second tab) - Settings for saving your final video</li>
                            </ol>
                            <h4 className="text-white font-medium mt-6 mb-2">Loading Files</h4>
                            <p className="text-[#CCCCCC] mb-2">There are three ways to open .helios files:</p>
                            <ul className="list-disc list-inside text-[#CCCCCC] space-y-1">
                                <li><strong className="text-white">Drag and Drop:</strong> Simply drag one or more .helios files from your file explorer directly into the Helios window</li>
                                <li><strong className="text-white">File Menu:</strong> Click the "Open File" button in the top-left corner and browse to your file</li>
                                <li><strong className="text-white">Multi-File Workflow:</strong> You can load multiple files at once and switch between them in the File List Panel</li>
                            </ul>
                        </Section>

                        <Section title="Color Grading Your Video">
                            <h4 className="text-white font-medium mb-3">Primary Controls</h4>
                            <div className="space-y-4">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">EXPOSURE</h5>
                                    <p className="text-[#CCCCCC] text-sm">Makes your entire video brighter or darker. Range: -3.0 to +3.0 stops. Each "stop" doubles or halves the brightness.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">CONTRAST</h5>
                                    <p className="text-[#CCCCCC] text-sm">Increases or decreases the difference between light and dark areas. Range: 0.5 to 2.0. Values above 1.0 increase contrast.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">SATURATION</h5>
                                    <p className="text-[#CCCCCC] text-sm">Controls how vivid or muted colors appear. Range: 0.0 to 2.0. 1.0 is neutral, 0.0 is black and white.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">VIBRANCE</h5>
                                    <p className="text-[#CCCCCC] text-sm">Intelligently boosts muted colors while protecting skin tones. Range: -1.0 to +1.0. Gentler than saturation.</p>
                                </div>
                            </div>

                            <h4 className="text-white font-medium mt-6 mb-3">Shadow and Highlight Controls</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">SHADOWS</h5>
                                    <p className="text-[#CCCCCC] text-sm">Brightens or darkens only the dark areas</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">HIGHLIGHTS</h5>
                                    <p className="text-[#CCCCCC] text-sm">Brightens or darkens only the bright areas</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">BLACKS</h5>
                                    <p className="text-[#CCCCCC] text-sm">Adjusts the darkest tones in your image</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">WHITES</h5>
                                    <p className="text-[#CCCCCC] text-sm">Adjusts the brightest tones in your image</p>
                                </div>
                            </div>

                            <h4 className="text-white font-medium mt-6 mb-3">White Balance</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">TEMPERATURE</h5>
                                    <p className="text-[#CCCCCC] text-sm">Makes your video warmer (orange) or cooler (blue). Range: -1.0 to +1.0</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">TINT</h5>
                                    <p className="text-[#CCCCCC] text-sm">Adds green or magenta tones. Range: -1.0 to +1.0</p>
                                </div>
                            </div>
                        </Section>

                        <Section title="Advanced Features">
                            <h4 className="text-white font-medium mb-3">Input LOG Profiles</h4>
                            <p className="text-[#CCCCCC] mb-4">If your .helios file was recorded with a specific camera LOG profile, select it to ensure accurate colors:</p>
                            <ul className="list-disc list-inside text-[#CCCCCC] space-y-1 mb-6">
                                <li><strong className="text-white">Linear:</strong> No LOG profile (default)</li>
                                <li><strong className="text-white">ARRI LogC3 / LogC4:</strong> For ARRI ALEXA cameras</li>
                                <li><strong className="text-white">Sony S-Log2 / S-Log3:</strong> For Sony cinema cameras</li>
                                <li><strong className="text-white">Blackmagic Film Gen 4 / Gen 5:</strong> For Blackmagic cameras</li>
                                <li><strong className="text-white">RED Log3G10:</strong> For RED cameras</li>
                                <li><strong className="text-white">Canon C-Log / C-Log3:</strong> For Canon cinema cameras</li>
                                <li><strong className="text-white">Panasonic V-Log:</strong> For Panasonic Lumix/Varicam</li>
                                <li><strong className="text-white">Fujifilm F-Log:</strong> For Fujifilm X-series</li>
                                <li><strong className="text-white">DJI D-Log:</strong> For DJI drones and cameras</li>
                                <li><strong className="text-white">Rec. 709:</strong> Standard video profile</li>
                            </ul>
                            <Link href="/log-profiles-mobile" className="inline-block mb-6 font-mono text-xs text-[#FF9500] hover:underline">
                                More on mobile LOG color profiles →
                            </Link>

                            <h4 className="text-white font-medium mb-3">Creative LUTs (Look-Up Tables)</h4>
                            <p className="text-[#CCCCCC] mb-2">LUTs are color presets that instantly transform your video's look:</p>
                            <ol className="list-decimal list-inside text-[#CCCCCC] space-y-1 mb-4">
                                <li>Enable LUT: Check the "Apply LUT" box</li>
                                <li>Select LUT File: Click "Browse" and choose a .cube LUT file</li>
                                <li>LUT Position: Choose Input (before adjustments) or Output (after adjustments)</li>
                                <li>LUT Strength: Adjust from 0-100% to blend the effect</li>
                            </ol>

                            <h4 className="text-white font-medium mt-6 mb-3">Film Grain</h4>
                            <p className="text-[#CCCCCC]">Add authentic film texture for a cinematic look. Enable Grain, then adjust strength from 0.0 to 1.0.</p>
                        </Section>

                        <Section title="Exporting Your Video">
                            <h4 className="text-white font-medium mb-3">Output Formats</h4>
                            <div className="space-y-3 mb-6">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">H.264 (Most Common)</h5>
                                    <p className="text-[#CCCCCC] text-sm">Best for sharing online, general use. Works everywhere.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">H.265 (HEVC)</h5>
                                    <p className="text-[#CCCCCC] text-sm">High quality with smaller file sizes. Modern devices only.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">ProRes (Professional)</h5>
                                    <p className="text-[#CCCCCC] text-sm">Best for editing in Final Cut Pro, Premiere, DaVinci Resolve.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">DNxHR (Professional)</h5>
                                    <p className="text-[#CCCCCC] text-sm">Best for Avid, Premiere, DaVinci Resolve workflows.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">Image Sequences</h5>
                                    <p className="text-[#CCCCCC] text-sm">PNG, TIFF, JPEG, EXR, DPX - for frame-by-frame control, VFX work.</p>
                                </div>
                            </div>

                            <h4 className="text-white font-medium mb-3">Color Space Options</h4>
                            <ul className="list-disc list-inside text-[#CCCCCC] space-y-1">
                                <li><strong className="text-white">Rec. 709:</strong> Standard HD video (most common)</li>
                                <li><strong className="text-white">Rec. 2020:</strong> Ultra HD and HDR displays</li>
                                <li><strong className="text-white">DCI-P3:</strong> Digital cinema and modern displays</li>
                                <li><strong className="text-white">sRGB:</strong> Computer monitors</li>
                                <li><strong className="text-white">Adobe RGB:</strong> High-quality printing and photography</li>
                            </ul>
                        </Section>
                    </div>

                    {/* HeliosCam Section */}
                    <div id="helioscam" className="mb-16">
                        <h2 className="font-condensed text-3xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-[#FF9500] rounded-full"></span>
                            HeliosCam Mobile
                        </h2>

                        <Section title="What is HeliosCam?" defaultOpen={true}>
                            <p className="text-[#CCCCCC] mb-4">
                                <strong className="text-white">HeliosCam</strong> is a professional-grade camera application designed for filmmakers, content creators, and photography enthusiasts who demand complete control over their images.
                            </p>
                            <p className="text-[#CCCCCC] mb-4">
                                Unlike standard camera apps, HeliosCam gives you the same level of manual control you'd find in professional cinema cameras, all from your Android device.
                            </p>
                            <h4 className="text-white font-medium mt-6 mb-3">Key Features</h4>
                            <ul className="list-disc list-inside text-[#CCCCCC] space-y-1">
                                <li><strong className="text-white">Full Manual Controls:</strong> Adjust ISO, shutter speed, white balance, focus, and more</li>
                                <li><strong className="text-white">Professional Video Recording:</strong> High bitrate recording up to 500 Mbps in H.265</li>
                                <li><strong className="text-white">Film Emulation:</strong> Apply authentic film stock looks with built-in LUTs</li>
                                <li><strong className="text-white">RAW Recording:</strong> Capture 8/10-bit YUV video for maximum editing flexibility</li>
                                <li><strong className="text-white">Video Scopes:</strong> Histogram, waveform, zebras, and false color</li>
                                <li><strong className="text-white">Multiple Aspect Ratios:</strong> 4:3, 16:9, 21:9, and more</li>
                            </ul>
                        </Section>

                        <Section title="Manual Camera Controls">
                            <div className="space-y-4">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">ISO (Light Sensitivity)</h5>
                                    <p className="text-[#CCCCCC] text-sm">Controls sensor sensitivity. Range: 50-3200 (device dependent). Lower = cleaner image, better in bright light. Higher = grainier, better in low light.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">SHUTTER SPEED</h5>
                                    <p className="text-[#CCCCCC] text-sm">Controls exposure time. Range: 1/8000s to 1s. Fast speeds freeze motion, slow speeds add motion blur. Use 180° rule (1/(2×FPS)) for cinematic look.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">WHITE BALANCE</h5>
                                    <p className="text-[#CCCCCC] text-sm">Adjusts color temperature. Range: 2500K (warm) to 8000K (cool). 3200K for tungsten, 5500K for daylight, 6500K for cloudy.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">FOCUS</h5>
                                    <p className="text-[#CCCCCC] text-sm">Controls focus distance. Range: 0.7m to infinity. Use manual for consistent focus, auto tap to focus on subject.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF9500] font-mono text-sm mb-2">FPS (Frames Per Second)</h5>
                                    <p className="text-[#CCCCCC] text-sm">Available rates: 15, 24, 25, 30, 60, 120 (device dependent). 24/25fps = cinematic, 60fps = smooth, 120fps = slow motion.</p>
                                </div>
                            </div>
                        </Section>

                        <Section title="Film Emulation & Creative Tools">
                            <h4 className="text-white font-medium mb-3">Built-in Film Stocks</h4>
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">Kodak Vision3 50D</span>
                                    <p className="text-[#999999] text-xs mt-1">Clean, low-grain daylight</p>
                                </div>
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">Kodak Vision3 250D</span>
                                    <p className="text-[#999999] text-xs mt-1">Versatile daylight stock</p>
                                </div>
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">Kodak Vision3 500T</span>
                                    <p className="text-[#999999] text-xs mt-1">Warm tungsten stock</p>
                                </div>
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">Fujifilm Eterna Vivid</span>
                                    <p className="text-[#999999] text-xs mt-1">Punchy, vibrant colors</p>
                                </div>
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">CineStill 50D</span>
                                    <p className="text-[#999999] text-xs mt-1">Clean, modern daylight</p>
                                </div>
                                <div className="p-3 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <span className="text-[#FF9500] font-mono text-xs">CineStill 800T</span>
                                    <p className="text-[#999999] text-xs mt-1">Halation glow, tungsten warmth</p>
                                </div>
                            </div>

                            <h4 className="text-white font-medium mb-3">Custom LUTs</h4>
                            <p className="text-[#CCCCCC] mb-2">Import your own 3D LUT (.cube) files:</p>
                            <ol className="list-decimal list-inside text-[#CCCCCC] space-y-1">
                                <li>Open Film Emulation settings</li>
                                <li>Tap "Add Custom LUT" button</li>
                                <li>Browse and select your .cube file</li>
                                <li>Adjust strength slider (0-100%)</li>
                            </ol>
                            <Link href="/free-film-emulation" className="inline-block mt-4 font-mono text-xs text-[#FF9500] hover:underline">
                                More on free film emulation for Android →
                            </Link>
                        </Section>

                        <Section title="RAW Recording">
                            <h4 className="text-white font-medium mb-3">What is RAW Video?</h4>
                            <p className="text-[#CCCCCC] mb-4">
                                RAW recording captures uncompressed YUV video data in <code className="text-[#FF9500]">.helios</code> format, giving you maximum control in post-production.
                            </p>

                            <div className="p-4 bg-[#0E0E0E] rounded-lg border border-[#FF9500]/30 mb-4">
                                <h5 className="text-[#FF9500] font-mono text-sm mb-2">8-bit vs 10-bit</h5>
                                <ul className="list-disc list-inside text-[#CCCCCC] text-sm space-y-1">
                                    <li><strong className="text-white">8-bit:</strong> Standard, 256 levels per color channel</li>
                                    <li><strong className="text-white">10-bit:</strong> Professional, 1024 levels per channel (device dependent)</li>
                                </ul>
                            </div>

                            <p className="text-[#999999] text-sm italic">
                                ⚠️ RAW recording writes massive amounts of data. At high resolutions, 4K RAW can be 10+ GB per minute. Use fast internal storage.
                            </p>
                            <Link href="/raw-video-android" className="inline-block mt-4 font-mono text-xs text-[#FF9500] hover:underline">
                                More on RAW video capture for Android →
                            </Link>
                        </Section>

                        <Section title="Video Scopes">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#00FF00] font-mono text-sm mb-2">HISTOGRAM</h5>
                                    <p className="text-[#CCCCCC] text-sm">Shows distribution of brightness levels. Left = dark, right = bright.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#00FF00] font-mono text-sm mb-2">WAVEFORM</h5>
                                    <p className="text-[#CCCCCC] text-sm">Shows luminance levels across the frame. Y-axis = brightness (0-100%).</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF0000] font-mono text-sm mb-2">ZEBRA STRIPES</h5>
                                    <p className="text-[#CCCCCC] text-sm">Animated diagonal stripes over overexposed areas.</p>
                                </div>
                                <div className="p-4 bg-[#0E0E0E] rounded-lg border border-white/10">
                                    <h5 className="text-[#FF00FF] font-mono text-sm mb-2">FALSE COLOR</h5>
                                    <p className="text-[#CCCCCC] text-sm">Color-coded exposure map. Green = proper, Red = overexposed.</p>
                                </div>
                            </div>
                        </Section>

                        <Section title="Tips & Best Practices">
                            <h4 className="text-white font-medium mb-3">For Cinematic Look</h4>
                            <ol className="list-decimal list-inside text-[#CCCCCC] space-y-1 mb-6">
                                <li>Shoot at 24 FPS for film-like motion</li>
                                <li>Set shutter to 1/50s (180° rule at 24fps)</li>
                                <li>Use film emulation LUTs</li>
                                <li>Add subtle grain (20-40% strength)</li>
                                <li>Shoot in LOG for maximum grading flexibility</li>
                            </ol>

                            <h4 className="text-white font-medium mb-3">For Low Light</h4>
                            <ol className="list-decimal list-inside text-[#CCCCCC] space-y-1">
                                <li>Increase ISO (watch for noise)</li>
                                <li>Slow down shutter to 1/30s or slower</li>
                                <li>Use 1x or 0.5x focal length (wider aperture)</li>
                                <li>Add external light when possible</li>
                            </ol>
                        </Section>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-white/10">
                <div className="container mx-auto max-w-4xl text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-[#999999] hover:text-white transition-colors font-mono text-sm">
                        ← Back to Home
                    </Link>
                    <p className="mt-6 font-mono text-xs text-[#666666]">
                        © 2025 Helios. Made with precision for the art of cinema.
                    </p>
                </div>
            </footer>
        </div>
    );
}
