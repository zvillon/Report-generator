import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <Logo className="size-7" />
        Report Generator
      </Link>
      <section className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-foreground/5 sm:p-10">
        <header className="mb-8 flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted">{subtitle}</p>
        </header>
        {children}
      </section>
    </main>
  );
}
