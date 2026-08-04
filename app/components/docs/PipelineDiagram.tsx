export interface PipelineStage {
  number: number;
  title: string;
  description: string;
  steps: string[];
  color: string;
}

interface PipelineDiagramProps {
  stages: PipelineStage[];
}

export function PipelineDiagram({ stages }: PipelineDiagramProps) {
  return (
    <div className="my-8 space-y-0">
      {stages.map((stage, i) => (
        <div key={i}>
          {/* Stage card */}
          <div className="relative bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 md:p-6">
            {/* Stage badge */}
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-bold"
                style={{
                  backgroundColor: `${stage.color}15`,
                  color: stage.color,
                  border: `1px solid ${stage.color}30`,
                }}
              >
                {stage.number}
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-base font-semibold mb-1"
                  style={{ color: stage.color }}
                >
                  {stage.title}
                </h4>
                <p className="text-sm text-white/50 mb-3 leading-relaxed">
                  {stage.description}
                </p>
                <div className="space-y-1.5">
                  {stage.steps.map((step, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                        style={{ backgroundColor: `${stage.color}50` }}
                      />
                      <span className="text-xs text-white/40 font-mono leading-relaxed">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Connector arrow between stages */}
          {i < stages.length - 1 && (
            <div className="flex justify-center py-1">
              <div className="flex flex-col items-center">
                <div className="w-px h-4 bg-white/10" />
                <svg
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  className="text-white/15"
                >
                  <path d="M6 8L0 0h12z" fill="currentColor" />
                </svg>
                <div className="w-px h-2 bg-white/10" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
