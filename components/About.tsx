"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TIMELINE = [
  {
    year: "2024",
    role: "B.Tech CS & IT",
    org: "KL University",
    detail: "CGPA 8.38 / 10",
    type: "edu",
  },
  {
    year: "Aug 2025",
    role: "Full Stack Developer Intern",
    org: "SP Raju Infra",
    detail:
      "Built & deployed a live real estate platform — React.js, Node.js, MongoDB. Responsive UI, admin CMS, stakeholder-facing deliverables.",
    type: "work",
    end: "Jan 2026",
  },
];

const CERTS = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", badge: "AWS" },
  { name: "Azure Fundamentals AZ-900", issuer: "Microsoft", badge: "AZ" },
  { name: "Certified System Administrator", issuer: "ServiceNow", badge: "SN" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="about" ref={ref} className="py-24 px-4 max-w-5xl mx-auto">
      {/* Stage label */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="space-y-16"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <span className="text-xs font-mono text-green tracking-widest uppercase">
            stage:01 /
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-bold text-text">SOURCE</h2>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio */}
          <motion.div variants={itemVariants} className="space-y-5">
            <p className="text-text font-sans text-lg leading-relaxed">
              I build full-stack systems that actually ship — from the frontend that users touch to the
              infrastructure that keeps it alive at 3am.
            </p>
            <p className="text-text-muted font-sans leading-relaxed">
              My stack centers on <span className="text-text">React</span>,{" "}
              <span className="text-text">Node.js</span>, and{" "}
              <span className="text-text">MongoDB</span> on the application layer, with{" "}
              <span className="text-text">Docker</span>,{" "}
              <span className="text-text">Kubernetes</span>, and{" "}
              <span className="text-text">AWS/Azure</span> handling the infrastructure side.
              I care about CI/CD, observability, and keeping deploy confidence high.
            </p>
            <p className="text-text-muted font-sans leading-relaxed">
              Currently available for full-time roles where strong engineering and infrastructure
              ownership matter.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href="https://linkedin.com/in/pendurthi-sri-teja-71778b20b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-mono text-text-muted hover:text-green transition-colors duration-200 link-underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <span className="text-border">·</span>
              <a
                href="https://github.com/2000090079"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-mono text-text-muted hover:text-green transition-colors duration-200 link-underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono text-text-dim tracking-widest uppercase mb-5">
              git log --oneline
            </h3>
            <div className="relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-6 pl-8">
                {TIMELINE.map((item, i) => (
                  <div key={i} className="relative">
                    <span
                      className={`absolute -left-5 top-1 w-2 h-2 rounded-full border ${
                        item.type === "work"
                          ? "bg-green border-green/50"
                          : "bg-panel border-border"
                      }`}
                    />
                    <p className="text-xs font-mono text-text-dim mb-0.5">
                      {item.year}{item.end ? ` → ${item.end}` : ""}
                    </p>
                    <p className="font-mono text-sm font-semibold text-text">{item.role}</p>
                    <p className="text-sm text-text-muted font-sans">{item.org}</p>
                    <p className="text-sm text-text-dim font-sans mt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certs */}
            <div className="pt-4">
              <h3 className="text-xs font-mono text-text-dim tracking-widest uppercase mb-3">
                certifications
              </h3>
              <div className="space-y-2">
                {CERTS.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg bg-panel border border-border hover:border-green/30 transition-colors duration-200"
                  >
                    <span className="text-xs font-mono text-green bg-green/10 border border-green/20 rounded px-2 py-0.5 shrink-0">
                      {cert.badge}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-text font-sans truncate">{cert.name}</p>
                      <p className="text-xs text-text-dim font-mono">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
