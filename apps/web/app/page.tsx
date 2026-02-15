"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          SkillBridge
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-lg text-gray-400 max-w-xl"
        >
          Analyze your GitHub. Unlock your real potential.
          Bridge your skills to global opportunities.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-10 px-8 py-4 rounded-xl glass glow text-lg font-semibold transition"
        >
          Get Started
        </motion.button>
      </main>
    </>
  );
}
