import { ProfileSetupForm } from "@/components/dashboard/ProfileSetupForm";

export default function ProfilePage() {
  return (
    <main className="container-shell py-16">
      <div className="mb-8 max-w-2xl space-y-3">
        <span className="pill">Profile Setup</span>
        <h1 className="text-4xl font-semibold">Create a baseline the calorie logic can trust</h1>
      </div>
      <ProfileSetupForm />
    </main>
  );
}
