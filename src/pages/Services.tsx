// Services.tsx — page that lists services ("/services").
const services = [
  { name: "Web Development", desc: "Responsive sites and web apps." },
  { name: "Database Design", desc: "Tables, relations, and security rules in Supabase." },
  { name: "System Integration", desc: "Connecting apps, APIs, and data together." },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-4xl font-bold text-slate-900">Services</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.name} className="rounded-xl bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">{s.name}</h2>
            <p className="mt-2 text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
