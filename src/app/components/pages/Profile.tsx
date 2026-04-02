import { motion } from "motion/react";

export function Profile() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        padding: "0 28px 20px",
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
          margin: "92px 0 40px",
        }}
      >
        profile
      </h1>

      {/* Edit Appearance button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.18)",
          border: "none",
          borderRadius: "100px",
          height: "51px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "12px",
          cursor: "pointer",
          backdropFilter: "blur(12px)",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
          }}
        >
          edit appearance
        </span>
      </motion.button>

      {/* Feedback Form button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.18)",
          border: "none",
          borderRadius: "100px",
          height: "51px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          backdropFilter: "blur(12px)",
          marginBottom: "24px",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.75px",
            color: "#fbfcf6",
          }}
        >
          feedback form
        </span>
      </motion.button>
    </div>
  );
}