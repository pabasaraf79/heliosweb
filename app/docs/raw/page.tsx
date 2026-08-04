'use client';

import { Breadcrumbs, DocsSidebar, MathBlock, PipelineDiagram, ColorMatrix } from '@/app/components/docs';

const SIDEBAR_SECTIONS = [
  { id: 'pipeline-overview', label: 'Pipeline Overview', level: 1 },
  { id: 'stage-1', label: 'Stage 1 — Neutral Develop', level: 1 },
  { id: 'stage-2', label: 'Stage 2 — Scene-Linear Film Core', level: 1 },
  { id: 'stage-3', label: 'Stage 3 — Display-Referred Creative', level: 1 },
  { id: 'stage-4', label: 'Stage 4 — Finishing', level: 1 },
  { id: 'video-export', label: 'Video Export Pipeline', level: 1 },
];

export default function RawPipelineDocs() {
  return (
    <div className="flex gap-8">
      <DocsSidebar sections={SIDEBAR_SECTIONS} />
      
      <article className="flex-1 min-w-0 max-w-4xl">
        <Breadcrumbs crumbs={[
          { label: 'Docs', href: '/docs' },
          { label: 'RAW Pipeline' },
        ]} />

        {/* Section 1: Pipeline Overview */}
        <section id="pipeline-overview" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Pipeline Overview</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            HeliosCam processes RAW sensor data through a rigorous, high-fidelity 4-stage pipeline. The architecture is explicitly split between scene-linear and display-referred stages to ensure physically accurate exposure, highlight retention, and natural filmic color response.
          </p>
          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <PipelineDiagram stages={[
              {
                number: 1,
                color: '#4FC3F7',
                title: 'Neutral Develop',
                description: 'Transform raw sensor data into a calibrated linear-light image',
                steps: ['Linearize sensor pixels', 'White balance mosaic', 'Chroma denoise (ISO≥400)', 'Demosaic (Bilinear / Quad)', 'DNG ForwardMatrix color transform']
              },
              {
                number: 2,
                color: '#FF9500',
                title: 'Scene-Linear Film Core',
                description: 'Apply exposure, tone mapping, and display encoding in linear light',
                steps: ['Exposure scaling (2^EV)', 'Blown highlight desaturation', 'Hue-preserving Hable filmic tone map', 'Soft shoulder highlight rolloff', 'sRGB OETF display encoding']
              },
              {
                number: 3,
                color: '#FF4081',
                title: 'Display-Referred Creative',
                description: 'Apply film look, color grading, and creative adjustments',
                steps: ['HSL hue/saturation warp', 'Color-Chrome saturation darkening', 'Per-channel film density curves', 'Inter-layer crosstalk matrix', 'Highlight chroma compression']
              },
              {
                number: 4,
                color: '#69F0AE',
                title: 'Finishing & Output',
                description: 'Physical film effects and final output',
                steps: ['Dual-pass bloom + halation scatter', 'Analytic density-scaled film grain', 'Film border/watermark', 'JPEG/HEIF encode']
              }
            ]} />
          </div>
        </section>

        {/* Section 2: Stage 1 — Neutral Develop */}
        <section id="stage-1" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Stage 1 — Neutral Develop</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            The first stage aims to recover a clean, neutral representation of the scene in absolute linear light. This requires interpreting the raw mosaic of sensor values, correcting for sensor physics, and adapting to the scene's illuminant.
          </p>
          
          <h3 className="text-lg font-semibold mb-3 text-white/90">Sensor Linearization</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Raw values are offset by the sensor's optical black level. We normalize these values into a floating-point range <code className="font-mono text-[#FF9500]">[0.0, 1.0]</code>.
          </p>
          <MathBlock tex="x = \frac{\text{RAW} - \text{BlackLevel}}{\text{WhiteLevel} - \text{BlackLevel}}" />
          
          <h3 className="text-lg font-semibold mb-3 text-white/90">White Balance & Pre-Denoise</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Before demosaicing, white balance is applied directly to the bayer mosaic. The multipliers are derived from the DNG <code className="font-mono text-[#FF9500]">AsShotNeutral</code> tags:
          </p>
          <MathBlock tex="\text{WB\_gains} = \frac{1}{\text{AsShotNeutral}}" />
          <p className="text-sm text-white/60 leading-relaxed mb-4 mt-4">
            At ISO values ≥ 400, a fast Gaussian sub-grid filter suppresses chroma noise in the mosaic prior to demosaicing. This prevents color artifacts from being interpolated across neighboring pixels.
          </p>

          <h3 className="text-lg font-semibold mb-3 text-white/90">DNG Dual-Illuminant Interpolation</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            HeliosCam estimates the scene Correlated Color Temperature (CCT) using McCamy's formula. We interpolate between the two DNG calibration illuminants (typically Standard Light A and D65) in mired space (1/CCT).
          </p>
          <MathBlock tex="n = \frac{x - 0.3320}{0.1858 - y}" />
          <MathBlock tex="CCT = 449n^3 + 3525n^2 + 6823.3n + 5520.33" />
          <p className="text-sm text-white/60 leading-relaxed mb-4 mt-4">
            The final color transform maps from camera sensor space directly to sRGB/Rec.709 working space:
          </p>
          <MathBlock tex="M_{final} = M_{XYZ(D50) \to sRGB} \times \text{ForwardMatrix}(T_{scene})" />

          <div className="mt-6">
            <ColorMatrix 
              title="XYZ(D50) to sRGB Matrix" 
              values={[3.1339, -1.6170, -0.4906, -0.9785, 1.9160, 0.0333, 0.0720, -0.2290, 1.4055]} 
              rowLabels={['R', 'G', 'B']} 
              colLabels={['X', 'Y', 'Z']} 
              description="The absolute transformation from D50-adapted XYZ space into the linear sRGB working color space."
            />
          </div>
        </section>

        {/* Section 3: Stage 2 — Scene-Linear Film Core */}
        <section id="stage-2" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Stage 2 — Scene-Linear Film Core</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            This stage operates exclusively in scene-linear light. Exposure control here perfectly mimics physical aperture and shutter adjustments. Tone mapping gently compresses dynamic range into standard display capabilities.
          </p>

          <h3 className="text-lg font-semibold mb-3 text-white/90">Exposure Scaling</h3>
          <MathBlock tex="RGB_{lin} = RGB \times 2^{\text{exposureEV}}" />

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-6">Hue-Preserving Hable Filmic Tone Map</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            We employ an adaptation of John Hable's Uncharted 2 tone mapping operator. To maintain color integrity during intense highlight compression, we apply the curve to the <strong>maximum channel luminance</strong>, then scale all channels uniformly. This prevents color shifts towards secondary colors (e.g., fiery reds shifting to unnatural yellow).
          </p>
          <MathBlock tex="f(x) = \frac{x(0.15x + 0.05) + 0.004}{x(0.15x + 0.50) + 0.06} - 0.066667" />
          <MathBlock tex="n(x) = \frac{f(x)}{f(W)}" />
          
          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mt-6 mb-6">
            <p className="text-sm text-white/80">
              <strong>Key Insight:</strong> By calculating <code>scale = HableMap(max(R,G,B)) / max(R,G,B)</code> and then setting <code>RGB_mapped = RGB × scale</code>, we preserve exact RGB ratios. Pure red stays pure red, even as it rolls off into white.
            </p>
          </div>

          <p className="text-sm text-white/60 leading-relaxed mb-4">
            For extreme clipped highlights, we smoothly desaturate signals approaching the sensor's maximum white level (<code className="font-mono text-[#FF9500]">RGB &gt; 0.55 × WhitePoint</code>), yielding filmic, neutral highlight rolloff.
          </p>

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-6">Soft Shoulder Rolloff</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            A soft shoulder provides a gentle ceiling (e.g., ~0.86 for vintage looks). Signals above the knee point are exponentially smoothed:
          </p>
          <MathBlock tex="\text{knee} = \text{ceil} - 0.22" />
          <MathBlock tex="\text{output} = \text{knee} + (\text{ceil} - \text{knee}) \times \left(1 - e^{-\frac{n(x) - \text{knee}}{\text{ceil} - \text{knee}}}\right)" />

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-6">sRGB Display Encoding</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Once tone-mapped, the linear signal is encoded into the standard display transfer function (OETF) for subsequent creative manipulation in a perceptual space.
          </p>
          <MathBlock tex="f(x) = \begin{cases} 12.92x & \text{if } x \le 0.0031308 \\ 1.055x^{1/2.4} - 0.055 & \text{if } x > 0.0031308 \end{cases}" />
          <p className="text-sm text-white/60 leading-relaxed mb-4 mt-4">
            (The reverse EOTF handles decoding back to linear when required):
          </p>
          <MathBlock tex="f^{-1}(y) = \begin{cases} y/12.92 & \text{if } y \le 0.04045 \\ \left(\frac{y+0.055}{1.055}\right)^{2.4} & \text{if } y > 0.04045 \end{cases}" />
          <p className="text-sm text-white/60 leading-relaxed mb-4 mt-4">
            We also support ACES workflow emulation via the Narkowicz approximation curve:
          </p>
          <MathBlock tex="ACES(x) = \frac{x(2.51x + 0.03)}{x(2.43x + 0.59) + 0.14}" />
        </section>

        {/* Section 4: Stage 3 — Display-Referred Creative */}
        <section id="stage-3" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Stage 3 — Display-Referred Creative</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            With the image now safely mapped into display range, we apply non-linear, perceptual adjustments that define the character and "look" of specific film stocks.
          </p>
          
          <h3 className="text-lg font-semibold mb-3 text-white/90">Color-Chrome Saturation Darkening</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Emulating Fuji's deeply saturated film rendering, the color-chrome effect selectively darkens highly saturated colors without affecting neutrals.
          </p>
          <MathBlock tex="sat = \frac{\max(R,G,B) - \min(R,G,B)}{\max(R,G,B)}" />
          <MathBlock tex="k = 1.0 - \text{colorChrome} \times \text{smoothstep}(0.45, 0.9, sat) \times 0.22" />
          <MathBlock tex="RGB = RGB \times k" />

          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-6">Film Tone & Crosstalk</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            <strong>Per-Channel Density Curves:</strong> We apply independent <code className="font-mono text-[#FF9500]">rCurve</code>, <code className="font-mono text-[#FF9500]">gCurve</code>, and <code className="font-mono text-[#FF9500]">bCurve</code> lookup tables. This divergent contrast injects color casts into shadows and highlights characteristic of distinct film stocks.
          </p>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            <strong>Inter-Layer Crosstalk:</strong> In physical film, dye layers interact during development. We simulate this by momentarily linearizing the sRGB signal, passing it through a 3×3 subtractive crosstalk matrix, and re-encoding.
          </p>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            <strong>Highlight Chroma Compression:</strong> Bright pixels (Luma &gt; 0.82) are pulled towards neutral to emulate the dye density exhaustion seen in overexposed negative film.
          </p>
        </section>

        {/* Section 5: Stage 4 — Finishing */}
        <section id="stage-4" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Stage 4 — Finishing</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            The final pass applies optical and physical media effects that tie the image together.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h4 className="text-white font-semibold mb-2">Bloom (Optical Scattering)</h4>
              <p className="text-sm text-white/60 mb-2">
                Neutral white veiling glare. Screen-blended over the image.
              </p>
              <ul className="text-sm text-white/60 list-disc ml-5 space-y-1">
                <li>Threshold: 0.62</li>
                <li>Radius Division: 11</li>
                <li>Tint: White [1.0, 1.0, 1.0]</li>
              </ul>
              <MathBlock tex="out = base + glow \times (255 - base)" />
            </div>
            
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <h4 className="text-white font-semibold mb-2">Halation (Backing Scatter)</h4>
              <p className="text-sm text-white/60 mb-2">
                Red-orange rim glow around high-contrast edges. Additive blend.
              </p>
              <ul className="text-sm text-white/60 list-disc ml-5 space-y-1">
                <li>Threshold: 0.72</li>
                <li>Radius Division: 25</li>
                <li>Tint: Orange-Red [1.0, 0.45, 0.20]</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-white/90">Analytic Density-Scaled Film Grain</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Grain is procedurally generated with organic clumping (roughly 1000 cells per image height). Its intensity is governed by a midtone-peaked envelope, so shadows and highlights stay relatively clean. It is blended using a soft-light Pegtop formula:
          </p>
          <MathBlock tex="out = (1 - 2\cdot cs) \times base^2 + 2\cdot cs \times base" />
          
          <h3 className="text-lg font-semibold mb-3 text-white/90 mt-6">Film Border & Output Encode</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            A stylized border (35mm canister, minimalist black, or Helios white card) can be composited before the final buffer is flushed to disk via JPEG or 10-bit HEIF encoding.
          </p>
        </section>

        {/* Section 6: Video Export Pipeline */}
        <section id="video-export" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Video Export Pipeline</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            For continuous RAW video capture, the pipeline is highly parallelized for GPU execution. The process skips heavy creative finishing steps (like halation) in favor of yielding a robust, high-fidelity log-encoded signal ready for professional grading.
          </p>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6 overflow-hidden">
            <table className="w-full text-left text-sm text-white/60">
              <thead className="text-white/90 border-b border-white/[0.06]">
                <tr>
                  <th className="pb-3 font-semibold">Parameter</th>
                  <th className="pb-3 font-semibold">Capabilities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                <tr>
                  <td className="py-3">Log Curves</td>
                  <td className="py-3 text-white/80">Cineon Log, ARRI LogC3 (AWG3), Sony S-Log3 (S-Gamut3.Cine), ACEScct (AP1), Rec.709</td>
                </tr>
                <tr>
                  <td className="py-3">Supported Codecs</td>
                  <td className="py-3 text-white/80">Apple ProRes, DNxHR, H.265 (HEVC), H.264 (AVC)</td>
                </tr>
                <tr>
                  <td className="py-3">Color Depth</td>
                  <td className="py-3 text-white/80">10-bit YUV, 8-bit YUV</td>
                </tr>
                <tr>
                  <td className="py-3">Maximum Bitrate</td>
                  <td className="py-3 text-white/80">Up to 500 Mbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </article>
    </div>
  );
}
