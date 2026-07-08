import Link from "next/link";
import { AuthCard } from "@/components/layout/AuthCard";

export default function LoginPage() {
  return (
    <main className="container-shell py-16">
      <AuthCard
        title="Welcome back"
        description="Email/password and OAuth handlers can be wired into Auth.js next."
        footer={
          <p className="text-sm text-slate-600">
            Need an account? <Link href="/register" className="font-semibold text-brand-700">Register</Link>
          </p>
        }
      />
    </main>
  );
}
