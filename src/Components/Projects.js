import { useState } from "react";
import {
  FiExternalLink,
  FiGithub,
  FiPlus,
  FiActivity,
  FiMessageSquare,
  FiMail,
} from "react-icons/fi";
import { projects, additional } from "../data/portfolio";
import { External, Kicker, PublicImage } from "./Shared";

function Gallery({ project }) {
  const [selected, select] = useState(0),
    [file, label] = project.screens[selected];
  return (
    <figure className="gallery">
      <div className="browser-frame">
        <div className="browser-bar">
          <span aria-hidden="true">● ● ●</span>
          {new URL(project.live).hostname}
        </div>
        <PublicImage
          file={file}
          alt={project.name + " — " + label}
          width="1360"
          height="880"
          loading="lazy"
        />
      </div>
      {project.screens.length > 1 && (
        <figcaption aria-label="Choose CivicTrack screenshot">
          {project.screens.map(([, name], i) => (
            <button
              key={name}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
function Showcase({ project, index }) {
  return (
    <article aria-label={project.name} className={"showcase showcase-" + index}>
      <Gallery project={project} />
      <div className="project-copy">
        <Kicker>{project.category}</Kicker>
        <h3>{project.name}</h3>
        <h4>{project.subtitle}</h4>
        <p>{project.summary}</p>
        <div className="chips">
          {project.stack.slice(0, 5).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <details>
          <summary>
            Engineering notes <FiPlus />
          </summary>
          <ul>
            {project.details.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <small>{project.stack.join(" · ")}</small>
        </details>
        <div className="actions">
          <External className="btn light" href={project.live}>
            Live Demo <FiExternalLink />
          </External>
          <External className="source" href={project.repo}>
            <FiGithub /> Source Code
          </External>
        </div>
      </div>
    </article>
  );
}
export default function Projects() {
  const icons = [FiActivity, FiMessageSquare, FiMail];
  return (
    <section className="band" id="projects" tabIndex="-1">
      <div className="shell">
        <Kicker>Portfolio</Kicker>
        <h2>
          Selected work<span>.</span>
        </h2>
        {projects.map((project, i) => (
          <Showcase key={project.name} project={project} index={i} />
        ))}
        <h3 className="subheading">Additional projects</h3>
        <div className="project-grid">
          {additional.map(([title, copy, stack, url], i) => {
            const Icon = icons[i];
            return (
              <article key={title}>
                <Icon className="project-icon" />
                <h4>{title}</h4>
                <p>{copy}</p>
                <small>{stack}</small>
                <External className="source" href={url}>
                  <FiGithub /> Source Code
                </External>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
