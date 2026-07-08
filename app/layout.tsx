import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Filter AI — Optimize Your Resume with AI",
  description:
    "Analyze your resume against any job role using AI. Get ATS scores, skill gap analysis, improvement suggestions, and rewritten bullet points powered by Google Gemini.",
  keywords:
    "resume filter, ATS optimizer, resume analyzer, AI resume, job application, skill gap analysis",
  openGraph: {
    title: "Resume Filter AI",
    description: "Optimize your resume with AI-powered analysis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
      </body>
    </html>
  );
}
