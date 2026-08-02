import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="landing-hero">
      <div className="glass-card" style={{ width: '400px' }}>
        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Log In to HEALed</h2>
        <form onSubmit={handleSubmit}>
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
              placeholder="••••••••"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <button className="btn btn-primary w-full">Log In</button>
        </form>
        <p className="text-center text-sm" style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Don't have an account? <span onClick={() => navigate("/signup")} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
