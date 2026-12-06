import { metadata, Structured } from "@/lib/seo";
import { Screen } from "@/lib/routes";
export function generateMetadata() {
  return metadata("en");
}
export default function Page() {
  return (
    <>
      <Structured />
      <Screen lang="en" />
    </>
  );
}
