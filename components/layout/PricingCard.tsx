type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
};

export function PricingCard({ name, price, description, features }: PricingCardProps) {
  return (
    <article className="card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">{name}</p>
      <div className="mt-4 flex items-end gap-2">
        <h2 className="text-4xl font-semibold">{price}</h2>
        <span className="pb-1 text-slate-500">/ month</span>
      </div>
      <p className="mt-3 text-slate-700">{description}</p>
      <ul className="mt-6 space-y-3 text-sm text-slate-700">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <button className="mt-8 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
        Choose plan
      </button>
    </article>
  );
}
