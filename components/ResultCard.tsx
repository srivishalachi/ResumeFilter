"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ResultCardProps {
  title: string;
  icon: string;
  children: ReactNode;
  accentColor?: string;
  delay?: number;
  badge?: string | number;
}

export default function ResultCard({
  title,
  icon,
  children,
  accentColor = "#6366f1",
  delay = 0,
  badge,
}: ResultCardProps) {
  return (
    <motion.div
      className="glass-card p-6 md:p-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 200 }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: `${accentColor}18` }}
          >
            {icon}
          </div>
          <h3
            className="font-bold text-lg"
            style={{ color: "var(--text-primary)", fontFamily: "Plus Jakarta Sans" }}
          >
            {title}
          </h3>
        </div>
        {badge !== undefined && (
          <span
            className="px-3 py-1 rounded-full text-sm font-semibold"
            style={{
              background: `${accentColor}18`,
              color: accentColor,
              border: `1px solid ${accentColor}30`,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Divider */}
      <div
        className="mb-6 h-px"
        style={{
          background: `linear-gradient(90deg, ${accentColor}40, transparent)`,
        }}
      />

      {/* Content */}
      <div>{children}</div>
    </motion.div>
  );
}
