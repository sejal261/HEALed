import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing-hero">
      <div className="floating-shapes">
        <div style={{ width: '300px', height: '300px', background: 'var(--primary-light)', top: '-50px', left: '-50px' }}></div>
        <div style={{ width: '400px', height: '400px', background: 'var(--secondary)', bottom: '-100px', right: '-100px', animationDelay: '2s' }}></div>
      </div>

      <div className="landing-content glass-card">
        <h1 className="landing-title">HEALed</h1>
        <p className="landing-subtitle">
          Your personal sanctuary for mental wellness using the power of AI and community.
        </p>

        <div className="flex justify-center gap-4">
          <button onClick={() => navigate("/login")} className="btn btn-primary">
            Log In
          </button>
          <button onClick={() => navigate("/signup")} className="btn btn-secondary">
            Sign Up
          </button>
        </div>

        <p className="text-sm text-center" style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
          New here? Join our community today.
        </p>
      </div>
    </div>
  );
}
