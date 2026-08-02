import { useNavigate } from "react-router-dom";
import ImageCarousel from "../components/ImageCarousel";
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <ImageCarousel />

      <div className="container" style={{ padding: '2rem 0' }}>
        <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>ABOUT HEALed</h3>

        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <p style={{ color: 'var(--text-main)', lineHeight: '1.8' }}>
            HEALed is a student-focused mental wellness platform designed to reduce stress,
            improve emotional health, and provide personalized support through AI-driven conversations,
            community engagement, and self-care tools.
          </p>
        </div>

        <div className="text-center">
          <button onClick={() => navigate("/chat")} className="btn btn-primary btn-lg">
            Start Chatting Now
          </button>
        </div>
      </div>
    </div>
  );
}
