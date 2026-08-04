interface MatrixCell {
  value: number;
}

interface ColorMatrixProps {
  /** 3x3 matrix values in row-major order (9 values) */
  values: number[];
  /** Title/label for the matrix */
  title: string;
  /** Row labels */
  rowLabels?: string[];
  /** Column labels */
  colLabels?: string[];
  /** Additional description */
  description?: string;
}

export function ColorMatrix({
  values,
  title,
  rowLabels = ['R_out', 'G_out', 'B_out'],
  colLabels = ['R_in', 'G_in', 'B_in'],
  description,
}: ColorMatrixProps) {
  // Color intensity based on value — green for positive, red for negative
  const getCellStyle = (val: number) => {
    const abs = Math.min(Math.abs(val), 2);
    const intensity = abs / 2;
    if (val > 0.001) {
      return {
        backgroundColor: `rgba(0, 200, 100, ${intensity * 0.15})`,
        borderColor: `rgba(0, 200, 100, ${intensity * 0.3})`,
      };
    } else if (val < -0.001) {
      return {
        backgroundColor: `rgba(255, 60, 60, ${intensity * 0.15})`,
        borderColor: `rgba(255, 60, 60, ${intensity * 0.3})`,
      };
    }
    return {
      backgroundColor: 'rgba(255,255,255,0.02)',
      borderColor: 'rgba(255,255,255,0.06)',
    };
  };

  return (
    <div className="my-6">
      <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 md:p-6 overflow-x-auto">
        <div className="flex items-center gap-3 mb-4">
          <h4 className="text-sm font-mono text-white/80 font-medium">{title}</h4>
          <span className="text-[10px] font-mono text-white/25 bg-white/[0.04] px-2 py-0.5 rounded">
            3×3
          </span>
        </div>

        <div className="inline-block">
          {/* Column labels */}
          <div className="flex ml-16">
            {colLabels.map((label, i) => (
              <div
                key={i}
                className="w-24 text-center text-[10px] font-mono text-[#FF9500]/60 pb-2"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Matrix bracket + values */}
          <div className="flex items-center">
            {/* Left bracket */}
            <div className="text-white/20 text-4xl font-thin mr-1 select-none">[</div>

            <div className="flex flex-col gap-1.5">
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-1.5">
                  {/* Row label */}
                  <div className="w-12 text-right text-[10px] font-mono text-[#FF9500]/60 pr-2">
                    {rowLabels[row]}
                  </div>
                  {/* Values */}
                  {[0, 1, 2].map((col) => {
                    const val = values[row * 3 + col];
                    const style = getCellStyle(val);
                    return (
                      <div
                        key={col}
                        className="w-24 h-9 flex items-center justify-center rounded-md border text-xs font-mono"
                        style={style}
                      >
                        <span className={val < 0 ? 'text-red-400/80' : 'text-white/70'}>
                          {val >= 0 ? '\u00A0' : ''}{val.toFixed(6)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Right bracket */}
            <div className="text-white/20 text-4xl font-thin ml-1 select-none">]</div>
          </div>
        </div>

        {description && (
          <p className="text-[11px] text-white/30 font-mono mt-4 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}
