"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const features = [
  {
    icon: "📊",
    title: "ATS Score Analysis",
    desc: "Get an instant ATS compatibility score from 0-100 with a detailed breakdown of keyword match, formatting, and relevance.",
    color: "#6366f1",
  },
  {
    icon: "🧩",
    title: "Skill Gap Detection",
    desc: "Discover exactly which skills are missing for your target role, prioritized by importance to maximize your interview chances.",
    color: "#d946ef",
  },
  {
    icon: "✍️",
    title: "AI Bullet Rewrites",
    desc: "Gemini AI rewrites your resume bullet points using STAR format, strong action verbs, and quantifiable metrics.",
    color: "#8b5cf6",
  },
  {
    icon: "⚠️",
    title: "Remove Clutter",
    desc: "Identify irrelevant content that dilutes your resume's impact and get specific advice on what to remove.",
    color: "#f97316",
  },
  {
    icon: "🚀",
    title: "Tailored Improvements",
    desc: "Role-specific and company-specific suggestions that align your resume with the exact job you're applying to.",
    color: "#06b6d4",
  },
  {
    icon: "⚡",
    title: "Instant Processing",
    desc: "Upload PDF or image resume and get comprehensive AI analysis in under 30 seconds.",
    color: "#4ade80",
  },
];

const stats = [
  { value: "10K+", label: "Resumes Analyzed" },
  { value: "94%", label: "Interview Rate Boost" },
  { value: "2x", label: "Faster Job Search" },
  { value: "50+", label: "Industries Covered" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{
              background: "rgba(99, 102, 241, 0.12)",
              border: "1px solid rgba(99, 102, 241, 0.25)",
              color: "#a5b4fc",
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Powered by Google Gemini AI
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-6 leading-tight"
            style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Optimize Your Resume{" "}
            <span
              className="gradient-text block"
              style={{
                background:
                  "linear-gradient(135deg, #6366f1 0%, #8b5cf6 40%, #d946ef 80%, #f97316 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "300%",
                animation: "gradient-x 5s ease infinite",
              }}
            >
              with AI
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Upload your resume, enter your target job role, and get an instant{" "}
            <strong style={{ color: "var(--text-primary)" }}>ATS score</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>skill gap analysis</strong>, and{" "}
            <strong style={{ color: "var(--text-primary)" }}>AI-rewritten bullet points</strong> — all in seconds.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/upload">
              <motion.button
                className="btn-brand px-8 py-4 text-lg font-bold rounded-2xl w-full sm:w-auto"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="cta-analyze-resume"
              >
                <span className="flex items-center gap-2 justify-center">
                  🚀 Analyze My Resume — Free
                </span>
              </motion.button>
            </Link>
            <motion.a
              href="#features"
              className="px-8 py-4 text-lg font-semibold rounded-2xl flex items-center gap-2 justify-center"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
              }}
              whileHover={{ scale: 1.02, borderColor: "rgba(99,102,241,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              See Features ↓
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card p-4 text-center"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div
                  className="text-3xl font-black gradient-text"
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-5xl font-black mb-4"
              style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
            >
              Everything You Need to{" "}
              <span className="gradient-text">Land the Job</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Our AI analyzes every aspect of your resume against recruiter expectations and ATS systems
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="glass-card feature-card p-6"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${feature.color}18` }}
                >
                  {feature.icon}
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "var(--text-primary)", fontFamily: "Plus Jakarta Sans" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {feature.desc}
                </p>
                <div
                  className="mt-4 h-0.5 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${feature.color}60, transparent)` }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-5xl font-black mb-4"
              style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
            >
              How It <span className="gradient-text">Works</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "📤",
                title: "Upload Resume",
                desc: "Drag & drop your PDF or image resume. We extract text instantly.",
              },
              {
                step: "02",
                icon: "🎯",
                title: "Enter Job Details",
                desc: "Tell us the job role and company. The more specific, the better the analysis.",
              },
              {
                step: "03",
                icon: "✨",
                title: "Get AI Report",
                desc: "Receive your personalized ATS score, skill gaps, and improved bullet points.",
              },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                className="glass-card p-8 text-center relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #d946ef)",
                    color: "white",
                  }}
                >
                  {step.step}
                </div>
                <div className="text-5xl mb-4 mt-2">{step.icon}</div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "var(--text-primary)", fontFamily: "Plus Jakarta Sans" }}
                >
                  {step.title}
                </h3>
                <p style={{ color: "var(--text-secondary)" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <motion.div
          className="max-w-4xl mx-auto glass-card p-12 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(217,70,239,0.08))",
            border: "1px solid rgba(99,102,241,0.25)",
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-4xl md:text-5xl font-black mb-4 gradient-text"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Join thousands of professionals who optimized their resumes and got more interviews.
          </p>
          <Link href="/upload">
            <motion.button
              className="btn-brand px-10 py-4 text-xl font-bold rounded-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="cta-get-started"
            >
              <span>Get Started — It&apos;s Free 🚀</span>
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center" style={{ color: "var(--text-muted)" }}>
        <p className="text-sm">
          Built with 💜 using Next.js + Google Gemini AI
        </p>
      </footer>
    </div>
  );
}
