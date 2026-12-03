// Navbar.tsx — top navigation bar with a mobile menu toggle.
import { useState } from "react"; // useState stores data that can change (menu open/closed)
import { Link, NavLink } from "react-router"; // Link = go to a page without reloading
import { navItems } from "./navItems";

export default function Navbar() {
  const [open, setOpen] = useState(false); // false = mobile menu is closed

  // NavLink gives us isActive so the current page's link can look highlighted
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-brand/10 text-brand" : "text-slate-600 hover:text-brand"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo / brand name — clicking it goes home */}
        <Link to="/" className="text-lg font-bold text-brand">
          MyApp
        </Link>

        {/* Desktop links: hidden on small screens, shown from md (768px) up */}
        <div className="hidden gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Hamburger button: only visible on small screens */}
        <button
          type="button"
          onClick={() => setOpen(!open)} // flip open <-> closed
          className="rounded-md p-2 text-slate-600 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu: only rendered when open is true */}
      {open && (
        <div className="flex flex-col gap-1 border-t border-slate-200 px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={linkClass}
              onClick={() => setOpen(false)} // close menu after choosing a page
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
