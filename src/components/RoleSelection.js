import React, { useState } from 'react';

const roleOrder = ['altman', 'amodei', 'president', 'china'];

export default function RoleSelection({ roles, onSelect }) {
  const [hoveredRole, setHoveredRole] = useState(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 animate-fade-in grid-bg relative">
      {/* Scanline overlay */}
      <div className="scanline-overlay" />

      {/* Classification header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-2 border-b"
        style={{ borderColor: '#ff174430', backgroundColor: '#060d1aee' }}>
        <span className="font-mono text-[10px] tracking-widest text-red-500/60 animate-blink">
          ● LIVE
        </span>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-red-500/40">
          TOP SECRET // SCI // NOFORN // ORCON
        </span>
        <span className="font-mono text-[10px] tracking-widest text-slate-600">
          SEC-LEVEL: COSMIC
        </span>
      </div>

      {/* Title */}
      <div className="text-center mb-12 mt-8">
        <div className="inline-block border border-red-500/20 px-4 py-1.5 mb-6 corner-brackets">
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-400/70">
            CLASSIFIED // EYES ONLY // RESTRICTED ACCESS
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight text-glow-red">
          THE AGI DECISION ROOM
        </h1>
        <div className="w-32 h-px mx-auto mb-4" style={{ background: 'linear-gradient(90deg, transparent, #ff174460, transparent)' }} />
        <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Seven stages. Seven crises. The decisions you make will shape whether artificial general
          intelligence emerges safely — or not at all.
        </p>
        <div className="mt-4 font-mono text-[10px] text-slate-600 tracking-[0.3em] uppercase">
          SIMULATION PERIOD: 2026 — 2028 // GEOPOLITICAL WARGAME
        </div>
      </div>

      {/* Select Role Label */}
      <div className="flex items-center gap-4 mb-6 w-full max-w-4xl">
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #2a3a5c)' }} />
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-500">
          SELECT OPERATIVE ROLE
        </span>
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #2a3a5c, transparent)' }} />
      </div>

      {/* Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl w-full">
        {roleOrder.map((roleId) => {
          const role = roles[roleId];
          const isHovered = hoveredRole === roleId;

          return (
            <button
              key={roleId}
              onClick={() => onSelect(roleId)}
              onMouseEnter={() => setHoveredRole(roleId)}
              onMouseLeave={() => setHoveredRole(null)}
              className="text-left p-5 border transition-all duration-300 cursor-pointer group relative corner-brackets-role"
              style={{
                '--role-color': role.color + '80',
                backgroundColor: isHovered ? role.color + '10' : '#0d1b30',
                borderColor: isHovered ? role.color + '60' : '#1a2d54',
                boxShadow: isHovered ? `0 0 30px ${role.color}15, inset 0 0 30px ${role.color}05` : 'none',
              }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 h-0.5 transition-all duration-500"
                style={{
                  width: isHovered ? '100%' : '0%',
                  backgroundColor: role.color,
                  boxShadow: isHovered ? `0 0 8px ${role.color}` : 'none',
                }}
              />

              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-mono text-[9px] tracking-widest text-slate-600 mb-1">
                    OPERATIVE
                  </div>
                  <h3
                    className="text-xl font-black tracking-tight transition-colors duration-300"
                    style={{ color: isHovered ? role.color : '#e2e8f0' }}
                  >
                    {role.name}
                  </h3>
                  <div
                    className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase mt-1"
                    style={{ color: role.color }}
                  >
                    {role.org}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div
                    className="w-2 h-2 transition-all duration-300"
                    style={{
                      backgroundColor: role.color,
                      boxShadow: isHovered ? `0 0 8px ${role.color}` : 'none',
                    }}
                  />
                  <span className="font-mono text-[8px] text-slate-600">
                    {isHovered ? 'ACTIVE' : 'STANDBY'}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 mb-3 leading-relaxed">{role.description}</p>
              <div className="text-[11px] text-slate-500 border-t pt-3" style={{ borderColor: '#1a2d54' }}>
                <span className="font-mono text-[9px] tracking-widest text-slate-600">CAPABILITY:</span>{' '}
                <span className="text-slate-400">{role.power}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-8 font-mono text-[9px] text-slate-700 text-center tracking-widest">
        UNAUTHORIZED ACCESS WILL BE PROSECUTED UNDER 18 U.S.C. § 1030
      </div>

      {/* Classification footer */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center px-6 py-1.5 border-t"
        style={{ borderColor: '#ff174420', backgroundColor: '#060d1aee' }}>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-red-500/30">
          TOP SECRET // SCI // NOFORN
        </span>
      </div>
    </div>
  );
}
