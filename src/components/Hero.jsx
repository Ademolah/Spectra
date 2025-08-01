import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-[#00477B] text-white min-h-screen flex items-center px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT TEXT */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Deploy. Scale. <br />
            <span className="text-[#50D6FE]">Spectra</span> your app.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg mt-6 text-gray-200"
          >
            The AI-first cloud platform for modern developers. <br />
            One-click deployments. Real-time logs. GitHub & Docker native.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-[#50D6FE] text-[#00477B] font-semibold py-3 px-6 rounded-2xl shadow-xl hover:shadow-2xl transition"
          >
            Deploy Your First App
          </motion.button>
        </div>

        {/* RIGHT: Terminal UI */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="bg-[#001f35] text-green-400 font-mono p-6 rounded-xl shadow-2xl overflow-auto max-h-[400px] md:max-h-[500px]"
        >
          <p className="text-sm">spectra-app:~$ git push spectra main</p>
          <p className="text-sm animate-pulse">Deploying your app...</p>
          <p className="text-sm mt-4 text-white">Coming Soon: Real build logs here</p>
        </motion.div>
      </div>
    </section>
  );
}
