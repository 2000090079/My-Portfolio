import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import PipelineProgress from "@/components/PipelineProgress";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pendurthi Sri Teja — Full Stack & DevOps Engineer",
  description:
    "Full Stack Developer specializing in React, Node.js, and cloud infrastructure (AWS, Azure, Kubernetes). Building production systems that scale.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Node.js",
    "AWS",
    "Kubernetes",
    "DevOps",
    "TypeScript",
  ],
  authors: [{ name: "Pendurthi Sri Teja" }],
  openGraph: {
    title: "Pendurthi Sri Teja — Full Stack & DevOps Engineer",
    description: "Building production systems that scale.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pendurthi Sri Teja — Full Stack & DevOps Engineer",
    description: "Building production systems that scale.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <head>
        <link rel="preload" href="/hero.mp4" as="video" type="video/mp4" />
      </head>
      <body className="bg-bg text-text antialiased crt-overlay">
        <PipelineProgress />
        {children}
      </body>
    </html>
  );
}
