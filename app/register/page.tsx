import Link from "next/link";
import { AuthCard } from "@/components/layout/AuthCard";

export default function RegisterPage() {
  return (
    <main className="container-shell py-16">
      <AuthCard
        title="Create your account"
        description="This MVP ships the UI and validation contract for registration before full auth provider wiring."
        footer={
          <p className="text-sm text-slate-600">
            Already registered? <Link href="/login" className="font-semibold text-brand-700">Log in</Link>
          </p>
        }
      />
    </main>
  );
}
