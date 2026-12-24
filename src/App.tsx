import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import Page from "./pages/Page";
import NotFound from "./pages/NotFound";

/** Opening a new page starts at its top, unless the link points at a spot on the page (#id). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

const pages = [
  { id: "about", element: <About /> },
  { id: "skills", element: <Skills /> },
  { id: "experience", element: <Experience /> },
  { id: "projects", element: <Projects /> },
  { id: "certifications", element: <Certifications /> },
  { id: "contact", element: <Contact /> },
];

export default function App() {
  const { pathname } = useLocation();
  return (
    // reducedMotion="user" makes every motion component respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-[60] scanlines" aria-hidden />
      <div
        className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-neon/10 blur-[140px]"
        aria-hidden
      />
      <ScrollToTop />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      {/* keyed by path so each page mounts fresh and plays its entrance animations */}
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          {pages.map((p) => (
            <Route key={p.id} path={`/${p.id}`} element={<Page id={p.id}>{p.element}</Page>} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
