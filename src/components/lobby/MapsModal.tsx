import React from 'react';
import { Check, Map, X } from 'lucide-react';
import { BIOMES } from '../../data/gameConfig';

interface MapsModalProps {
  open: boolean;
  selectedMap: number;
  onSelectMap: (idx: number) => void;
  onClose: () => void;
}

const rgb = (c: [number, number, number]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export const MapsModal: React.FC<MapsModalProps> = ({
  open,
  selectedMap,
  onSelectMap,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md scroll-panel"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="maps-modal-title"
        className="w-full max-w-[600px] max-h-[88dvh] overflow-auto rounded-2xl p-5 bg-[#101728] border border-white/15 shadow-2xl scroll-panel"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            <Map className="w-5 h-5 text-amber-400" />
            <h3 id="maps-modal-title" className="font-display text-3xl font-black italic tracking-wide text-white">
              HIGHWAY MAPS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close highway maps"
            className="w-11 h-11 rounded-xl bg-white/10 hover:bg-rose-500/80 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-300 mb-4">
          Pick your starting highway across <strong className="text-white">{BIOMES.length} unique routes</strong>. Maps cycle dynamically every 500 m as you race.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BIOMES.map((biome, idx) => {
            const active = idx === selectedMap;
            const isNewMap = idx >= 4;

            return (
              <button
                key={biome.kind}
                type="button"
                onClick={() => onSelectMap(idx)}
                className={`relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  active
                    ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.2)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                {/* Mini Top-Down Highway Swatch */}
                <div
                  aria-hidden="true"
                  className="relative w-14 h-16 rounded-xl overflow-hidden border border-white/20 shrink-0 flex items-stretch justify-center shadow-inner"
                  style={{ backgroundColor: rgb(biome.ground) }}
                >
                  <div
                    className="w-9 h-full flex items-stretch justify-center px-0.5"
                    style={{ backgroundColor: rgb(biome.shoulder) }}
                  >
                    <div className="w-1 h-full flex flex-col">
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbA) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbB) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbA) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbB) }} />
                    </div>
                    <div
                      className="flex-1 h-full flex items-center justify-center gap-0.5"
                      style={{ backgroundColor: rgb(biome.asphalt) }}
                    >
                      <span className="w-0.5 h-full bg-amber-300/85" />
                      <span className="w-0.5 h-full bg-amber-300/85" />
                    </div>
                    <div className="w-1 h-full flex flex-col">
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbA) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbB) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbA) }} />
                      <span className="flex-1" style={{ backgroundColor: rgb(biome.curbB) }} />
                    </div>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-extrabold text-white truncate">
                      {biome.name}
                    </span>
                    {isNewMap && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-500 text-[9px] font-black uppercase leading-none text-white shrink-0">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                    {biome.subtitle}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: rgb(biome.accent) }}
                    />
                    <span className={active ? 'text-amber-300' : 'text-slate-400'}>
                      {active ? 'Selected Route' : `Route ${idx + 1} of ${BIOMES.length}`}
                    </span>
                  </div>
                </div>

                {active && (
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
