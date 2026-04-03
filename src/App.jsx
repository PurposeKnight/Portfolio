import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Activity, Code, ExternalLink, Blocks, ChevronRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Project 1 Details Coming Soon',
    description: 'Project description will be added here once provided.',
    tech: ['Tech 1', 'Tech 2'],
    icon: <Sparkles size={24} />,
    repo: '#'
  },
  {
    id: 2,
    title: 'Project 2 Details Coming Soon',
    description: 'Project description will be added here once provided.',
    tech: ['Tech 1', 'Tech 2'],
    icon: <Code size={24} />,
    repo: '#'
  },
  {
    id: 3,
    title: 'Project 3 Details Coming Soon',
    description: 'Project description will be added here once provided.',
    tech: ['Tech 1', 'Tech 2'],
    icon: <Activity size={24} />,
    repo: '#'
  }
];

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-logo text-gradient">Pranay Shah</div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      <main className="hero">
        <div className={`hero-content ${mounted ? 'visible' : ''}`}>
          <div className="hero-subtitle">Software Engineer & AI Enthusiast</div>
          <h1 className="hero-title">
            Developing <span className="text-gradient">Intelligent</span> Experiences
          </h1>
          <p className="hero-description">
            I craft modern, dynamic applications that bridge the gap between complex algorithms and beautiful user interfaces.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary glass-panel">
              View Work <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
            </a>
            <a href="https://github.com/PurposeKnight" target="_blank" rel="noopener noreferrer" className="btn btn-secondary glass-panel">
              <Code size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
              GitHub
            </a>
          </div>
        </div>
      </main>

      <section id="projects" className="projects-section">
        <div className="section-header">
          <h2 className="section-title">Selected <span className="text-gradient">Projects</span></h2>
          <p className="section-subtitle">A collection of my recent technical explorations</p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card glass-panel">
              <div className="project-icon">
                {project.icon}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="project-link">
                View Source <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer glass-panel" style={{ borderRadius: '0', borderLeft: 'none', borderRight: 'none', borderBottom: 'none' }}>
        <p className="footer-text">
          Designed with <Sparkles size={14} style={{ display: 'inline', color: '#818cf8', verticalAlign: 'middle' }} /> dynamically. © {new Date().getFullYear()} Pranay Shah.
        </p>
      </footer>
    </div>
  );
}

export default App;
