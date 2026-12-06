import { metadata, Structured } from "@/lib/seo";
import { Screen } from "@/lib/routes";
export function generateMetadata() {
  return metadata("bn");
}
export default function Page() {
  return (
    <>
      <Structured />
      <Screen lang="bn" />
    </>
  );
}
