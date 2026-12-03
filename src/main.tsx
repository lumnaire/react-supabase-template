// main.tsx — the ENTRY POINT. This is the first file that runs.
import { StrictMode } from "react"; // StrictMode warns about bad patterns while developing
import { createRoot } from "react-dom/client"; // connects React to the real HTML page
import { BrowserRouter } from "react-router"; // enables page URLs like /about, /contact
import App from "./App"; // our main component that holds the routes
import "./index.css"; // load Tailwind + global styles once for the whole app

// Find <div id="root"> in index.html and render the app inside it
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
