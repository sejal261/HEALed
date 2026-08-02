import { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function Music() {
  const [playing, setPlaying] = useState(null); // stores the current frequency ID
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  const frequencies = [
    { id: 396, hz: 396, name: "Liberating Guilt & Fear", color: "#ef4444" }, // Red
    { id: 417, hz: 417, name: "Facilitating Change", color: "#f97316" }, // Orange
    { id: 432, hz: 432, name: "Miracle Tone of Nature", color: "#84cc16" }, // Lime
    { id: 528, hz: 528, name: "Transformation & Repair", color: "#10b981" }, // Emerald 
    { id: 639, hz: 639, name: "Connecting / Relationships", color: "#06b6d4" }, // Cyan
    { id: 741, hz: 741, name: "Awakening Intuition", color: "#3b82f6" }, // Blue
    { id: 852, hz: 852, name: "Returning to Spiritual Order", color: "#8b5cf6" }, // Violet
    { id: 963, hz: 963, name: "Divine Consciousness", color: "#d946ef" }, // Fuchsia
  ];

  useEffect(() => {
    // Cleanup on unmount
    return () => stopFrequency();
  }, []);

  const playFrequency = (freq) => {
    if (playing === freq.id) {
      stopFrequency();
      return;
    }

    stopFrequency(); // Stop any currently playing sound

    // Initialize Audio Context
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioCtxRef.current;

    // Create Oscillator
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine"; // Pure tone
    osc.frequency.setValueAtTime(freq.hz, ctx.currentTime);

    // Smooth Fade In
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 1); // 30% volume

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();

    oscillatorRef.current = osc;
    gainNodeRef.current = gain;
    setPlaying(freq.id);
  };

  const stopFrequency = () => {
    if (oscillatorRef.current && gainNodeRef.current && audioCtxRef.current) {
      const gain = gainNodeRef.current;
      const osc = oscillatorRef.current;
      const ctx = audioCtxRef.current;

      // Smooth Fade Out
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);

      osc.stop(ctx.currentTime + 1);

      setTimeout(() => {
        osc.disconnect();
        gain.disconnect();
      }, 1000);

      oscillatorRef.current = null;
    }
    setPlaying(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary)' }}>Frequency Healing</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Select a Solfeggio frequency to align your energy. These pure tones are designed to balance your mind and body.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {frequencies.map((freq) => (
            <div
              key={freq.id}
              onClick={() => playFrequency(freq)}
              className={`glass-card p-6 cursor-pointer transition-all hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden ${playing === freq.id ? 'ring-4' : ''}`}
              style={{
                borderColor: playing === freq.id ? freq.color : 'transparent',
                boxShadow: playing === freq.id ? `0 0 20px ${freq.color}40` : 'var(--shadow-md)'
              }}
            >
              {/* Visualizer Circle */}
              <div
                className="absolute w-full h-full opacity-10"
                style={{
                  background: `radial-gradient(circle, ${freq.color} 0%, transparent 70%)`,
                  transform: playing === freq.id ? 'scale(1.5)' : 'scale(0.8)',
                  transition: 'transform 1s ease-in-out'
                }}
              ></div>

              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4 text-white font-bold relative z-10"
                style={{ background: freq.color }}
              >
                {playing === freq.id ? 'll' : '▶'}
              </div>

              <h3 className="text-2xl font-bold mb-1 relative z-10" style={{ color: 'var(--text-main)' }}>{freq.hz} Hz</h3>
              <p className="text-sm font-medium relative z-10" style={{ color: 'var(--text-muted)' }}>{freq.name}</p>
            </div>
          ))}
        </div>

        {playing && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 glass-card px-8 py-3 flex items-center gap-4 animate-bounce-in shadow-2xl z-50">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
            <span className="font-bold text-lg" style={{ color: 'var(--primary-dark)' }}>
              Playing {frequencies.find(f => f.id === playing)?.hz} Hz...
            </span>
            <button
              onClick={() => stopFrequency()}
              className="ml-4 px-4 py-1 rounded-full text-white text-sm font-bold hover:opacity-90"
              style={{ background: 'var(--accent)' }}
            >
              Stop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
