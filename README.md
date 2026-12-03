# React + Supabase Starter Template

A multi-page starter built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Router**, and **Supabase**, bundled by **Vite**.

It comes with a landing page (Navbar → Hero → Body → Footer), four routed pages, and a Contact form that saves to a Supabase database.

---

## 1. Quick Start

```bash
npm install                 # 1. download all packages into node_modules/
cp .env.example .env        # 2. make your own env file (Windows: copy .env.example .env)
#                             3. paste your Supabase URL + anon key into .env
npm run dev                 # 4. start the dev server → http://localhost:5173
```

**Supabase setup (one time):**
1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → API**. Copy the **Project URL** and **anon public key** into `.env`.
3. Go to **SQL Editor**, paste [supabase/schema.sql](supabase/schema.sql), and click **Run**.

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Starts the local dev server with live reload     |
| `npm run build`   | Type-checks, then builds the production files into `dist/` |
| `npm run preview` | Serves the built `dist/` folder to test it      |

---

## 2. The Tech Stack in a Nutshell

| Tool             | Job                                                             |
| ---------------- | --------------------------------------------------------------- |
| **React**        | Builds the UI from small reusable pieces called *components*     |
| **TypeScript**   | JavaScript with types, so it catches mistakes before running   |
| **Tailwind CSS** | Styling with small class names like `p-4` or `text-center`       |
| **React Router** | Switches pages (`/about`, `/contact`) without reloading the browser |
| **Supabase**     | The backend: a Postgres database, plus auth, storage, and APIs   |
| **Vite**         | Runs the dev server and bundles the app for production           |

---

## 3. Folder Structure

```
react-supabase/
├── public/                 → static files served as-is (favicon, images)
├── supabase/
│   └── schema.sql          → SQL to create the database table + security rules
├── src/                    → ALL the app's source code lives here
│   ├── main.tsx            → entry point: starts React and the router
│   ├── App.tsx             → route map: which URL shows which page
│   ├── index.css           → global styles + Tailwind import + theme colors
│   ├── vite-env.d.ts       → tells TypeScript about our .env variables
│   ├── lib/
│   │   └── supabase.ts     → the single shared Supabase client
│   ├── types/
│   │   └── index.ts        → shared TypeScript data shapes (Message, NavItem)
│   ├── components/         → reusable UI pieces
│   │   ├── layout/         → parts shown on EVERY page
│   │   │   ├── Layout.tsx  → frame: Navbar + current page + Footer
│   │   │   ├── Navbar.tsx  → top menu (with mobile hamburger)
│   │   │   ├── Footer.tsx  → bottom bar
│   │   │   └── navItems.ts → the link list used by Navbar + Footer
│   │   └── home/           → sections used only on the Home page
│   │       ├── Hero.tsx    → big headline + buttons
│   │       └── Features.tsx→ the "body": grid of feature cards
│   └── pages/              → one file per route/URL
│       ├── Home.tsx        → "/"
│       ├── About.tsx       → "/about"
│       ├── Services.tsx    → "/services"
│       ├── Contact.tsx     → "/contact" (saves to Supabase)
│       └── NotFound.tsx    → any unknown URL (404)
├── index.html              → the one HTML page; React mounts into <div id="root">
├── vite.config.ts          → Vite settings: React + Tailwind plugins, "@" alias
├── tsconfig.json           → TypeScript rules
├── package.json            → project info, scripts, and package list
├── .env.example            → template for your secret keys (copy to .env)
└── .gitignore              → files Git should NOT upload (node_modules, .env)
```

### What each folder is for

| Folder | In a nutshell |
| --- | --- |
| `public/` | Files copied straight to the website without changes. Use `/favicon.svg` to reference them. |
| `supabase/` | Database stuff. Holds the SQL you run in the Supabase dashboard. |
| `src/` | Everything you code. Vite only processes files in here (plus `index.html`). |
| `src/lib/` | Setup for outside services. Here, the Supabase connection is created **once** and imported everywhere. |
| `src/types/` | The "shape" of our data, shared across files so they all agree. |
| `src/components/` | Reusable building blocks. They do not own a URL. |
| `src/components/layout/` | Parts that wrap every page: navbar and footer. |
| `src/components/home/` | Sections that make up the landing page. |
| `src/pages/` | One component per URL. Pages combine components into a full screen. |

**Rule of thumb:** *pages* = what the user navigates to. *Components* = pieces those pages are built from. *lib* = connections to outside services. *types* = data shapes.

---

## 4. How It All Connects (the flow)

```
index.html
  └─ loads src/main.tsx
       └─ <BrowserRouter> turns on URL routing
            └─ <App />  (route map)
                 └─ <Layout />  (Navbar + Footer)
                      └─ <Outlet />  ← the matching page appears here
                           ├─ "/"         → Home (Hero + Features)
                           ├─ "/about"    → About
                           ├─ "/services" → Services
                           ├─ "/contact"  → Contact ──► supabase.from("messages").insert()
                           └─ "*"         → NotFound
```

---

## 5. Code Explained, Line by Line

### `src/main.tsx`: the entry point
```tsx
import { StrictMode } from "react";            // dev-only checker that warns about bad patterns
import { createRoot } from "react-dom/client"; // connects React to the real browser page
import { BrowserRouter } from "react-router";  // turns on URL-based pages
import App from "./App";                        // our route map
import "./index.css";                           // load Tailwind + global CSS once

createRoot(document.getElementById("root")!)    // find <div id="root"> in index.html
  .render(                                      // draw the app inside it
    <StrictMode>
      <BrowserRouter>                           {/* must wrap anything that uses routes/links */}
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
```
The `!` tells TypeScript "trust me, this element exists".

