import React from 'react';

export default function NewsTicker({ headlines, roleColor }) {
  const doubled = [...headlines, ...headlines];

  return (
    <div className="w-full overflow-hidden border-b relative" style={{ borderColor: '#ff174425', backgroundColor: '#060d1a' }}>
      {/* Static interference lines */}
      <div className="static-line" style={{ top: '30%' }} />
      <div className="static-line" style={{ top: '70%' }} />

      <div className="flex items-center">
        <div className="flex-shrink-0 px-3 py-2 font-mono text-[10px] font-bold tracking-[0.15em] uppercase animate-blink-fast flex items-center gap-1.5"
          style={{ backgroundColor: '#ff1744', color: '#fff' }}>
          <span>⚠</span>
          <span>ALERT</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="animate-ticker flex whitespace-nowrap py-2">
            {doubled.map((headline, i) => (
              <span key={i} className="mx-8 font-mono text-xs text-slate-400 font-medium">
                {headline}
                <span className="mx-8 text-red-900">▌</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
