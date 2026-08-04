'use client';

import { Breadcrumbs, DocsSidebar, MathBlock, ColorMatrix } from '@/app/components/docs';

const SIDEBAR_SECTIONS = [
  { id: 'parametric-engine', label: 'The Parametric Film Engine', level: 1 },
  { id: 'parametric-stocks', label: 'Built-in Film Stocks', level: 1 },
  { id: 'crosstalk-matrices', label: 'Inter-Layer Crosstalk Matrices', level: 1 },
  { id: 'lut-stocks', label: '3D LUT Film Stocks', level: 1 },
  { id: 'grain-model', label: '35mm Film Grain Model', level: 1 },
  { id: 'halation-model', label: 'Cinematic Halation Model', level: 1 },
];

export default function FilmEmulationDocs() {
  return (
    <div className="flex gap-8 pb-32">
      <DocsSidebar sections={SIDEBAR_SECTIONS} />
      
      <article className="flex-1 min-w-0 max-w-4xl">
        <Breadcrumbs crumbs={[
          { label: 'Docs', href: '/docs' },
          { label: 'Film Emulation Engine' },
        ]} />
        
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">Film Emulation Engine</h1>
          <p className="text-lg text-white/60">
            A deep dive into the color science, parametric modeling, and physical simulations driving the HeliosCam film engine.
          </p>
        </div>

        {/* SECTION 1 */}
        <section id="parametric-engine" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">The Parametric Film Engine</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Unlike basic filter apps that rely solely on baked 3D LUTs, HeliosCam's primary film engine is <strong>fully parametric</strong>. Each film stock is essentially a mathematical parameter set injected into a unified processing pipeline. This means the emulation is resolution-independent, infinitely adjustable, and mathematically composable without the banding artifacts often introduced by low-resolution LUTs.
          </p>
          
          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-white/90 mb-3">Parametric Stock Model</h3>
            <MathBlock tex="\mathcal{P} = \{EV, S_{\text{global}}, W, C_{\text{chrome}}, \mathbf{M}_{\text{crosstalk}}, f_R(x), f_G(x), f_B(x), H_v(h), H_s(h)\}" />
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden mb-6">
            <table className="w-full text-left text-sm text-white/70">
              <thead className="bg-white/[0.02]">
                <tr>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Parameter</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">EV</td>
                  <td className="p-4">Exposure compensation (stops) applied before the tone curve.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">S_global</td>
                  <td className="p-4">Global saturation multiplier.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">W</td>
                  <td className="p-4">White point anchor for the Hable tone mapping operator.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">C_chrome</td>
                  <td className="p-4">Color-Chrome intensity, replicating Fujifilm's deep color effect which deepens highly saturated colors.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">M_crosstalk</td>
                  <td className="p-4">A 3×3 inter-layer dye coupling matrix governing color contamination between emulsion layers.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">f_R, f_G, f_B</td>
                  <td className="p-4">Per-channel density and contrast curves (S-curves) defining the film's tone response.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">H_v(h)</td>
                  <td className="p-4">Hue-vs-Hue remapping curve (36-bin interpolation) driving the specific color signature.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#FF9500]">H_s(h)</td>
                  <td className="p-4">Hue-vs-Saturation remapping curve, defining how specific hues are selectively saturated or muted.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 2 */}
        <section id="parametric-stocks" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Built-in Film Stocks — Parametric</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            HeliosCam bundles 11 highly accurate parametric film simulations modeled against popular color science profiles.
          </p>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-sm text-white/70 min-w-[700px]">
              <thead className="bg-white/[0.02]">
                <tr>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Stock Name</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Sat (S)</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Chrome (C)</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">White Point</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Character</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">1. PROVIA / Standard</td>
                  <td className="p-4 font-mono">1.10</td>
                  <td className="p-4 font-mono">0.15</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Balanced all-rounder, mild S-curve (0.04)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">2. Velvia / Vivid</td>
                  <td className="p-4 font-mono">1.30</td>
                  <td className="p-4 font-mono">0.30</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">High contrast/saturation, royal blue→magenta shift</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">3. ASTIA / Soft</td>
                  <td className="p-4 font-mono">1.12</td>
                  <td className="p-4 font-mono">0.15</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Gentle portrait, soft S-curve</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">4. CLASSIC CHROME</td>
                  <td className="p-4 font-mono">0.90</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Muted color, high shadow contrast, yellow/cyan suppression</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">5. REALA ACE</td>
                  <td className="p-4 font-mono">1.06</td>
                  <td className="p-4 font-mono">0.12</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">True-to-life high fidelity</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">6. PRO Neg. Hi</td>
                  <td className="p-4 font-mono">1.04</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Crisp portrait contrast</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">7. PRO Neg. Std</td>
                  <td className="p-4 font-mono">0.94</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Flat studio contrast, linear curve</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">8. CLASSIC Neg.</td>
                  <td className="p-4 font-mono">1.05</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Hard print contrast, cyan shadows, unique green response</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">9. NOSTALGIC Neg.</td>
                  <td className="p-4 font-mono">1.00</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4">Standard</td>
                  <td className="p-4 text-white/50">Amber shadow tint, soft highlight shoulder</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white">10. ETERNA / Cinema</td>
                  <td className="p-4 font-mono">0.78</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4 font-mono">5.2</td>
                  <td className="p-4 text-white/50">Flat cinema gamma, beautifully muted</td>
                </tr>
                <tr>
                  <td className="p-4 text-white">11. ETERNA BLEACH BYPASS</td>
                  <td className="p-4 font-mono">0.60</td>
                  <td className="p-4 font-mono">0.00</td>
                  <td className="p-4 font-mono">5.2</td>
                  <td className="p-4 text-white/50">Severe desaturation, high contrast</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 3 */}
        <section id="crosstalk-matrices" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Inter-Layer Crosstalk Matrices</h2>
          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mb-6">
            <h3 className="text-sm font-semibold text-[#FF9500] mb-1">The Physics of Dye Coupling</h3>
            <p className="text-sm text-[#FF9500]/80 leading-relaxed">
              In real photochemical film, light passes through 3 dye emulsion layers (cyan, magenta, and yellow). Because these layers sit directly on top of each other, chemical reactions in one layer partially affect the development of adjacent layers. This is known as <strong>inter-image effect</strong> or crosstalk. HeliosCam explicitly models this via 3×3 mixing matrices.
            </p>
          </div>

          <p className="text-sm text-white/60 leading-relaxed mb-6">
            The diagonal values of the matrix represent self-contribution (e.g., Red remaining Red). Off-diagonal values dictate the cross-contamination. Notice how vividly saturated stocks like Velvia have stronger off-diagonal mixing (more inter-layer coupling) compared to flatter stocks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <ColorMatrix
              title="PROVIA / Standard"
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[1.1049, -0.2321, 0.1273, -0.0163, 0.9885, 0.0277, -0.0376, -0.1008, 1.1384]}
              description="A balanced crosstalk profile with slight primary separation."
            />
            <ColorMatrix
              title="Velvia / Vivid"
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[1.0701, -0.2583, 0.1882, -0.0108, 1.0078, 0.0029, -0.0309, -0.1112, 1.1421]}
              description="High off-diagonal values resulting in vivid cross-layer coupling."
            />
            <ColorMatrix
              title="CLASSIC CHROME"
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[1.1036, -0.1381, 0.0345, 0.0501, 0.8977, 0.0523, 0.0270, -0.0200, 0.9930]}
              description="Strong blue suppression and nuanced cyan blending."
            />
            <ColorMatrix
              title="CLASSIC Neg."
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[1.0121, -0.2205, 0.2084, 0.0217, 0.8017, 0.1766, -0.0209, 0.1459, 0.8750]}
              description="Aggressive matrix yielding cyan-tinted shadows and distinct greens."
            />
            <ColorMatrix
              title="ETERNA / Cinema"
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[1.0413, -0.1163, 0.0750, -0.0088, 0.9618, 0.0470, -0.0774, 0.0270, 1.0504]}
              description="Subtle cross-contamination for soft, painterly cinematic tones."
            />
            <ColorMatrix
              title="ETERNA BLEACH BYPASS"
              rowLabels={['R out', 'G out', 'B out']}
              colLabels={['R in', 'G in', 'B in']}
              values={[0.7436, 0.1848, 0.0716, 0.0423, 0.9174, 0.0403, 0.0397, 0.3102, 0.6501]}
              description="Heavily compromised layer separation, simulating skipped silver removal."
            />
          </div>
        </section>

        {/* SECTION 4 */}
        <section id="lut-stocks" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">3D LUT Film Stocks</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            For specialized cinematic profiles that fall outside parametric limits, HeliosCam supports full 3D LUT (Look-Up Table) processing using tetrahedral 33×33×33 cube interpolation.
          </p>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-white/90 mb-3">Bundled Legacy & Motion Picture Stocks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 text-sm text-white/70">
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">01.</span> Kodak Vision3 500T (30mm)</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">02.</span> Kodak Vision3 250D (35mm)</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">03.</span> Kodak Vision3 250D</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">04.</span> 16mm Printfilm</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">05.</span> 16mm Cineon</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">06.</span> Fuji Pro 400H</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">07.</span> Kodak Ektachrome</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">08.</span> Kodak Portra 400</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">09.</span> Fuji Superia 200</div>
              <div className="flex items-center gap-2"><span className="text-[#FF9500] font-mono">10.</span> Fuji Velvia 100</div>
            </div>
          </div>

          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4">
            <p className="text-sm text-[#FF9500]/80">
              <strong>Custom LUT Import:</strong> HeliosCam fully supports loading standard <code>.cube</code> format files (from 17³ up to 65³ dimensions) directly into the app for user-created looks.
            </p>
          </div>
        </section>

        {/* SECTION 5 */}
        <section id="grain-model" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">35mm Film Grain Model</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Digital sensor noise is generally Gaussian, uniform, and scales at the pixel level. True film grain is formed by irregular clumps of microscopic silver halide crystals suspended in gelatin. HeliosCam implements a physically based grain synthesis pipeline that differs from digital noise in three crucial ways.
          </p>

          <ol className="list-decimal pl-5 space-y-3 text-sm text-white/70 mb-8">
            <li><strong>Scale and Size:</strong> Clumps span several pixels and scale naturally with image resolution, rather than clinging to a single pixel width. We model this as roughly 1000 clumps per image height.</li>
            <li><strong>Midtone-Peaked Response:</strong> Because grain represents density, pure blacks (no exposure) and pure whites (maximum density) possess practically no visible grain structure. Grain visibility mathematically peaks in the midtones.</li>
            <li><strong>Non-Clipping Blend:</strong> Adding or multiplying noise into bright/dark areas causes hard clipping. We use a Pegtop soft-light blend that organically wraps the texture around the underlying color.</li>
          </ol>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-white/90 mb-3">Grain Luminance Envelope</h3>
            <p className="text-sm text-white/50 mb-4">Calculates the intensity of grain depending on the underlying luminance <MathBlock tex="L" inline /> and the peak midtone anchor <MathBlock tex="P" inline />.</p>
            <MathBlock tex="E(L) = \begin{cases} s(2-s) \text{ where } s = \frac{L}{P} & \text{if } L < P \\ s(2-s) \text{ where } s = \frac{1-L}{1-P} & \text{if } L \ge P \end{cases}" />
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-white/90 mb-3">Pegtop Soft-Light Blend</h3>
            <p className="text-sm text-white/50 mb-4">Combines the scaled noise (<MathBlock tex="C_s" inline />) with the base image (<MathBlock tex="B" inline />) without causing harsh clipping at 0 or 255.</p>
            <MathBlock tex="\text{out} = (1 - 2C_s) \times B^2 + 2C_s \times B" />
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden mb-6">
            <table className="w-full text-left text-sm text-white/70">
              <thead className="bg-white/[0.02]">
                <tr>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Engine Parameter</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Value</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">GRAIN_MAX</td>
                  <td className="p-4 font-mono text-white">0.85</td>
                  <td className="p-4">Maximum intensity scalar of the grain pattern.</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-mono text-[#FF9500]">GRAIN_FINE</td>
                  <td className="p-4 font-mono text-white">0.30</td>
                  <td className="p-4">Fraction of high-frequency sharp texture mixed into the softer clumps.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#FF9500]">GRAIN_CLUMPS_PER_HEIGHT</td>
                  <td className="p-4 font-mono text-white">1000</td>
                  <td className="p-4">Scale invariant defining how physical clumping appears irrespective of sensor output size.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6 */}
        <section id="halation-model" className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-white">Cinematic Halation Model</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            In physical film cameras, when extremely bright light hits the emulsion, some photons penetrate completely through all dye layers, bounce off the backing layer of the film strip, and re-expose the film from the bottom up. Because the bottom layer is the red-sensitive emulsion, this back-scattered light produces a distinctive, glowing red/orange halo around harsh highlights.
          </p>

          <div className="bg-[#FF9500]/[0.04] border border-[#FF9500]/20 rounded-xl p-4 mb-8">
            <p className="text-sm text-[#FF9500]/80">
              HeliosCam explicitly separates this phenomena into <strong>two distinct optical scatter effects</strong> that run in parallel. Both are driven by independent user controls for Bloom (veiling glare strength) and Halation (red rim toggle/strength).
            </p>
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden mb-6">
            <table className="w-full text-left text-sm text-white/70">
              <thead className="bg-white/[0.02]">
                <tr>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Attribute</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Bloom (Veiling Glare)</th>
                  <th className="p-4 border-b border-white/10 font-semibold text-white">Halation (Red Rim)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-semibold text-white/90">Tint</td>
                  <td className="p-4">Neutral white</td>
                  <td className="p-4 font-mono text-red-400">[1.0, 0.45, 0.20] (Red-Orange)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-semibold text-white/90">Luma Threshold</td>
                  <td className="p-4 font-mono text-[#FF9500]">0.62</td>
                  <td className="p-4 font-mono text-[#FF9500]">0.72</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-semibold text-white/90">Spread / Radius</td>
                  <td className="p-4">Wide (radiusDiv = 11)</td>
                  <td className="p-4">Tight (radiusDiv = 25)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 font-semibold text-white/90">Blend Mode</td>
                  <td className="p-4">SCREEN</td>
                  <td className="p-4">ADDITIVE</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white/90">Visual Effect</td>
                  <td className="p-4 text-white/50">Lifts/bleaches shadows near lights, creates a dreamlike glowing atmosphere.</td>
                  <td className="p-4 text-white/50">Produces a tight, concentrated red rim directly on the edge of clipping highlights.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-white/90 mb-3">Screen Blend Equation (Bloom)</h3>
            <p className="text-sm text-white/50 mb-4">The screen mode lifts shadows towards white without pushing existing bright areas past the clipping point.</p>
            <MathBlock tex="\text{out} = \text{base} + \text{glow} \times (255 - \text{base})" />
          </div>

        </section>

      </article>
    </div>
  );
}
