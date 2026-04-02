import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function Home() {
  const navigate = useNavigate();
  const [isHolding, setIsHolding] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startHold = () => {
    setIsHolding(true);
    holdTimer.current = setTimeout(() => {
      navigate("/recording");
    }, 600);
  };

  const endHold = () => {
    setIsHolding(false);
    if (holdTimer.current) clearTimeout(holdTimer.current);
  };

  return (
    <div
      style={{
        height: "calc(100vh - 80px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        userSelect: "none",
      }}
    >
      {/* "how are you?" — centered */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.h1
          animate={{ opacity: isHolding ? 0.45 : 1 }}
          transition={{ duration: 0.3 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "40px",
            letterSpacing: "-2px",
            color: "#fbfcf6",
            textAlign: "center",
            textShadow: "0px 4px 10px rgba(0,0,0,0.25)",
            margin: 0,
          }}
        >
          how are you?
        </motion.h1>
      </div>

      {/* Hold-to-record button */}
      <div style={{ width: "100%", paddingBottom: "28px", position: "relative" }}>
        {/* Pulse rings */}
        {isHolding && (
          <>
            <motion.div
              initial={{ opacity: 0.35, scaleX: 1, scaleY: 1 }}
              animate={{ opacity: 0, scaleX: 1.12, scaleY: 1.7 }}
              transition={{ duration: 0.7, repeat: Infinity, ease: "easeOut" }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "100px",
                border: "1.5px solid rgba(251,252,246,0.4)",
                pointerEvents: "none",
              }}
            />
            <motion.div
              initial={{ opacity: 0.35, scaleX: 1, scaleY: 1 }}
              animate={{ opacity: 0, scaleX: 1.12, scaleY: 1.7 }}
              transition={{ duration: 0.7, repeat: Infinity, ease: "easeOut", delay: 0.22 }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "100px",
                border: "1.5px solid rgba(251,252,246,0.25)",
                pointerEvents: "none",
              }}
            />
          </>
        )}

        <motion.button
          onMouseDown={startHold}
          onMouseUp={endHold}
          onMouseLeave={endHold}
          onTouchStart={(e) => { e.preventDefault(); startHold(); }}
          onTouchEnd={endHold}
          animate={{
            backgroundColor: isHolding
              ? "rgba(251,252,246,0.2)"
              : "rgba(251,252,246,0.1)",
          }}
          transition={{ duration: 0.2 }}
          style={{
            width: "100%",
            height: "51px",
            borderRadius: "100px",
            border: "none",
            backdropFilter: "blur(14px)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              letterSpacing: "-0.75px",
              color: "#fbfcf6",
              textShadow: "0px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            start recording
          </span>
        </motion.button>
      </div>
    </div>
  );
}
