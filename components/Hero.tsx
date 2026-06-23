"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Show content after a short delay regardless of video load state
    const t = setTimeout(() => setShowContent(true), 400);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        ref={videoRef}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />

      {/* Dark overlay — keeps text readable, preserves video feel */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,15,14,0.70) 0%, rgba(11,15,14,0.55) 40%, rgba(11,15,14,0.75) 80%, rgba(11,15,14,0.97) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(11,15,14,0.5) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center"
          >
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg/60 border border-green/30 backdrop-blur-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
              <span className="text-xs font-mono text-green tracking-widest">● LIVE</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-mono font-bold tracking-tight mb-4"
              style={{ color: "#FFFFFF", textShadow: "0 2px 24px rgba(0,0,0,0.95)" }}
            >
              Pendurthi Sri Teja
            </motion.h1>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-lg sm:text-xl font-sans mb-6"
              style={{ color: "#C8D8D4", textShadow: "0 1px 12px rgba(0,0,0,0.95)" }}
            >
              Full Stack Developer{" "}
              <span className="text-text-dim">&</span>{" "}
              DevOps Engineer
            </motion.p>

            {/* Tech tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-10"
            >
              {["React.js", "Node.js", "MongoDB", "AWS", "Kubernetes", "Docker"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono border rounded px-2.5 py-1 backdrop-blur-sm"
                  style={{ color: "#A8BDB9", borderColor: "rgba(231,236,233,0.2)", background: "rgba(11,15,14,0.5)" }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <a
                href="https://github.com/2000090079"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-green text-bg font-mono text-sm font-semibold rounded-lg hover:bg-green/90 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-green shadow-lg shadow-green/20"
              >
                <span>$ git clone</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button
                onClick={scrollToAbout}
                className="flex items-center gap-2 px-6 py-3 border border-border/60 text-text-muted font-mono text-sm rounded-lg hover:border-green/40 hover:text-text bg-bg/30 backdrop-blur-sm transition-colors duration-200"
              >
                <span>explore pipeline</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        aria-hidden="true"
      >
        <span className="text-xs font-mono text-text-dim tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-text-dim to-transparent"
        />
      </motion.div>
    </section>
  );
}
