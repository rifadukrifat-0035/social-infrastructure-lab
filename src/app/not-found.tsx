import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-20 text-center">
      <div>
        <p className="eyebrow">404 · Page not found</p>
        <h1 className="section-title mt-3">This page isn’t here.</h1>
        <p className="mt-4 max-w-md text-slate-700">
          The page may have moved or the address may be incorrect.
        </p>
        <Link className="button mt-7" href="/">Return to the lab</Link>
      </div>
    </main>
  );
}
