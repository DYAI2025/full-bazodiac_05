import React, { useState } from 'react';
import { AstroResultViewModel, BaziPillar } from '../types';
import { translate } from '../lib/mapping';
import { Sparkles, AlertCircle, Compass, CircleDot, Activity, Info } from 'lucide-react';
import BaziModal from './BaziModal';

interface Props {
  data: AstroResultViewModel;
  includeExtras: boolean;
}

export default function ResultsDisplay({ data, includeExtras }: Props) {
  const { western, bazi, fusion, is_provisional } = data;
  const [selectedPillar, setSelectedPillar] = useState<{ pillar: BaziPillar, label: string } | null>(null);

  return (
    <section className="relative z-10 max-w-5xl mx-auto px-6 py-24" id="results">
      <BaziModal 
        pillar={selectedPillar?.pillar || null} 
        label={selectedPillar?.label || ''} 
        onClose={() => setSelectedPillar(null)} 
      />

      {/* 1. Summary Card */}
      <div className="glass-panel p-8 sm:p-12 mb-12">
        <div className="flex items-center gap-3 mb-8">
           <Sparkles className="w-6 h-6 text-accent-gold" />
           <h2 className="text-3xl font-serif text-text-ivory">Deine Signatur</h2>
        </div>

        {is_provisional && (
          <div className="flex items-start gap-3 bg-[var(--theme-glass-bg)] border border-accent-gold/20 rounded-xl p-4 mb-8">
            <AlertCircle className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
            <p className="text-sm text-dim">
              Da die genaue Geburtszeit unbekannt ist, sind zeitsensible Faktoren wie Aszendent und die Hauspositionen 
              entweder geschätzt (Mittagssonne) oder wurden hier ausgelassen. Dein Sonnenzeichen bleibt verbindlich.
            </p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 border-l-2 border-accent-gold bg-[var(--theme-glass-bg)]">
            <span className="block text-[10px] uppercase tracking-wider text-dim mb-1">Sonnenzeichen (Ego)</span>
            <span className="block text-2xl font-serif text-text-ivory">{translate(western.sun_sign)}</span>
          </div>
          {includeExtras && (
            <>
              <div className="p-4 border-l-2 border-accent-gold bg-[var(--theme-glass-bg)]">
                <span className="block text-[10px] uppercase tracking-wider text-dim mb-1">Mondzeichen (Inneres)</span>
                <span className="block text-2xl font-serif text-text-ivory">{translate(western.moon_sign)}</span>
              </div>
              <div className="p-4 border-l-2 border-accent-cyan bg-[var(--theme-glass-bg)]">
                <span className="block text-[10px] uppercase tracking-wider text-dim mb-1">Aszendent (Wirkung)</span>
                <span className="block text-2xl font-serif text-text-ivory">
                  {is_provisional ? 'Unbekannt' : translate(western.ascendant)}
                </span>
              </div>
              {bazi.day_master && bazi.day_master !== 'Unknown' && (
                <div className="p-4 border-l-2 border-accent-gold bg-[var(--theme-glass-bg)]">
                  <span className="block text-[10px] uppercase tracking-wider text-dim mb-1">Day Master</span>
                  <span className="block text-2xl font-serif text-text-ivory">{translate(bazi.day_master)}</span>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* 2. Detailed Views (only if extras included) */}
      {includeExtras && (
        <div className="space-y-12">
          
          {/* Houses Section */}
          {western.houses.length > 0 && (
            <div className="space-y-6">
               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                 <h3 className="text-2xl font-serif text-text-ivory flex items-center gap-3">
                   <Compass className="w-5 h-5 text-dim" /> Die 12 Häuser
                 </h3>
               </div>
               
               <div className="relative w-full max-w-[650px] aspect-square mx-auto mb-16 overflow-hidden sm:overflow-visible">
                 {/* Outer Ring */}
                 <div className="absolute inset-4 md:inset-0 rounded-full border border-white/10 bg-white/[0.02] shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]" />
                 
                 {/* Inner Hub */}
                 <div className="absolute inset-[30%] rounded-full border border-white/10 bg-bg-deep z-10 flex flex-col items-center justify-center p-2 sm:p-4 text-center">
                   {is_provisional && (
                     <span className="text-[8px] sm:text-[10px] text-accent-gold uppercase tracking-[0.2em] mb-2 px-2 py-1 border border-accent-gold/40 rounded-full bg-accent-gold/10">
                       Provisorisch
                     </span>
                   )}
                   <Compass className="hidden sm:block w-8 h-8 text-accent-gold/50 mb-2" />
                   <span className="text-sm sm:text-2xl font-serif text-text-ivory">
                     Rad des<br/>Lebens
                   </span>
                 </div>

                 {/* Lines separating houses */}
                 {Array.from({length: 12}).map((_, i) => (
                   <div 
                     key={i} 
                     className="absolute top-1/2 left-1/2 w-[46%] md:w-[50%] h-px bg-white/10 origin-left" 
                     style={{ transform: `rotate(${180 - i * 30}deg)` }} 
                   />
                 ))}

                 {/* House Content */}
                 {western.houses.map(h => {
                     const angleGrad = 165 - (h.number - 1) * 30;
                     const angleRad = (angleGrad * Math.PI) / 180;
                     const radius = 36; // %
                     const x = Math.cos(angleRad) * radius;
                     const y = Math.sin(angleRad) * radius;

                     return (
                         <div 
                             key={h.number}
                             className="absolute w-20 sm:w-28 text-center flex flex-col items-center justify-center gap-0.5 sm:gap-1 z-20"
                             style={{
                               left: `calc(50% + ${x}%)`,
                               top: `calc(50% - ${y}%)`,
                               transform: 'translate(-50%, -50%)'
                             }}
                         >
                             <div className="text-[8px] sm:text-[10px] font-bold text-accent-gold uppercase tracking-widest leading-tight">
                                 Haus {h.number}
                                 {h.angle_label && <span className="block opacity-70">({h.angle_label})</span>}
                             </div>
                             <div className="text-[11px] sm:text-lg font-serif text-text-ivory leading-none my-0.5">
                                 {translate(h.sign)}
                             </div>
                             <div className="text-[7px] sm:text-[10px] text-dim leading-tight line-clamp-3 sm:line-clamp-none">
                                 {h.meaning_short}
                             </div>
                         </div>
                     );
                 })}
               </div>
            </div>
          )}

          {/* BaZi Section */}
          <div className="space-y-6 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-serif text-text-ivory flex items-center gap-3">
              <CircleDot className="w-5 h-5 text-dim" /> BaZi (Die vier Säulen)
            </h3>
            <p className="text-dim mb-6 font-light max-w-3xl">
              Das chinesische Modell betrachtet Zeit als ein energetisches Muster. Jede deiner Lebenssäulen (Jahr, Monat, Tag, Stunde) 
              besteht aus einem Himmelsstamm (Oberfläche) und einem Erdzweig (Basis).
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Stunde', pillar: bazi.pillars.hour },
                { label: 'Tag (Selbst)', pillar: bazi.pillars.day },
                { label: 'Monat', pillar: bazi.pillars.month },
                { label: 'Jahr', pillar: bazi.pillars.year }
              ].map(({label, pillar}) => (
                <div 
                  key={label}
                  className="glass-panel p-6 flex flex-col relative group hover:border-accent-gold/30 transition-colors"
                >
                   <div className="flex justify-between items-start mb-6">
                     <span className="text-[10px] uppercase tracking-widest text-dim">{label}</span>
                     {pillar.heavenly_stem && (
                       <button
                         onClick={() => setSelectedPillar({ pillar, label })}
                         className="p-1.5 rounded-full bg-[var(--theme-glass-bg)] border border-[var(--theme-glass-border)] hover:bg-[var(--theme-glass-hover)] text-dim hover:text-text-ivory hover:border-accent-gold/50 transition-all z-10 cursor-pointer"
                         title="Details anzeigen"
                       >
                         <Info className="w-4 h-4" />
                       </button>
                     )}
                   </div>
                   
                   {pillar.heavenly_stem ? (
                     <div className="flex-1 flex flex-col justify-center items-center text-center">
                        <div className="text-4xl font-serif text-accent-gold mb-2 tracking-widest drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]">
                          {translate(pillar.heavenly_stem).charAt(0)}{translate(pillar.earthly_branch).charAt(0)}
                        </div>
                        <div className="text-lg text-text-ivory font-medium mb-1">
                          {translate(pillar.animal)}
                        </div>
                        <div className="text-xs uppercase tracking-wider text-dim flex items-center justify-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan inline-block"></span>
                          {translate(pillar.element)} / {translate(pillar.heavenly_stem)}
                        </div>
                        
                        {/* Hidden Stems */}
                        {pillar.hidden_stems.length > 0 && (
                          <div className="mt-6 pt-4 border-t border-[var(--theme-glass-border)] w-full text-left">
                            <span className="block text-[9px] uppercase tracking-wider text-dim mb-2">Verborgen:</span>
                            <div className="flex flex-wrap gap-2">
                              {pillar.hidden_stems.map((hs, i) => (
                                <span key={i} className="text-[10px] px-2 py-0.5 bg-[var(--theme-glass-bg)] border border-[var(--theme-glass-border)] rounded-md text-text-ivory">
                                  {translate(hs.stem)} ({translate(hs.element)})
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                     </div>
                   ) : (
                     <div className="flex-1 flex items-center justify-center text-sm text-dim py-8">
                       Unbekannt
                     </div>
                   )}
                </div>
              ))}
            </div>
          </div>

          {/* Fusion Section */}
          {fusion && Object.keys(fusion.western_element_vector).length > 0 && (
            <div className="space-y-6 pt-8 border-t border-white/10">
              <h3 className="text-2xl font-serif text-text-ivory flex items-center gap-3">
                <Activity className="w-5 h-5 text-dim" /> Wu-Xing Element-Fusion
              </h3>
              <p className="text-dim font-light max-w-3xl">
                Diese Analyse übersetzt deine westlichen Planeten in das System der 5 Elemente (Wu-Xing) und 
                kombiniert sie mit deinen BaZi-Werten. So entsteht ein Gesamtbild deiner dynamischen Balance.
              </p>
              
              <div className="glass-panel p-8 mt-6">
                 {/* Pseudo-visualization of vectors using bars instead of complex canvas for MVP */}
                 <div className="grid gap-6">
                   {['Wood', 'Fire', 'Earth', 'Metal', 'Water'].map(elem => {
                     const wValue = fusion.western_element_vector[elem] || 0;
                     const bValue = fusion.bazi_element_vector[elem] || 0;
                     const total = wValue + bValue;
                     // Very rough scaling just for visual flair. Max theoretical depends on algo. Let's assume max ~10 per vector.
                     const wPct = Math.min(100, (wValue / 15) * 100);
                     const bPct = Math.min(100, (bValue / 15) * 100);
                     
                     let color = '#fff';
                     if(elem === 'Water') color = '#3498db';
                     if(elem === 'Fire') color = '#e74c3c';
                     if(elem === 'Wood') color = '#2ecc71';
                     if(elem === 'Earth') color = '#f1c40f';
                     if(elem === 'Metal') color = '#95a5a6';

                     return (
                       <div key={elem} className="flex items-center gap-4">
                         <div className="flex items-center w-28 shrink-0">
                           <div className="wuxing-node" style={{ background: color }}></div>
                           <span className="text-sm font-medium text-dim uppercase tracking-wider">{translate(elem)}</span>
                         </div>
                         <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden flex">
                           <div className="h-full border-r border-black/50 transition-all duration-1000" style={{ width: `${wPct}%`, backgroundColor: color, opacity: 0.8 }} title={`Westlich: ${wValue}`} />
                           <div className="h-full transition-all duration-1000" style={{ width: `${bPct}%`, backgroundColor: color, opacity: 0.4 }} title={`BaZi: ${bValue}`} />
                         </div>
                         <div className="w-8 text-right text-xs text-dim font-mono">{(total).toFixed(1)}</div>
                       </div>
                     );
                   })}
                 </div>

                 <div className="mt-8 flex items-center justify-between p-6 rounded-[12px] bg-[var(--theme-glass-bg)] border border-[var(--theme-glass-border)] border-l-2 border-l-accent-gold">
                   <div className="w-1/2">
                     <h3 className="text-[10px] uppercase tracking-widest text-dim mb-2">Resonanz & Interpretation</h3>
                     <p className="text-sm text-dim font-light leading-relaxed">{fusion.interpretation || 'Eine individuelle Fusion findet statt, die Stärken bündelt und verborgene Potentiale aufzeigt.'}</p>
                   </div>
                   <div className="text-right">
                     <div className="flex items-end gap-2 justify-end mb-1">
                       <span className="text-5xl font-serif leading-none">{fusion.harmony_index > 0 ? (fusion.harmony_index * 100).toFixed(0) : '--'}</span>
                       <span className="text-accent-gold text-lg">%</span>
                     </div>
                     <span className="block text-[10px] uppercase tracking-wider text-dim">Harmony Index</span>
                   </div>
                 </div>
              </div>
            </div>
          )}

        </div>
      )}
    </section>
  );
}
