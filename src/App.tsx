import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  return (
    // reducedMotion="user" makes every motion component respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-[60] scanlines" aria-hidden />
      <div
        className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-neon/10 blur-[140px]"
        aria-hidden
      />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
