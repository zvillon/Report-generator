import type { Metadata } from "next";
import Link from "next/link";
import AuthCard from "../components/AuthCard";
import LogIn from "./Login";

export const metadata: Metadata = {
  title: "Log in",
  description:
    "Log in to Report Generator with your email and password to access your account and work with your reports.",
  robots: { index: false },
};

export default function LogInPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Log in to work with your reports.">
      <LogIn />
      <p className="mt-6 border-t border-line pt-6 text-center text-sm text-muted">
        No account yet?{" "}
        <Link
          href="/register"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Create one
        </Link>
      </p>
    </AuthCard>
  );
}
