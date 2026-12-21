import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdOpenInNew } from "react-icons/md";
import "./styles/Work.css";

interface ProjectItem {
  id: string;
  title: string;
  repoName: string;
  tag: string;
  language: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

const projectsData: ProjectItem[] = [
  {
    id: "lpu-navkit",
    title: "LPU NavKit",
    repoName: "Subham-0711/LPU_NAVKIT",
    tag: "WEB APP",
    language: "JavaScript",
    description:
      "LPU Campus Navigation and Student Onboarding Application — a campus super-app prototype with interactive building data, navigation workflows, and API endpoints.",
    tech: ["JavaScript", "HTML5", "CSS3", "Node.js", "Vercel"],
    githubUrl: "https://github.com/Subham-0711/LPU_NAVKIT",
    liveUrl: "https://lpunavkit.vercel.app",
  },
  {
    id: "portfolio",
    title: "3D Interactive Portfolio",
    repoName: "Subham-0711/Portfolio",
    tag: "PORTFOLIO",
    language: "TypeScript",
    description:
      "Personal developer portfolio featuring an encrypted 3D character scene, physics-driven tech stack, interactive soft-skills constellation, and GSAP scroll animations.",
    tech: ["TypeScript", "React", "Three.js", "GSAP", "Vite"],
    githubUrl: "https://github.com/Subham-0711/Portfolio",
    liveUrl: "https://portfolio-one-silk-41.vercel.app",
  },
  {
    id: "openxai-2025",
    title: "India Accelerator OpenXAI 2025",
    repoName: "Subham-0711/India-Accelerator-OpenXAI-2025",
    tag: "HACKATHON · FORK",
    language: "TypeScript",
    description:
      "OpenXAI 2025 hackathon workspace forked from BlockseBlock Labs, exploring AI application templates including LearnMate AI, PixelSight, AudioWave, and AI Climate Simulator.",
    tech: ["TypeScript", "Generative AI", "AI Agents", "Web Apps"],
    githubUrl: "https://github.com/Subham-0711/India-Accelerator-OpenXAI-2025",
  },
];

const Work = () => {
  return (
    <div className="work-section section-container" id="work">
      <div className="work-container">
        <h2>
          MY <span>WORK</span>
        </h2>
        <div className="work-header-meta">
          <p className="work-subtitle">
            Projects and repositories from my GitHub profile
          </p>
          <a
            href="https://github.com/Subham-0711"
            target="_blank"
            rel="noreferrer"
            className="work-github-profile-btn"
            data-cursor="disable"
          >
            <FaGithub />
            <span>github.com/Subham-0711</span>
            <MdArrowOutward />
          </a>
        </div>

        <div className="work-projects-grid">
          {projectsData.map((project, index) => (
            <article
              key={project.id}
              className="work-project-card"
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="work-card-top">
                <span className="work-card-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="work-card-badges">
                  <span className="work-card-lang">{project.language}</span>
                  <span className="work-card-tag">{project.tag}</span>
                </div>
              </div>

              <h3 className="work-card-title">{project.title}</h3>
              <div className="work-card-repo">{project.repoName}</div>
              <p className="work-card-desc">{project.description}</p>

              <div className="work-card-tech">
                {project.tech.map((item) => (
                  <span key={item} className="work-tech-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="work-card-actions">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-action-btn work-action-github"
                  data-cursor="disable"
                >
                  <FaGithub />
                  <span>GitHub Repo</span>
                  <MdArrowOutward />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="work-action-btn work-action-live"
                    data-cursor="disable"
                  >
                    <MdOpenInNew />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
