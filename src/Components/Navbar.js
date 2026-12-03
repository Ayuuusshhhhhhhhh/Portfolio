import { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ResumeLink, Wordmark } from "./Shared";
import { sections } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("");
  const trigger = useRef(null),
    header = useRef(null);
  useEffect(() => {
    const targets = sections
      .map((label) => document.getElementById(label.toLowerCase()))
      .sort((a, b) => a.offsetTop - b.offsetTop);
    function sync() {
      const current = targets
        .filter(
          (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35,
        )
        .pop();
      setActive(
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
          ? "contact"
          : current?.id || "",
      );
    }
    function resize() {
      if (window.innerWidth > 820) setOpen(false);
      sync();
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function dismiss(e) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current.focus();
      }
    }
    function outside(e) {
      if (!header.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header ref={header}>
      <div className="shell bar">
        <div onClick={() => setOpen(false)}>
          <Wordmark />
        </div>
        <button
          ref={trigger}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav aria-label="Main" id="navigation" className={open ? "open" : ""}>
          {sections.map((label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              aria-current={
                active === label.toLowerCase() ? "location" : undefined
              }
              onClick={() => {
                setOpen(false);
                document
                  .getElementById(label.toLowerCase())
                  .focus({ preventScroll: true });
              }}
            >
              {label}
            </a>
          ))}
          <ResumeLink compact />
        </nav>
      </div>
    </header>
  );
}
