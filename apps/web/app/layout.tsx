import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "SkillBridge",
  description: "AI-powered developer intelligence platform"
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-purple-900/10 to-cyan-900/20 blur-3xl" />
          {children}
        </div>
      </body>
    </html>
  );
}
