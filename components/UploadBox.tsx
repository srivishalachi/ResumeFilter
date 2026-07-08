"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";

interface UploadBoxProps {
  onFileAccepted: (file: File) => void;
  currentFile: File | null;
}

export default function UploadBox({ onFileAccepted, currentFile }: UploadBoxProps) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setDragOver(false);
      setError(null);

      if (rejectedFiles.length > 0) {
        setError("Invalid file type. Please upload a PDF or image file.");
        return;
      }

      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        if (file.size > 10 * 1024 * 1024) {
          setError("File is too large. Maximum size is 10MB.");
          return;
        }
        onFileAccepted(file);
      }
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
    onDragEnter: () => setDragOver(true),
    onDragLeave: () => setDragOver(false),
  });

  const getFileIcon = (file: File) => {
    if (file.type === "application/pdf") return "📄";
    if (file.type.startsWith("image/")) return "🖼️";
    return "📎";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="w-full">
      <motion.div
        {...(getRootProps() as any)}
        className={`drop-zone p-8 text-center transition-all duration-300 ${
          isDragActive || dragOver ? "active" : ""
        } ${currentFile ? "border-solid border-brand-500/40" : ""}`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        style={{
          background: isDragActive
            ? "rgba(99, 102, 241, 0.08)"
            : currentFile
            ? "rgba(99, 102, 241, 0.04)"
            : "var(--bg-card)",
          borderColor: isDragActive
            ? "rgba(99, 102, 241, 0.7)"
            : currentFile
            ? "rgba(99, 102, 241, 0.4)"
            : "var(--border-color)",
        }}
      >
        <input {...getInputProps()} id="resume-upload" />

        <AnimatePresence mode="wait">
          {currentFile ? (
            <motion.div
              key="file"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* File preview */}
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ background: "rgba(99, 102, 241, 0.15)" }}
                >
                  {getFileIcon(currentFile)}
                </div>
                <div>
                  <p
                    className="font-semibold text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {currentFile.name}
                  </p>
                  <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    {formatFileSize(currentFile.size)} •{" "}
                    {currentFile.type === "application/pdf" ? "PDF" : "Image"}
                  </p>
                </div>
                <motion.div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: "rgba(34, 197, 94, 0.12)",
                    color: "#4ade80",
                    border: "1px solid rgba(34, 197, 94, 0.25)",
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  File ready — click to change
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(99, 102, 241, 0.1)" }}
                animate={{
                  y: isDragActive ? -10 : 0,
                  scale: isDragActive ? 1.1 : 1,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <svg
                  className="w-10 h-10"
                  style={{ color: isDragActive ? "#818cf8" : "#6366f1" }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </motion.div>

              <p
                className="text-xl font-semibold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {isDragActive ? "Drop your resume here!" : "Drag & drop your resume"}
              </p>
              <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                or click to browse files
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                {["PDF", "JPG", "PNG", "WEBP"].map((ext) => (
                  <span
                    key={ext}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(99, 102, 241, 0.1)",
                      color: "#a5b4fc",
                      border: "1px solid rgba(99, 102, 241, 0.2)",
                    }}
                  >
                    {ext}
                  </span>
                ))}
              </div>
              <p className="text-xs mt-3" style={{ color: "var(--text-muted)" }}>
                Maximum file size: 10MB
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
            style={{
              background: "rgba(239, 68, 68, 0.1)",
              color: "#f87171",
              border: "1px solid rgba(239, 68, 68, 0.2)",
            }}
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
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
    </div>
  );
}
