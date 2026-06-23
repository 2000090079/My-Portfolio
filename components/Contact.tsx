"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const CONNECT_LINKS = [
  {
    label: "GitHub",
    handle: "2000090079",
    href: "https://github.com/2000090079",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
    color: "hover:text-text hover:border-text/30",
  },
  {
    label: "LinkedIn",
    handle: "pendurthi-sri-teja",
    href: "https://linkedin.com/in/pendurthi-sri-teja-71778b20b",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "hover:text-blue hover:border-blue/30",
  },
  {
    label: "Email",
    handle: "sriteja.pendurthi8@gmail.com",
    href: "mailto:sriteja.pendurthi8@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "hover:text-green hover:border-green/30",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("sriteja.pendurthi8@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-4 max-w-5xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="space-y-16"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <span className="text-xs font-mono text-green tracking-widest uppercase">
            stage:05 /
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-bold text-text">DEPLOY</h2>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h3 className="text-xl font-mono font-semibold text-text mb-3">
                Ready to ship something together?
              </h3>
              <p className="text-text-muted font-sans leading-relaxed">
                I&apos;m currently open to full-time full-stack or DevOps engineering roles.
                If you&apos;re building something ambitious — whether it&apos;s a greenfield product
                or taming a legacy system — reach out.
              </p>
            </div>

            {/* Terminal-style deploy output */}
            <div className="rounded-lg bg-panel border border-border p-4 font-mono text-sm space-y-1">
              <p className="text-text-dim">$ kubectl apply -f candidate.yaml</p>
              <p className="text-text-muted">
                <span className="text-green">✓</span> candidate/sri-teja configured
              </p>
              <p className="text-text-muted">
                <span className="text-green">✓</span> Waiting for rollout... done
              </p>
              <p className="text-green mt-1">
                ● deployment.apps/sri-teja successfully rolled out
              </p>
            </div>

            {/* Quick copy email */}
            <button
              onClick={copyEmail}
              className="group flex items-center gap-3 p-4 rounded-lg bg-panel border border-border hover:border-green/40 transition-colors duration-200 w-full text-left"
            >
              <div className="w-8 h-8 rounded bg-green/10 border border-green/20 flex items-center justify-center text-green shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono text-text-dim mb-0.5">email</p>
                <p className="text-sm font-mono text-text truncate">
                  sriteja.pendurthi8@gmail.com
                </p>
              </div>
              <span className="text-xs font-mono text-text-dim group-hover:text-green transition-colors duration-200">
                {copied ? "copied ✓" : "copy"}
              </span>
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono text-text-dim tracking-widest uppercase">
              connect
            </h3>
            <div className="space-y-3">
              {CONNECT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className={`flex items-center gap-4 p-4 rounded-lg bg-panel border border-border text-text-muted transition-all duration-200 ${link.color}`}
                >
                  <div className="shrink-0">{link.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-text-dim mb-0.5">{link.label}</p>
                    <p className="text-sm font-mono truncate">{link.handle}</p>
                  </div>
                  <svg className="w-4 h-4 shrink-0 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>

            {/* Availability status */}
            <div className="flex items-center gap-2 pt-2">
              <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
              <span className="text-xs font-mono text-text-muted">
                Available for opportunities
              </span>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs font-mono text-text-dim">
            Pendurthi Sri Teja · {new Date().getFullYear()}
          </p>
          <p className="text-xs font-mono text-text-dim">
            SOURCE → BUILD → ARTIFACTS → TEST →{" "}
            <span className="text-green">● DEPLOY</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
