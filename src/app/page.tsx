import type { Metadata } from "next";
import { Showcase } from "@/components/showcase";
import { lab } from "@/data/lab";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: site.labName,
  description: lab.tagline,
  openGraph: {
    title: site.labName,
    description: lab.tagline,
    type: "website",
    locale: "en_US",
    siteName: site.labName,
  },
};

export default function HomePage() {
  return <Showcase />;
}
