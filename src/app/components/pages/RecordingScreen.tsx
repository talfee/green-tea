import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

// Extend Window for webkit prefix
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

export function RecordingScreen() {
  const navigate = useNavigate();
  const [elapsed, setElapsed] = useState(0);
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [micError, setMicError] = useState<string | null>(null);
  const [bars] = useState(() =>
    Array.from({ length: 32 }, (_, i) => ({ i, phase: Math.random() * Math.PI * 2, freq: 0.4 + Math.random() * 0.8 }))
  );
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  // Timer
  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Speech recognition
  useEffect(() => {
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setMicError("Speech recognition is not supported in this browser. Try Chrome.");
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      let finalAdd = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalAdd += result[0].transcript;
        } else {
          interim += result[0].transcript;
        }
      }
      if (finalAdd) {
        setFinalTranscript((prev) => {
          const joined = (prev + " " + finalAdd).trim();
          return joined;
        });
      }
      setInterimTranscript(interim);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "not-allowed") {
        setMicError("Microphone access was denied. Please allow mic access and try again.");
      } else if (event.error !== "no-speech") {
        setMicError(`Speech error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      // Restart if still on this page (continuous mode can stop)
      if (recognitionRef.current) {
        try { recognitionRef.current.start(); } catch {}
      }
    };

    try {
      recognition.start();
    } catch (e) {
      setMicError("Could not start microphone.");
    }

    return () => {
      recognitionRef.current = null;
      try { recognition.stop(); } catch {}
    };
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [finalTranscript, interimTranscript]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const handleEnd = () => {
    const fullTranscript = (finalTranscript + " " + interimTranscript).trim();
    if (recognitionRef.current) {
      recognitionRef.current.onend = null;
      try { recognitionRef.current.stop(); } catch {}
      recognitionRef.current = null;
    }
    sessionStorage.setItem("voiceTranscript", fullTranscript || "");
    navigate("/entry-review");
  };

  const displayText = finalTranscript || interimTranscript;

  return (
    <div
      style={{
        height: "calc(100vh - 80px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 28px",
      }}
    >
      {/* Timer */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          fontSize: "12px",
          letterSpacing: "-0.5px",
          color: "rgba(251,252,246,0.42)",
          marginTop: "48px",
          marginBottom: "0",
        }}
      >
        {formatTime(elapsed)}
      </p>

      {/* "listening..." */}
      <motion.h1
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "40px",
          letterSpacing: "-2px",
          color: "#fbfcf6",
          textAlign: "center",
          margin: "28px 0 0 0",
        }}
      >
        listening...
      </motion.h1>

      {/* Waveform */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "3px",
          height: "40px",
          margin: "24px 0 20px",
        }}
      >
        {bars.map(({ i, phase, freq }) => (
          <motion.div
            key={i}
            animate={{ scaleY: [0.12, 0.7, 0.12] }}
            transition={{
              duration: freq * 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (phase / (Math.PI * 2)) * freq * 1.2,
            }}
            style={{
              width: "3px",
              height: "40px",
              borderRadius: "2px",
              background: "rgba(251,252,246,0.6)",
              transformOrigin: "center",
            }}
          />
        ))}
      </div>

      {/* Transcript card */}
      <div
        ref={transcriptRef}
        style={{
          width: "100%",
          background: "rgba(0,0,0,0.3)",
          borderRadius: "12px",
          padding: "14px 18px",
          flex: 1,
          overflowY: "auto",
          minHeight: "100px",
        }}
      >
        {micError ? (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "-0.6px",
              color: "rgba(251,252,246,0.6)",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            {micError}
          </p>
        ) : !displayText ? (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "-0.6px",
              color: "rgba(251,252,246,0.35)",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            start speaking...
          </p>
        ) : (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "-0.6px",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            <span style={{ color: "#fbfcf6" }}>{finalTranscript}</span>
            {finalTranscript && interimTranscript ? " " : ""}
            <span style={{ color: "rgba(251,252,246,0.5)" }}>{interimTranscript}</span>
            {/* blinking cursor */}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.75, repeat: Infinity }}
              style={{
                display: "inline-block",
                width: "2px",
                height: "12px",
                background: "rgba(251,252,246,0.6)",
                marginLeft: "2px",
                verticalAlign: "middle",
                borderRadius: "1px",
              }}
            />
          </p>
        )}
      </div>

      {/* end recording */}
      <motion.button
        onMouseDown={handleEnd}
        onTouchStart={(e) => { e.preventDefault(); handleEnd(); }}
        whileTap={{ scale: 0.97 }}
        style={{
          width: "100%",
          height: "51px",
          borderRadius: "100px",
          background: "rgba(0,0,0,0)",
          border: "1.5px solid rgba(251,252,246,0.28)",
          backdropFilter: "blur(12px)",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "15px",
          letterSpacing: "-0.75px",
          color: "#fbfcf6",
          cursor: "pointer",
          marginTop: "16px",
          marginBottom: "20px",
          flexShrink: 0,
        }}
      >
        end recording
      </motion.button>
    </div>
  );
}