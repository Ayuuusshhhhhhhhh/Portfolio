import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiTool,
  FiLayers,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { profile, skills, experience } from "../data/portfolio";
import { External, Kicker, ResumeLink, Wordmark } from "./Shared";

export function About() {
  return (
    <section className="shell split" id="about" tabIndex="-1">
      <div>
        <Kicker>Profile</Kicker>
        <h2>
          About me<span>.</span>
        </h2>
      </div>
      <div>
        <p className="lead">
          I like working on both sides of a request: the screen someone
          interacts with and the API that makes it work.
        </p>
        <p>
          I’m a Computer Science and Engineering graduate from KIIT University.
          I build and deploy full-stack applications with React, TypeScript,
          Node.js, Express and MongoDB. My interests range from responsive
          interfaces to API design, authentication and database architecture.
        </p>
        <div className="about-facts">
          <div>
            <h3>Education</h3>
            <strong>Kalinga Institute of Industrial Technology (KIIT)</strong>
            <p>B.Tech in Computer Science and Engineering</p>
            <small>2022–2026 · CGPA 7.88/10</small>
          </div>
          <div>
            <h3>Beyond coding</h3>
            <p>
              I played football at district level. Off the pitch, I enjoy a game
              of chess.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="band" id="experience" tabIndex="-1">
      <div className="shell split">
        <div>
          <Kicker>University society</Kicker>
          <h2>
            Experience<span>.</span>
          </h2>
        </div>
        <article className="timeline">
          <small>
            {experience.dates} · {experience.location}
          </small>
          <h3>{experience.title}</h3>
          <strong>{experience.organization}</strong>
          <ul>
            {experience.highlights.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
export function Skills() {
  const icons = [FiCode, FiLayout, FiServer, FiDatabase, FiTool, FiLayers];
  return (
    <section className="shell section" id="skills" tabIndex="-1">
      <Kicker>Toolkit</Kicker>
      <h2>
        Technical skills<span>.</span>
      </h2>
      <div className="skill-grid">
        {skills.map(([title, list], i) => {
          const Icon = icons[i];
          return (
            <div key={title}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{list}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <>
      <section className="band" id="contact" tabIndex="-1">
        <div className="shell split">
          <div>
            <Kicker>Contact</Kicker>
            <h2>
              Get in touch<span>.</span>
            </h2>
            <p>
              Open to full-stack development and software engineering
              opportunities.
            </p>
          </div>
          <div className="contact-links">
            <a href={"mailto:" + profile.email}>
              <FiMail />
              {profile.email}
            </a>
            <a href={"tel:" + profile.tel}>
              <FiPhone />
              {profile.phone}
            </a>
            <div className="socials">
              <External href={profile.github}>
                <FiGithub /> GitHub
              </External>
              <External href={profile.linkedin}>
                <FiLinkedin /> LinkedIn
              </External>
              <External href={profile.leetcode}>LeetCode</External>
            </div>
            <div className="actions" id="resume" tabIndex="-1">
              <ResumeLink />
              <ResumeLink view />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <footer className="shell">
      <Wordmark />
      <small>© {new Date().getFullYear()} Ayush Baranwal</small>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
