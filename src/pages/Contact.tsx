// Contact.tsx — a form that SAVES data into Supabase ("/contact").
import { useState, type ChangeEvent, type FormEvent } from "react";
import { supabase } from "@/lib/supabase"; // our shared database client
import type { NewMessage } from "@/types";

const emptyForm: NewMessage = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<NewMessage>(emptyForm); // what the user typed
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // One change handler for all inputs: uses the input's "name" to know which field to update
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // stop the browser from reloading the page
    setStatus("sending");

    // INSERT INTO messages (name, email, message) VALUES (...)
    const { error } = await supabase.from("messages").insert(form);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("sent");
      setForm(emptyForm); // clear the form
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-brand focus:outline-none";

  return (
    <section className="mx-auto max-w-xl px-4 py-20">
      <h1 className="text-4xl font-bold text-slate-900">Contact</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required className={inputClass} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className={inputClass} />
        <textarea name="message" placeholder="Message" rows={5} value={form.message} onChange={handleChange} required className={inputClass} />
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
        {/* Feedback messages */}
        {status === "sent" && <p className="text-emerald-600">Thanks! Your message was saved.</p>}
        {status === "error" && <p className="text-red-600">Something went wrong. Check your Supabase keys/table.</p>}
      </form>
    </section>
  );
}
