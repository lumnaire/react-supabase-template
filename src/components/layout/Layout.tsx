// Layout.tsx — the page "frame": Navbar on top, page content in the middle, Footer at the bottom.
import { Outlet } from "react-router"; // Outlet = "put the current page here"
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    // flex column + min-h-screen keeps the footer at the bottom even on short pages
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
