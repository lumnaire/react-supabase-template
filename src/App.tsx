// App.tsx — the ROUTE MAP. Decides which page shows for each URL.
import { Routes, Route } from "react-router"; // Routes = list of routes, Route = one URL rule
import Layout from "@/components/layout/Layout"; // shared Navbar + Footer wrapper
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <Routes>
      {/* Parent route: every child below is shown INSIDE Layout (Navbar on top, Footer below) */}
      <Route element={<Layout />}>
        <Route index element={<Home />} /> {/* "/"         */}
        <Route path="about" element={<About />} /> {/* "/about"    */}
        <Route path="services" element={<Services />} /> {/* "/services" */}
        <Route path="contact" element={<Contact />} /> {/* "/contact"  */}
        <Route path="*" element={<NotFound />} /> {/* any other URL = 404 */}
      </Route>
    </Routes>
  );
}
