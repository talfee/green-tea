import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";

const ENTRIES: Record<string, { title: string; date: string; transcript: string; questions: string[] }> = {
  "1": {
    title: "evening reflections",
    date: "March 28, 9:32pm",
    transcript: `Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken.

I've been thinking about this a lot lately... the way certain moments just seem to expand when you're actually present for them. Like this morning, I noticed the light through the window and just... stopped. I don't do that enough. Stop, I mean. There's always something pulling at attention — a notification, a task, a worry about tomorrow. But in that moment with the light, none of it mattered.`,
    questions: [
      "When did you last truly stop and let yourself just be?",
      "What tends to pull you back from moments like this one?",
      "If you designed one small ritual for presence, what would it look like?",
    ],
  },
  "2": {
    title: "evening reflections",
    date: "March 27, 9:32pm",
    transcript: `Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken.

I've been thinking about this a lot lately... the way certain moments just seem to expand when you're actually present for them.`,
    questions: [
      "What was the most significant moment of today?",
      "What emotion stayed with you longest?",
      "What would you like to do differently tomorrow?",
    ],
  },
};

const DEFAULT_ENTRY = ENTRIES["1"];

export function ViewEntry() {
  const { id = "1" } = useParams();
  const navigate = useNavigate();
  const entry = ENTRIES[id] ?? DEFAULT_ENTRY;

  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        padding: "0 28px 20px",
      }}
    >
      {/* Back + meta */}
      <button
        onClick={() => navigate("/journal")}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          marginTop: "48px",
          marginBottom: "16px",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          fontSize: "12px",
          letterSpacing: "-0.5px",
          color: "rgba(251,252,246,0.42)",
          cursor: "pointer",
          display: "block",
        }}
      >
        ← back
      </button>

      {/* Title + date */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "15px",
          letterSpacing: "-0.75px",
          color: "#fbfcf6",
          margin: "0 0 4px 0",
        }}
      >
        {entry.title}
      </p>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          fontSize: "10px",
          letterSpacing: "-0.5px",
          color: "#d9d9d9",
          margin: "0 0 20px 0",
        }}
      >
        {entry.date}
      </p>

      {/* Transcript card */}
      <div
        style={{
          background: "rgba(0,0,0,0.3)",
          borderRadius: "12px",
          padding: "14px 18px",
          marginBottom: "16px",
          maxHeight: "340px",
          overflowY: "auto",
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
          {entry.transcript}
        </p>
      </div>

      {/* Questions card */}
      <div
        style={{
          background: "rgba(0,0,0,0.3)",
          borderRadius: "13px",
          padding: "14px 18px 16px",
          position: "relative",
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "-0.5px",
            color: "rgba(251,252,246,0.42)",
            margin: "0 0 12px 0",
          }}
        >
          questions
        </p>
        <div style={{ marginBottom: "20px" }}>
          {entry.questions.map((q, i) => (
            <p
              key={i}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: "12px",
                letterSpacing: "-0.6px",
                color: "#fbfcf6",
                lineHeight: 1.55,
                margin: i > 0 ? "14px 0 0 0" : "0",
              }}
            >
              {q}
            </p>
          ))}
        </div>

        {/* Reflect button */}
        <motion.button
          onClick={() => navigate("/recording")}
          whileTap={{ scale: 0.97 }}
          style={{
            width: "100%",
            height: "51px",
            borderRadius: "100px",
            background: "rgba(255,255,255,0.18)",
            border: "none",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
            cursor: "pointer",
            marginTop: "4px",
          }}
        >
          reflect →
        </motion.button>
      </div>
    </div>
  );
}