export default function FAQ() {
  const faqs = [
    {
      q: "Was ist ein Aszendent?",
      a: "Der Aszendent ist das Sternzeichen, das im genauen Moment deiner Geburt am östlichen Horizont aufstieg. Er bestimmt, wie du auf andere wirkst und wie du spontan reagierst."
    },
    {
      q: "Warum ist die Geburtszeit wichtig?",
      a: "Da sich die Erde dreht, ändert sich der Aszendent etwa alle zwei Stunden. Die astrologischen Häuser ändern sich sogar minütlich. Ohne genaue Zeit bleiben diese sehr persönlichen Aspekte unbekannt."
    },
    {
      q: "Was ist der Unterschied zwischen Sternzeichen und Mondzeichen?",
      a: "Dein Sternzeichen (Sonne) zeigt dein Ego, deine bewusste Identität und deinen Lebenskern. Das Mondzeichen zeigt dein Unterbewusstsein, deine Emotionen und instinktiven Bedürfnisse."
    },
    {
      q: "Was sagen die Häuser aus?",
      a: "Die 12 Häuser teilen den Himmel in Lebensbereiche auf (z.B. Karriere, Partnerschaft, Familie). Die Planeten und Zeichen in diesen Häusern zeigen, wo bestimmte Energien in deinem Leben besonders stark wirken."
    },
    {
      q: "Was ist BaZi?",
      a: "BaZi (Vier Säulen des Schicksals) ist ein chinesisches System. Es ordnet deinem Geburtsjahr, -monat, -tag und -stunde je einen Himmelsstamm und Erdzweig zu und zeigt so dein energetisches Grundmuster."
    },
    {
      q: "Was sind Himmelsstämme?",
      a: "Die 10 Himmelsstämme in BaZi repräsentieren die fünf Elemente (Holz, Feuer, Erde, Metall, Wasser) in ihrer Yin- und Yang-Form. Sie zeigen die sichtbaren, äußeren Qualitäten einer Person."
    },
    {
      q: "Was sind versteckte Stämme?",
      a: "Jeder Erdzweig (z.B. Tiger, Affe) enthält ein, zwei oder drei weitere Elemente tief in sich verborgen. Diese 'versteckten Stämme' zeigen unterbewusste Eigenschaften und tiefere Schichten deiner Persönlichkeit."
    },
    {
      q: "Was bedeutet Wu-Xing Fusion?",
      a: "Es ist ein System, das westliche Planeten in die Sprache der 5 chinesischen Elemente (Wu-Xing) übersetzt. So lässt sich westliche und östliche Astrologie auf einer Ebene vergleichen und harmonisieren."
    },
    {
      q: "Warum können manche Ergebnisse als vorläufig markiert sein?",
      a: "Wenn du deine genaue Geburtszeit nicht weißt, berechnen wir die Daten oft pauschal für 12 Uhr mittags. Dadurch stimmen Sonnen- und Planetenpositionen meist, Aszendent und Häuser sind jedoch spekulativ oder werden ausgeblendet."
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-24 border-t border-white/10 mt-12 bg-transparent">
      <h2 className="text-3xl font-serif text-text-ivory mb-12 text-center">Häufig gestellte Fragen</h2>
      <div className="grid gap-6">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-panel p-6">
            <h3 className="text-lg font-medium text-accent-cyan mb-3">{faq.q}</h3>
            <p className="text-dim font-light leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
