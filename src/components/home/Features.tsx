// Features.tsx — the "body" of the landing page: a grid of feature cards.

// Data lives in an array so adding a card = adding one object (no copy-pasting HTML)
const features = [
  { title: "Fast Setup", text: "Vite starts the dev server in milliseconds." },
  { title: "Type Safe", text: "TypeScript catches mistakes before you run the code." },
  { title: "Utility CSS", text: "Tailwind lets you style right inside your components." },
  { title: "Backend Ready", text: "Supabase gives you a Postgres database, auth, and storage." },
  { title: "Multi Page", text: "React Router handles pages without full reloads." },
  { title: "Reusable Layout", text: "Navbar and footer are written once and shared." },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-center text-3xl font-bold text-slate-900">Why this stack?</h2>
      {/* 1 column on phones, 2 on tablets, 3 on desktop */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand">{f.title}</h3>
            <p className="mt-2 text-slate-600">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
