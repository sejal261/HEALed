import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function History() {
  const [activities, setActivities] = useState([]);
  const [newActivity, setNewActivity] = useState({ type: "Walking", duration: "" });

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    const res = await API.get("/activity");
    setActivities(res.data);
  };

  const handleLog = async (e) => {
    e.preventDefault();
    if (!newActivity.duration) return;
    await API.post("/activity", newActivity);
    setNewActivity({ type: "Walking", duration: "" });
    fetchActivities();
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case "Walking": return "🏃‍♀️";
      case "Yoga": return "🧘‍♀️";
      case "Exercise": return "💪";
      default: return "📅";
    }
  };

  // Calculate total minutes
  const totalMinutes = activities.reduce((acc, curr) => acc + curr.duration, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="flex flex-col md:flex-row gap-6">

          {/* Left: Log Activity Form */}
          <div className="w-full md:w-1/3">
            <div className="glass-card mb-6">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--primary)' }}>Log Activity</h2>
              <form onSubmit={handleLog} className="flex flex-col gap-4">
                <div>
                  <label className="label">Activity Type</label>
                  <select
                    className="input w-full"
                    value={newActivity.type}
                    onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value })}
                  >
                    <option value="Walking">Walking 🏃‍♀️</option>
                    <option value="Yoga">Yoga 🧘‍♀️</option>
                    <option value="Exercise">Exercise 💪</option>
                  </select>
                </div>
                <div>
                  <label className="label">Duration (mins)</label>
                  <input
                    type="number"
                    className="input w-full"
                    placeholder="e.g. 30"
                    value={newActivity.duration}
                    onChange={(e) => setNewActivity({ ...newActivity, duration: Number(e.target.value) })}
                  />
                </div>
                <button className="btn btn-primary w-full">Log Session</button>
              </form>
            </div>

            <div className="glass-card bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
              <h3 className="text-lg font-bold opacity-90 mb-1">Total Active Time</h3>
              <p className="text-4xl font-bold">{totalMinutes} <span className="text-lg font-normal">mins</span></p>
              <p className="text-sm opacity-80 mt-2">Keep moving! ✨</p>
            </div>
          </div>

          {/* Right: Activity History List */}
          <div className="w-full md:w-2/3 glass-card">
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--primary-dark)' }}>Activity History</h2>

            {activities.length === 0 ? (
              <p className="text-center text-muted py-8">No activities logged yet. Start today!</p>
            ) : (
              <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto custom-scrollbar p-2">
                {activities.map((activity) => (
                  <div key={activity._id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition hover:shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-2xl">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-800">{activity.type}</h4>
                        <p className="text-sm text-muted">{new Date(activity.date).toLocaleDateString()} • {new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-xl text-primary">{activity.duration}</span>
                      <span className="text-xs text-muted block">mins</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
