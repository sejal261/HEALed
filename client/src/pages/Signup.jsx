import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return alert("Password must be at least 6 characters");
    if (!/^\d{10}$/.test(form.phone)) return alert("Phone number must be 10 digits");

    try {
      await API.post("/auth/signup", form);
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="landing-hero">
      <div className="glass-card" style={{ width: '400px' }}>
        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Join HEALed</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">Full Name</label>
            <input
              required
              type="text"
              className="input"
              placeholder="John Doe"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="label">Email Address</label>
            <input
              required
              type="email"
              className="input"
              placeholder="you@example.com"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="label">Password</label>
            <input
              required
              type="password"
              className="input"
              placeholder="Min 6 chars"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="label">Phone Number</label>
            <input
              required
              type="tel"
              className="input"
              placeholder="1234567890"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <button className="btn btn-primary w-full">Create Account</button>
        </form>
        <p className="text-center text-sm" style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Already have an account? <span onClick={() => navigate("/login")} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Log In</span>
        </p>
      </div>
    </div>
  );
}
