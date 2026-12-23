import type { Metadata } from "next";
import Link from "next/link";
import Logo from "./components/Logo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <Logo className="size-20 drop-shadow-lg" />
      <h1 className="text-4xl tracking-tight sm:text-6xl">
        <span className="font-bold">Report</span>{" "}
        <span className="font-light text-primary">Generator</span>
      </h1>
      <p className="max-w-md text-lg text-muted">
        Sign in or create an account to work with your reports.
      </p>
      <nav className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/login"
          className="rounded-lg bg-primary px-6 py-3 font-medium text-surface transition-colors hover:bg-primary-hover"
        >
          Log in
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-field bg-surface px-6 py-3 font-medium transition-colors hover:border-primary hover:text-primary"
        >
          Create an account
        </Link>
      </nav>
    </main>
  );
}
