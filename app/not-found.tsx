import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-350 flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-5xl text-primary">404</h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist.</p>
      <Link href="/" className="mt-6 font-semibold text-primary-light underline">
        Back to home
      </Link>
    </main>
  );
}
