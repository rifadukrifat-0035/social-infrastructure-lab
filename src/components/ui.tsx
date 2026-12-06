import Link from "next/link";
import type { ReactNode } from "react";
export function Container({ children }: { children: ReactNode }) {
  return <div className="container">{children}</div>;
}
export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Card({ children }: { children: ReactNode }) {
  return <article className="card">{children}</article>;
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}
export function Button({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="button" href={to}>
      {children}
    </Link>
  );
}
export function PageHeader({ children }: { children: ReactNode }) {
  return (
    <header className="pagehead">
      <h1>{children}</h1>
    </header>
  );
}
