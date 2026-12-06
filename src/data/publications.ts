export type Publication = {
  title: string;
  venue: string;
  year?: number;
  quartile?: string;
  authors?: string;
  doi?: string;
};

export const publications: Publication[] = [
  {
    title:
      "SME development for poverty alleviation using GIS and AHP-based multi-criteria decision analysis",
    venue: "Sustainable Futures",
    year: 2026,
    quartile: "Q1",
    authors: "Pramanik, Kayes, Fahim, Tuba",
  },
  {
    title:
      "Assessment of metro station development on urban landscape and property values: A TOD-based study in Dhaka, Bangladesh",
    venue: "Case Studies on Transport Policy",
    quartile: "Q1",
    authors: "Pramanik, Kayes, Fahim, Jany",
  },
  {
    title:
      "Travel Mode Choices in connection to Metro Station by Multinomial Logit Model: Dhaka",
    venue: "Future Cities and Environment",
    year: 2025,
    quartile: "Q2",
  },
  {
    title:
      "Investigating the Users' Perception of Metro Rail Service Quality with Machine Learning and Explainable AI: Dhaka",
    venue: "Environment and Urbanization ASIA",
    year: 2025,
    quartile: "Q2",
  },
  {
    title:
      "Investigating Post-Disaster Reconstruction since the 2011 Great East Japan Earthquake: Otsuchi-cho, Iwate Prefecture, through Timelines",
    venue: "Sustainability (MDPI)",
    year: 2024,
    doi: "10.3390/su16103907",
  },
  {
    title:
      "Knowledge of insulin use and its factors in patients with diabetes: a Bangladeshi exploratory study",
    venue: "Journal of Public Health (Springer Nature)",
    year: 2023,
  },
  {
    title:
      "Travel behavior characteristics of informal public mode users: E-rickshaw users of Rangpur city corporation",
    venue: "RTS - Recherche Transports Securite",
    year: 2023,
    doi: "10.25578/RTS_ISSN1951-6614_2023-01",
  },
  {
    title:
      "Attributes of modal choice in industrial based urban area: Savar Paurashava",
    venue: "Journal of Sustainable Development of Transport and Logistics 8(1), 63-72",
    year: 2023,
    doi: "10.14254/jsdtl.2023.8-1.5",
  },
  {
    title:
      "An Investigation of Users' Perception on Non-Motorized Transport Services in a Municipality Area: Pabna Municipality",
    venue: "Case Studies on Transport Policy",
    quartile: "Q1",
  },
  {
    title:
      "Thermal and ecological assessment based on land surface temperature and quantifying multivariate controlling factors in Bogura, Bangladesh",
    venue: "Heliyon, vol 7 issue 9",
    quartile: "Q1",
  },
  {
    title:
      "Predicting Potential Change in Land Cover and Its Effect on the Temperature of the Land Surface: Khulna City Corporation",
    venue: "Environment and Urbanization ASIA",
    year: 2022,
    quartile: "Q2",
  },
  {
    title:
      "Domestic solid waste disposal practice among the residents of a municipality area: Pabna municipality",
    venue: "DISCOVERY 58(323)",
    year: 2022,
  },
];
