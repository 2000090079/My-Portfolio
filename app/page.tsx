"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";

const Projects = dynamic(() => import("@/components/Projects"), {
  loading: () => <div className="min-h-screen" />,
});
const BugHuntGame = dynamic(() => import("@/components/BugHuntGame"), {
  loading: () => <div className="min-h-screen" />,
});
const Contact = dynamic(() => import("@/components/Contact"), {
  loading: () => <div className="min-h-96" />,
});

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <BugHuntGame />
      <Contact />
    </main>
  );
}
