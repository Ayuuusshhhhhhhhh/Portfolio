import { FiArrowDown, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile } from "../data/portfolio";
import { External, ResumeLink } from "./Shared";
import Trefoil from "./Trefoil";
export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="intro">
        <p className="availability">
          <i />
          Open to software engineering roles
        </p>
        <h1 id="hero-title">
          Ayush
          <br />
          <em>Baranwal.</em>
        </h1>
        <p className="role">
          {profile.role} <span>/</span> Software Engineer
        </p>
        <p className="hero-copy">
          I build web applications that solve real-world problems, from the
          interface people use to the systems behind it.
        </p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            View My Work <FiArrowDown />
          </a>
          <ResumeLink />
        </div>
        <div className="hero-meta">
          <span>
            <FiMapPin />
            {profile.location}
          </span>
          <External href={profile.github}>
            <FiGithub />
            GitHub
          </External>
          <External href={profile.linkedin}>
            <FiLinkedin />
            LinkedIn
          </External>
        </div>
      </div>
      <figure className="art">
        <div className="art-field">
          <i />
          <i />
          <i />
          <i />
          <Trefoil />
        </div>
        <figcaption>
          <span>Parametric study</span>
          <span>Trefoil knot</span>
        </figcaption>
      </figure>
    </section>
  );
}
