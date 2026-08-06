'use client';

import { 
  Breadcrumbs, 
  DocsSidebar, 
  MathBlock, 
  LogCurveChart, 
  ColorMatrix 
} from '@/app/components/docs';
import Link from 'next/link';

const SIDEBAR_SECTIONS = [
  { id: 'what-is-log', label: 'What is Log Encoding?', level: 1 },
  { id: 'helios-log-curve', label: 'Helios Log Transfer Function', level: 1 },
  { id: 'all-log-profiles', label: 'All Supported Log Profiles', level: 1 },
  { id: 'color-primaries', label: 'Color Primaries & Gamut', level: 1 },
  { id: 'chromatic-adaptation', label: 'Chromatic Adaptation', level: 1 },
  { id: 'idt-workflow', label: 'IDT & NLE Workflow', level: 1 },
];

export default function HeliosLogDocs() {
  return (
    <div className="flex gap-8">
      <DocsSidebar sections={SIDEBAR_SECTIONS} />
      <article className="flex-1 min-w-0 max-w-4xl">
        <Breadcrumbs crumbs={[
          { label: 'Docs', href: '/docs' },
          { label: 'Color Science: Helios Log' },
        ]} />
        
        <h1 className="text-3xl font-bold mb-8 text-white">Color Science: Helios Log</h1>

        {/* Section 1: What is Log Encoding? */}
        <section id="what-is-log" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">What is Log Encoding?</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Human vision operates non-linearly. According to the Weber-Fechner law, human perception of brightness is roughly logarithmic—we are much more sensitive to differences in dark shades than in bright highlights. Camera sensors, however, capture light linearly. A modern cinema camera sensor can capture 14 or more stops of dynamic range, but encoding this massive linear data directly into 8-bit or 10-bit integer formats would either clip highlights or throw away shadow detail due to quantization.
          </p>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Logarithmic (Log) encoding solves this by redistributing the linear sensor data (code values) to match human perception. It compresses the highlights to preserve headroom and expands the shadows to maintain detail, allowing wide dynamic range to fit efficiently into limited bit depths.
          </p>
          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-4">
            <h3 className="text-sm font-semibold mb-3 text-white/90">General Logarithmic Transfer Function</h3>
            <MathBlock tex="y = c \cdot \log_{10}(a \cdot x + b) + d" />
            <p className="text-sm text-white/60 mt-3 text-center">
              Where <span className="font-mono text-[#FF9500]">x</span> is linear scene light and <span className="font-mono text-[#FF9500]">y</span> is the encoded log signal.
            </p>
          </div>
        </section>

        {/* Section 2: Helios Log Transfer Function */}
        <section id="helios-log-curve" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Helios Log Transfer Function</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Helios Log is mathematically identical to ARRI LogC3, widely considered the industry gold standard for digital cinema. It provides an incredibly natural roll-off in the highlights and rich shadow detail. The transfer function uses a piecewise approach: a logarithmic curve for midtones and highlights, and a linear toe section for the deepest shadows to prevent infinite negative values when dealing with sensor noise.
          </p>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <MathBlock tex="HeliosLog(x) = \begin{cases} 0.247190 \cdot \log_{10}(5.555556x + 0.052272) + 0.385537, & \text{if } x > 0.010591 \\ 5.367655x + 0.092809, & \text{if } x \le 0.010591 \end{cases}" />
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90">Curve Parameters</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left text-sm text-white/60 bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden">
              <thead className="bg-white/[0.02] border-b border-white/[0.06]">
                <tr>
                  <th className="p-3 font-semibold text-white">Parameter</th>
                  <th className="p-3 font-semibold text-white">Symbol</th>
                  <th className="p-3 font-semibold text-white">Value</th>
                  <th className="p-3 font-semibold text-white">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                <tr><td className="p-3">Cut</td><td className="p-3 font-mono text-[#FF9500]">cut</td><td className="p-3 font-mono">0.010591</td><td className="p-3">Linear/log transition point</td></tr>
                <tr><td className="p-3">Linear scale factor</td><td className="p-3 font-mono text-[#FF9500]">a</td><td className="p-3 font-mono">5.555556</td><td className="p-3">Scales incoming linear light</td></tr>
                <tr><td className="p-3">Linear offset</td><td className="p-3 font-mono text-[#FF9500]">b</td><td className="p-3 font-mono">0.052272</td><td className="p-3">Prevents log(0) at black</td></tr>
                <tr><td className="p-3">Log scale factor</td><td className="p-3 font-mono text-[#FF9500]">c</td><td className="p-3 font-mono">0.247190</td><td className="p-3">Compresses range for encoding</td></tr>
                <tr><td className="p-3">Log offset</td><td className="p-3 font-mono text-[#FF9500]">d</td><td className="p-3 font-mono">0.385537</td><td className="p-3">Mid-gray position</td></tr>
                <tr><td className="p-3">Toe slope</td><td className="p-3 font-mono text-[#FF9500]">e</td><td className="p-3 font-mono">5.367655</td><td className="p-3">Slope of linear shadow region</td></tr>
                <tr><td className="p-3">Toe offset</td><td className="p-3 font-mono text-[#FF9500]">f</td><td className="p-3 font-mono">0.092809</td><td className="p-3">Black point offset in shadows</td></tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mb-6">
            <h4 className="text-sm font-semibold text-[#FF9500] mb-2">Key Reference Points</h4>
            <ul className="text-sm text-white/80 space-y-1 list-disc list-inside">
              <li><strong>18% Middle Gray</strong> (0.18 linear) → 0.391 encoded</li>
              <li><strong>90% White</strong> (0.90 linear) → 0.573 encoded</li>
              <li><strong>Black</strong> (0.0 linear) → 0.093 encoded</li>
            </ul>
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
            <LogCurveChart defaultCurves={['heliosLog']} height={400} />
          </div>
        </section>

        {/* Section 3: All Supported Log Profiles */}
        <section id="all-log-profiles" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">All Supported Log Profiles</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Helios is capable of transforming linear sensor data into multiple industry-standard log curves in real-time. Below are the formulas and parameters for all supported curves.
          </p>

          <div className="space-y-6 mb-8">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">1. Helios Log / ARRI LogC3 (Primary)</h3>
              <p className="text-sm text-white/60 mb-2">Default encoding, identical to ARRI LogC3.</p>
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">2. ARRI LogC4 (Extended DR)</h3>
              <p className="text-sm text-white/60 mb-3">Designed for extreme dynamic range (Alexa 35). Base-2 logarithmic curve.</p>
              <MathBlock tex="a = \frac{2^{18}-16}{117.45}, b = \frac{16-64}{117.45}, c = 14" inline={false} />
              <MathBlock tex="t = \frac{2^7-b}{a}, s = \frac{7 \cdot \ln(2) \cdot 2^7}{a \cdot \ln(10)}" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">3. Sony S-Log3</h3>
              <p className="text-sm text-white/60 mb-3">Similar to Cineon, but scaled for modern digital sensors.</p>
              <MathBlock tex="\text{Threshold} = 0.01125, a = 0.432699, b = 0.037584, c = 0.616596" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">4. Kodak Cineon</h3>
              <p className="text-sm text-white/60 mb-3">The original film scan log curve.</p>
              <MathBlock tex="\text{Ref Black} = 95, \text{Ref White} = 685 \text{ (10-bit)}" inline={false} />
              <MathBlock tex="\text{Offset} = 10^{(95-685) \cdot 0.002 / 0.6}" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">5. ACEScct</h3>
              <p className="text-sm text-white/60 mb-3">ACES color space working curve with a toe for color correction.</p>
              <MathBlock tex="\text{Threshold} = 0.0078125, \text{Toe Slope} = 10.5402377416545" inline={false} />
              <MathBlock tex="\text{Log Region} = \frac{\log_2(x) + 9.72}{17.52}" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">6. RED REDLogFilm</h3>
              <p className="text-sm text-white/60 mb-3">RED's traditional Cineon-style log encoding.</p>
              <MathBlock tex="\text{Threshold} = 0.01, a = 500, c = 0.2471896, d = 0.391007" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">7. Blackmagic Film Gen5</h3>
              <p className="text-sm text-white/60 mb-3">Latest BMD color science curve.</p>
              <MathBlock tex="\text{Threshold} = 0.005, a = 224, b = 0.0045" inline={false} />
              <MathBlock tex="c = 0.09246575342, d = 0.5300133393" inline={false} />
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-lg font-semibold text-white/90 mb-2">8. Canon C-Log2</h3>
              <p className="text-sm text-white/60 mb-3">Canon's extended dynamic range curve, symmetric around 0.</p>
              <MathBlock tex="a = 87.09937546468, c = 0.398764556189, d = 0.092864125122" inline={false} />
            </div>
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
            <h3 className="text-lg font-semibold mb-4 text-white/90">Curve Comparison</h3>
            <LogCurveChart 
              defaultCurves={['heliosLog','slog3','acesCct','cineon','redLog','bmdFilm','clog2','logc4']} 
              height={500} 
            />
          </div>
        </section>

        {/* Section 4: Color Primaries & Gamut */}
        <section id="color-primaries" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Color Primaries & Gamut</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            A log transfer function only defines lightness (grayscale). For color, Helios Log pairs natively with ARRI Wide Gamut 3 (AWG3) color primaries. Color primaries define the coordinates in the CIE 1931 chromaticity diagram that represent the absolute extremes of Red, Green, and Blue the system can reproduce—forming a triangle called the gamut. AWG3 is larger than Rec.2020 and encompasses nearly all visible pointer colors.
          </p>

          <div className="mb-6">
            <ColorMatrix 
              title="XYZ(D65) to ARRI Wide Gamut 3 (AWG3)" 
              values={[1.789066, -0.482534, -0.200076, -0.639849, 1.396400, 0.194432, -0.041532, 0.082335, 0.878868]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Matrix for transforming from absolute XYZ color space to Helios native AWG3 primaries." 
            />
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-8">Supported Output Color Spaces</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Helios can output to various standard color spaces using the following 3x3 matrices (from XYZ D65).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ColorMatrix 
              title="Rec.709" 
              values={[1, 0, 0, 0, 1, 0, 0, 0, 1]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Identity matrix (assuming internal gamut matches output)." 
            />
            <ColorMatrix 
              title="Rec.2020" 
              values={[0.6274039, 0.0690973, 0.0163914, 0.3292830, 0.9195404, 0.0880133, 0.0433131, 0.0113623, 0.8955953]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="UHDTV wide color gamut." 
            />
            <ColorMatrix 
              title="DCI-P3" 
              values={[0.8224622, 0.0331942, 0.0170826, 0.1774842, 0.9668831, 0.0723794, 0.0000537, -0.0000773, 0.9105380]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Digital cinema standard." 
            />
            <ColorMatrix 
              title="ACES AP0" 
              values={[0.4397010, 0.0897923, 0.0175440, 0.3829780, 0.8134675, 0.1115402, 0.1773211, 0.0967402, 0.8709158]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="ACES ultra-wide color space (archive)." 
            />
            <ColorMatrix 
              title="ACES AP1" 
              values={[0.6130974, 0.0701941, 0.0206155, 0.3395232, 0.9163784, 0.1095698, 0.0473793, 0.0134275, 0.8698147]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="ACEScct/ACEScc working space." 
            />
            <ColorMatrix 
              title="Sony S-Gamut3.Cine" 
              values={[1.8467789693, -0.5259861230, -0.2105452114, -0.4441532629, 1.2594429028, 0.1493999729, 0.0408554212, 0.0156408893, 0.8682072487]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Sony's standard wide gamut matching digital cinema needs." 
            />
          </div>
        </section>

        {/* Section 5: Chromatic Adaptation */}
        <section id="chromatic-adaptation" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Chromatic Adaptation</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Different color spaces often use different illuminant white points (e.g., D65 for Rec.709, ~D60 for ACES, D50 for ICC profiles). To accurately transform color coordinates between spaces without shifting the perceptual appearance of neutral grays and colors, we use a Chromatic Adaptation Transform (CAT), typically using the Bradford method.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <ColorMatrix 
              title="Bradford D50 to D65" 
              values={[0.9555766, -0.0230393, 0.0631636, -0.0282895, 1.0099416, 0.0210077, 0.0122982, -0.0204830, 1.3299098]} 
              rowLabels={['X', 'Y', 'Z']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Adapts standard D50 white point to D65." 
            />
            <ColorMatrix 
              title="Bradford D50 to ACES (~D60)" 
              values={[0.9676259, -0.0168750, 0.0442490, -0.0209580, 1.0080360, 0.0147800, 0.0085300, -0.0141580, 1.2297270]} 
              rowLabels={['X', 'Y', 'Z']} 
              colLabels={['X', 'Y', 'Z']} 
              description="Adapts D50 to the ACES white point." 
            />
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
            <h3 className="text-lg font-semibold mb-3 text-white/90">McCamy's CCT Formula</h3>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              To estimate Correlated Color Temperature (CCT) from CIE 1931 xy chromaticity coordinates, Helios uses McCamy's cubic approximation, which is highly accurate and computationally efficient for real-time video processing.
            </p>
            <MathBlock tex="n = \frac{x - 0.3320}{0.1858 - y}" inline={false} />
            <MathBlock tex="\text{CCT} = 449n^3 + 3525n^2 + 6823.3n + 5520.33" inline={false} />
          </div>
        </section>

        {/* Section 6: IDT & NLE Workflow */}
        <section id="idt-workflow" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">IDT & NLE Workflow</h2>
          
          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mb-6">
            <h3 className="text-sm font-semibold text-[#FF9500] mb-1">Native NLE Support</h3>
            <p className="text-sm text-[#FF9500]/80">
              Because Helios Log relies on the exact mathematical model of ARRI LogC3 paired with ARRI Wide Gamut 3 (AWG3), you do not necessarily need a custom Input Device Transform (IDT). You can use built-in ARRI color management profiles in any major NLE to accurately develop Helios footage.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90">DaVinci Resolve Workflow</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            We highly recommend a scene-referred workflow in DaVinci Resolve using DaVinci Wide Gamut (DWG) or ACES. Transforming directly to a massive working space preserves the entire captured color volume, providing significantly more latitude for creative grading than crushing the image down to Rec.709 immediately.
          </p>
          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <ol className="list-decimal list-inside text-sm text-white/70 space-y-2 font-mono">
              <li>Add a Color Space Transform (CST) node at the start of your tree.</li>
              <li>Set <span className="text-white font-semibold">Input Color Space</span>: ARRI Wide Gamut 3</li>
              <li>Set <span className="text-white font-semibold">Input Gamma</span>: ARRI LogC3</li>
              <li>Set <span className="text-white font-semibold">Output Color Space</span>: DaVinci Wide Gamut (or Rec.709)</li>
              <li>Set <span className="text-white font-semibold">Output Gamma</span>: DaVinci Intermediate (or Gamma 2.4)</li>
            </ol>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90">Adobe Premiere Workflow</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Premiere Pro users can rely on built-in color management or apply a conversion LUT. Simply apply the official `.cube` LUT to the master clip settings or as the first effect in the Lumetri Color panel to normalize the footage to Rec.709.
          </p>
          
          <div className="mt-8">
            <Link
              href="/helios log to rec709_1.2025-12-20-15-30-37-279.cube"
              className="inline-flex items-center px-4 py-2 bg-[#FF9500] hover:bg-[#FF9500]/90 text-black font-semibold rounded-lg text-sm transition-colors"
              download
            >
              Download Helios Log to Rec.709 IDT (.cube)
            </Link>
            <p className="text-xs text-white/40 mt-2">
              33-point 3D LUT designed for converting Helios Log AWG3 footage directly to Rec.709 Gamma 2.4.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-10">Professional Grading IDTs</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            For scene-referred grading pipelines, these IDT LUTs take Helios Log (AWG3 primaries) directly
            into DaVinci Wide Gamut/Intermediate or ACES, preserving the full captured color volume instead
            of crushing to Rec.709 first. Apply as the first node in your color pipeline (Resolve: 3D LUT
            node or clip Input LUT, before any grading). The two linear ACES targets output scene-referred
            values above 1.0 in highlights by design — use a 32-bit float timeline.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4">
              <Link
                href="/idt-luts/HeliosLog_to_DaVinciWG_Intermediate.cube"
                className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg text-sm transition-colors"
                download
              >
                Helios Log → DaVinci Wide Gamut Intermediate
              </Link>
              <p className="text-xs text-white/40 mt-2">AWG3 primaries → DWG primaries, LogC3 → DaVinci Intermediate log curve.</p>
            </div>
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4">
              <Link
                href="/idt-luts/HeliosLog_to_ACEScct_AP1.cube"
                className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg text-sm transition-colors"
                download
              >
                Helios Log → ACEScct (AP1)
              </Link>
              <p className="text-xs text-white/40 mt-2">Quasi-log AP1 encoding — the standard ACES grading working space.</p>
            </div>
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4">
              <Link
                href="/idt-luts/HeliosLog_to_ACEScg_AP1_linear.cube"
                className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg text-sm transition-colors"
                download
              >
                Helios Log → ACEScg (AP1, linear)
              </Link>
              <p className="text-xs text-white/40 mt-2">Scene-linear AP1 — for CG/compositing pipelines. Extended range (&gt;1.0).</p>
            </div>
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4">
              <Link
                href="/idt-luts/HeliosLog_to_ACES2065-1_AP0_linear.cube"
                className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg text-sm transition-colors"
                download
              >
                Helios Log → ACES2065-1 (AP0, linear)
              </Link>
              <p className="text-xs text-white/40 mt-2">Full archival ACES interchange space. Extended range (&gt;1.0).</p>
            </div>
          </div>
          <p className="text-xs text-white/40 mt-4">
            These IDTs assume Helios Log's documented AWG3 primaries (see above). For footage recorded via
            direct video (not RAW burst), actual on-device color rendering may vary by phone until scene-referred
            video capture ships — treat these as the best available generic transform, not a per-device profile.
          </p>
        </section>
      </article>
    </div>
  );
}
