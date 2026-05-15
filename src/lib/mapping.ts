import { HiddenStem } from '../types';

export const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export const HOUSE_MEANINGS: Record<number, { short: string; deep: string; area: string; influence: string; angle?: string }> = {
  1: {
    short: 'Identität & Wirkung',
    deep: 'Das erste Haus repräsentiert dein Auftreten, deinen physischen Körper und wie du der Welt begegnest. Es ist die Maske, die du trägst (Aszendent).',
    area: 'Persönlichkeit',
    influence: 'Bestimmt, wie du spontan reagierst und Initiativen ergreifst.',
    angle: 'AC'
  },
  2: {
    short: 'Werte & Ressourcen',
    deep: 'Das zweite Haus steht für deine materiellen Besitztümer, dein Einkommen, aber auch dein Selbstwertgefühl und das, was dir Sicherheit gibt.',
    area: 'Finanzen & Selbstwert',
    influence: 'Zeigt, wie du mit Geld umgehst und was dir wichtig ist.'
  },
  3: {
    short: 'Kommunikation & Alltag',
    deep: 'Das dritte Haus regiert das Denken, die Art zu sprechen, Geschwister, Nachbarn und kurze Reisen.',
    area: 'Kommunikation',
    influence: 'Prägt deinen Verstand und deinen alltäglichen Austausch.'
  },
  4: {
    short: 'Herkunft & Inneres',
    deep: 'Das vierte Haus ist die Basis deiner Seele. Es zeigt deine Familie, dein Zuhause, deine Wurzeln und dein tiefstes emotionales Fundament.',
    area: 'Heim & Familie',
    influence: 'Beschreibt, was du brauchst, um dich geborgen zu fühlen.',
    angle: 'IC'
  },
  5: {
    short: 'Kreativität & Lebensfreude',
    deep: 'Das fünfte Haus dreht sich um Spiel, Spaß, Romantik, Kinder und kreativen Selbstausdruck.',
    area: 'Freude & Ausdruck',
    influence: 'Zeigt, wie du das Leben genießt und dich ausdrückst.'
  },
  6: {
    short: 'Alltag & Gesundheit',
    deep: 'Das sechste Haus steht für Pflichten, Arbeitsgewohnheiten, Routinen, Gesundheit und den Dienst an anderen.',
    area: 'Routine & Körper',
    influence: 'Beschreibt, wie du deinen Alltag organisierst und auf dich achtest.'
  },
  7: {
    short: 'Begegnung & Bindung',
    deep: 'Das siebte Haus ist der Fokus auf den "Anderen". Es steht für Partnerschaften, Ehen, offene Feindschaften und Verträge.',
    area: 'Partnerschaft',
    influence: 'Zeigt, was du in anderen suchst und wie du in Beziehungen agierst.',
    angle: 'DC'
  },
  8: {
    short: 'Tiefe & Transformation',
    deep: 'Das achte Haus betrifft die tiefen Mysterien: Tod, Wiedergeburt, Sexualität, gemeinsame Ressourcen und psychologische Tiefe.',
    area: 'Wandel & Ressourcen',
    influence: 'Prägt deine Fähigkeit zur tiefen inneren Transformation.'
  },
  9: {
    short: 'Sinn & Weite',
    deep: 'Das neunte Haus strebt nach Erweiterung durch Reisen, Philosophie, Religion, höhere Bildung und das Suchen nach Sinn.',
    area: 'Vision & Erkenntnis',
    influence: 'Zeigt deine Weltanschauung und deinen Drang nach Wachstum.'
  },
  10: {
    short: 'Berufung & Struktur',
    deep: 'Das zehnte Haus repräsentiert deine Karriere, deine öffentliche Stellung, Ambitionen und Lebensziele in der Gesellschaft.',
    area: 'Karriere & Status',
    influence: 'Beschreibt deinen Weg zum Erfolg und wie die Welt dich sieht.',
    angle: 'MC'
  },
  11: {
    short: 'Gemeinschaft & Vision',
    deep: 'Das elfte Haus steht für deine Freunde, Netzwerke, Gruppen, gesellschaftliche Ideale und Hoffnungen für die Zukunft.',
    area: 'Freunde & Ideale',
    influence: 'Zeigt, wie du dich in Gruppen einfügst und welche Träume du hast.'
  },
  12: {
    short: 'Rückzug & Spiritualität',
    deep: 'Das zwölfte Haus ist das Unbewusste, die Träume, verborgene Stärken und Ängste, Rückzugsorte und Spiritualität.',
    area: 'Unterbewusstsein',
    influence: 'Prägt deine spirituelle Anbindung und innere Reflexion.'
  }
};

