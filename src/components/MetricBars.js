import React from 'react';

function getBarColor(value, inverted = false) {
  const effective = inverted ? 100 - value : value;
  if (effective >= 60) return '#00c853';
  if (effective >= 35) return '#ffd600';
  return '#ff1744';
}

function getStatusLabel(value, inverted = false) {
  const effective = inverted ? 100 - value : value;
  if (effective >= 60) return { text: 'NOMINAL', color: '#00c853' };
  if (effective >= 35) return { text: 'CAUTION', color: '#ffd600' };
  return { text: 'CRITICAL', color: '#ff1744' };
}

function MetricBar({ label, emoji, value, inverted = false, highlight = false }) {
  const color = getBarColor(value, inverted);
  const status = getStatusLabel(value, inverted);
  const clamped = Math.max(0, Math.min(100, value));
  const isDanger = clamped >= 75 && inverted === false ? false : inverted && clamped >= 75;
  const isMetricDanger = (inverted && clamped >= 75) || (!inverted && clamped <= 25);

  return (
    <div className={`mb-3 ${highlight ? 'animate-pulse-glow p-2' : 'p-2'} ${isMetricDanger ? 'animate-alert-bg' : ''}`}>
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm">{emoji}</span>
          <span className="font-mono text-[11px] font-bold tracking-wide text-slate-300 uppercase">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] tracking-widest" style={{ color: status.color + '80' }}>
            {status.text}
          </span>
          <span className="font-mono text-sm font-bold tabular-nums" style={{ color, textShadow: `0 0 8px ${color}40` }}>
            {clamped}
          </span>
        </div>
      </div>
      <div className="w-full h-3 overflow-hidden relative" style={{ backgroundColor: '#0d1b30' }}>
        {/* Fill bar */}
        <div
          className="h-full metric-bar-fill relative"
          style={{
            width: `${clamped}%`,
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}40`,
          }}
        />
        {/* Segmented overlay */}
        <div className="absolute inset-0 metric-bar-segments" />
        {/* Threshold markers */}
        <div className="threshold-marker" style={{ left: '50%' }} />
        <div className="threshold-marker" style={{ left: '75%' }} />
      </div>
    </div>
  );
}

export default function MetricBars({ metrics, previousMetrics }) {
  const changed = (key) =>
    previousMetrics && metrics[key] !== previousMetrics[key];

  return (
    <div className="p-4 border corner-brackets" style={{ backgroundColor: '#0a1020', borderColor: '#1a2d54' }}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
          GLOBAL STATUS
        </h3>
        <div className="font-mono text-[8px] tracking-widest text-slate-700">
          LIVE FEED
        </div>
      </div>
      <MetricBar
        label="US AI LEAD"
        emoji="🇺🇸"
        value={metrics.usLead}
        highlight={changed('usLead')}
      />
      <MetricBar
        label="SAFETY RISK"
        emoji="⚠️"
        value={metrics.safetyRisk}
        inverted={true}
        highlight={changed('safetyRisk')}
      />
      <MetricBar
        label="PUBLIC TRUST"
        emoji="🌍"
        value={metrics.publicTrust}
        highlight={changed('publicTrust')}
      />
      <MetricBar
        label="AGI PROGRESS"
        emoji="🏁"
        value={metrics.agiProgress}
        highlight={changed('agiProgress')}
      />
    </div>
  );
}
