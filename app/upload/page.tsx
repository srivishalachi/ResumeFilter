"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import UploadBox from "@/components/UploadBox";
import Loader from "@/components/Loader";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [jobRole, setJobRole] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showJobDesc, setShowJobDesc] = useState(false);

  const handleFileAccepted = useCallback((acceptedFile: File) => {
    setFile(acceptedFile);
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }
    if (!jobRole.trim()) {
      setError("Please enter a job role.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobRole", jobRole.trim());
      formData.append("companyName", companyName.trim());
      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.error || "Analysis failed. Please try again.");
        setIsLoading(false);
        return;
      }

      // Store result in sessionStorage and navigate to results page
      sessionStorage.setItem("analysisResult", JSON.stringify(result));
      router.push("/result");
    } catch (err) {
      console.error("Analyze error:", err);
      setError("Network error. Please check your connection and try again.");
      setIsLoading(false);
    }
  };

  const exampleRoles = [
    "Software Engineer",
    "Product Manager",
    "Data Scientist",
    "Frontend Developer",
    "UX Designer",
    "DevOps Engineer",
  ];

  return (
    <>
      {isLoading && <Loader />}

      <div className="min-h-screen">
        <Navbar showAnalyzeButton={false} />

        <div className="max-w-3xl mx-auto px-6 pt-28 pb-16">
          {/* Header */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1
              className="text-4xl md:text-5xl font-black mb-3"
              style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
            >
              Analyze Your <span className="gradient-text">Resume</span>
            </h1>
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
              Upload your resume and tell us where you want to work
            </p>
          </motion.div>

          {/* Main form card */}
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Step 1: Upload */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    color: "white",
                  }}
                >
                  1
                </div>
                <h2
                  className="text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Upload Your Resume
                </h2>
              </div>
              <UploadBox onFileAccepted={handleFileAccepted} currentFile={file} />
            </div>

            {/* Divider */}
            <div
              className="mb-8 h-px"
              style={{ background: "var(--border-color)" }}
            />

            {/* Step 2: Job Details */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #d946ef)",
                    color: "white",
                  }}
                >
                  2
                </div>
                <h2
                  className="text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Target Job Details
                </h2>
              </div>

              <div className="space-y-4">
                {/* Job Role */}
                <div>
                  <label
                    htmlFor="job-role"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Job Role <span style={{ color: "#f87171" }}>*</span>
                  </label>
                  <input
                    id="job-role"
                    type="text"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    className="input-glass w-full px-4 py-3 text-sm"
                    style={{ color: "var(--text-primary)" }}
                  />
                  {/* Quick select chips */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {exampleRoles.map((role) => (
                      <button
                        key={role}
                        onClick={() => setJobRole(role)}
                        className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200"
                        style={{
                          background:
                            jobRole === role
                              ? "rgba(99, 102, 241, 0.25)"
                              : "rgba(255,255,255,0.04)",
                          color:
                            jobRole === role ? "#a5b4fc" : "var(--text-muted)",
                          border:
                            jobRole === role
                              ? "1px solid rgba(99,102,241,0.4)"
                              : "1px solid var(--border-color)",
                        }}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="company-name"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Company Name{" "}
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                      (Optional but recommended)
                    </span>
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Google, Microsoft, Startup"
                    className="input-glass w-full px-4 py-3 text-sm"
                    style={{ color: "var(--text-primary)" }}
                  />
                </div>

                {/* Job Description toggle */}
                <div>
                  <button
                    onClick={() => setShowJobDesc(!showJobDesc)}
                    className="flex items-center gap-2 text-sm font-medium transition-colors"
                    style={{ color: showJobDesc ? "#a5b4fc" : "var(--text-muted)" }}
                  >
                    <span
                      className="w-5 h-5 rounded border flex items-center justify-center text-xs transition-colors"
                      style={{
                        borderColor: showJobDesc
                          ? "rgba(99,102,241,0.6)"
                          : "var(--border-color)",
                        background: showJobDesc
                          ? "rgba(99,102,241,0.15)"
                          : "transparent",
                      }}
                    >
                      {showJobDesc ? "✓" : ""}
                    </span>
                    Add job description for better analysis (bonus)
                  </button>

                  <AnimatePresence>
                    {showJobDesc && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3"
                      >
                        <textarea
                          id="job-description"
                          value={jobDescription}
                          onChange={(e) => setJobDescription(e.target.value)}
                          placeholder="Paste the full job description here..."
                          rows={6}
                          className="input-glass w-full px-4 py-3 text-sm resize-none"
                          style={{ color: "var(--text-primary)" }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "rgba(239, 68, 68, 0.1)",
                    color: "#f87171",
                    border: "1px solid rgba(239, 68, 68, 0.2)",
                  }}
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Analyze Button */}
            <motion.button
              onClick={handleAnalyze}
              disabled={isLoading || !file || !jobRole.trim()}
              className="btn-brand w-full py-4 text-lg font-bold rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={!isLoading && file && jobRole ? { scale: 1.02 } : {}}
              whileTap={!isLoading && file && jobRole ? { scale: 0.98 } : {}}
              id="analyze-submit-btn"
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    🤖 Analyze Resume with AI
                    {file && jobRole ? " →" : ""}
                  </>
                )}
              </span>
            </motion.button>

            {/* Info pills */}
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {[
                "🔒 No data stored",
                "⚡ ~15 second analysis",
                "🆓 Completely free",
              ].map((info) => (
                <span
                  key={info}
                  className="text-xs px-3 py-1 rounded-full"
                  style={{
                    color: "var(--text-muted)",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  {info}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
