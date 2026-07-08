type AuthCardProps = {
  title: string;
  description: string;
  footer?: React.ReactNode;
};

export function AuthCard({ title, description, footer }: AuthCardProps) {
  return (
    <div className="mx-auto max-w-md card p-8">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="mt-3 text-slate-700">{description}</p>
      <form className="mt-8 space-y-4">
        <input className="w-full rounded-2xl border border-line bg-white px-4 py-3" placeholder="Email" type="email" />
        <input className="w-full rounded-2xl border border-line bg-white px-4 py-3" placeholder="Password" type="password" />
        <button className="w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">Continue</button>
      </form>
      <div className="mt-6">{footer}</div>
    </div>
  );
}
