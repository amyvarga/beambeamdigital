import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Beam Beam Digital",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="section page-section not-found">
      <div className="content">
        <h1>Whoops, this is a broken link</h1>
        <p>
          The page you were looking for doesn&apos;t exist or has moved.
          Please <Link href="/">return home</Link>.
        </p>
        <p>
          <Link href="/" className="btn animate-fill">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
