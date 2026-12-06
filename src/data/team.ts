import { site } from "@/config/site";

export type TeamMember = {
  name: string;
  credentials?: string;
  role: string;
  education?: string;
  interests: string[];
  awards?: string[];
  memberships?: string[];
  initials: string;
  links: {
    email?: string;
    googleScholar?: string;
    researchGate?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
};

export const team: TeamMember[] = [
  {
    name: site.pi.name,
    credentials: site.pi.credentials,
    role: site.pi.designation,
    interests: [
      "Public Health and Planning",
      "Transportation and Public Health",
    ],
    awards: [
      "MEXT Scholarship (Japan, 2023)",
      "Kubota Fund (Nippon Koei Grant), Japan, 2025",
    ],
    memberships: ["Member, Bangladesh Institute of Planners"],
    initials: "AF",
    links: {
      email: site.officeEmail,
      googleScholar: site.pi.googleScholar,
      researchGate: site.pi.researchGate,
    },
  },
  {
    name: "Md. Rifadul Islam Rifat",
    role: "Student Research Assistant",
    education: "Undergraduate (BURP), PUST",
    interests: [
      "GeoAI",
      "Remote sensing",
      "Urban heat and climate resilience",
    ],
    initials: "MR",
    links: {
      linkedin: "https://linkedin.com/in/rifadul-rifat",
      github: "https://github.com/rifadukrifat-0035",
      website: "https://rifadukrifat-0035.github.io/rifat-portfolio",
    },
  },
];
