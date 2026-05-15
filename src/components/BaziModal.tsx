import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { translate, BAZI_DESCRIPTIONS, getElementColor } from '../lib/mapping';
import { BaziPillar } from '../types';

interface BaziModalProps {
  pillar: BaziPillar | null;
  label: string;
  onClose: () => void;
}

export default function BaziModal({ pillar, label, onClose }: BaziModalProps) {
  if (!pillar) return null;

  const getDesc = (key: string) => BAZI_DESCRIPTIONS[key] || '';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg glass-panel overflow-hidden shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--theme-glass-border)' }}>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-dim mb-1">
                Details zur Lebenssäule
              </span>
              <h3 className="text-2xl font-serif text-text-ivory">
                {label}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-dim hover:text-text-ivory transition-colors"
              style={{ backgroundColor: 'var(--theme-glass-bg)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-glass-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-glass-bg)'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
            
            {/* Himmelsstamm */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-serif text-accent-gold">
                  {translate(pillar.heavenly_stem).charAt(0)}
                </span>
                <div>
                  <h4 className="text-sm font-medium text-text-ivory">Himmelsstamm (Oberfläche)</h4>
                  <p className="text-[10px] uppercase tracking-wider text-dim">
                    {translate(pillar.heavenly_stem)}
                  </p>
                </div>
              </div>
              <p className="text-sm text-dim leading-relaxed font-light pl-11">
                {getDesc(pillar.heavenly_stem) || 'Keine weitere Beschreibung.'}
              </p>
            </div>

            {/* Erdzweig & Tier */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-serif text-accent-gold">
                  {translate(pillar.earthly_branch).charAt(0)}
                </span>
                <div>
                  <h4 className="text-sm font-medium text-text-ivory">Erdzweig & Tierzeichen</h4>
                  <p className="text-[10px] uppercase tracking-wider text-dim">
                    {translate(pillar.earthly_branch)} / {translate(pillar.animal)}
                  </p>
                </div>
              </div>
              <p className="text-sm text-dim leading-relaxed font-light pl-11">
                {getDesc(pillar.animal) || 'Keine weitere Beschreibung.'}
              </p>
            </div>

            {/* Element */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ border: '1px solid var(--theme-glass-border)' }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getElementColor(pillar.element) }} />
                 </div>
                <div>
                  <h4 className="text-sm font-medium text-text-ivory">Haupt-Element</h4>
                  <p className="text-[10px] uppercase tracking-wider text-dim">
                    {translate(pillar.element)}
                  </p>
                </div>
              </div>
              <p className="text-sm text-dim leading-relaxed font-light pl-11">
                {getDesc(pillar.element) || 'Keine weitere Beschreibung.'}
              </p>
            </div>

            {/* Hidden Stems */}
            {pillar.hidden_stems.length > 0 && (
              <div className="pt-6 border-t" style={{ borderColor: 'var(--theme-glass-border)' }}>
                 <h4 className="text-sm font-medium text-text-ivory mb-1">
                   Verborgene Stämme
                 </h4>
                 <p className="text-[10px] uppercase tracking-wider text-dim mb-4">
                   Sub-Elemente im Untergrund
                 </p>
                 <p className="text-xs text-dim font-light leading-relaxed mb-4">
                   Diese Elemente prägen dein tiefstes Inneres, deine verborgenen Talente und Instinkte. Sie wirken beständig unter der Oberfläche des Erdzweigs.
                 </p>
                 <div className="flex flex-col gap-4">
                   {pillar.hidden_stems.map((hs, i) => (
                     <div key={i} className="flex flex-col gap-2 p-4 rounded-lg border" style={{ backgroundColor: 'var(--theme-glass-bg)', borderColor: 'var(--theme-glass-border)' }}>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full inline-block shadow-sm" style={{ backgroundColor: getElementColor(hs.element) }}></span>
                            <span className="text-sm text-text-ivory font-serif">{translate(hs.stem)}</span>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider text-dim" style={{ color: getElementColor(hs.element) }}>{translate(hs.element)}</span>
                        </div>
                        <p className="text-xs text-dim leading-relaxed font-light">
                          {getDesc(hs.stem) || 'Keine weitere Beschreibung.'}
                        </p>
                     </div>
                   ))}
                 </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
