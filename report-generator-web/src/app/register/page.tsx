import type { Metadata } from "next";
import Link from "next/link";
import AuthCard from "../components/AuthCard";
import Register from "./Register";

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Create a Report Generator account with your email and a password, so you can sign in and start working with your reports.",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Start building reports in a minute."
    >
      <Register />
      <p className="mt-6 border-t border-line pt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
