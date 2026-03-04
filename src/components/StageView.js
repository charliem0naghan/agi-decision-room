import React, { useState } from 'react';
import NewsTicker from './NewsTicker';
import MetricBars from './MetricBars';
import RaceVisualization from './RaceVisualization';
import ConsequenceCard from './ConsequenceCard';

function getDefcon(safetyRisk) {
  if (safetyRisk >= 80) return { level: 1, label: 'DEFCON 1', color: '#ff1744', blink: true };
  if (safetyRisk >= 60) return { level: 2, label: 'DEFCON 2', color: '#ff6d00', blink: true };
  if (safetyRisk >= 40) return { level: 3, label: 'DEFCON 3', color: '#ffd600', blink: false };
  if (safetyRisk >= 20) return { level: 4, label: 'DEFCON 4', color: '#90caf9', blink: false };
  return { level: 5, label: 'DEFCON 5', color: '#00c853', blink: false };
}

export default function StageView({
  stage,
  role,
  metrics,
  previousMetrics,
  consequence,
  onDecision,
  onContinue,
  isLastStage,
  choicesMade,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [deciding, setDeciding] = useState(false);
  const defcon = getDefcon(metrics.safetyRisk);

  const handleDecision = (optionId) => {
    setSelectedOption(optionId);
    setDeciding(true);
    setTimeout(() => {
      onDecision(optionId);
      setDeciding(false);
      setSelectedOption(null);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col animate-stage-enter grid-bg relative">
      {/* Scanline overlay */}
      <div className="scanline-overlay" />

      {/* News Ticker */}
      <NewsTicker headlines={stage.headlines} roleColor={role.color} />

      {/* Header Bar */}
      <div className="px-6 py-2.5 flex items-center justify-between border-b relative" style={{ borderColor: '#1a2d54', backgroundColor: '#060d1a' }}>
        {/* Left accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: role.color }} />

        <div className="flex items-center gap-4 pl-3">
          <div className="w-2 h-2" style={{ backgroundColor: role.color, boxShadow: `0 0 6px ${role.color}` }} />
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-slate-400">
            {role.name}
          </span>
          <span className="font-mono text-[9px] tracking-widest text-slate-600">
            {role.org}
          </span>
        </div>
        <div className="flex items-center gap-4">
          {/* DEFCON indicator */}
          <div className={`defcon-indicator px-2 py-1 border ${defcon.blink ? 'animate-blink' : ''}`}
            style={{
              borderColor: defcon.color + '40',
              color: defcon.color,
              textShadow: `0 0 8px ${defcon.color}40`,
            }}>
            {defcon.label}
          </div>
          <span className="font-mono text-[10px] text-slate-600 tracking-widest uppercase">
            {stage.subtitle}
          </span>
          <span className="font-mono text-[10px] font-bold px-2 py-1 border" style={{ borderColor: role.color + '40', color: role.color }}>
            {stage.quarter}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Panel — Metrics */}
        <div className="w-full lg:w-80 flex-shrink-0 p-4 space-y-4 border-r" style={{ borderColor: '#1a2d54', backgroundColor: '#060d1a80' }}>
          <MetricBars metrics={metrics} previousMetrics={previousMetrics} />
          <RaceVisualization usLead={metrics.usLead} roleId={role.id} />

          {/* Decisions Log */}
          {choicesMade.length > 0 && (
            <div className="p-4 border corner-brackets" style={{ backgroundColor: '#0a1020', borderColor: '#1a2d54' }}>
              <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-3">
                DECISION LOG
              </h3>
              {choicesMade.map((choice, i) => (
                <div key={i} className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5" style={{ backgroundColor: role.color, boxShadow: `0 0 4px ${role.color}` }} />
                  <span className="font-mono text-[10px] text-slate-600">STG-{i + 1}:</span>
                  <span className="font-mono text-[10px] text-slate-400 font-medium">{choice}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel — Crisis & Decisions */}
        <div className="flex-1 p-6 lg:p-10 flex flex-col items-center justify-center">
          <div className="max-w-2xl w-full">
            {/* Crisis Card */}
            <div className="p-8 border mb-8 relative corner-brackets"
              style={{ backgroundColor: '#0a1020', borderColor: '#1a2d54' }}>
              {/* Classified watermark */}
              <div className="classified-stamp">CLASSIFIED</div>

              <div className="flex items-center gap-3 mb-4 relative z-10">
                <div className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1 border animate-blink"
                  style={{ borderColor: '#ff174440', color: '#ff1744', backgroundColor: '#ff174410' }}>
                  CRISIS EVENT
                </div>
                <span className="font-mono text-[10px] text-slate-600">{stage.quarter}</span>
              </div>
              <h2 className="text-3xl font-black text-white mb-4 tracking-tight relative z-10 text-glow-red">
                {stage.title}
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm relative z-10">
                {stage.description}
              </p>
            </div>

            {/* Decision Buttons */}
            {!consequence && (
              <div className="space-y-3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
                    YOUR DECISION
                  </div>
                  <div className="h-px flex-1" style={{ background: '#1a2d54' }} />
                  <div className="font-mono text-[8px] tracking-widest text-red-500/40 animate-blink">
                    AWAITING INPUT
                  </div>
                </div>
                {stage.options.map((option) => {
                  const isSelected = selectedOption === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleDecision(option.id)}
                      disabled={deciding}
                      className="w-full text-left p-5 border transition-all duration-300 cursor-pointer group disabled:opacity-50 relative overflow-hidden"
                      style={{
                        backgroundColor: isSelected ? role.color + '10' : '#0a1020',
                        borderColor: isSelected ? role.color + '60' : '#1a2d54',
                      }}
                    >
                      {/* Left accent bar */}
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-300"
                        style={{
                          backgroundColor: isSelected ? role.color : 'transparent',
                          boxShadow: isSelected ? `0 0 8px ${role.color}` : 'none',
                        }}
                      />

                      <div className="flex items-start gap-4">
                        <span className="text-2xl mt-0.5">{option.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-mono text-[9px] font-bold text-slate-600 tracking-widest">
                              OPT-{option.id}
                            </span>
                            <h3
                              className="font-bold text-lg transition-colors duration-300"
                              style={{ color: isSelected ? role.color : '#e2e8f0' }}
                            >
                              {option.label}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-400">{option.description}</p>
                        </div>
                        <div
                          className="w-7 h-7 border flex items-center justify-center flex-shrink-0 mt-1 transition-all duration-300"
                          style={{
                            borderColor: isSelected ? role.color : '#2a3a5c',
                            backgroundColor: isSelected ? role.color : 'transparent',
                            boxShadow: isSelected ? `0 0 8px ${role.color}60` : 'none',
                          }}
                        >
                          {isSelected && (
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                              <path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Classification footer */}
      <div className="flex items-center justify-center px-6 py-1 border-t"
        style={{ borderColor: '#ff174415', backgroundColor: '#060d1a' }}>
        <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-red-500/25">
          TOP SECRET // SCI // NOFORN
        </span>
      </div>

      {/* Consequence Overlay */}
      {consequence && (
        <ConsequenceCard
          consequence={consequence}
          onContinue={onContinue}
          isLastStage={isLastStage}
          roleColor={role.color}
        />
      )}
    </div>
  );
}
