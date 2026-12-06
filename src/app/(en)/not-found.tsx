import Link from "next/link";
export default function Missing() {
  return (
    <>
      <h1>Page not found</h1>
      <Link href="/">Return home</Link>
    </>
  );
}