// Map of Earthly Branches to their Hidden Heavenly Stems
// 12 Erdzweige -> Versteckte Himmelsstämme
export const BRANCH_HIDDEN_STEMS: Record<string, HiddenStem[]> = {
  'Zi': [
    { stem: 'Gui', element: 'Water', polarity: 'Yin', qi_role: 'main' }
  ],
  'Chou': [
    { stem: 'Ji', element: 'Earth', polarity: 'Yin', qi_role: 'main' },
    { stem: 'Gui', element: 'Water', polarity: 'Yin', qi_role: 'secondary' },
    { stem: 'Xin', element: 'Metal', polarity: 'Yin', qi_role: 'residual' }
  ],
  'Yin': [
    { stem: 'Jia', element: 'Wood', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Bing', element: 'Fire', polarity: 'Yang', qi_role: 'secondary' },
    { stem: 'Wu', element: 'Earth', polarity: 'Yang', qi_role: 'residual' }
  ],
  'Mao': [
    { stem: 'Yi', element: 'Wood', polarity: 'Yin', qi_role: 'main' }
  ],
  'Chen': [
    { stem: 'Wu', element: 'Earth', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Yi', element: 'Wood', polarity: 'Yin', qi_role: 'secondary' },
    { stem: 'Gui', element: 'Water', polarity: 'Yin', qi_role: 'residual' }
  ],
  'Si': [
    { stem: 'Bing', element: 'Fire', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Geng', element: 'Metal', polarity: 'Yang', qi_role: 'secondary' },
    { stem: 'Wu', element: 'Earth', polarity: 'Yang', qi_role: 'residual' }
  ],
  'Wu': [
    { stem: 'Ding', element: 'Fire', polarity: 'Yin', qi_role: 'main' },
    { stem: 'Ji', element: 'Earth', polarity: 'Yin', qi_role: 'secondary' }
  ],
  'Wei': [
    { stem: 'Ji', element: 'Earth', polarity: 'Yin', qi_role: 'main' },
    { stem: 'Ding', element: 'Fire', polarity: 'Yin', qi_role: 'secondary' },
    { stem: 'Yi', element: 'Wood', polarity: 'Yin', qi_role: 'residual' }
  ],
  'Shen': [
    { stem: 'Geng', element: 'Metal', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Ren', element: 'Water', polarity: 'Yang', qi_role: 'secondary' },
    { stem: 'Wu', element: 'Earth', polarity: 'Yang', qi_role: 'residual' }
  ],
  'You': [
    { stem: 'Xin', element: 'Metal', polarity: 'Yin', qi_role: 'main' }
  ],
  'Xu': [
    { stem: 'Wu', element: 'Earth', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Xin', element: 'Metal', polarity: 'Yin', qi_role: 'secondary' },
    { stem: 'Ding', element: 'Fire', polarity: 'Yin', qi_role: 'residual' }
  ],
  'Hai': [
    { stem: 'Ren', element: 'Water', polarity: 'Yang', qi_role: 'main' },
    { stem: 'Jia', element: 'Wood', polarity: 'Yang', qi_role: 'secondary' }
  ]
};

// German localizations for Signs, Planets, Animals, Elements
export const DE_LOCALE: Record<string, string> = {
  'Aries': 'Widder', 'Taurus': 'Stier', 'Gemini': 'Zwillinge',
  'Cancer': 'Krebs', 'Leo': 'Löwe', 'Virgo': 'Jungfrau',
  'Libra': 'Waage', 'Scorpio': 'Skorpion', 'Sagittarius': 'Schütze',
  'Capricorn': 'Steinbock', 'Aquarius': 'Wassermann', 'Pisces': 'Fische',
  'Sun': 'Sonne', 'Moon': 'Mond', 'Mercury': 'Merkur', 'Venus': 'Venus',
  'Mars': 'Mars', 'Jupiter': 'Jupiter', 'Saturn': 'Saturn',
  'Uranus': 'Uranus', 'Neptune': 'Neptun', 'Pluto': 'Pluto', 'Ascendant': 'Aszendent',
  'Rat': 'Ratte', 'Ox': 'Ochse', 'Tiger': 'Tiger', 'Rabbit': 'Hase',
  'Dragon': 'Drache', 'Snake': 'Schlange', 'Horse': 'Pferd', 'Goat': 'Ziege',
  'Monkey': 'Affe', 'Rooster': 'Hahn', 'Dog': 'Hund', 'Pig': 'Schwein',
  'Wood': 'Holz', 'Fire': 'Feuer', 'Earth': 'Erde', 'Metal': 'Metall', 'Water': 'Wasser',
  'Yang': 'Yang', 'Yin': 'Yin'
};

export const BAZI_DESCRIPTIONS: Record<string, string> = {
  // Elements
  'Wood': 'Holz steht für Wachstum, Visionen, Flexibilität und Entwicklung. Es treibt voran und sucht nach Expansion.',
  'Fire': 'Feuer symbolisiert Leidenschaft, Dynamik, Charisma und Transformation. Es bringt Licht und Wärme, fordert aber auch Raum.',
  'Earth': 'Erde repräsentiert Stabilität, Zuverlässigkeit, Pragmatismus und Vertrauen. Sie ist der ruhende Pol und nährende Grund.',
  'Metal': 'Metall steht für Struktur, Klarheit, Entschlossenheit und Fokus. Es trennt Wichtiges von Unwichtigem.',
  'Water': 'Wasser symbolisiert Intuition, Anpassungsfähigkeit, Tiefe und Weisheit. Es findet immer seinen Weg.',
  
  // Stems
  'Jia': 'Jia (Yang-Holz): Wie ein stolzer, hochgewachsener Baum. Steht für Wachstum, Unbeugsamkeit und Führungsanspruch.',
  'Yi': 'Yi (Yin-Holz): Wie biegsames Gras oder eine Ranke. Steht für Anpassungsfähigkeit, Überlebenstalent und Netzwerken.',
  'Bing': 'Bing (Yang-Feuer): Wie die strahlende Sonne. Steht für Großzügigkeit, Offenheit, Wärme und Präsenz im Mittelpunkt.',
  'Ding': 'Ding (Yin-Feuer): Wie eine flackernde Kerze. Steht für Inspiration, feine Wahrnehmung und innere Erleuchtung.',
  'Wu': 'Wu (Yang-Erde): Wie ein massiver Berg. Steht für Unerschütterlichkeit, Stabilität, Schutz und Geduld.',
  'Ji': 'Ji (Yin-Erde): Wie weicher, fruchtbarer Ackerboden. Steht für Nähren, Produktivität, Fürsorge und Toleranz.',
  'Geng': 'Geng (Yang-Metall): Wie ein geschmiedetes Schwert oder raues Erz. Steht für Härte, Gerechtigkeit, Entschlossenheit und Kampfgeist.',
  'Xin': 'Xin (Yin-Metall): Wie edler Schmuck. Steht für Eleganz, Ästhetik, Klarheit und Wertschätzung.',
  'Ren': 'Ren (Yang-Wasser): Wie ein mächtiger Ozean oder reißender Fluss. Steht für Kraft, Dynamik, Intelligenz und unaufhaltsamen Fluss.',
  'Gui': 'Gui (Yin-Wasser): Wie feiner Morgentau oder eine Wolke. Steht für Sensibilität, Intuition, stetige Inspiration und Anpassung.',
  
  // Animals / Branches
  'Rat': 'Die Ratte (Zi) ist intelligent, charmant, anpassungsfähig und ressourcenstark. Ein Stratege im Hintergrund.',
  'Ox': 'Der Ochse (Chou) ist beharrlich, zuverlässig, methodisch und fleißig. Er baut auf einer soliden Basis.',
  'Tiger': 'Der Tiger (Yin) ist mutig, leidenschaftlich, unabhängig und unberechenbar. Er setzt starke Impulse.',
  'Rabbit': 'Der Hase (Mao) ist diplomatisch, friedliebend, elegant und feinfühlig. Er sucht Harmonie und Sicherheit.',
  'Dragon': 'Der Drache (Chen) ist stolz, charismatisch, innovativ und furchtlos. Er träumt groß und übernimmt Führung.',
  'Snake': 'Die Schlange (Si) ist tiefgründig, intuitiv, beobachtend und weise. Sie handelt überlegt und präzise.',
  'Horse': 'Das Pferd (Wu) ist freiheitsliebend, energisch, kommunikativ und abenteuerlustig. Es braucht Bewegung.',
  'Goat': 'Die Ziege (Wei) ist kreativ, mitfühlend, sanftmütig und schätzt Frieden. Sie hat einen Sinn für das Schöne.',
  'Monkey': 'Der Affe (Shen) ist clever, erfinderisch, wendig und humorvoll. Er löst Probleme mit Leichtigkeit.',
  'Rooster': 'Der Hahn (You) ist aufmerksam, ordentlich, direkt und stolz. Er liebt Klarheit und Pünktlichkeit.',
  'Pig': 'Das Schwein (Hai) ist großzügig, genießerisch, aufrichtig und friedvoll. Es glaubt an das Gute.'
};

export function getElementColor(element: string): string {
  switch (element) {
    case 'Water': return '#3498db'; // blue
    case 'Fire': return '#e74c3c'; // red
    case 'Wood': return '#2ecc71'; // green
    case 'Earth': return '#f1c40f'; // yellow
    case 'Metal': return '#95a5a6'; // gray
    default: return 'var(--theme-accent-cyan)';
  }
}

export function translate(key: string): string {
  return DE_LOCALE[key] || key;
}
