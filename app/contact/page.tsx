export default function ContactPage() {
  return (
    <main className="container-shell py-16">
      <div className="card max-w-2xl p-8">
        <span className="pill">Contact</span>
        <h1 className="mt-4 text-4xl font-semibold">Talk to the NutriTrack team</h1>
        <form className="mt-8 grid gap-4">
          <input className="rounded-2xl border border-line bg-white px-4 py-3" placeholder="Name" />
          <input className="rounded-2xl border border-line bg-white px-4 py-3" placeholder="Email" type="email" />
          <textarea className="min-h-36 rounded-2xl border border-line bg-white px-4 py-3" placeholder="How can we help?" />
          <button className="w-fit rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">Send message</button>
        </form>
      </div>
    </main>
  );
}
