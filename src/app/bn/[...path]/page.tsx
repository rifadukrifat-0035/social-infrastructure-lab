import { metadata, Structured } from "@/lib/seo";
import { site } from "@/config/site";
import { Screen, paths } from "@/lib/routes";
export const dynamicParams = false;
export function generateStaticParams() {
  return paths();
}
export function generateMetadata({ params }: { params: { path: string[] } }) {
  return metadata("bn", params.path);
}
export default function Page({ params }: { params: { path: string[] } }) {
  return (
    <>
      {params.path.join("/") === "people/" + site.pi.slug && (
        <Structured person />
      )}
      <Screen lang="bn" path={params.path} />
    </>
  );
}
