import React from 'react';

export default function RaceVisualization({ usLead, roleId }) {
  const usProgress = Math.max(5, Math.min(95, 50 + (usLead - 50) * 0.6));
  const chinaProgress = Math.max(5, Math.min(95, 50 + (50 - usLead) * 0.6));
  const isChina = roleId === 'china';
  const gap = Math.abs(usLead - 50);
  const usLeading = usLead > 55;
  const chinaLeading = usLead < 45;

  return (
    <div className="p-4 border corner-brackets" style={{ backgroundColor: '#0a1020', borderColor: '#1a2d54' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
          SUPREMACY INDEX
        </h3>
        <div className="font-mono text-[8px] tracking-widest text-slate-700">
          STRATEGIC
        </div>
      </div>

      {/* US Track */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className={`font-mono text-[11px] font-bold tracking-wide ${isChina ? 'text-slate-500' : 'text-blue-400'}`}>
            🇺🇸 UNITED STATES
          </span>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums" style={{
            color: usLeading && !isChina ? '#3b82f6' : undefined,
            textShadow: usLeading && !isChina ? '0 0 8px rgba(59,130,246,0.4)' : 'none',
          }}>
            {usProgress.toFixed(0)}%
          </span>
        </div>
        <div className="w-full h-4 overflow-hidden relative" style={{ backgroundColor: '#0d1b30' }}>
          <div
            className="h-full metric-bar-fill"
            style={{
              width: `${usProgress}%`,
              backgroundColor: isChina ? '#475569' : '#3b82f6',
              boxShadow: usLeading && !isChina ? '0 0 12px rgba(59,130,246,0.4)' : 'none',
            }}
          />
          <div className="absolute inset-0 metric-bar-segments" />
        </div>
      </div>

      {/* VS Separator */}
      <div className="flex items-center gap-2 my-2">
        <div className="h-px flex-1" style={{ background: '#1a2d54' }} />
        <span className="font-mono text-[9px] tracking-widest text-slate-700">VS</span>
        <div className="h-px flex-1" style={{ background: '#1a2d54' }} />
      </div>

      {/* China Track */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <span className={`font-mono text-[11px] font-bold tracking-wide ${isChina ? 'text-red-400' : 'text-slate-500'}`}>
            🇨🇳 CHINA
          </span>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums" style={{
            color: chinaLeading && isChina ? '#dc2626' : undefined,
            textShadow: chinaLeading && isChina ? '0 0 8px rgba(220,38,38,0.4)' : 'none',
          }}>
            {chinaProgress.toFixed(0)}%
          </span>
        </div>
        <div className="w-full h-4 overflow-hidden relative" style={{ backgroundColor: '#0d1b30' }}>
          <div
            className="h-full metric-bar-fill"
            style={{
              width: `${chinaProgress}%`,
              backgroundColor: isChina ? '#dc2626' : '#475569',
              boxShadow: chinaLeading && isChina ? '0 0 12px rgba(220,38,38,0.4)' : 'none',
            }}
          />
          <div className="absolute inset-0 metric-bar-segments" />
        </div>
      </div>

      {/* Gap indicator */}
      <div className="mt-3 pt-2 text-center border-t" style={{ borderColor: '#1a2d54' }}>
        <span className="font-mono text-[10px] tracking-widest uppercase" style={{
          color: gap > 15 ? '#ff1744' : '#64748b',
        }}>
          {usLeading
            ? `ADVANTAGE: US +${gap} PTS`
            : chinaLeading
            ? `ADVANTAGE: CN +${gap} PTS`
            : 'PARITY — NO CLEAR ADVANTAGE'}
        </span>
      </div>
    </div>
  );
}
