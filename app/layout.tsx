import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlagiarismCheck – Detect Similar Student Assignments in Real-Time",
  description: "Upload student submissions and get instant similarity scores and collaboration pattern detection to catch academic dishonesty."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="01e139c1-61a2-471f-8ef5-19f9a6426869"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