### `src/App.tsx`: the routes
```tsx
<Routes>                                          // container for all route rules
  <Route element={<Layout />}>                    // parent with no path: wraps all children in Layout
    <Route index element={<Home />} />            // "index" = the default child → "/"
    <Route path="about" element={<About />} />    // "/about"
    <Route path="services" element={<Services />} />
    <Route path="contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />     // "*" catches every unmatched URL (404)
  </Route>
</Routes>
```
**To add a page:** create `src/pages/Blog.tsx`, add `<Route path="blog" element={<Blog />} />`, then add `{ label: "Blog", to: "/blog" }` to `navItems.ts`.

### `src/components/layout/Layout.tsx`: the shared frame
```tsx
<div className="flex min-h-screen flex-col">  // full-height column
  <Navbar />                                    // always on top
  <main className="flex-1">                     // flex-1 = take up leftover space (pushes footer down)
    <Outlet />                                  // React Router puts the current page HERE
  </main>
  <Footer />                                    // always at the bottom
</div>
```

### `src/components/layout/Navbar.tsx`: navigation
```tsx
const [open, setOpen] = useState(false);       // state: is the mobile menu open?
<Link to="/">MyApp</Link>                       // Link = change page with no browser reload
<NavLink to={item.to} end className={linkClass}>// NavLink = Link that knows if it's the active page
                                                // "end" makes "/" active only on exactly "/"
<div className="hidden md:flex">                // hidden on phones, flex row on ≥768px
<button onClick={() => setOpen(!open)}>         // toggle the mobile menu
{open && ( ... )}                               // render the mobile menu only if open is true
```

### `src/components/layout/Footer.tsx`
```tsx
const year = new Date().getFullYear();          // auto copyright year
{navItems.map((item) => <Link ... />)}          // loop through the same link list as the Navbar
```
`.map()` turns an array of data into an array of elements. Each item needs a unique `key`.

### `src/components/home/Hero.tsx` and `Features.tsx`: landing sections
```tsx
const features = [{ title, text }, ...];        // data kept in an array, not hard-coded HTML
<div className="grid sm:grid-cols-2 lg:grid-cols-3">  // responsive: 1 → 2 → 3 columns
  {features.map((f) => <div key={f.title}>...</div>)}
```

### `src/lib/supabase.ts`: database connection
```ts
import { createClient } from "@supabase/supabase-js"; // official SDK
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // read from .env (must start with VITE_)
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = createClient(supabaseUrl, supabaseAnonKey); // one client, shared everywhere
```
The **anon key is safe in the browser**. What protects the data is **Row Level Security (RLS)** in the database, not hiding the key. Never put the `service_role` key in frontend code.

### `src/pages/Contact.tsx`: talking to Supabase
```tsx
const [form, setForm] = useState<NewMessage>(emptyForm);    // typed form state
const handleChange = (e) =>
  setForm({ ...form, [e.target.name]: e.target.value });    // copy the form, update one field by input "name"

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();                                       // stop the page reload
  const { error } = await supabase.from("messages").insert(form); // = SQL INSERT
  if (error) setStatus("error"); else setStatus("sent");    // show feedback
};
```
**Other common Supabase calls:**
```ts
await supabase.from("messages").select("*");                  // read all rows
await supabase.from("messages").select("*").eq("id", 1);      // WHERE id = 1
await supabase.from("messages").update({ name: "X" }).eq("id", 1);
await supabase.from("messages").delete().eq("id", 1);
await supabase.auth.signUp({ email, password });              // register
await supabase.auth.signInWithPassword({ email, password });  // login
await supabase.auth.signOut();                                // logout
```

### `supabase/schema.sql`
```sql
create table public.messages (...);                      -- the table
alter table public.messages enable row level security;   -- lock it down by default
create policy "Anyone can send a message"                -- then open ONLY inserts
  on public.messages for insert to anon, authenticated with check (true);
```

### `src/index.css`: Tailwind v4
```css
@import "tailwindcss";              /* v4: this one line replaces the old @tailwind directives */
@theme { --color-brand: #059669; }  /* custom color → usable as bg-brand, text-brand, etc. */
```
Tailwind v4 needs **no `tailwind.config.js`**. Configuration lives in CSS via `@theme`.

### `vite.config.ts`
```ts
plugins: [react(), tailwindcss()],                       // enable JSX + Tailwind
alias: { "@": path.resolve(import.meta.dirname, "src") } // "@/lib/supabase" = "src/lib/supabase"
```

---

## 6. Interview Cheat Sheet

| Question | Short answer |
| --- | --- |
| What is a component? | A function that returns UI (JSX). Reusable, like a custom HTML tag. |
| What are props? | Inputs passed into a component, like function arguments. |
| What is state (`useState`)? | Data that can change. When it changes, React re-renders the UI. |
| What does `useEffect` do? | Runs side effects (like fetching data) after render. |
| Why `key` in `.map()`? | Helps React track which list item changed. |
| `Link` vs `<a>`? | `Link` switches pages without a full browser reload (SPA). |
| What is an SPA? | Single Page App. One HTML page, and JavaScript swaps the content. |
| Why TypeScript? | It catches type errors early, gives better autocomplete, and code is easier to maintain. |
| Why Tailwind? | It's fast to style, keeps design consistent, and has no separate CSS files to manage. |
| What is Supabase? | An open-source Firebase alternative built on PostgreSQL (DB, Auth, Storage, Realtime). |
| What is RLS? | Row Level Security. Database rules that decide who can read or write each row. |
| Why `VITE_` prefix? | Vite only exposes env variables starting with `VITE_` to the browser. |
| Why one Supabase client in `lib/`? | It avoids many connections and gives one place to configure it. |
