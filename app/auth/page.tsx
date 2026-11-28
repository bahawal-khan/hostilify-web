import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/Auth";

export const metadata: Metadata = { title: "Log in or create account" };

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AuthForm />
    </Suspense>
  );
}
