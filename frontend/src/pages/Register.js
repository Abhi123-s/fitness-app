import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/register", form);
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    }
  };

  return (
    <>
      <h2>Register</h2>
      <form className="form" onSubmit={submit}>
        <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input required type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn" type="submit">Register</button>
      </form>
    </>
  );
}
