export type ProjectStatus = "Ongoing" | "Completed";

export type Project = {
  title: string;
  funder?: string;
  period?: string;
  status: ProjectStatus;
};

export const projects: Project[] = [
  {
    title:
      "Exploring the Spatial Pattern of Small and Medium sized Manufacturing Industries for Poverty Alleviation in Bangladesh: Pabna, Sirajganj and Kushtia Districts",
    funder: "Ministry of Planning",
    period: "2023–2025",
    status: "Ongoing",
  },
  {
    title:
      "Behavioral Aspect of Multimodal Travel in industrial based Urban areas of Bangladesh: Savar Paurashava",
    status: "Completed",
  },
  {
    title:
      "Smartphone Addiction, Attitudes and Purpose of Use among Students of Secondary and Higher Secondary Institutions",
    status: "Completed",
  },
];
