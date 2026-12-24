import { useEffect, useLayoutEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import Page from "./pages/Page";
import NotFound from "./pages/NotFound";

/** Go to the spot the address points at (#id), or to the top of the page. */
function scrollToLocation() {
  const id = window.location.hash.slice(1);
  const target = id ? document.getElementById(id) : null;
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0, behavior: "instant" });
}

/** Rendered inside each page: when the page appears, go to its top or to the #spot. */
function ScrollOnMount() {
  useLayoutEffect(scrollToLocation, []);
  return null;
}

/** A link to another spot on the same page (#id) scrolls there. */
function ScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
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
  const location = useLocation();
  return (
    // reducedMotion="user" makes every motion component respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" aria-hidden />
      <div
        className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-neon/10 blur-[140px]"
        aria-hidden
      />
      <ScrollToHash />
      <ScrollProgress />
      <Navbar />
      {/* The old page fades out, the view moves to the top (or to the #spot), then the new page fades in.
          Keyed by path so each page mounts fresh and plays its entrance animations. */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <ScrollOnMount />
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            {pages.map((p) => (
              <Route key={p.id} path={`/${p.id}`} element={<Page id={p.id}>{p.element}</Page>} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
