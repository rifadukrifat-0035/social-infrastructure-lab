"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CodeXml,
  Compass,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Search,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { lab } from "@/data/lab";
import { projects } from "@/data/projects";
import { publications, type Publication } from "@/data/publications";
import { team } from "@/data/team";

const navigation = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "team", label: "Team" },
  { id: "publications", label: "Publications" },
  { id: "join-us", label: "Join us" },
  { id: "contact", label: "Contact" },
];

function Navigation() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5] },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-paper/95 backdrop-blur">
      <div className="site-container flex min-h-[4.5rem] items-center justify-between gap-5">
        <a
          aria-label={`${site.labName} home`}
          className="flex items-center gap-3 font-semibold tracking-tight text-ink"
          href="#home"
          onClick={closeMenu}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-teal text-white">
            <Compass aria-hidden="true" size={19} />
          </span>
          <span className="hidden sm:inline">{site.labName}</span>
          <span className="sm:hidden">SIL</span>
        </a>
        <button
          aria-controls="site-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="focus-ring rounded-lg border border-slate-300 p-2 text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
        <nav
          aria-label="Main navigation"
          className={`${open ? "block" : "hidden"} absolute left-0 right-0 top-full border-b border-slate-200 bg-paper px-5 pb-4 shadow-lg lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          id="site-navigation"
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-1">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  aria-current={active === id ? "location" : undefined}
                  className={`focus-ring block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active === id
                      ? "bg-teal/10 text-teal"
                      : "text-slate-700 hover:bg-slate-100 hover:text-ink"
                  }`}
                  href={`#${id}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2 lg:pt-0">
              <a className="button button-small w-full lg:w-auto" href="#contact" onClick={closeMenu}>
                Get in touch <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title" id={`${id}-heading`}>{title}</h2>
    </div>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-pattern relative isolate overflow-hidden border-b border-slate-200"
      id="home"
    >
      <div className="site-container relative grid min-h-[610px] items-center gap-12 py-20 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/80 px-4 py-2 text-sm font-medium text-teal shadow-sm">
            <span className="size-2 rounded-full bg-coral" />
            {site.department}
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-6xl lg:text-7xl" id="hero-title">
            <span className="text-teal">{site.labName}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700 sm:text-xl">
            {lab.tagline}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="button" href="#research">
              Explore research <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a className="button button-secondary" href="#join-us">
              Join the lab <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
          <p className="mt-8 text-sm text-slate-600">
            {site.university} <span aria-hidden="true">·</span> {site.address}
          </p>
        </div>
        <div aria-hidden="true" className="hero-art hidden lg:block">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-core">
            <span className="hero-core-mark"><Compass size={39} strokeWidth={1.4} /></span>
            <span>Everyday<br />community life</span>
          </div>
          <span className="hero-node hero-node-health"><span />Health</span>
          <span className="hero-node hero-node-mobility"><span />Mobility</span>
          <span className="hero-node hero-node-public"><span />Public space</span>
          <span className="hero-node hero-node-education"><span />Education</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section aria-labelledby="about-heading" className="section-space" id="about">
      <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">The lab</p>
          <h2 className="section-title" id="about-heading">About the lab</h2>
          <p className="mt-5 text-sm font-medium leading-6 text-slate-600">
            {site.department}<br />
            {site.university}
          </p>
        </Reveal>
        <Reveal className="space-y-5 border-l-2 border-coral/70 pl-6 sm:pl-8">
          {lab.about.map((paragraph) => (
            <p className="text-lg leading-8 text-slate-700" key={paragraph}>{paragraph}</p>
          ))}
          <p className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-teal">
            <MapPin aria-hidden="true" size={17} /> {site.address}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ResearchAreas() {
  const icons = [Microscope, Compass, Globe, MapPin];
  return (
    <section aria-labelledby="research-heading" className="section-space bg-white" id="research">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            eyebrow="Areas of inquiry"
            id="research"
            title="Research Areas"
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lab.researchAreas.map((area, index) => {
            const Icon = icons[index];
            return (
              <Reveal className="h-full" key={area.title}>
                <article className="research-card h-full">
                  <span className="research-icon"><Icon aria-hidden="true" size={22} /></span>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
                    {area.title}
                  </h3>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section aria-labelledby="projects-heading" className="section-space" id="projects">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            eyebrow="In practice"
            id="projects"
            title="Projects"
          />
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal className="h-full" key={project.title}>
              <article className="project-card h-full">
                <div className="mb-8 flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-teal/10 text-teal">
                    {index === 0 ? <BriefcaseBusiness aria-hidden="true" size={20} /> : <Compass aria-hidden="true" size={20} />}
                  </span>
                  <span className={`status-badge ${project.status === "Ongoing" ? "status-live" : "status-done"}`}>
                    {project.status === "Ongoing" && <span className="size-1.5 rounded-full bg-current" />}
                    {project.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                  {project.title}
                </h3>
                {(project.funder || project.period) && (
                  <p className="mt-6 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
                    {[project.funder, project.period].filter(Boolean).join(" · ")}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, label, icon: Icon }: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  const isEmail = href.startsWith("mailto:");
  return (
    <a
      aria-label={label}
      className="social-link"
      href={href}
      rel={isEmail ? undefined : "noreferrer"}
      target={isEmail ? undefined : "_blank"}
    >
      <Icon aria-hidden="true" size={17} />
    </a>
  );
}

function Team() {
  const socialIcons = {
    email: Mail,
    googleScholar: GraduationCap,
    researchGate: Microscope,
    linkedin: BriefcaseBusiness,
    github: CodeXml,
    website: Globe,
  } as const;
  const socialLabels = {
    email: "Email",
    googleScholar: "Google Scholar",
    researchGate: "ResearchGate",
    linkedin: "LinkedIn",
    github: "GitHub",
    website: "Personal website",
  } as const;

  return (
    <section aria-labelledby="team-heading" className="section-space bg-white" id="team">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            eyebrow="People"
            id="team"
            title="Team"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          {team.map((member, index) => (
            <Reveal key={member.name}>
              <article className="team-card">
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div aria-hidden="true" className={`avatar ${index === 1 ? "avatar-warm" : ""}`}>
                    {member.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-teal">{member.role}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-ink">
                      {member.name}
                    </h3>
                    {member.credentials && (
                      <p className="mt-1 text-sm text-slate-600">{member.credentials}</p>
                    )}
                    {member.education && (
                      <p className="mt-1 text-sm text-slate-600">{member.education}</p>
                    )}
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Interests</p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {member.interests.map((interest) => (
                          <li className="interest-chip" key={interest}>{interest}</li>
                        ))}
                      </ul>
                    </div>
                    {member.awards && (
                      <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Awards</p>
                        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-700">
                          {member.awards.map((award) => <li key={award}>{award}</li>)}
                        </ul>
                      </div>
                    )}
                    {member.memberships && (
                      <p className="mt-4 text-sm leading-6 text-slate-700">
                        {member.memberships.join(" · ")}
                      </p>
                    )}
                    <ul aria-label={`${member.name} links`} className="mt-5 flex gap-2">
                      {Object.entries(member.links).map(([key, href]) => {
                        if (!href) return null;
                        const name = key as keyof typeof socialIcons;
                        return (
                          <li key={key}>
                            <SocialLink
                              href={href}
                              icon={socialIcons[name]}
                              label={`${member.name}: ${socialLabels[name]}`}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function groupByYear(items: Publication[]) {
  return [...items]
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
    .reduce<Record<string, Publication[]>>((groups, publication) => {
      const year = publication.year?.toString() ?? "Year not listed";
      (groups[year] ??= []).push(publication);
      return groups;
    }, {});
}

function Publications() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return publications;
    return publications.filter((publication) =>
      [publication.title, publication.venue, publication.authors, publication.year?.toString()]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);
  const grouped = groupByYear(filtered);

  return (
    <section aria-labelledby="publications-heading" className="section-space" id="publications">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected work"
              id="publications"
              title="Selected Publications"
            />
            <label className="search-field mb-10 sm:mb-14">
              <Search aria-hidden="true" size={18} />
              <span className="sr-only">Search publications</span>
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search publications"
                type="search"
                value={query}
              />
            </label>
          </div>
        </Reveal>
        <div aria-live="polite" className="space-y-10">
          {Object.entries(grouped).map(([year, entries]) => (
            <div className="grid gap-5 md:grid-cols-[140px_1fr]" key={year}>
              <h3 className="font-display text-xl font-semibold text-teal">{year}</h3>
              <ol className="divide-y divide-slate-200 border-t border-slate-200">
                {entries.map((publication) => (
                  <li className="publication-row" key={publication.title}>
                    <BookOpen aria-hidden="true" className="mt-1 shrink-0 text-coral" size={19} />
                    <div className="min-w-0">
                      <h4 className="font-semibold leading-6 text-ink">{publication.title}</h4>
                      {publication.authors && (
                        <p className="mt-1 text-sm text-slate-600">{publication.authors}</p>
                      )}
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-700">
                        <span className="italic">{publication.venue}</span>
                        {publication.quartile && (
                          <span className="quartile-badge">{publication.quartile}</span>
                        )}
                        {publication.doi && (
                          <a
                            className="doi-link"
                            href={`https://doi.org/${publication.doi}`}
                            rel="noreferrer"
                            target="_blank"
                          >
                            DOI <ArrowUpRight aria-hidden="true" size={13} />
                          </a>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-slate-700">
              No publications match “{query}”. Try a different search.
            </p>
          )}
        </div>
        <p className="mt-8 text-sm text-slate-600">
          {site.pi.googleScholar ? (
            <a className="text-link" href={site.pi.googleScholar} rel="noreferrer" target="_blank">
              Full list on Google Scholar <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span>Full list on Google Scholar</span>
          )}
        </p>
      </div>
    </section>
  );
}

function JoinUs() {
  return (
    <section aria-labelledby="join-us-heading" className="section-space bg-teal text-white" id="join-us">
      <div className="site-container grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <Reveal>
          <p className="eyebrow eyebrow-light">Work with us</p>
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl" id="join-us-heading">
            Join the lab
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-teal-50">
            {lab.joinUs}
          </p>
        </Reveal>
        <Reveal>
          <a className="button button-light" href={`mailto:${site.officeEmail}`}>
            Contact the lab <Mail aria-hidden="true" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="section-space" id="contact">
      <div className="site-container grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Find us</p>
          <h2 className="section-title" id="contact-heading">Contact the lab</h2>
          <p className="mt-4 max-w-md leading-7 text-slate-700">
            Social Infrastructure Lab<br />
            {site.department}<br />
            {site.university}
          </p>
        </Reveal>
        <Reveal className="flex flex-col justify-center gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-soft sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
              <MapPin aria-hidden="true" size={20} />
            </span>
            <div>
              <h3 className="font-semibold text-ink">Address</h3>
              <p className="mt-1 text-slate-700">{site.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-coral/15 text-coral">
              <Mail aria-hidden="true" size={20} />
            </span>
            <div>
              <h3 className="font-semibold text-ink">Office email</h3>
              <a className="mt-1 inline-block break-all text-link" href={`mailto:${site.officeEmail}`}>
                {site.officeEmail}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-7">
      <div className="site-container flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-ink">{site.labName}</p>
        <p>{site.department} · {site.address}</p>
      </div>
    </footer>
  );
}

export function Showcase() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <ResearchAreas />
        <Projects />
        <Team />
        <Publications />
        <JoinUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
