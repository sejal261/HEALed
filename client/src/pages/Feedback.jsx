import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await API.get("/feedback");
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Error fetching feedback");
    }
  };

  const submit = async () => {
    if (!feedback.trim()) return;
    try {
      await API.post("/feedback", { content: feedback });
      alert("Thank you for your feedback 💙");
      setFeedback("");
      fetchFeedbacks(); // Refresh list
    } catch (err) {
      alert("Failed to submit feedback");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="glass-card max-w-2xl mx-auto text-center mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--primary-dark)' }}>We Value Your Feedback</h2>
          <p className="mb-6 text-muted">Help us improve HEALed by sharing your thoughts.</p>

          <textarea
            className="input w-full mb-6"
            placeholder="Share your experience..."
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button onClick={submit} className="btn btn-primary w-full text-lg">Submit Feedback</button>
        </div>

        {/* Public Feedback Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center text-gray-700">Community Thoughts 💬</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feedbacks.map((item) => (
              <div key={item._id} className="glass-card p-4 transition hover:scale-[1.01]">
                <p className="text-gray-800 text-lg mb-3">"{item.content}"</p>
                <div className="flex justify-between items-center text-sm text-muted border-t pt-2">
                  <span className="font-semibold text-primary">{item.userId?.name || "Anonymous"}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {feedbacks.length === 0 && (
              <p className="text-center text-muted col-span-full">Be the first to share your thoughts!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
