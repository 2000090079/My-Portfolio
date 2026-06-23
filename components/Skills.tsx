"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DEPS = {
  dependencies: {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "next": "^14.2.5",
    "typescript": "^5.4.0",
    "node": "^20.0.0",
    "express": "^4.19.2",
    "mongoose": "^8.4.0",
    "mongodb": "^6.7.0",
  },
  devDependencies: {
    "tailwindcss": "^3.4.1",
    "framer-motion": "^11.0.0",
    "jest": "^29.7.0",
    "@testing-library/react": "^16.0.0",
    "docker": "^27.0.0",
    "kubernetes": "^1.30.0",
    "terraform": "^1.9.0",
  },
  cloud: {
    "aws-sdk": "^3.600.0",
    "@azure/arm-compute": "^22.0.0",
    "aws-cdk": "^2.147.0",
    "azure-functions": "^4.0.0",
  },
  peerDependencies: {
    "github-actions": "^3.0.0",
    "nginx": "^1.27.0",
    "redis": "^7.4.0",
    "postgresql": "^16.3.0",
    "linux": "^6.8.0",
  },
};

const SECTION_META: Record<string, { label: string; color: string }> = {
  dependencies: { label: "// frontend & backend core", color: "text-blue" },
  devDependencies: { label: "// tooling & infrastructure", color: "text-purple" },
  cloud: { label: "// cloud providers & services", color: "text-amber" },
  peerDependencies: { label: "// platform & ops", color: "text-text-muted" },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="skills" ref={ref} className="py-24 px-4 max-w-5xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="space-y-16"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <span className="text-xs font-mono text-green tracking-widest uppercase">
            stage:02 /
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-bold text-text">BUILD</h2>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* package.json panel */}
          <motion.div
            variants={itemVariants}
            className="rounded-xl bg-panel border border-border overflow-hidden panel-glow lg:col-span-2"
          >
            {/* File tab */}
            <div className="flex items-center gap-0 border-b border-border bg-panel-2">
              <div className="flex items-center gap-2 px-4 py-2.5 border-r border-border bg-panel">
                <span className="w-3 h-3 text-amber">📄</span>
                <span className="text-xs font-mono text-text-muted">package.json</span>
              </div>
              <div className="px-4 py-2.5">
                <span className="text-xs font-mono text-text-dim">skills manifest</span>
              </div>
            </div>

            {/* JSON content */}
            <div className="p-5 sm:p-6 font-mono text-sm leading-relaxed overflow-x-auto">
              <motion.div variants={containerVariants}>
                <motion.span variants={itemVariants} className="text-text-dim">{"{"}</motion.span>

                {Object.entries(DEPS).map(([sectionKey, packages]) => {
                  const meta = SECTION_META[sectionKey];
                  return (
                    <motion.div key={sectionKey} variants={containerVariants} className="ml-4 mt-1">
                      <motion.div variants={itemVariants} className={`text-xs mb-1 ${meta.color}`}>
                        {meta.label}
                      </motion.div>
                      <motion.div variants={itemVariants} className="flex items-baseline gap-2">
                        <span className="text-blue">&quot;{sectionKey}&quot;</span>
                        <span className="text-text-dim">: {"{"}</span>
                      </motion.div>
                      <div className="ml-4">
                        {Object.entries(packages).map(([pkg, version]) => (
                          <motion.div
                            key={pkg}
                            variants={itemVariants}
                            className="flex items-center gap-2 group"
                          >
                            <span className="text-green">&quot;{pkg}&quot;</span>
                            <span className="text-text-dim">:</span>
                            <span className="text-amber">&quot;{version as string}&quot;</span>
                            <span className="text-text-dim">,</span>
                            <span className="ml-auto text-xs text-text-dim opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              ✓ installed
                            </span>
                          </motion.div>
                        ))}
                      </div>
                      <motion.div variants={itemVariants} className="text-text-dim">
                        {"},"}
                      </motion.div>
                    </motion.div>
                  );
                })}

                <motion.span variants={itemVariants} className="text-text-dim">{"}"}</motion.span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Proficiency bars */}
        <motion.div variants={itemVariants} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Frontend", value: 90, color: "bg-blue" },
            { label: "Backend", value: 85, color: "bg-green" },
            { label: "Cloud / DevOps", value: 80, color: "bg-amber" },
            { label: "Databases", value: 82, color: "bg-purple" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-lg bg-panel border border-border"
            >
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs font-mono text-text-muted">{item.label}</span>
                <span className="text-xs font-mono text-text-dim">{item.value}%</span>
              </div>
              <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${item.value}%` } : { width: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                  className={`h-full rounded-full ${item.color}`}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
