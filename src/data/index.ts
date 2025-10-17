export interface Culture {
  id: string
  name: string
  nameArabic: string
  description: string
  languages: Language[]
  tribes: Tribe[]
  proverbs: string[]
  games: TraditionalGame[]
}

export interface Language {
  name: string
  nameArabic: string
  origin: string
  commonPhrases: CommonPhrase[]
}

export interface CommonPhrase {
  phrase: string
  translation: string
  pronunciation?: string
}

export interface Tribe {
  name: string
  description: string
  region: string
  history: string
}

export interface TraditionalGame {
  name: string
  description: string
  rules: string
  ageGroup: string
}

export interface HistoricalPeriod {
  id: string
  name: string
  startYear: number
  endYear?: number
  description: string
  events: HistoricalEvent[]
}

export interface HistoricalEvent {
  id: string
  title: string
  date: string
  description: string
  location: string
  importance: 'low' | 'medium' | 'high'
}

export interface Region {
  id: string
  name: string
  nameArabic: string
  capital: string
  area: number
  population: number
  description: string
  geography: string
  history: string
  culture: string
  economy: string
  landmarks: string[]
}

export interface HeritageItem {
  id: string
  title: string
  type: 'document' | 'photo' | 'video' | 'audio' | 'artifact'
  description: string
  date: string
  region: string
  culture: string
  period: string
  source: string
  tags: string[]
}

// Sample data
export const cultures: Culture[] = [
  {
    id: 'arabe',
    name: 'Arabe',
    nameArabic: 'عربي',
    description: 'Culture arabe mauritanienne avec ses traditions et coutumes',
    languages: [
      {
        name: 'Arabe Hassaniya',
        nameArabic: 'العربية الحسانية',
        origin: 'Dialecte arabe parlé en Mauritanie',
        commonPhrases: [
          { phrase: 'السلام عليكم', translation: 'Paix sur vous', pronunciation: 'As-salam alaykum' },
          { phrase: 'كيف حالك؟', translation: 'Comment allez-vous ?', pronunciation: 'Kayf halak?' }
        ]
      }
    ],
    tribes: [
      {
        name: 'Oulad Nacer',
        description: 'Tribu arabe importante',
        region: 'Trarza',
        history: 'Histoire de la tribu Oulad Nacer'
      }
    ],
    proverbs: [
      'الصبر مفتاح الفرج',
      'من جد وجد'
    ],
    games: [
      {
        name: 'Siga',
        description: 'Jeu traditionnel de stratégie',
        rules: 'Règles du jeu Siga',
        ageGroup: 'Tous âges'
      }
    ]
  },
  {
    id: 'berbere',
    name: 'Berbère',
    nameArabic: 'أمازيغي',
    description: 'Culture berbère amazighe de Mauritanie',
    languages: [
      {
        name: 'Tamazight',
        nameArabic: 'تمازيغت',
        origin: 'Langue berbère',
        commonPhrases: [
          { phrase: 'Azul', translation: 'Bonjour', pronunciation: 'Azul' },
          { phrase: 'Tanmirt', translation: 'Merci', pronunciation: 'Tanmirt' }
        ]
      }
    ],
    tribes: [
      {
        name: 'Zenaga',
        description: 'Tribu berbère',
        region: 'Adrar',
        history: 'Histoire de la tribu Zenaga'
      }
    ],
    proverbs: [
      'Aman iɣef d aman',
      'Taslit tettru'
    ],
    games: [
      {
        name: 'Tawla',
        description: 'Jeu de plateau traditionnel',
        rules: 'Règles du jeu Tawla',
        ageGroup: 'Enfants et adultes'
      }
    ]
  }
]

export const historicalPeriods: HistoricalPeriod[] = [
  {
    id: 'antiquity',
    name: 'Antiquité',
    startYear: -3000,
    endYear: 600,
    description: 'Les premières civilisations et peuplements en Mauritanie',
    events: [
      {
        id: 'first_settlements',
        title: 'Premiers peuplements',
        date: '3000 av. J.-C.',
        description: 'Arrivée des premiers habitants',
        location: 'Région de l\'Adrar',
        importance: 'high'
      }
    ]
  },
  {
    id: 'islamic_era',
    name: 'Ère Islamique',
    startYear: 600,
    endYear: 1500,
    description: 'L\'islamisation et les empires médiévaux',
    events: [
      {
        id: 'islam_arrival',
        title: 'Arrivée de l\'Islam',
        date: 'VIIe siècle',
        description: 'Introduction de l\'Islam en Mauritanie',
        location: 'Régions du nord',
        importance: 'high'
      }
    ]
  },
  {
    id: 'colonial_period',
    name: 'Période Coloniale',
    startYear: 1500,
    endYear: 1960,
    description: 'La colonisation française',
    events: [
      {
        id: 'french_colonization',
        title: 'Colonisation française',
        date: '1902',
        description: 'Établissement de la colonie française',
        location: 'Mauritanie',
        importance: 'high'
      }
    ]
  },
  {
    id: 'independence',
    name: 'Post-Indépendance',
    startYear: 1960,
    description: 'La Mauritanie moderne depuis l\'indépendance',
    events: [
      {
        id: 'independence',
        title: 'Indépendance de la Mauritanie',
        date: '28 novembre 1960',
        description: 'Proclamation de l\'indépendance',
        location: 'Nouakchott',
        importance: 'high'
      }
    ]
  }
]

export const regions: Region[] = [
  {
    id: 'nouakchott',
    name: 'Nouakchott',
    nameArabic: 'نواكشوط',
    capital: 'Nouakchott',
    area: 1000,
    population: 1200000,
    description: 'Capitale et plus grande ville de Mauritanie',
    geography: 'Située sur la côte atlantique',
    history: 'Fondée en 1957 comme capitale',
    culture: 'Mélange de toutes les cultures mauritaniennes',
    economy: 'Centre économique et administratif',
    landmarks: ['Mosquée de Nouakchott', 'Port de Nouakchott', 'Université de Nouakchott']
  },
  {
    id: 'trarza',
    name: 'Trarza',
    nameArabic: 'ترارزة',
    capital: 'Rosso',
    area: 67800,
    population: 300000,
    description: 'Région historique et agricole du sud-ouest',
    geography: 'Région fertile le long du fleuve Sénégal',
    history: 'Région historique importante',
    culture: 'Culture arabe dominante',
    economy: 'Agriculture et élevage',
    landmarks: ['Fleuve Sénégal', 'Ville de Rosso']
  }
]

export const heritageItems: HeritageItem[] = [
  {
    id: 'manuscript_1',
    title: 'Manuscrit coranique ancien',
    type: 'document',
    description: 'Manuscrit coranique datant du 18ème siècle',
    date: '1750',
    region: 'Adrar',
    culture: 'Arabe',
    period: 'Période pré-coloniale',
    source: 'Bibliothèque nationale',
    tags: ['religion', 'calligraphie', 'manuscrit']
  },
  {
    id: 'photo_1',
    title: 'Photo de famille traditionnelle',
    type: 'photo',
    description: 'Photographie d\'une famille mauritanienne dans les années 1950',
    date: '1950',
    region: 'Trarza',
    culture: 'Arabe',
    period: 'Période coloniale',
    source: 'Archives familiales',
    tags: ['famille', 'traditions', 'photographie']
  }
]
