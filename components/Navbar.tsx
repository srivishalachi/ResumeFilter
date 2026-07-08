"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface NavbarProps {
  showAnalyzeButton?: boolean;
}

export default function Navbar({ showAnalyzeButton = true }: NavbarProps) {
  const [isDark, setIsDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("light");
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 px-6 py-4 transition-all duration-300 ${
        scrolled ? "nav-glass shadow-lg" : ""
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: "linear-gradient(135deg, #6366f1, #d946ef)",
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            📄
          </motion.div>
          <span
            className="font-bold text-lg"
            style={{ fontFamily: "Plus Jakarta Sans", color: "var(--text-primary)" }}
          >
            Resume<span className="gradient-text">Filter AI</span>
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <motion.button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-colors"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
            title="Toggle dark/light mode"
          >
            {isDark ? "☀️" : "🌙"}
          </motion.button>

          {showAnalyzeButton && (
            <Link href="/upload">
              <motion.button
                className="btn-brand px-5 py-2.5 text-sm font-semibold rounded-xl"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Analyze Resume →</span>
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
