export type ResearchArea = { title: string };

export const lab = {
  tagline: "Planning the facilities and networks that support everyday community life.",
  about: [
    "The lab studies social infrastructure — including health, education, public space, mobility and community services — in the context of Bangladeshi cities and towns.",
    "Our work brings together planning research and spatial analysis to better understand how these facilities and networks support everyday community life.",
  ],
  researchAreas: [
    { title: "Public Health and Planning" },
    { title: "Transport, Mobility and Accessibility" },
    { title: "Urban Environment and Disaster Resilience" },
    { title: "Small-Town and Regional Development" },
  ] satisfies ResearchArea[],
  joinUs:
    "URP students and collaborators interested in social infrastructure and planning research are welcome to get in touch.",
  draft: true,
} as const;
