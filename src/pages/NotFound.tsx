// NotFound.tsx — shown for any URL that doesn't match a route (404 page).
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="text-6xl font-extrabold text-brand">404</h1>
      <p className="mt-4 text-slate-600">This page does not exist.</p>
      <Link to="/" className="mt-8 inline-block font-semibold text-brand hover:underline">
        ← Back to Home
      </Link>
    </section>
  );
}
