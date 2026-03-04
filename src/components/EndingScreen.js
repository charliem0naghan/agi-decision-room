import React from 'react';
import MetricBars from './MetricBars';

export default function EndingScreen({ ending, metrics, role, choicesMade, onRestart }) {
  const isCatastrophic = ending.title === 'CATASTROPHIC INCIDENT' || ending.title === 'UNCONTROLLED TAKEOFF' || ending.title === 'RACE TO THE BOTTOM';

  return (
    <div className={`min-h-screen flex flex-col items-center px-4 py-16 animate-fade-in grid-bg relative ${isCatastrophic ? 'animate-alert-bg' : ''}`}>
      {/* Scanline overlay */}
      <div className="scanline-overlay" />

      {/* Classification header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-6 py-1.5 border-b"
        style={{ borderColor: isCatastrophic ? '#ff174430' : '#00c85330', backgroundColor: '#060d1aee' }}>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: isCatastrophic ? '#ff174440' : '#00c85340' }}>
          {isCatastrophic ? 'TOP SECRET // EMERGENCY CLASSIFICATION' : 'TOP SECRET // SCI // NOFORN'}
        </span>
      </div>

      {/* Ending Title */}
      <div className="text-center mb-10 mt-4 relative">
        {/* Large classified stamp behind title */}
        <div className="classified-stamp classified-stamp-ending">
          {isCatastrophic ? 'FAILED' : 'COMPLETE'}
        </div>

        <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-slate-600 mb-4 relative z-10">
          SIMULATION TERMINATED
        </div>

        <h1
          className={`text-5xl md:text-7xl font-black mb-4 tracking-tight relative z-10 ${isCatastrophic ? 'text-glow-red' : 'text-glow-green'}`}
          style={{ color: isCatastrophic ? '#ff1744' : '#00c853' }}
        >
          {ending.title}
        </h1>

        <p className="text-base text-slate-400 italic relative z-10 font-mono text-sm">
          {ending.subtitle}
        </p>

        <div className="w-48 h-px mx-auto mt-4" style={{
          background: `linear-gradient(90deg, transparent, ${isCatastrophic ? '#ff174440' : '#00c85340'}, transparent)`
        }} />
      </div>

      {/* Main Content */}
      <div className="max-w-3xl w-full space-y-5">
        {/* Final Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricBars metrics={metrics} />

          {/* Decision Summary */}
          <div className="p-5 border corner-brackets" style={{ backgroundColor: '#0a1020', borderColor: '#1a2d54' }}>
            <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-4">
              OPERATIVE DECISIONS
            </h3>
            <div className="space-y-3">
              {choicesMade.map((choice, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-6 h-6 flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0 border"
                    style={{ borderColor: role.color + '40', color: role.color }}
                  >
                    {i + 1}
                  </div>
                  <span className="text-sm text-slate-300">{choice}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t" style={{ borderColor: '#1a2d54' }}>
              <span className="font-mono text-[10px] text-slate-600">
                OPERATIVE: <span style={{ color: role.color }}>{role.name}</span>
              </span>
              <br />
              <span className="font-mono text-[9px] text-slate-700">
                ORG: {role.org}
              </span>
            </div>
          </div>
        </div>

        {/* After-Action Report */}
        <div className="p-8 border relative corner-brackets"
          style={{ backgroundColor: '#0a1020', borderColor: isCatastrophic ? '#ff174425' : '#00c85325' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6" style={{ backgroundColor: isCatastrophic ? '#ff1744' : '#00c853' }} />
            <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
              AFTER-ACTION REPORT
            </h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm">
            {ending.debrief}
          </p>
        </div>

        {/* Intelligence Assessment */}
        <div className="p-8 border relative corner-brackets"
          style={{ backgroundColor: '#060d1a', borderColor: '#1a2d54' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6" style={{ backgroundColor: '#ffd600' }} />
            <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
              INTELLIGENCE ASSESSMENT — REAL WORLD COMPARISON
            </h3>
          </div>
          <p className="text-slate-400 leading-relaxed text-sm italic">
            {ending.comparison}
          </p>
        </div>

        {/* Restart */}
        <div className="flex justify-center pt-4 pb-8">
          <button
            onClick={onRestart}
            className="px-8 py-3 font-mono font-bold text-sm tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer hover:brightness-125 border"
            style={{
              backgroundColor: 'transparent',
              borderColor: role.color + '60',
              color: role.color,
              textShadow: `0 0 8px ${role.color}30`,
            }}
          >
            REINITIALIZE SIMULATION ▸
          </button>
        </div>
      </div>

      {/* Classification footer */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center px-6 py-1.5 border-t"
        style={{ borderColor: isCatastrophic ? '#ff174420' : '#00c85320', backgroundColor: '#060d1aee' }}>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: isCatastrophic ? '#ff174430' : '#00c85330' }}>
          TOP SECRET // SCI // NOFORN
        </span>
      </div>
    </div>
  );
}
