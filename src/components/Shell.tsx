import "@/app/globals.css";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import { site } from "@/config/site";
import { Lang, t } from "@/lib/i18n";
import Navbar from "./Navbar";
import { Container } from "./ui";
export function Footer() {
  return (
    <footer>
      <Container>
        <strong>{site.labName}</strong>
        <p>
          {site.department}
          <br />
          {site.university}
          <br />
          {site.address}
        </p>
      </Container>
    </footer>
  );
}
export function Shell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body>
        <a className="skip" href="#main">
          {t(lang, "Skip to content", "মূল অংশে যান")}
        </a>
        <Navbar lang={lang} />
        <main id="main" tabIndex={-1}>
          <Container>{children}</Container>
        </main>
        <Footer />
      </body>
    </html>
  );
}
