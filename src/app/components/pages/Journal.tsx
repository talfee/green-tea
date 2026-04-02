import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

const ENTRIES = [
  {
    id: "1",
    title: "evening reflections",
    date: "March 28, 9:32pm",
    preview: "Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken...",
  },
  {
    id: "2",
    title: "evening reflections",
    date: "March 27, 9:32pm",
    preview: "Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken...",
  },
  {
    id: "3",
    title: "evening reflections",
    date: "March 26, 9:32pm",
    preview: "Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken...",
  },
  {
    id: "4",
    title: "evening reflections",
    date: "March 25, 9:32pm",
    preview: "Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken...",
  },
];

export function Journal() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.preview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        padding: "44px 28px 20px",
      }}
    >
      {/* Search bar */}
      <div
        style={{
          background: "rgba(0,0,0,0.25)",
          borderRadius: "38px",
          padding: "12px 20px",
          marginBottom: "20px",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(251,252,246,0.12)",
        }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="search by keyword..."
          style={{
            background: "none",
            border: "none",
            outline: "none",
            width: "100%",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
          }}
        />
      </div>

      {/* Entry list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {filtered.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate(`/journal/${entry.id}`)}
            style={{
              background: "rgba(0,0,0,0.3)",
              borderRadius: "12px",
              padding: "16px 18px",
              cursor: "pointer",
              minHeight: "111px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                letterSpacing: "-0.75px",
                color: "#fbfcf6",
                margin: "0 0 3px 0",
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
                color: "rgba(251,252,246,0.42)",
                margin: "0 0 8px 0",
              }}
            >
              {entry.date}
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: "12px",
                letterSpacing: "-0.6px",
                color: "#fbfcf6",
                margin: 0,
                lineHeight: 1.55,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {entry.preview}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
