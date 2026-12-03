// Hero.tsx — the big first section of the landing page (headline + call-to-action buttons).
import { Link } from "react-router";

export default function Hero() {
  return (
    <section className="bg-linear-to-b from-emerald-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-24 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
          React · TypeScript · Tailwind · Supabase
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
          Build faster with a clean starter
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          A multi-page template with routing, reusable layout, and a database ready to go.
        </p>
        {/* Two buttons: main action + secondary action */}
        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Get Started
          </Link>
          <Link
            to="/about"
            className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:border-brand"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
