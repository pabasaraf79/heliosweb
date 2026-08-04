'use client';

import { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Transfer-function implementations (mirrors LogCurveManager.kt)    */
/* ------------------------------------------------------------------ */

function heliosLog(x: number): number {
  const cut = 0.010591;
  if (x > cut) {
    return 0.24719 * Math.log10(5.555556 * x + 0.052272) + 0.385537;
  }
  return 5.367655 * x + 0.092809;
}

function slog3(x: number): number {
  if (x >= 0.01125) {
    return 0.432699 * Math.log10(x + 0.037584) + 0.616596;
  }
  return (x * ((171.2102946929 - 95) / 0.01125) + 95) / 1023;
}

function cineon(x: number): number {
  const offset = 0.0107977;
  const v = Math.max(x * (1 - offset) + offset, 1e-6);
  return Math.min(1, Math.max(0, (685 + Math.log10(v) / 0.00333333) / 1023));
}

function acesCct(x: number): number {
  if (x <= 0.0078125) {
    return 10.5402377416545 * x + 0.0729055341958355;
  }
  return Math.min(1, Math.max(0, (Math.log2(x) + 9.72) / 17.52));
}

function redLogFilm(x: number): number {
  if (x > 0.01) {
    return 0.2471896 * Math.log10(500 * x + 1) + 0.391007;
  }
  return 9.72 * x + 0.08692876;
}

function bmdFilmGen5(x: number): number {
  if (x > 0.005) {
    return 0.09246575342 * Math.log10(224 * x + 0.0045) + 0.5300133393;
  }
  return 88.7 * x + 0.1;
}

function clog2(x: number): number {
  if (x >= 0) {
    return 0.398764556189 * Math.log10(87.09937546468 * x + 1) + 0.092864125122;
  }
  return -0.398764556189 * Math.log10(-87.09937546468 * x + 1) + 0.092864125122;
}

function logc4(x: number): number {
  const a = (Math.pow(2, 18) - 16) / 117.45;
  const b = (16 - 64) / 117.45;
  const t = (Math.pow(2, 7) - b) / a;
  const s = (7 * Math.LN2 * Math.pow(2, 7)) / (a * Math.log(10));
  if (x >= t) {
    return (Math.log2(a * x + b) + 14) / 14;
  }
  return (x - t) / s;
}

/* ------------------------------------------------------------------ */

const CURVES: Record<string, { fn: (x: number) => number; color: string; label: string }> = {
  heliosLog: { fn: heliosLog, color: '#FF9500', label: 'Helios Log / LogC3' },
  slog3:     { fn: slog3,     color: '#00BFFF', label: 'Sony S-Log3' },
  acesCct:   { fn: acesCct,   color: '#FF4081', label: 'ACEScct' },
  cineon:    { fn: cineon,    color: '#69F0AE', label: 'Kodak Cineon' },
  redLog:    { fn: redLogFilm, color: '#FF1744', label: 'RED REDLogFilm' },
  bmdFilm:   { fn: bmdFilmGen5, color: '#7C4DFF', label: 'BMD Film Gen5' },
  clog2:     { fn: clog2,     color: '#FFAB00', label: 'Canon C-Log2' },
  logc4:     { fn: logc4,     color: '#18FFFF', label: 'ARRI LogC4' },
};

const SAMPLE_COUNT = 256;

interface LogCurveChartProps {
  /** Which curves to show by default. If omitted, shows Helios Log only. */
  defaultCurves?: string[];
  /** Chart height in pixels */
  height?: number;
}

export function LogCurveChart({
  defaultCurves = ['heliosLog'],
  height = 400,
}: LogCurveChartProps) {
  const [visible, setVisible] = useState<Set<string>>(new Set(defaultCurves));

  const data = useMemo(() => {
    const points = [];
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const x = i / SAMPLE_COUNT;
      const point: Record<string, number> = { input: parseFloat(x.toFixed(4)) };
      for (const [key, curve] of Object.entries(CURVES)) {
        const val = curve.fn(x);
        point[key] = parseFloat(Math.min(1, Math.max(0, val)).toFixed(5));
      }
      points.push(point);
    }
    return points;
  }, []);

  const toggleCurve = (key: string) => {
    setVisible((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        if (next.size > 1) next.delete(key); // keep at least one
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <div className="my-8">
      {/* Legend / toggle buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(CURVES).map(([key, curve]) => {
          const active = visible.has(key);
          return (
            <button
              key={key}
              onClick={() => toggleCurve(key)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono
                border transition-all duration-200
                ${active
                  ? 'border-white/20 bg-white/[0.06]'
                  : 'border-white/[0.06] bg-transparent opacity-40 hover:opacity-70'
                }
              `}
            >
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: curve.color }}
              />
              {curve.label}
            </button>
          );
        })}
      </div>

      {/* Chart */}
      <div className="bg-[#0A0A0A] border border-white/[0.06] rounded-xl p-4 md:p-6">
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 10, right: 20, bottom: 30, left: 20 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <XAxis
              dataKey="input"
              type="number"
              domain={[0, 1]}
              ticks={[0, 0.18, 0.25, 0.5, 0.75, 1]}
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'monospace' }}
              label={{
                value: 'Scene Linear Input',
                position: 'bottom',
                fill: 'rgba(255,255,255,0.3)',
                fontSize: 11,
                fontFamily: 'monospace',
                offset: 10,
              }}
            />
            <YAxis
              domain={[0, 1]}
              ticks={[0, 0.25, 0.5, 0.75, 1]}
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'monospace' }}
              label={{
                value: 'Encoded Output',
                angle: -90,
                position: 'insideLeft',
                fill: 'rgba(255,255,255,0.3)',
                fontSize: 11,
                fontFamily: 'monospace',
                offset: 0,
              }}
            />
            {/* Reference: linear 1:1 diagonal */}
            <Line
              dataKey="input"
              name="Linear (1:1)"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="6 4"
              dot={false}
              strokeWidth={1}
              isAnimationActive={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1A1A1A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px',
                fontFamily: 'monospace',
                color: '#fff',
              }}
              formatter={(value: any, name: any) => {
                const curve = Object.values(CURVES).find((c) => c.label === name);
                return [Number(value).toFixed(4), curve?.label ?? name];
              }}
              labelFormatter={(label: any) => `Input: ${Number(label).toFixed(4)}`}
            />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="plainline"
              wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
            />
            {Object.entries(CURVES).map(([key, curve]) =>
              visible.has(key) ? (
                <Line
                  key={key}
                  dataKey={key}
                  name={curve.label}
                  stroke={curve.color}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={true}
                  animationDuration={500}
                />
              ) : null
            )}
          </LineChart>
        </ResponsiveContainer>

        {/* 18% gray marker annotation */}
        <p className="text-[10px] text-white/25 font-mono mt-2 text-center">
          18% middle gray (0.18 linear) is a key reference — notice how log curves lift shadows while compressing highlights
        </p>
      </div>
    </div>
  );
}
