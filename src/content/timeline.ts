export interface TimelineItem {
  year: string | null;
  fr: string;
  ht: string;
  en: string;
  es: string;
  isUpcoming?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    year: "1987",
    fr: "Naissance à Saint-Michel-de-l'Attalaye",
    ht: "Li fèt Sen Michèl Latalay",
    en: "Born in Saint-Michel-de-l'Attalaye, Haiti",
    es: "Nace en Saint-Michel-de-l'Attalaye, Haití",
  },
  {
    year: "1992",
    fr: "Premières chansons, à 5 ans",
    ht: "Li kòmanse chante a 5 an",
    en: "Starts singing at age 5",
    es: "Empieza a cantar a los 5 años",
  },
  {
    year: null,
    fr: "Formation au Cemuchca Institut de Musique puis à l'Université Musique de Limbé",
    ht: "Li fòme nan Cemuchca Institut de Musique, apre sa nan Université Musique de Limbé",
    en: "Trains at Cemuchca Music Institute, then Université Musique de Limbé",
    es: "Se forma en el Instituto de Música Cemuchca y luego en la Université Musique de Limbé",
  },
  {
    year: "2013",
    fr: "« Nan lari a »",
    ht: "« Nan lari a »",
    en: '"Nan lari a" released',
    es: 'Lanza "Nan lari a"',
  },
  {
    year: "2014",
    fr: "Joue devant Jackito, qui salue sa prestation (18 mars)",
    ht: "Li jwe devan Jackito ki felisite l (18 mas)",
    en: "Performs for Jackito, who praises his performance (March 18)",
    es: "Actúa ante Jackito, quien elogia su actuación (18 de marzo)",
  },
  {
    year: "2016",
    fr: "« Nwèl gou fyèl »",
    ht: "« Nwèl gou fyèl »",
    en: '"Nwèl gou fyèl"',
    es: '"Nwèl gou fyèl"',
  },
  {
    year: "2017",
    fr: "« Lanmou fèm san wont » avec TWA-7",
    ht: "« Lanmou fèm san wont » ak TWA-7",
    en: '"Lanmou fèm san wont" with TWA-7',
    es: '"Lanmou fèm san wont" con TWA-7',
  },
  {
    year: "2020",
    fr: "« Gade pa boule je »",
    ht: "« Gade pa boule je »",
    en: '"Gade pa boule je"',
    es: '"Gade pa boule je"',
  },
  {
    year: "2023",
    fr: "« Bra ouvè »",
    ht: "« Bra ouvè »",
    en: '"Bra ouvè"',
    es: '"Bra ouvè"',
  },
  {
    year: "2026",
    fr: "« MAP DEPLIMEN'W »",
    ht: "« MAP DEPLIMEN'W »",
    en: '"MAP DEPLIMEN\'W"',
    es: '"MAP DEPLIMEN\'W"',
  },
  {
    year: "Next",
    fr: "« My Baby Man » — bientôt",
    ht: "« My Baby Man » — talè konsa",
    en: '"My Baby Man" — coming soon',
    es: '"My Baby Man" — muy pronto',
    isUpcoming: true,
  },
];
