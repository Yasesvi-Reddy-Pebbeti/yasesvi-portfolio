import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell error-page">
      <p className="eyebrow">404 / Page not found</p>
      <h1>
        A path without
        <br />a destination<span className="accent">.</span>
      </h1>
      <p>
        This page doesn&apos;t exist. You can explore the project archive or
        return home.
      </p>
      <div className="hero-actions">
        <Link href="/" className="button primary">
          Return home ↗
        </Link>
        <Link href="/projects" className="button">
          Explore projects ↗
        </Link>
      </div>
    </div>
  );
}
