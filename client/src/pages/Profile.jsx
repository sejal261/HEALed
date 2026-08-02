import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Profile() {
  // State for editable profile stats
  const [stats, setStats] = useState({ age: "", weight: "", height: "" });
  // State for read-only user details
  const [user, setUser] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    API.get("/user/profile").then((res) => {
      // Set stats from the nested profile object
      setStats(res.data.profile || {});
      // Set basic user details
      setUser({
        name: res.data.name,
        email: res.data.email,
        phone: res.data.phone
      });
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put("/user/profile", stats);
    alert("Profile updated!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="glass-card max-w-lg mx-auto p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--primary)' }}>My Profile</h2>
            <p className="text-muted">Manage your personal details and health stats</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            {/* Section 1: Personal Details (Read-only) */}
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-700">
                👤 Personal Details
              </h3>
              <div className="grid gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <input className="input w-full bg-gray-100 text-gray-600 cursor-not-allowed" value={user.name} readOnly />
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <input className="input w-full bg-gray-100 text-gray-600 cursor-not-allowed" value={user.email} readOnly />
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <input className="input w-full bg-gray-100 text-gray-600 cursor-not-allowed" value={user.phone} readOnly />
                </div>
              </div>
            </div>

            <div className="border-t my-2"></div>

            {/* Section 2: Health Stats (Editable) */}
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-700">
                ❤️ Health Stats
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="label">Age</label>
                  <input
                    placeholder="21"
                    className="input w-full"
                    value={stats.age || ""}
                    onChange={(e) => setStats({ ...stats, age: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Weight (kg)</label>
                  <input
                    placeholder="60"
                    className="input w-full"
                    value={stats.weight || ""}
                    onChange={(e) => setStats({ ...stats, weight: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Height (cm)</label>
                  <input
                    placeholder="170"
                    className="input w-full"
                    value={stats.height || ""}
                    onChange={(e) => setStats({ ...stats, height: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <button className="btn btn-primary w-full mt-4 text-lg py-3 shadow-lg transform transition hover:-translate-y-1">
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
