import { FaGithub as Github } from "react-icons/fa";
import Image from "next/image";
import {
  Code2,
  GraduationCap,
  MapPin,
  Mail,
  GitBranch,
  Sparkles,
  Braces,
  Globe,
} from "lucide-react";
import Navigation from "@/components/navigation";
import ProjectCard from "@/components/project-card";
import { CopyEmail, Experience } from "@/components/experience";
import { External, Resume, SectionHeading, Socials } from "@/components/ui";
import { portfolio, projects, skillGroups } from "@/data/portfolio";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
        <div className="hero-grid" />
      </div>
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-enter">
            <span />
            FRONTEND MIND. FULL-STACK CURIOSITY.
          </p>
          <h1 className="hero-enter">
            A thoughtful
            <br />
            interface.
            <br />
            <span>A lasting</span>
            <br />
            <span className="hero-last">
              impression<span className="hero-period">.</span>
            </span>
          </h1>
          <p className="hero-description hero-enter">
            I’m <strong>Akanksha</strong>, a developer turning complex ideas
            into clear, considered web experiences. Built with React. Refined
            through the details.
          </p>
          <div className="button-row hero-enter">
            <a href="#work" className="button primary">
              Explore my work
              <Braces size={18} />
            </a>
            <Resume />
          </div>
          <div className="hero-location hero-enter">
            <MapPin size={14} />
            <span>{portfolio.location}</span>
            <span className="meta-divider" />
            <span>Computer Science · Class of 2027</span>
          </div>
        </div>
        <div className="hero-workspace hero-enter">
          <div className="workspace-label">
            <span className="workspace-dot" />
            IN THE WORKSPACE<span>React / TypeScript</span>
          </div>
          <div className="workspace-art">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="workspace-screen">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>marketpulse / overview</span>
                <Code2 size={14} />
              </div>
              <Image
                src="/images/marketpulse.webp"
                alt="A preview of MarketPulse, one of my full-stack projects"
                width={1440}
                height={960}
                sizes="(max-width: 760px) 90vw, 44vw"
                priority
              />
            </div>
            <div className="code-note">
              <span className="code-note-label">
                <Braces size={16} />
                the approach
              </span>
              <code>
                <span>const</span> experience = {"{"}
                <br />
                &nbsp; clarity: <em>true</em>,<br />
                &nbsp; detail: <em>&apos;intentional&apos;</em>,<br />
                &nbsp; curiosity: <em>Infinity</em>
                <br />
                {"};"}
              </code>
              <div className="code-note-footer">
                <GitBranch size={13} />
                always a work in progress
              </div>
            </div>
            <a href="#work" className="workspace-sticker">
              <Sparkles size={21} />
              <span>
                Ideas into
                <br />
                <strong>interfaces.</strong>
              </span>
            </a>
          </div>
          <div className="workspace-bottom">
            <span>DESIGN × ENGINEERING</span>
            <span>Built to be explored.</span>
          </div>
        </div>
      </div>
      <div className="container hero-bottom">
        <p>
          Thoughtful on the surface.
          <br />
          <span>Considered underneath.</span>
        </p>
        <a href="#work" className="scroll-cue">
          <span className="scroll-mouse" aria-hidden="true">
            <i />
          </span>
          SCROLL TO EXPLORE
        </a>
        <span className="hero-signature">Less noise. More purpose.</span>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            label="SELECTED WORK"
            title={
              <>
                Ideas made
                <br />
                <span className="serif-word">tangible.</span>
              </>
            }
          >
            Four projects. Different problems. The same attention to how the
            experience comes together.
          </SectionHeading>
          <External href={portfolio.github} className="text-link">
            <Github size={17} />
            The code behind the craft
          </External>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <p className="work-footnote">
          <Globe size={14} />
          Actual interfaces, captured from live sites and local project builds.
          Open a demo or explore the implementation in its repository.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section toolkit-section">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            label="THE TOOLKIT"
            title={
              <>
                The right tools.
                <br />
                <span className="serif-word">Thoughtfully applied.</span>
              </>
            }
          />
          <p className="section-aside" data-reveal>
            A stack shaped by building things, connecting the pieces, and
            understanding what happens underneath.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article
              className="skill-group"
              key={group.title}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="skill-icon">
                {index === 0 ? (
                  <Code2 />
                ) : index === 1 ? (
                  <Braces />
                ) : (
                  <GitBranch />
                )}
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p className="skill-evidence">{group.evidence}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-copy" data-reveal>
          <SectionHeading
            label="THE PERSON BEHIND THE PIXELS"
            title={
              <>
                Curious by nature.
                <br />
                <span className="serif-word">Developer by choice.</span>
              </>
            }
          />
          <p className="about-lead">
            I like the moment when a complicated idea starts to feel simple.
          </p>
          <p>
            I’m a Computer Science undergraduate at JSS Academy of Technical
            Education, Noida. I work primarily on the frontend, while building
            the APIs, data models, and integrations that bring an interface to
            life.
          </p>
          <p>
            My projects take me from financial dashboards to AI workspaces.
            Alongside them, I practice Data Structures and Algorithms in C++ to
            keep strengthening the reasoning behind the code.
          </p>
          <External href={portfolio.leetcode} className="text-link">
            <Code2 size={17} />
            My problem-solving practice
          </External>
        </div>
        <div className="about-record" data-reveal>
          <div className="education-card">
            <div className="record-label">
              <GraduationCap size={19} />
              <span>EDUCATION</span>
            </div>
            <p className="education-date">
              {portfolio.educationDates}
              <span>UNDERGRADUATE</span>
            </p>
            <h3>{portfolio.education}</h3>
            <p>{portfolio.college}</p>
            <div className="education-topics">
              <span>Data structures & algorithms</span>
              <span>Object-oriented programming</span>
              <span>Databases & operating systems</span>
            </div>
          </div>
          <div className="resume-card">
            <div>
              <p className="eyebrow">THE QUICK READ</p>
              <h3>
                My experience,
                <br />
                on one page.
              </h3>
              <p>Education, skills, and selected project work.</p>
            </div>
            <div className="button-row">
              <Resume />
              <Resume download />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-inner" data-reveal>
          <p className="eyebrow">
            <span />
            THE NEXT CHAPTER
          </p>
          <h2>
            Good things start
            <br />
            with a <span className="serif-word">hello.</span>
          </h2>
          <p>
            Have a developer opportunity or a project in mind?
            <br />
            I’d love to hear what you’re building.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${portfolio.email}`} className="button primary">
              <Mail size={18} />
              Let’s talk
            </a>
            <CopyEmail />
          </div>
          <a href={`mailto:${portfolio.email}`} className="email-text">
            {portfolio.email}
          </a>
          <Socials />
        </div>
        <div className="contact-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.name,
    jobTitle: portfolio.role,
    description:
      "Computer Science undergraduate and frontend developer in Noida, India.",
    sameAs: [portfolio.github, portfolio.linkedin, portfolio.leetcode],
    ...(portfolio.siteUrl ? { url: portfolio.siteUrl } : {}),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="footer-brand">
            Akanksha Sharma<span>.</span>
          </a>
          <span>Built with intention. And a little curiosity.</span>
          <Experience />
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  );
}
