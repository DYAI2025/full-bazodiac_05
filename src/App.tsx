import { useState, useRef } from 'react';
import CosmicBackground from './components/CosmicBackground';
import Hero from './components/Hero';
import CalculatorForm from './components/CalculatorForm';
import ExplanationCards from './components/ExplanationCards';
import ResultsDisplay from './components/ResultsDisplay';
import FAQ from './components/FAQ';
import ThemeToggle from './components/ThemeToggle';
import { AstroResultViewModel, BirthInput } from './types';
import { astroApi } from './lib/api';
import { mapToViewModel } from './lib/mapper';

export default function App() {
  const [result, setResult] = useState<AstroResultViewModel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [includeExtras, setIncludeExtras] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCalculate = async (input: BirthInput, extras: boolean) => {
    setIsLoading(true);
    setError(null);
    setIncludeExtras(extras);
    setResult(null);

    try {
      // 1. Try to use the combined /chart endpoint
      let rawData;
      try {
        rawData = await astroApi.calculateChart(input);
      } catch (err) {
        console.warn('POST /chart failed, falling back to individual endpoints or mock if needed', err);
        // Fallback logic if /chart doesn't exist yet as described in contract
        const western = await astroApi.calculateWestern(input).catch(() => ({}));
        let bazi = {};
        let fusion = {};
        if (extras) {
          bazi = await astroApi.calculateBazi(input).catch(() => ({}));
          fusion = await astroApi.calculateFusion(input).catch(() => ({}));
        }
        rawData = { western, bazi, fusion };
      }

      // If absolutely everything failed (e.g. backend offline), throw.
      if (!rawData || (!rawData.western?.sun_sign && !rawData.sun_sign)) {
         throw new Error("Konnte keine Daten vom Server abrufen. Bitte versuche es später noch einmal.");
      }

      const viewModel = mapToViewModel(rawData, input);
      setResult(viewModel);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Ein unerwarteter Fehler ist aufgetreten.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-deep text-text-ivory font-sans selection:bg-accent-cyan/30 pb-24">
      <CosmicBackground />
      
      <main className="relative z-10 flex flex-col min-h-screen">
        
        <header className="flex justify-between items-center px-6 sm:px-10 py-6 border-b border-white/10 z-20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border border-accent-gold rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-text-ivory rounded-full"></div>
            </div>
            <span className="text-xl sm:text-2xl tracking-[0.2em] font-serif uppercase">Bazodiac</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-dim">
            <a href="#" className="hover:text-text-ivory">Dashboard</a>
            <a href="#" className="hover:text-text-ivory">Transit</a>
            <a href="#" className="text-text-ivory border-b border-accent-gold">Analyse</a>
            <a href="#" className="hover:text-text-ivory">Profil</a>
          </nav>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <div className="text-[10px] text-dim uppercase">API Status</div>
              <div className="text-[10px] text-accent-cyan font-mono uppercase">Node Ready</div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="flex-1 flex flex-col">
          <Hero onScrollToForm={scrollToForm} />
          
          <div ref={formRef}>
            <CalculatorForm onCalculate={handleCalculate} isLoading={isLoading} />
          </div>

          {error && (
            <div className="max-w-4xl mx-auto px-6 mt-4">
              <div className="glass-panel !bg-red-900/10 !border-red-500/30 p-6 text-center text-red-400">
                {error}
              </div>
            </div>
          )}

          <ExplanationCards />

          {result && (
            <div ref={resultsRef}>
              <ResultsDisplay data={result} includeExtras={includeExtras} />
            </div>
          )}

          {/* Bazodiac Bridge Sektion */}
          <section className="max-w-3xl mx-auto px-6 py-24 text-center border-t border-white/10 mt-12">
             <p className="text-xl text-dim font-light mb-8">
               Wenn du tiefer gehen willst, findest du bei Bazodiac dein vollständiges astrologisches Horoskop und deine Bazi-Auswertung.
             </p>
             <a href="#" className="inline-flex items-center justify-center px-8 py-3 bg-transparent border border-white/20 hover:bg-white/5 rounded-full text-text-ivory transition-colors">
               Weiter zu Bazodiac
             </a>
          </section>

          <FAQ />
        </div>
      </main>
      
      <footer className="relative z-10 px-10 py-8 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-dim border-t border-white/10 mt-12 gap-6">
        <div className="flex gap-6">
          <span>&copy; {new Date().getFullYear()} Bazodiac Architecture</span>
          <span className="hover:text-text-ivory cursor-pointer">Impressum</span>
          <span className="hover:text-text-ivory cursor-pointer">Datenschutz</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-accent-gold rounded-full"></span>
          <span>Powered by FuFirE/BAFE Core v2.1.0</span>
        </div>
      </footer>
    </div>
  );
}
