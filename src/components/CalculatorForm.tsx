import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Search, MapPin } from 'lucide-react';
import { BirthInput } from '../types';
import { searchLocation, LocationResult } from '../lib/geocoder';

interface Props {
  onCalculate: (input: BirthInput, includeExtras: boolean) => void;
  isLoading: boolean;
}

export default function CalculatorForm({ onCalculate, isLoading }: Props) {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('');
  const [timeUnknown, setTimeUnknown] = useState(false);
  
  const [locQuery, setLocQuery] = useState('');
  const [locResults, setLocResults] = useState<LocationResult[]>([]);
  const [selectedLoc, setSelectedLoc] = useState<LocationResult | null>(null);
  const [isSearchingLoc, setIsSearchingLoc] = useState(false);
  
  const [includeExtras, setIncludeExtras] = useState(false); // BaZi & Houses

  const searchTimeout = useRef<NodeJS.Timeout>(null);

  // Auto-Search location
  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    if (!locQuery || selectedLoc?.label === locQuery) {
      setLocResults([]);
      setIsSearchingLoc(false);
      return;
    }

    setIsSearchingLoc(true);
    searchTimeout.current = setTimeout(async () => {
      const results = await searchLocation(locQuery);
      setLocResults(results);
      setIsSearchingLoc(false);
    }, 400);

    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [locQuery, selectedLoc]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!day || !month || !year || !selectedLoc) return;
    if (!timeUnknown && (hour === '' || minute === '')) return;

    onCalculate({
      day: parseInt(day, 10),
      month: parseInt(month, 10),
      year: parseInt(year, 10),
      hour: timeUnknown ? 12 : parseInt(hour, 10),
      minute: timeUnknown ? 0 : parseInt(minute, 10),
      birth_time_known: !timeUnknown,
      place_label: selectedLoc.label,
      lat: selectedLoc.lat,
      lon: selectedLoc.lon,
      tz: selectedLoc.tz,
    }, includeExtras);
  };

  const currentYear = new Date().getFullYear();

  return (
    <section className="relative z-10 max-w-4xl mx-auto px-6 py-12" id="calculator">
      <div className="glass-panel p-8 sm:p-12 mb-8">
        <h2 className="text-3xl font-serif mb-8 text-center text-text-ivory">Geburtsdaten</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Datum */}
          <div>
            <label className="block text-[10px] text-dim mb-3 uppercase tracking-[0.2em]">Datum</label>
            <div className="grid grid-cols-3 gap-4">
              <select 
                value={day} onChange={e => setDay(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-base focus:outline-none focus:border-accent-gold appearance-none"
                required
              >
                <option value="" disabled>Tag</option>
                {Array.from({length: 31}, (_, i) => i + 1).map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select 
                value={month} onChange={e => setMonth(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-base focus:outline-none focus:border-accent-gold appearance-none"
                required
              >
                <option value="" disabled>Monat</option>
                {Array.from({length: 12}, (_, i) => i + 1).map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <input 
                type="number" min="1900" max={currentYear} placeholder="Jahr"
                value={year} onChange={e => setYear(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-base focus:outline-none focus:border-accent-gold placeholder:text-dim text-center"
                required
              />
            </div>
          </div>

          {/* Zeit */}
          <div>
             <div className="flex justify-between items-end mb-3">
               <label className="block text-[10px] text-dim uppercase tracking-[0.2em]">Zeit</label>
               <label className="flex items-center gap-2 cursor-pointer text-sm text-dim hover:text-text-ivory transition-colors">
                 <input 
                   type="checkbox" 
                   checked={timeUnknown} 
                   onChange={e => {
                     setTimeUnknown(e.target.checked);
                     if(e.target.checked) { setHour(''); setMinute(''); }
                   }}
                   className="rounded bg-white/5 border border-white/20 text-accent-gold focus:ring-accent-gold/50 w-4 h-4"
                 />
                 <span>Zeit unbekannt / ungefähr</span>
               </label>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
               <select 
                value={hour} onChange={e => setHour(e.target.value)} disabled={timeUnknown}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-base focus:outline-none focus:border-accent-gold appearance-none disabled:opacity-30 disabled:cursor-not-allowed"
                required={!timeUnknown}
               >
                 <option value="" disabled>Stunde</option>
                 {Array.from({length: 24}, (_, i) => i).map(h => (
                   <option key={h} value={h.toString()}>{h.toString().padStart(2, '0')}</option>
                 ))}
               </select>
               <select 
                value={minute} onChange={e => setMinute(e.target.value)} disabled={timeUnknown}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-base focus:outline-none focus:border-accent-gold appearance-none disabled:opacity-30 disabled:cursor-not-allowed"
                required={!timeUnknown}
               >
                 <option value="" disabled>Minute</option>
                 {Array.from({length: 60}, (_, i) => i).map(m => (
                   <option key={m} value={m.toString()}>{m.toString().padStart(2, '0')}</option>
                 ))}
               </select>
             </div>
             {timeUnknown && (
               <p className="text-xs text-dim mt-2 tracking-wide font-light">
                 Ohne exakte Zeit werden Aszendent und Häuser als "vorläufig" markiert oder ausgelassen, da sie sich minütlich ändern.
               </p>
             )}
          </div>

          {/* Ort */}
          <div className="relative z-20">
            <label className="block text-[10px] text-dim mb-3 uppercase tracking-[0.2em]">Geburtsort</label>
            <div className="relative">
              <input 
                type="text" placeholder="Stadt eingeben (z.B. Berlin)"
                value={locQuery}
                onChange={e => {
                  setLocQuery(e.target.value);
                  if (selectedLoc && e.target.value !== selectedLoc.label) setSelectedLoc(null);
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-base focus:outline-none focus:border-accent-gold placeholder:text-dim"
                required
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-dim">
                {isSearchingLoc ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              </div>
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {locResults.length > 0 && !selectedLoc && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 right-0 mt-2 glass-panel overflow-hidden py-2 z-50 max-h-60 overflow-y-auto"
                >
                  {locResults.map((loc, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => {
                        setSelectedLoc(loc);
                        setLocQuery(loc.label);
                        setLocResults([]);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-white/5 flex items-center gap-3 transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-dim" />
                      <span className="text-text-ivory">{loc.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-4 border-t border-white/10">
             <label className="flex items-center gap-3 cursor-pointer p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
               <input 
                 type="checkbox" 
                 checked={includeExtras} 
                 onChange={e => setIncludeExtras(e.target.checked)}
                 className="rounded bg-white/5 border-white/20 text-accent-gold focus:ring-accent-gold/50 w-5 h-5"
               />
               <div>
                  <span className="block text-text-ivory font-medium">Tiefer gehen (Empfohlen)</span>
                  <span className="block text-sm text-dim mt-1 font-light">Auch Mondzeichen, astrologische Häuser, BaZi (Die 4 Säulen) und Wu-Xing Element-Fusion berechnen.</span>
               </div>
             </label>
          </div>

          <button
            type="submit"
            disabled={isLoading || !selectedLoc}
            className="w-full relative group flex items-center justify-center gap-3 px-8 py-5 border border-white/20 hover:border-accent-gold rounded-xl text-text-ivory font-medium text-sm tracking-[0.2em] uppercase transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-accent-gold" />
            ) : (
               <span className="relative z-10">Berechnung starten</span>
            )}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity -z-0 rounded-xl" />
          </button>

        </form>
      </div>
    </section>
  );
}
