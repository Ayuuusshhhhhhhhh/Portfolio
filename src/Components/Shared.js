import { FiDownload } from "react-icons/fi";
import resume from "../Resume.pdf";

export function External({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
export function ResumeLink({ view = false, compact = false }) {
  return view ? (
    <External href={resume}>Open résumé PDF</External>
  ) : (
    <a
      className={compact ? "btn nav-resume" : "btn outline"}
      href={resume}
      download="Ayush_Baranwal_Resume.pdf"
    >
      <FiDownload aria-hidden="true" />
      {compact ? "Resume" : "Download Resume"}
    </a>
  );
}
export function Kicker({ children }) {
  return <p className="kicker">{children}</p>;
}
export function Wordmark() {
  return (
    <a className="wordmark" aria-label="Ayush Baranwal, home" href="#top">
      <span className="monogram" aria-hidden="true">
        ab
      </span>
      Ayush Baranwal<span className="word-dot">.</span>
    </a>
  );
}
export function PublicImage({ file, alt, ...props }) {
  return (
    <img
      alt={alt}
      {...props}
      src={process.env.PUBLIC_URL + "/media/" + file + ".webp"}
    />
  );
}
