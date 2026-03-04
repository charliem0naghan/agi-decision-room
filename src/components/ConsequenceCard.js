import React from 'react';

function DeltaDisplay({ label, emoji, delta }) {
  if (delta === 0) return null;
  const isPositive = delta > 0;

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] font-bold border"
      style={{
        backgroundColor: isPositive ? '#00c85308' : '#ff174408',
        borderColor: isPositive ? '#00c85330' : '#ff174430',
        color: isPositive ? '#00c853' : '#ff1744',
        textShadow: `0 0 6px ${isPositive ? 'rgba(0,200,83,0.3)' : 'rgba(255,23,68,0.3)'}`,
      }}
    >
      {emoji} {label} {isPositive ? '+' : ''}{delta}
    </span>
  );
}

export default function ConsequenceCard({ consequence, onContinue, isLastStage, roleColor }) {
  const hasNegative = consequence.deltas.safetyRisk > 0 || consequence.deltas.publicTrust < 0;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4" style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}>
      <div
        className={`max-w-2xl w-full border p-8 animate-slide-in relative corner-brackets ${hasNegative ? 'animate-danger-border' : ''}`}
        style={{ backgroundColor: '#0a1020', borderColor: hasNegative ? '#ff174440' : '#1a2d54' }}
      >
        {/* Classified watermark */}
        <div className="classified-stamp">CLASSIFIED</div>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-1 h-8" style={{ backgroundColor: roleColor, boxShadow: `0 0 8px ${roleColor}40` }} />
          <div>
            <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
              CONSEQUENCE REPORT
            </h3>
            <div className="font-mono text-[9px] text-red-500/40 mt-0.5 tracking-widest">
              CLASSIFIED — IMMEDIATE REVIEW
            </div>
          </div>
        </div>

        {/* Narrative */}
        <p className="text-slate-300 leading-relaxed mb-6 text-sm relative z-10">
          {consequence.narrative}
        </p>

        {/* Metric Deltas */}
        <div className="flex flex-wrap gap-2 mb-6 relative z-10">
          <DeltaDisplay label="US LEAD" emoji="🇺🇸" delta={consequence.deltas.usLead} />
          <DeltaDisplay label="SAFETY" emoji="⚠️" delta={consequence.deltas.safetyRisk} />
          <DeltaDisplay label="TRUST" emoji="🌍" delta={consequence.deltas.publicTrust} />
          <DeltaDisplay label="AGI" emoji="🏁" delta={consequence.deltas.agiProgress} />
        </div>

        {/* Intel Teaser */}
        {consequence.intel && (
          <div className="p-4 mb-6 border relative z-10"
            style={{ backgroundColor: '#060d1a', borderColor: roleColor + '25' }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 animate-blink-fast" style={{ backgroundColor: roleColor, boxShadow: `0 0 6px ${roleColor}` }} />
              <span className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase" style={{ color: roleColor }}>
                NEW INTEL — NEXT QUARTER
              </span>
            </div>
            <p className="text-sm text-slate-400 italic pl-3.5">
              {consequence.intel}
            </p>
          </div>
        )}

        {/* Continue Button */}
        <button
          onClick={onContinue}
          className="w-full py-3 font-mono font-bold text-sm tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer hover:brightness-125 relative z-10 border"
          style={{
            backgroundColor: roleColor + '15',
            borderColor: roleColor + '60',
            color: '#fff',
            textShadow: `0 0 8px ${roleColor}40`,
          }}
        >
          {isLastStage ? 'VIEW FINAL ASSESSMENT ▸' : 'PROCEED TO NEXT STAGE ▸'}
        </button>
      </div>
    </div>
  );
}
