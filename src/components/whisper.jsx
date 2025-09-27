import React, { useEffect, useState } from "react";

const VoiceToSign = () => {
  const [socket, setSocket] = useState(null);
  const [recognizedText, setRecognizedText] = useState("Press a button to start listening...");
  const [signImage, setSignImage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    const socketIo = window.io(); // Assuming socket.io script is in public/index.html
    setSocket(socketIo);

    socketIo.on("text_update", (data) => {
      setRecognizedText(data.text || "");
      if (data.image_path) setSignImage(data.image_path);
    });

    socketIo.on("disconnect", () => {
      setIsStreaming(false);
      console.log("Disconnected from server.");
    });

    return () => socketIo.disconnect();
  }, []);

  const startMode = (mode) => {
    if (isStreaming) return;
    setIsStreaming(true);
    setRecognizedText("Listening...");
    socket.emit("start_listening", { mode });
  };

  const stopStreaming = () => {
    if (!isStreaming) return;
    setIsStreaming(false);
    socket.emit("stop_listening");
    setRecognizedText("Stopped.");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", padding: "20px", backgroundColor: "#333", color: "white", minHeight: "100vh" }}>
      <div style={{ maxWidth: "800px", margin: "auto", background: "#444", padding: "20px", borderRadius: "10px" }}>
        <h1>Hearing Impairment Assistant</h1>
        
        <div id="controls" style={{ marginBottom: "20px" }}>
          <button onClick={() => startMode("google")} style={buttonStyle}>Start Google SR</button>
          <button onClick={() => startMode("whisper")} style={buttonStyle}>Start Whisper</button>
          <button onClick={stopStreaming} style={buttonStyle}>Stop</button>
        </div>

        <div id="output">
          <p id="recognized-text" style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px", color: "#ffcc00" }}>
            {recognizedText}
          </p>
          {signImage && (
            <img id="sign-image" src={signImage} alt="Sign Language" style={{ maxWidth: "100%", height: "auto", border: "2px solid #666", borderRadius: "5px", marginTop: "10px" }} />
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable button style
const buttonStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  margin: "5px",
  cursor: "pointer",
  backgroundColor: "#555",
  color: "white",
  border: "none",
  borderRadius: "5px"
};

export default VoiceToSign;
