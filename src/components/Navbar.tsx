"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { Lang, href, title, t, navigation } from "@/lib/i18n";
export default function Navbar({ lang }: { lang: Lang }) {
  const pathname = usePathname()
    .replace(/^\/bn(?=\/|$)/, "")
    .replace(/^\/|\/$/g, "");
  const [open, setOpen] = useState(false);
  return (
    <header className="mast">
      <div className="container bar">
        <Link className="brand" href={href(lang)}>
          {site.labName}
        </Link>
        <button
          className="menu"
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {t(lang, "Menu", "মেনু")}
        </button>
        <nav
          id="site-nav"
          aria-label={t(lang, "Main menu", "প্রধান মেনু")}
          className={open ? "open" : ""}
        >
          {Object.keys(navigation)
            .filter(Boolean)
            .map((k) => (
              <Link
                key={k}
                aria-current={pathname === k ? "page" : undefined}
                onClick={() => setOpen(false)}
                href={href(lang, k)}
              >
                {title(lang, k)}
              </Link>
            ))}
        </nav>
        <Link
          className="lang"
          lang={lang === "bn" ? "en" : "bn"}
          href={href(lang === "bn" ? "en" : "bn", pathname)}
        >
          {lang === "bn" ? "English" : "বাংলা"}
        </Link>
      </div>
    </header>
  );
}
