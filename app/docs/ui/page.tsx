'use client';

import { Breadcrumbs, DocsSidebar, MathBlock } from '@/app/components/docs';
import React from 'react';

const SIDEBAR_SECTIONS = [
  { id: 'manual-controls', label: 'Manual Camera Controls', level: 1 },
  { id: 'video-scopes', label: 'Video Scopes', level: 1 },
  { id: 'focus-exposure', label: 'Focus & Exposure Aids', level: 1 },
  { id: 'recording-modes', label: 'Recording Modes', level: 1 },
  { id: 'desktop-studio', label: 'Helios Desktop Studio', level: 1 },
];

export default function UIDocsPage() {
  return (
    <div className="flex gap-8">
      <DocsSidebar sections={SIDEBAR_SECTIONS} />
      
      <article className="flex-1 min-w-0 max-w-4xl">
        <Breadcrumbs crumbs={[
          { label: 'Docs', href: '/docs' },
          { label: 'UI & Controls' },
        ]} />
        
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">UI & Manual Controls</h1>
          <p className="text-lg text-white/60 leading-relaxed">
            A comprehensive guide to the HeliosCam interface, manual camera adjustments, exposure tools, and desktop grading workflows.
          </p>
        </div>

        {/* Section 1: Manual Camera Controls */}
        <section id="manual-controls" className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-white">Manual Camera Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-2 text-white">ISO (Sensitivity)</h3>
              <p className="text-sm text-white/60 mb-2">Range: <span className="font-mono text-[#FF9500]">50 – 3200</span></p>
              <p className="text-sm text-white/60">Controls sensor signal amplification. Adaptive gain automatically switches circuits for optimal noise performance. Lower ISO yields a cleaner image with higher dynamic range in the highlights.</p>
            </div>
            
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-2 text-white">Shutter Speed</h3>
              <p className="text-sm text-white/60 mb-2">Range: <span className="font-mono text-[#FF9500]">1/8000s – 1s</span></p>
              <p className="text-sm text-white/60 mb-3">Determines how long each frame is exposed. For natural motion blur, follow the 180° shutter rule:</p>
              <div className="bg-black/50 p-2 rounded-lg">
                <MathBlock tex="\text{Shutter Speed} = \frac{1}{2 \times \text{FPS}}" />
                <p className="text-xs text-white/40 text-center mt-2">Example at 24fps: 1/48s ≈ 1/50s</p>
              </div>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-2 text-white">White Balance</h3>
              <p className="text-sm text-white/60 mb-2">Range: <span className="font-mono text-[#FF9500]">2500K – 8000K</span></p>
              <p className="text-sm text-white/60">Adjusts the color temperature from tungsten (warm/indoor) to daylight (cool/outdoor). Can be locked manually to prevent shifts during recording.</p>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-2 text-white">Manual Focus</h3>
              <p className="text-sm text-white/60 mb-2">Range: <span className="font-mono text-[#FF9500]">0.7m – Infinity</span></p>
              <p className="text-sm text-white/60">Offers precision focus pulling. Use touch-to-focus for quick acquisition, then manually override the focal distance.</p>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 md:col-span-2">
              <h3 className="text-lg font-semibold mb-2 text-white">Frame Rate</h3>
              <p className="text-sm text-white/60 mb-2">Range: <span className="font-mono text-[#FF9500]">15 – 120 fps</span></p>
              <p className="text-sm text-white/60">Variable speed recording options. Shoot at 24fps for standard cinematic motion, or crank it up to 120fps for buttery smooth slow-motion playback.</p>
            </div>
          </div>
        </section>

        {/* Section 2: Video Scopes */}
        <section id="video-scopes" className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-white">Video Scopes</h2>
          <p className="text-sm text-white/60 mb-6">Professional visual tools to evaluate exposure, contrast, and color balance accurately without relying solely on monitor calibration.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Histogram */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="h-32 mb-4 bg-black rounded-lg border border-white/10 flex items-end relative overflow-hidden">
                <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0 100 L0 80 Q10 80 20 60 T40 30 T60 50 T80 20 L100 90 L100 100 Z" fill="rgba(255,255,255,0.4)" />
                  <path d="M0 100 L0 90 Q15 90 25 70 T45 20 T65 60 T85 40 L100 85 L100 100 Z" fill="rgba(255,0,0,0.3)" style={{mixBlendMode: 'screen'}} />
                  <path d="M0 100 L0 75 Q12 75 22 55 T42 40 T62 45 T82 10 L100 95 L100 100 Z" fill="rgba(0,255,0,0.3)" style={{mixBlendMode: 'screen'}} />
                  <path d="M0 100 L0 85 Q18 85 28 65 T48 50 T68 35 T88 25 L100 80 L100 100 Z" fill="rgba(0,0,255,0.3)" style={{mixBlendMode: 'screen'}} />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Histogram</h3>
              <p className="text-sm text-white/60">RGB frequency distribution graph. Maps pixel brightness from 0 (black, left) to 255 (white, right). Left-heavy indicates underexposure, right-heavy is overexposed. An even spread suggests balanced exposure.</p>
            </div>

            {/* Waveform */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="h-32 mb-4 bg-black rounded-lg border border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute left-1 top-1 bottom-1 flex flex-col justify-between text-[8px] text-white/30">
                  <span>100</span><span>50</span><span>0</span>
                </div>
                <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" className="pl-6">
                  <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2,2" />
                  <path d="M10 60 Q20 40 30 70 T50 30 T70 80 T90 50" stroke="rgba(255,255,255,0.7)" strokeWidth="3" fill="none" filter="blur(1px)" />
                  <path d="M10 55 Q20 35 30 65 T50 25 T70 75 T90 45" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Waveform Monitor</h3>
              <p className="text-sm text-white/60">Luminance waveform mapping brightness on a 0-100 IRE scale. Corresponds horizontally to the image. Bottom = shadows, Top = highlights. Ideal for matching exposure across different shots.</p>
            </div>

            {/* Zebra Stripes */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="h-32 mb-4 bg-[#111] rounded-lg border border-white/10 relative overflow-hidden">
                <div className="absolute right-4 top-4 w-16 h-16 bg-white/80 rounded-full flex items-center justify-center overflow-hidden">
                   <div className="w-[150%] h-[150%] flex flex-col gap-1 -rotate-45">
                     {[...Array(10)].map((_, i) => (
                       <div key={i} className="h-1 bg-black/60 w-full" />
                     ))}
                   </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-24 h-12 bg-white/5 rounded-full blur-xl" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Zebra Stripes</h3>
              <p className="text-sm text-white/60">Visual warning overlay that paints diagonal lines over areas of the image exceeding a set brightness threshold (typically 70–100 IRE). Prevents clipped highlights on critical areas like faces or skies.</p>
            </div>

            {/* False Color */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="h-32 mb-4 bg-[#111] rounded-lg border border-white/10 flex overflow-hidden">
                <div className="flex-1 bg-purple-600/80"></div>
                <div className="flex-1 bg-blue-500/80"></div>
                <div className="flex-1 bg-green-500/80"></div>
                <div className="flex-1 bg-yellow-400/80"></div>
                <div className="flex-1 bg-red-500/80"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">False Color</h3>
              <p className="text-sm text-white/60">Heat-map style exposure visualization. Purple/Blue = underexposed, Green = middle gray (18%), Yellow = ideal skin tones, Red = clipped overexposure. The most intuitive way to nail precise exposure.</p>
            </div>
          </div>
        </section>

        {/* Section 3: Focus & Exposure Aids */}
        <section id="focus-exposure" className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-white">Focus & Exposure Aids</h2>
          <div className="space-y-4">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-12 h-12 rounded-lg bg-[#FF9500]/10 flex items-center justify-center shrink-0 border border-[#FF9500]/20">
                <svg className="w-6 h-6 text-[#FF9500]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Focus Peaking</h3>
                <p className="text-sm text-white/60">Highlights in-focus, high-contrast edges with a bright colored outline (Red, Blue, or Green) so you can quickly confirm sharp focus.</p>
              </div>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Touch-to-Focus</h3>
                <p className="text-sm text-white/60">Tap anywhere on the screen to set the autofocus point. The lens will snap to the subject, after which you can switch back to manual hold to prevent hunting.</p>
              </div>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Auto Exposure (AE) Lock</h3>
                <p className="text-sm text-white/60">Lock the current auto-exposure reading to prevent unwanted brightness shifts during panning, then fine-tune manually from that established baseline.</p>
              </div>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Aspect Ratio Guides</h3>
                <p className="text-sm text-white/60">Preview different cinematic framing options with overlaid guides: <span className="font-mono text-[#FF9500]">16:9</span>, <span className="font-mono text-[#FF9500]">4:3</span>, <span className="font-mono text-[#FF9500]">21:9</span>, and <span className="font-mono text-[#FF9500]">2.39:1</span>.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Recording Modes */}
        <section id="recording-modes" className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-white">Recording Modes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-3 text-[#FF9500]">RAW Video (.helios)</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/60">
                <li>Full sensor readout, no internal debayering.</li>
                <li><strong>8-bit YUV:</strong> High quality, manageable file sizes for quick turnaround.</li>
                <li><strong>10-bit YUV:</strong> Extended dynamic range, massive grading latitude for professional post.</li>
                <li>Up to <strong>500 Mbps</strong> high-efficiency bitrate.</li>
              </ul>
            </div>
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-3 text-white">Standard Video</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/60">
                <li>H.264 / H.265 (HEVC) compression.</li>
                <li>Pre-baked film looks applied directly to the file.</li>
                <li>Ideal for immediate social sharing or rapid delivery.</li>
                <li>Lower processing overhead.</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-4 text-white">8-bit vs 10-bit RAW Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D0D0D] border border-white/[0.06]">
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">Specification</th>
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">8-bit YUV</th>
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">10-bit YUV</th>
                </tr>
              </thead>
              <tbody className="bg-[#050505]">
                <tr className="border-b border-white/[0.06]">
                  <td className="p-3 text-white/60 font-medium">Color Depth</td>
                  <td className="p-3 text-white/60">16.7 Million Colors</td>
                  <td className="p-3 text-[#FF9500]">1.07 Billion Colors</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="p-3 text-white/60 font-medium">Dynamic Range Latitude</td>
                  <td className="p-3 text-white/60">Standard (Prone to banding in skies)</td>
                  <td className="p-3 text-white/60">Extended (Smooth gradients, shadow recovery)</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="p-3 text-white/60 font-medium">File Size (Relative)</td>
                  <td className="p-3 text-white/60">Base (1x)</td>
                  <td className="p-3 text-white/60">Large (~1.3x)</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="p-3 text-white/60 font-medium">Ideal Use Case</td>
                  <td className="p-3 text-white/60">Web, Social Media, Fast Delivery</td>
                  <td className="p-3 text-white/60">HDR, VFX, Heavy Color Grading, Cinema</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Helios Desktop Studio */}
        <section id="desktop-studio" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Helios Desktop Studio</h2>
          <p className="text-sm text-white/60 mb-6">
            The dedicated companion application for Mac and Windows, designed exclusively to unpack, grade, and transcode <span className="font-mono text-[#FF9500]">.helios</span> RAW files.
          </p>

          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mb-8">
            <h4 className="text-[#FF9500] font-semibold mb-2">Input Color Space Flexibility</h4>
            <p className="text-sm text-white/60">
              Helios Desktop Studio allows you to debayer RAW files into various industry-standard LOG profiles: 
              <strong> ARRI LogC3/4, Sony S-Log2/3, Blackmagic Film, RED Log3G10, Canon C-Log/3, V-Log, F-Log, D-Log, </strong> and standard <strong>Rec.709</strong>.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-4 text-white">Primary Grading Controls</h3>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D0D0D] border border-white/[0.06]">
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">Control</th>
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">Range</th>
                  <th className="p-3 text-white font-semibold border-b border-white/[0.06]">Description</th>
                </tr>
              </thead>
              <tbody className="bg-[#050505]">
                {[
                  { name: "Exposure", range: "-3 to +3 EV", desc: "Global brightness adjustment modeled on physical f-stops." },
                  { name: "Contrast", range: "-100 to +100", desc: "Adjusts the tonal distance between the darkest and lightest areas." },
                  { name: "Saturation", range: "0 to 200", desc: "Global color intensity scale." },
                  { name: "Vibrance", range: "-100 to +100", desc: "Smart saturation that protects skin tones and prevents clipping." },
                  { name: "Shadows", range: "-100 to +100", desc: "Lifts or crushes the darker regions of the image." },
                  { name: "Highlights", range: "-100 to +100", desc: "Recovers or blows out the brightest regions of the image." },
                  { name: "Blacks", range: "-100 to +100", desc: "Sets the absolute black point (floor)." },
                  { name: "Whites", range: "-100 to +100", desc: "Sets the absolute white point (ceiling)." },
                  { name: "Temperature", range: "2000K to 10000K", desc: "Warm (amber) vs Cool (blue) axis adjustment." },
                  { name: "Tint", range: "-150 to +150", desc: "Green vs Magenta axis adjustment." }
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.06]">
                    <td className="p-3 text-white/90 font-medium">{row.name}</td>
                    <td className="p-3 text-[#FF9500] font-mono text-xs">{row.range}</td>
                    <td className="p-3 text-white/60">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-3 text-white">Creative Tooling</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/60">
                <li><strong>3D LUT Support:</strong> Import standard <span className="font-mono">.cube</span> LUTs for instant look development.</li>
                <li><strong>Film Grain:</strong> Procedural grain overlay mapped to image luminance for an authentic organic texture.</li>
              </ul>
            </div>
            
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-3 text-white">Export & Delivery</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-white text-xs font-semibold uppercase tracking-wider block mb-1">Codecs</span>
                  <p className="text-sm text-white/60">H.264, H.265, Apple ProRes (LT, 422, HQ, 4444), Avid DNxHR</p>
                </div>
                <div>
                  <span className="text-white text-xs font-semibold uppercase tracking-wider block mb-1">Color Spaces</span>
                  <p className="text-sm text-white/60">Rec.709, Rec.2020, DCI-P3, sRGB, Adobe RGB</p>
                </div>
                <div>
                  <span className="text-white text-xs font-semibold uppercase tracking-wider block mb-1">Image Sequences</span>
                  <p className="text-sm text-white/60">PNG, TIFF, EXR (Linear), DPX</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </article>
    </div>
  );
}
