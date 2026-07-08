"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ScoreMeterProps {
  score: number;
  label: string;
  size?: number;
  suffix?: string;
  color?: string;
  delay?: number;
}

export default function ScoreMeter({
  score,
  label,
  size = 160,
  suffix = "",
  color,
  delay = 0,
}: ScoreMeterProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const clampedScore = Math.min(100, Math.max(0, score));
  const radius = (size - 24) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getColor = () => {
    if (color) return color;
    if (clampedScore >= 80) return "#4ade80";
    if (clampedScore >= 60) return "#fbbf24";
    if (clampedScore >= 40) return "#f97316";
    return "#f87171";
  };

  const getLabel = () => {
    if (clampedScore >= 80) return "Excellent";
    if (clampedScore >= 60) return "Good";
    if (clampedScore >= 40) return "Fair";
    return "Needs Work";
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const timeout = setTimeout(() => {
            const duration = 1500;
            const startTime = Date.now();
            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setAnimatedScore(Math.round(eased * clampedScore));
              if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
          }, delay * 1000);
          return () => clearTimeout(timeout);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [clampedScore, delay, hasAnimated]);

  const scoreColor = getColor();

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 200 }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background glow */}
        <div
          className="absolute inset-0 rounded-full opacity-20 blur-xl"
          style={{ background: scoreColor }}
        />

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="relative z-10"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="12"
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient id={`grad-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={scoreColor} stopOpacity="0.8" />
              <stop offset="100%" stopColor={scoreColor} />
            </linearGradient>
          </defs>

          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#grad-${label})`}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="score-ring"
            style={{ filter: `drop-shadow(0 0 8px ${scoreColor}60)` }}
          />

          {/* Inner content */}
          <text
            x={size / 2}
            y={size / 2 - 8}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={scoreColor}
            fontSize={size > 140 ? "32" : "24"}
            fontWeight="800"
            fontFamily="Inter"
          >
            {animatedScore}{suffix}
          </text>
          <text
            x={size / 2}
            y={size / 2 + 18}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(255,255,255,0.5)"
            fontSize="11"
            fontFamily="Inter"
          >
            {getLabel()}
          </text>
        </svg>
      </div>

      <div className="text-center">
        <p
          className="font-semibold text-sm"
          style={{ color: "var(--text-primary)" }}
        >
          {label}
        </p>
        <div
          className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
          style={{
            background: `${scoreColor}18`,
            color: scoreColor,
            border: `1px solid ${scoreColor}30`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: scoreColor }} />
          {clampedScore}/100
        </div>
      </div>
    </motion.div>
  );
}
