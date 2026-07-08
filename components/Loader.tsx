"use client";

import { motion } from "framer-motion";

const tips = [
  "Analyzing your resume structure...",
  "Matching skills with job requirements...",
  "Calculating ATS compatibility score...",
  "Identifying improvement opportunities...",
  "Generating optimized bullet points...",
  "Finalizing your personalized report...",
];

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "rgba(10, 10, 26, 0.85)", backdropFilter: "blur(12px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      {/* Loader card */}
      <motion.div
        className="glass-card relative z-10 p-10 text-center max-w-md mx-4"
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 250, damping: 25 }}
      >
        {/* Animated logo */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Outer spinning ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              border: "2px solid transparent",
              borderTopColor: "#6366f1",
              borderRightColor: "#8b5cf6",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />

          {/* Middle spinning ring */}
          <motion.div
            className="absolute inset-3 rounded-full"
            style={{
              border: "2px solid transparent",
              borderTopColor: "#d946ef",
              borderLeftColor: "#a78bfa",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          {/* Inner pulsing circle */}
          <motion.div
            className="absolute inset-6 rounded-full flex items-center justify-center text-2xl"
            style={{ background: "rgba(99, 102, 241, 0.2)" }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🤖
          </motion.div>
        </div>

        <motion.h3
          className="text-2xl font-bold mb-2 gradient-text"
          style={{ fontFamily: "Plus Jakarta Sans" }}
        >
          Analyzing Your Resume
        </motion.h3>

        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          Powered by Google Gemini AI
        </p>

        {/* Animated tips */}
        <div
          className="h-6 mb-6 overflow-hidden"
          style={{ color: "var(--text-secondary)" }}
        >
          {tips.map((tip, i) => (
            <motion.p
              key={tip}
              className="text-sm font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [20, 0, 0, -20],
              }}
              transition={{
                duration: 2.5,
                delay: i * 2.5,
                times: [0, 0.15, 0.85, 1],
                repeat: Infinity,
                repeatDelay: tips.length * 2.5 - 2.5,
              }}
              style={{ position: "absolute", left: 0, right: 0 }}
            >
              {tip}
            </motion.p>
          ))}
        </div>

        {/* Progress bar */}
        <div
          className="h-1.5 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #6366f1, #8b5cf6, #d946ef)",
            }}
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <p className="text-xs mt-3" style={{ color: "var(--text-muted)" }}>
          This usually takes 10–30 seconds...
        </p>
      </motion.div>
    </div>
  );
}
