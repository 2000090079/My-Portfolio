"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: "pdc",
    name: "Product Design Configurator",
    short: "PDC",
    status: "live",
    statusLabel: "● LIVE",
    description:
      "A full-featured 3D product configurator enabling real-time customization with multipart file uploads to AWS S3. Built with a complete CI/CD pipeline on Render.",
    stack: ["React 18", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "AWS S3", "Jest", "RTL"],
    highlights: [
      "Multipart S3 upload pipeline with resumable uploads",
      "Jest + RTL test suite, CI on Render",
      "TypeScript strict mode throughout",
    ],
    links: {
      live: "https://pdc-client.onrender.com",
      github: "https://github.com/2000090079",
    },
    badge: "React + AWS S3",
  },
  {
    id: "meetingiq",
    name: "MeetingIQ",
    short: "MIQ",
    status: "build",
    statusLabel: "◐ BUILD",
    description:
      "Real-time meeting intelligence platform with live speech-to-text transcription and Claude API streaming. WebSocket-powered, with full-text search over meeting history.",
    stack: ["React", "Node.js", "MongoDB", "WebSockets", "JWT", "Claude API"],
    highlights: [
      "Real-time speech-to-text with WebSocket streaming",
      "Claude API integration for AI-powered summaries",
      "Full-text search across meeting transcripts",
      "JWT auth with role-based access",
    ],
    links: {
      github: "https://github.com/2000090079/meeting-intelligence",
    },
    badge: "Claude API + WebSockets",
  },
  {
    id: "saas-analytics",
    name: "SaaS Analytics Dashboard",
    short: "SAD",
    status: "artifact",
    statusLabel: "📦 ARTIFACT",
    description:
      "Multi-tenant analytics dashboard with JWT authentication, RBAC, and real-time metric visualizations. Supports per-tenant data isolation.",
    stack: ["React", "Node.js", "MongoDB", "JWT", "Chart.js", "RBAC"],
    highlights: [
      "JWT auth with refresh token rotation",
      "Role-based access control (admin/viewer/editor)",
      "Real-time metric charts with WebSocket updates",
      "Multi-tenant data isolation",
    ],
    links: {
      github: "https://github.com/2000090079",
    },
    badge: "JWT + RBAC",
  },
  {
    id: "devops-workflows",
    name: "azure-aws-devops-workflows",
    short: "CI",
    status: "deploy",
    statusLabel: "🚀 DEPLOYED",
    description:
      "Reusable GitHub Actions workflow library for cross-cloud CI/CD pipelines. Covers build, test, deploy, and rollback for AWS and Azure targets.",
    stack: ["GitHub Actions", "AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
    highlights: [
      "Reusable composite actions for AWS and Azure",
      "Automated rollback on failed health checks",
      "Docker multi-stage build templates",
      "Kubernetes deployment manifests with Helm",
    ],
    links: {
      github: "https://github.com/2000090079/azure-aws-devops-workflows",
    },
    badge: "GitHub Actions + K8s",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const STATUS_COLORS: Record<string, string> = {
  live: "text-green",
  build: "text-amber",
  artifact: "text-blue",
  deploy: "text-purple",
};

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" ref={ref} className="py-24 px-4 max-w-5xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="space-y-16"
      >
        <motion.div variants={cardVariants} className="flex items-center gap-3">
          <span className="text-xs font-mono text-green tracking-widest uppercase">
            stage:03 /
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-bold text-text">ARTIFACTS</h2>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {PROJECTS.map((project) => {
            const isOpen = expanded === project.id;
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                layout
                className="rounded-xl bg-panel border border-border hover:border-green/30 transition-colors duration-300 overflow-hidden cursor-pointer panel-glow"
                onClick={() => setExpanded(isOpen ? null : project.id)}
              >
                {/* Card header */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-text-dim bg-surface border border-border rounded px-2 py-0.5">
                        {project.short}
                      </span>
                      <span className={`text-xs font-mono ${STATUS_COLORS[project.status]}`}>
                        {project.statusLabel}
                      </span>
                    </div>
                    <motion.svg
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-4 h-4 text-text-dim mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </div>

                  <h3 className="font-mono font-semibold text-text mb-2">{project.name}</h3>
                  <p className="text-sm text-text-muted font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Stack badges */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-text-dim bg-surface border border-border rounded px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="text-xs font-mono text-text-dim px-1">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border px-5 py-4 space-y-4">
                        {/* Highlights */}
                        <div>
                          <p className="text-xs font-mono text-text-dim mb-2">highlights</p>
                          <ul className="space-y-1.5">
                            {project.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-text-muted font-sans">
                                <span className="text-green mt-1 shrink-0">›</span>
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* All stack */}
                        <div>
                          <p className="text-xs font-mono text-text-dim mb-2">full stack</p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="text-xs font-mono text-text-muted bg-surface border border-border rounded px-2 py-0.5"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-3 pt-1">
                          {project.links.live && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1.5 text-xs font-mono text-green hover:text-green/80 transition-colors duration-200"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
                              View Live
                            </a>
                          )}
                          {project.links.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-text transition-colors duration-200"
                            >
                              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                              </svg>
                              Source
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
