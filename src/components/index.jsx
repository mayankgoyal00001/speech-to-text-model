import React, { useEffect } from "react";

const Home = () => {

  useEffect(() => {
    const socket = window.io(); // Assuming socket.io is included in public/index.html
    const translatedInput = document.getElementById("translatedText");

    socket.on("prediction", (data) => {
      translatedInput.value = data.text;
    });

    return () => socket.disconnect();
  }, []);

  const handleReset = () => {
    document.getElementById("translatedText").value = "";
  };

  const handleSpeak = () => {
    const text = document.getElementById("translatedText").value;
    if (!text.trim()) return;
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    utterance.voice = voices.find((v) => v.name.includes("Female")) || voices[0];
    speechSynthesis.speak(utterance);
  };

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "radial-gradient(circle at top left, #fce1e4, #e0f7fa, #e4f3d4)", minHeight: "100vh", display: "flex", flexDirection: "column", color: "#333" }}>
      
      {/* Navbar */}
      <nav className="navbar navbar-light" style={{ background: "rgba(255,255,255,0.4)", backdropFilter: "blur(10px)", boxShadow: "0 4px 30px rgba(0,0,0,0.1)" }}>
        <div className="container d-flex justify-content-center">
          <h1 className="m-0" style={{ fontWeight: 700, fontSize: "2.8rem", textAlign: "center", background: "linear-gradient(90deg, #f48fb1, #ba68c8, #81d4fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Signify
          </h1>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem 1rem" }}>
        <div className="container">
          <div style={{ background: "rgba(255,255,255,0.5)", borderRadius: "20px", padding: "2rem", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", backdropFilter: "blur(15px)", border: "1px solid rgba(255,255,255,0.4)" }}>
            <h2 className="text-center mb-4" style={{ color: "#555" }}>Live Sign Language → Text</h2>

            {/* Video Feed */}
            <div style={{ borderRadius: "16px", overflow: "hidden", border: "2px solid rgba(0,0,0,0.05)", marginBottom: "1rem", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
              <img src="/video_feed" alt="Live Video Feed" className="img-fluid w-100" />
            </div>

            {/* Controls */}
            <div className="d-flex gap-2">
              <input id="translatedText" className="form-control" placeholder="Translated text here" style={{ background: "rgba(255,255,255,0.6)", border: "none", borderRadius: "12px", color: "#333" }} />
              <button onClick={handleReset} className="btn" style={{ borderRadius: "12px", fontWeight: 600, background: "#ffd1dc", border: "none", color: "#333", boxShadow: "0 4px 14px rgba(0,0,0,0.1)", transition: "transform 0.15s ease, background 0.2s ease" }}>
                Reset
              </button>
              <button onClick={handleSpeak} className="btn" style={{ borderRadius: "12px", fontWeight: 600, background: "#c8e6c9", border: "none", color: "#333", boxShadow: "0 4px 14px rgba(0,0,0,0.1)", transition: "transform 0.15s ease, background 0.2s ease" }}>
                Speak
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", fontSize: "0.9rem", padding: "1rem", color: "rgba(0,0,0,0.6)" }}>
        Developed for B.Tech Final Year Project 2024
      </footer>
    </div>
  );
};

export default Home;
