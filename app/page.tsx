"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { Mail, ExternalLink } from "lucide-react";

import { FaGithub, FaLinkedin, FaJava } from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiGo,
  SiC,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiLinux,
  SiGnubash,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiNextdotjs,
  SiExpress,
  SiReact,
  SiSolid,
  SiMongodb,
  SiFigma,
  SiVercel,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

type Tab = "Projects" | "Experience" | "Tools";

// Passes an item's position to the CSS so items animate one after another
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

// --------------------------------------------------
// Projects
// --------------------------------------------------

const projects = [
  {
    name: "Audora",
    description:
      "A collaborative music review web application. Worked on frontend interfaces and integrating them with the application's API.",
    technologies: ["TypeScript", "SolidStart", "Tailwind CSS"],
    github: "",
    website: "",
  },
  {
    name: "RoundTable",
    description:
      "A multi-agent AI teaching simulator built in a five-person team at GreatUniHack 2026, winning 3rd place in the Reply AI on Campus Challenge. Teaching assistants practise explaining topics to AI students with distinct personalities. I integrated ElevenLabs text-to-speech so each AI student responds in its own voice.",
    technologies: ["TypeScript", "Next.js", "React", "WebSockets", "Claude API", "ElevenLabs"],
    github: "https://github.com/daudkhan06/RoundTable",
    website: "",
  },
  {
    name: "ChaseBot",
    description:
      "An AI accounts-receivable agent built for the PayPal AI Hackathon 2026. It turns a plain-English job description or timesheet screenshot into a PayPal invoice, then chases late payments with one guarded, human-approved action at a time.",
    technologies: ["JavaScript", "Node.js", "Express", "Claude API", "PayPal API"],
    github: "https://github.com/daudkhan06/ChaseBot",
    website: "https://chasebot-xguj.onrender.com/",
  },
  {
    name: "Trading 212 Portfolio Tracker",
    description:
      "A read-only command-line tool that pulls holdings and transaction history from the Trading 212 API and calculates deposits, withdrawals and net contributions with exact decimal arithmetic.",
    technologies: ["Python", "REST APIs"],
    github: "https://github.com/daudkhan06/trading212-script",
    website: "",
  },
  {
    name: "Foundation Year Web Project",
    description:
      "A responsive web application developed as part of a team, using HTML, CSS and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "",
    website: "",
  },
];

// --------------------------------------------------
// Experience
// --------------------------------------------------

const experience = [
  {
    company: "The Entertainer",
    role: "Retail Assistant",
    date: "Apr 2025 – Present",
    description:
      "Working in a customer-facing retail environment, supporting daily operations, stock management and teamwork.",
  },
  {
    company: "Kumon",
    role: "Maths & English Tutor",
    date: "Aug 2025 – Present",
    description:
      "Supporting students with mathematics and English, explaining concepts clearly and helping them develop independent problem-solving skills.",
  },
];

// --------------------------------------------------
// Technologies
// --------------------------------------------------

const toolGroups = [
  {
    title: "Languages",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "C", icon: SiC },
      { name: "Go", icon: SiGo },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Bash", icon: SiGnubash },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "React", icon: SiReact },
      { name: "SolidStart", icon: SiSolid },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: FaGithub },
      { name: "Linux", icon: SiLinux },
      { name: "Docker", icon: SiDocker },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
      { name: "VS Code", icon: VscVscode },
      { name: "Figma", icon: SiFigma },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];

// --------------------------------------------------
// Projects component
// --------------------------------------------------

function Projects() {
  return (
    <div className="section-content">
      {projects.map((project, i) => (
        <article className="project" key={project.name} style={stagger(i)}>
          <div className="project-heading">
            <h2>{project.name}</h2>

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                >
                  <FaGithub size={17} />
                </a>
              )}

              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} website`}
                >
                  <ExternalLink size={17} />
                </a>
              )}
            </div>
          </div>

          <p className="description">{project.description}</p>

          <p className="technologies">{project.technologies.join(" / ")}</p>
        </article>
      ))}
    </div>
  );
}

// --------------------------------------------------
// Experience component
// --------------------------------------------------

function Experience() {
  return (
    <div className="section-content">
      {experience.map((job, i) => (
        <article className="experience-item" key={job.company} style={stagger(i)}>
          <div className="experience-heading">
            <h2>{job.company}</h2>
            <span className="date">{job.date}</span>
          </div>

          <p className="role">{job.role}</p>
          <p className="description">{job.description}</p>
        </article>
      ))}
    </div>
  );
}

// --------------------------------------------------
// Tools component
// --------------------------------------------------

function Tools() {
  return (
    <div className="tools-content">
      {toolGroups.map((group, i) => (
        <section className="tool-group" key={group.title} style={stagger(i)}>
          <h2>{group.title}</h2>

          <div className="tools-grid">
            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <div className="tool-item" key={item.name}>
                  <div className="tool-icon">
                    {Icon ? <Icon size={29} /> : <span>{item.name}</span>}
                  </div>

                  <span className="tool-name">{item.name}</span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// --------------------------------------------------
// Main page
// --------------------------------------------------

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("Projects");

  const tabs: Tab[] = ["Projects", "Experience", "Tools"];

  return (
    <main className="container">
      {/* Introduction */}

      <header className="intro">
        <h1>Hey, I&apos;m Daud</h1>

        <p className="subtitle">
          Computer Science Student @ University of Manchester.
          Exploring software engineering and cloud infrastructure, with a growing interest in image processing, rendering and computer vision.
        </p>
        {/* CV request */}
        <p className="cv-note">
          Want my CV?{" "}
          <a href="mailto:daud.khan.careers@gmail.com?subject=CV%20request">
            Email me
          </a>{" "}
          and I&apos;ll send it over.
        </p>

        {/* Social links */}

        <div className="social-links">
          <a
            href="https://github.com/daudkhan06"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/daud-khan-cs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>

          <a href="mailto:daud.khan.careers@gmail.com" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </header>

      {/* Navigation tabs */}

      <nav className="tabs" aria-label="Portfolio sections">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Active section: the key makes the animation replay on every tab switch */}

      <div key={activeTab} className="tab-panel">
        {activeTab === "Projects" && <Projects />}
        {activeTab === "Experience" && <Experience />}
        {activeTab === "Tools" && <Tools />}
      </div>

      {/* Footer */}

      <footer className="footer">© 2026 Daud Khan</footer>
    </main>
  );
}
