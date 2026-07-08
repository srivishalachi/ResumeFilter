"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ResultCard from "@/components/ResultCard";
import ScoreMeter from "@/components/ScoreMeter";
import { AnalysisResponse, AnalysisResult } from "@/lib/types";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedBullet, setExpandedBullet] = useState<number | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisResult");
    if (!stored) {
      router.push("/upload");
      return;
    }
    try {
      setResult(JSON.parse(stored));
    } catch {
      router.push("/upload");
    }
  }, [router]);

  if (!result || !result.data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div
          className="w-8 h-8 border-2 rounded-full animate-spin"
          style={{ borderColor: "rgba(99,102,241,0.2)", borderTopColor: "#6366f1" }}
        />
      </div>
    );
  }

  const data: AnalysisResult = result.data;
  const meta = result.metadata;
  const skillMatchNum = parseInt(data.skill_match_percentage) || 0;

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "missing", label: "Missing Skills", icon: "🧩" },
    { id: "improvements", label: "Improvements", icon: "💡" },
    { id: "rewrites", label: "Bullet Rewrites", icon: "✍️" },
    { id: "unnecessary", label: "Remove", icon: "⚠️" },
  ];

  const getImpactColor = (impact: string) => {
    if (impact === "high") return "#f87171";
    if (impact === "medium") return "#fbbf24";
    return "#a5b4fc";
  };

  const getTypeColor = (type: string) => {
    if (type === "remove") return { bg: "rgba(239,68,68,0.1)", color: "#f87171", border: "rgba(239,68,68,0.2)" };
    if (type === "rewrite") return { bg: "rgba(234,179,8,0.1)", color: "#fbbf24", border: "rgba(234,179,8,0.2)" };
    return { bg: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "rgba(99,102,241,0.2)" };
  };

  const getPriorityColor = (priority: string) => {
    if (priority === "high") return { bg: "rgba(239,68,68,0.12)", color: "#f87171", border: "rgba(239,68,68,0.25)" };
    if (priority === "medium") return { bg: "rgba(234,179,8,0.12)", color: "#fbbf24", border: "rgba(234,179,8,0.25)" };
    return { bg: "rgba(34,197,94,0.12)", color: "#4ade80", border: "rgba(34,197,94,0.25)" };
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.25)" }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Analysis Complete
          </div>
          <h1
            className="text-4xl md:text-5xl font-black mb-2"
            style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
          >
            Your Resume <span className="gradient-text">Report</span>
          </h1>
          {meta && (
            <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
              {meta.fileName} • {meta.jobRole}
              {meta.companyName ? ` @ ${meta.companyName}` : ""}
              {" "}• Processed in {(meta.processingTime / 1000).toFixed(1)}s
            </p>
          )}
        </motion.div>

        {/* Score meters row */}
        <motion.div
          className="glass-card p-8 mb-8"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(217,70,239,0.05))" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScoreMeter
              score={data.ats_score}
              label="ATS Score"
              delay={0.3}
            />
            <ScoreMeter
              score={skillMatchNum}
              label="Skill Match"
              suffix="%"
              delay={0.5}
              color="#8b5cf6"
            />
            <div className="flex flex-col justify-center gap-4">
              <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)", fontFamily: "Plus Jakarta Sans" }}>
                Score Breakdown
              </h3>
              {data.score_breakdown && Object.entries(data.score_breakdown).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: "var(--text-secondary)" }}>
                      {key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
                    </span>
                    <span style={{ color: "var(--text-primary)" }} className="font-semibold">{value}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Overall feedback */}
        {data.overall_feedback && (
          <motion.div
            className="glass-card p-6 mb-8"
            style={{ borderLeft: "3px solid #6366f1" }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <p className="font-semibold mb-1" style={{ color: "#a5b4fc" }}>AI Summary</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {data.overall_feedback}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              style={
                activeTab === tab.id
                  ? {
                      background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))",
                      color: "#a5b4fc",
                      border: "1px solid rgba(99,102,241,0.4)",
                    }
                  : {
                      background: "var(--bg-card)",
                      color: "var(--text-muted)",
                      border: "1px solid var(--border-color)",
                    }
              }
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Missing Skills preview */}
              <ResultCard
                title="Top Missing Skills"
                icon="🧩"
                accentColor="#d946ef"
                delay={0}
                badge={data.missing_skills.length}
              >
                <div className="space-y-3">
                  {data.missing_skills.slice(0, 4).map((skill, i) => {
                    const p = getPriorityColor(skill.priority);
                    return (
                      <motion.div
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.03)" }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 mt-0.5"
                          style={{ background: p.bg, color: p.color, border: `1px solid ${p.border}` }}
                        >
                          {skill.priority}
                        </span>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                            {skill.skill}
                          </p>
                          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                            {skill.reason}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                  {data.missing_skills.length > 4 && (
                    <button
                      onClick={() => setActiveTab("missing")}
                      className="text-sm text-center w-full py-2 rounded-xl transition-colors"
                      style={{ color: "#a5b4fc", background: "rgba(99,102,241,0.08)" }}
                    >
                      +{data.missing_skills.length - 4} more skills →
                    </button>
                  )}
                </div>
              </ResultCard>

              {/* Improvements preview */}
              <ResultCard
                title="Key Improvements"
                icon="💡"
                accentColor="#f97316"
                delay={0.1}
                badge={data.improvements.length}
              >
                <div className="space-y-3">
                  {data.improvements.slice(0, 4).map((imp, i) => {
                    const t = getTypeColor(imp.type);
                    return (
                      <motion.div
                        key={i}
                        className="p-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.03)" }}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-semibold"
                            style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}` }}
                          >
                            {imp.type}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: getImpactColor(imp.impact) }}
                          >
                            {imp.impact} impact
                          </span>
                        </div>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          {imp.suggestion}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </ResultCard>
            </motion.div>
          )}

          {activeTab === "missing" && (
            <motion.div
              key="missing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultCard
                title="Missing Skills"
                icon="🧩"
                accentColor="#d946ef"
                badge={data.missing_skills.length}
              >
                <div className="space-y-3">
                  {data.missing_skills.map((skill, i) => {
                    const p = getPriorityColor(skill.priority);
                    return (
                      <motion.div
                        key={i}
                        className="flex items-start gap-4 p-4 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)" }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold flex-shrink-0"
                          style={{ background: p.bg, color: p.color, border: `1px solid ${p.border}` }}
                        >
                          {skill.priority.toUpperCase()}
                        </span>
                        <div>
                          <p className="font-bold" style={{ color: "var(--text-primary)" }}>
                            {skill.skill}
                          </p>
                          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                            {skill.reason}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </ResultCard>
            </motion.div>
          )}

          {activeTab === "improvements" && (
            <motion.div
              key="improvements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultCard
                title="Improvement Suggestions"
                icon="💡"
                accentColor="#f97316"
                badge={data.improvements.length}
              >
                <div className="space-y-4">
                  {data.improvements.map((imp, i) => {
                    const t = getTypeColor(imp.type);
                    return (
                      <motion.div
                        key={i}
                        className="p-5 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)" }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-bold"
                            style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}` }}
                          >
                            {imp.type.toUpperCase()}
                          </span>
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded-full"
                            style={{
                              background: `${getImpactColor(imp.impact)}15`,
                              color: getImpactColor(imp.impact),
                            }}
                          >
                            {imp.impact} impact
                          </span>
                        </div>
                        {imp.original && (
                          <div className="mb-3 p-3 rounded-lg text-sm" style={{ background: "rgba(239,68,68,0.06)", borderLeft: "2px solid rgba(239,68,68,0.3)", color: "var(--text-muted)" }}>
                            <span className="text-xs font-medium" style={{ color: "#f87171" }}>ORIGINAL: </span>
                            {imp.original}
                          </div>
                        )}
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          <span className="font-semibold" style={{ color: "#4ade80" }}>✓ </span>
                          {imp.suggestion}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </ResultCard>
            </motion.div>
          )}

          {activeTab === "rewrites" && (
            <motion.div
              key="rewrites"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultCard
                title="AI-Rewritten Bullet Points"
                icon="✍️"
                accentColor="#6366f1"
                badge={data.rewritten_bullet_points.length}
              >
                <div className="space-y-6">
                  {data.rewritten_bullet_points.map((bullet, i) => (
                    <motion.div
                      key={i}
                      className="rounded-xl overflow-hidden"
                      style={{ border: "1px solid var(--border-color)" }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      {/* Original */}
                      <div
                        className="p-4"
                        style={{ background: "rgba(239,68,68,0.06)", borderBottom: "1px solid var(--border-color)" }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
                          <span className="text-xs font-bold" style={{ color: "#f87171" }}>BEFORE</span>
                        </div>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                          {bullet.original}
                        </p>
                      </div>

                      {/* Rewritten */}
                      <div className="p-4" style={{ background: "rgba(34,197,94,0.06)" }}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                          <span className="text-xs font-bold" style={{ color: "#4ade80" }}>AFTER</span>
                        </div>
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          {bullet.rewritten}
                        </p>
                      </div>

                      {/* Reason toggle */}
                      <button
                        onClick={() => setExpandedBullet(expandedBullet === i ? null : i)}
                        className="w-full p-3 flex items-center justify-between text-xs"
                        style={{ color: "var(--text-muted)", background: "rgba(255,255,255,0.02)" }}
                      >
                        <span>Why this is better</span>
                        <span>{expandedBullet === i ? "▲" : "▼"}</span>
                      </button>

                      <AnimatePresence>
                        {expandedBullet === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div
                              className="p-4 text-sm"
                              style={{
                                background: "rgba(99,102,241,0.06)",
                                color: "var(--text-secondary)",
                                borderTop: "1px solid var(--border-color)",
                              }}
                            >
                              💡 {bullet.improvement_reason}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </ResultCard>
            </motion.div>
          )}

          {activeTab === "unnecessary" && (
            <motion.div
              key="unnecessary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultCard
                title="Unnecessary Content to Remove"
                icon="⚠️"
                accentColor="#f87171"
                badge={data.unnecessary_content.length}
              >
                {data.unnecessary_content.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-3">🎉</div>
                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                      No unnecessary content found!
                    </p>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                      Your resume is well-focused for this role.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {data.unnecessary_content.map((item, i) => (
                      <motion.div
                        key={i}
                        className="p-4 rounded-xl"
                        style={{
                          background: "rgba(239,68,68,0.07)",
                          border: "1px solid rgba(239,68,68,0.2)",
                        }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-red-400 text-lg flex-shrink-0">✕</span>
                          <div>
                            <p className="font-semibold text-sm mb-1" style={{ color: "#f87171" }}>
                              {item.item}
                            </p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                              {item.reason}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </ResultCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link href="/upload" className="flex-1">
            <button
              className="w-full py-3 rounded-xl font-semibold transition-all duration-200"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              ← Analyze Another Resume
            </button>
          </Link>
          <button
            onClick={() => window.print()}
            className="btn-brand flex-1 py-3 rounded-xl font-semibold"
            id="download-report-btn"
          >
            <span>🖨️ Print / Save Report</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
