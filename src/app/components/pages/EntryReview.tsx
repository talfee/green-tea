import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function EntryReview() {
  const navigate = useNavigate();

  const transcript =
    sessionStorage.getItem("voiceTranscript") ||
    `Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me.

I've been thinking about this a lot lately... the way certain moments just seem to expand when you're actually present for them.`;

  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 30px",
      }}
    >
      {/* Header */}
      <h1
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "40px",
          letterSpacing: "-2px",
          color: "#fbfcf6",
          textAlign: "center",
          margin: "73px 0 24px",
        }}
      >
        review entry
      </h1>

      {/* Transcript card */}
      <div
        style={{
          width: "100%",
          background: "rgba(0,0,0,0.3)",
          borderRadius: "12px",
          padding: "14px 18px",
          flex: 1,
          overflowY: "auto",
          maxHeight: "340px",
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "-0.5px",
            color: "rgba(251,252,246,0.42)",
            margin: "0 0 10px 0",
          }}
        >
          transcript
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: "12px",
            letterSpacing: "-0.6px",
            color: "#fbfcf6",
            lineHeight: 1.65,
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {transcript}
        </p>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Action buttons */}
      <div
        style={{
          width: "100%",
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {/* Discard */}
        <button
          onClick={() => navigate("/")}
          style={{
            flex: 1,
            height: "51px",
            borderRadius: "100px",
            background: "rgba(0,0,0,0)",
            border: "1.5px solid rgba(251,252,246,0.2)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
            cursor: "pointer",
          }}
        >
          discard
        </button>

        {/* Save entry */}
        <motion.button
          onClick={() => navigate("/journal")}
          whileTap={{ scale: 0.97 }}
          style={{
            flex: 1.4,
            height: "51px",
            borderRadius: "100px",
            background: "rgba(255,255,255,0.3)",
            border: "none",
            backdropFilter: "blur(12px)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
            cursor: "pointer",
          }}
        >
          save entry
        </motion.button>
      </div>
    </div>
  );
}