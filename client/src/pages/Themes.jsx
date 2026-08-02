import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

export default function Themes() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: "light", name: "Light Mode", icon: "☀️", color: "#f8fafc", textColor: "#1e293b" },
    { id: "dark", name: "Dark Mode", icon: "🌙", color: "#1e293b", textColor: "#f1f5f9" },
    { id: "nature", name: "Nature Mode", icon: "🌿", color: "#f7fee7", textColor: "#1a2e05" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--primary-dark)' }}>Customize Your Experience</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {themes.map((t) => (
            <div
              key={t.id}
              className={`glass-card p-8 text-center cursor-pointer transition-transform hover:scale-105 ${theme === t.id ? 'ring-4 ring-primary' : ''}`}
              onClick={() => setTheme(t.id)}
              style={{ background: t.color, border: theme === t.id ? '2px solid var(--primary)' : '1px solid transparent' }}
            >
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{t.icon}</div>
              <h3 className="text-xl font-bold" style={{ color: t.textColor }}>{t.name}</h3>
              {theme === t.id && <p className="mt-2 font-bold" style={{ color: 'var(--primary)' }}>Active</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
