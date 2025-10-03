import { useState } from "react";
import API from "../api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/inquiries", form);
    alert("Inquiry sent. We'll respond soon (demo).");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      <h2>Contact / Inquiry</h2>
      <form className="form" onSubmit={submit}>
        <input value={form.name} placeholder="Your name" onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input value={form.email} placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} required />
        <textarea value={form.message} placeholder="Message" onChange={e => setForm({ ...form, message: e.target.value })} rows="6" required />
        <button className="btn" type="submit">Send</button>
      </form>
    </div>
  );
}
