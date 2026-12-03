import { useLayoutEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Projects from "./Components/Projects";
import {
  About,
  Experience,
  Skills,
  Contact,
  Footer,
} from "./Components/Profile";

const legacy = { about: "about", project: "projects", resume: "resume" };
export default function App() {
  useLayoutEffect(() => {
    const path = window.location.pathname.replace(/^\/|\/$/g, "").toLowerCase();
    const target = window.location.hash.slice(1) || legacy[path];
    if (legacy[path]) window.history.replaceState(null, "", "/#" + target);
    if (target)
      document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
