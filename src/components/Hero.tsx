import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onScrollToForm: () => void;
}

export default function Hero({ onScrollToForm }: HeroProps) {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-3xl mx-auto"
      >
        <span className="block text-sm sm:text-base font-sans tracking-[0.2em] text-dim uppercase mb-6">
          Ohne Werbung. Kostenlos. Klar erklärt.
        </span>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-text-ivory mb-8 leading-tight tracking-tight">
          Was ist mein <br className="hidden sm:block" />
          <span className="text-accent-gold">
            Aszendent?
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-dim mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Berechne kostenlos deinen Aszendenten, dein Mondzeichen und auf Wunsch auch deine astrologischen Häuser. Eine ruhige Annäherung an dich selbst.
        </p>

        <button
          onClick={onScrollToForm}
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 glass-panel hover:bg-white/5 text-text-ivory font-medium transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10 tracking-widest uppercase text-sm">Jetzt kostenlos berechnen</span>
          <ArrowDown className="relative z-10 w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-y-1 transition-all" />
        </button>
      </motion.div>
    </section>
  );
}
