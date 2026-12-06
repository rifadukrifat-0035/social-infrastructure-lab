export const categories = {
  health: { label: "Health", bn: "স্বাস্থ্য", color: "#ab5e54" },
  education: { label: "Education", bn: "শিক্ষা", color: "#54819c" },
  community: {
    label: "Community and religious",
    bn: "সামাজিক ও ধর্মীয়",
    color: "#957ca0",
  },
  recreation: {
    label: "Recreation and open space",
    bn: "বিনোদন ও উন্মুক্ত স্থান",
    color: "#58916a",
  },
  markets: {
    label: "Markets and public services",
    bn: "বাজার ও জনসেবা",
    color: "#bf963d",
  },
};
export type Dataset = {
  features: {
    geometry: { coordinates: [number, number] };
    properties: {
      name: string;
      category: keyof typeof categories;
      source: string;
      survey_date: string | null;
      license: string;
    };
  }[];
};
