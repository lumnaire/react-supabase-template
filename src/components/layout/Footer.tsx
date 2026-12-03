// Footer.tsx — bottom section shown on every page.
import { Link } from "react-router";
import { navItems } from "./navItems";

export default function Footer() {
  const year = new Date().getFullYear(); // auto-updating copyright year

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <p className="text-sm text-slate-500">© {year} MyApp. Built with React + Supabase.</p>
        <ul className="flex gap-4">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-sm text-slate-500 hover:text-brand">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
