import { motion } from 'motion/react';
import { Sun, Moon, Map } from 'lucide-react';

export default function ExplanationCards() {
  const cards = [
    {
      title: 'Aszendent',
      subtitle: 'Wie du auf andere wirkst',
      desc: 'Der Aszendent ist das Sternzeichen, das zum Zeitpunkt deiner Geburt am östlichen Horizont aufging. Er formt dein Auftreten, deine spontanen Reaktionen und die "Maske", die du der Welt zeigst.',
      icon: <Sun className="w-6 h-6 text-cyan-glow/80" />,
    },
    {
      title: 'Mondzeichen',
      subtitle: 'Wie du innerlich fühlst',
      desc: 'Das Mondzeichen beschreibt deine emotionale Basis, deine instinktiven Bedürfnisse und das, was dir unbewusst Sicherheit gibt. Es ist die Sprache deiner Seele.',
      icon: <Moon className="w-6 h-6 text-silver-300" />,
    },
    {
      title: 'Die 12 Häuser',
      subtitle: 'Wo sich deine Themen zeigen',
      desc: 'Während Planeten "was" und Zeichen "wie" bedeuten, zeigen die Häuser das "Wo". Sie teilen den Himmel in 12 Lebensbereiche auf – von Karriere über Beziehungen bis hin zum Zuhause.',
      icon: <Map className="w-6 h-6 text-smoke-500" />,
    }
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-white/10">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-serif text-text-ivory mb-4">Warum dein "Sternzeichen" nur der Anfang ist</h2>
        <p className="text-dim max-w-2xl mx-auto text-lg leading-relaxed font-light">
          Wenn du sagst "Ich bin Waage", sprichst du nur von deinem Sonnenzeichen. Doch du bestehst aus viel mehr Facetten. Eine vollständige astrologische Momentaufnahme zeigt ein weit größeres Bild.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="glass-panel p-8"
          >
            <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center mb-6">
              {card.icon}
            </div>
            <h3 className="text-xl font-serif text-text-ivory mb-1">{card.title}</h3>
            <span className="block text-sm font-medium text-accent-cyan mb-4 tracking-wide">{card.subtitle}</span>
            <p className="text-dim leading-relaxed font-light text-[15px]">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
