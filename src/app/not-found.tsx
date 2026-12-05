import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container section not-found">
      <p className="eyebrow">404 / A SMALL DETOUR</p>
      <h1>
        This page took
        <br />a different path.
      </h1>
      <p>Let’s get you back to the work.</p>
      <Link href="/" className="button primary">
        Back to portfolio
      </Link>
    </main>
  );
}
