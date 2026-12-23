
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="wordmark">
          SkillScope<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>

        <a href="#features" className="nav-cta">
          Explore platform <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            THE FUTURE OF CAREER INTELLIGENCE
          </div>

          <h1>
            Know your skills.
            <br />
            <span>Own your future.</span>
          </h1>

          <p className="hero-description">
            Your potential is bigger than your resume.
            Discover your strengths, uncover opportunities,
            and build a career that moves you forward.
          </p>

          <div className="hero-actions">
            <a href="#features" className="primary-button">
              Explore SkillScope <span>↗</span>
            </a>

            <a href="#about" className="secondary-button">
              Discover how it works
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            INTELLIGENCE FOR YOUR NEXT MOVE
          </div>
        </div>

        {/* Neural Network Visual */}
        <div className="network-container">
          <div className="network-glow"></div>

          <div className="network-orbit orbit-one"></div>
          <div className="network-orbit orbit-two"></div>

          <div className="network-core">
            <span>SS</span>
          </div>

          <div className="network-node node-one"></div>
          <div className="network-node node-two"></div>
          <div className="network-node node-three"></div>
          <div className="network-node node-four"></div>
          <div className="network-node node-five"></div>
          <div className="network-node node-six"></div>

          <div className="network-label label-one">
            <span>01</span> SKILLS
          </div>

          <div className="network-label label-two">
            <span>02</span> POTENTIAL
          </div>

          <div className="network-label label-three">
            <span>03</span> OPPORTUNITY
          </div>
        </div>
      </section>

      {/* Three Main Pillars */}
      <section className="features" id="features">
        <div className="section-heading">
          <span className="section-tag">01 / WHAT WE DO</span>
          <h2>
            Your career.
            <span> Decoded.</span>
          </h2>
          <p>
            Three dimensions of intelligence.
            One clearer direction.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <div className="feature-icon">⌘</div>
            <h3>Skill Intelligence</h3>
            <p>
              Understand your strengths, evaluate your
              capabilities, and identify the skills
              you need to develop.
            </p>
            <span className="feature-link">Explore skills ↗</span>
          </article>

          <article className="feature-card">
            <span className="feature-number">02</span>
            <div className="feature-icon">◎</div>
            <h3>Career Intelligence</h3>
            <p>
              Explore career possibilities, understand
              industry requirements, and discover
              opportunities aligned with your profile.
            </p>
            <span className="feature-link">Explore careers ↗</span>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <div className="feature-icon">↗</div>
            <h3>Growth Intelligence</h3>
            <p>
              Turn your skill gaps into actionable
              learning plans and create a roadmap
              for your professional future.
            </p>
            <span className="feature-link">Explore growth ↗</span>
          </article>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <span className="section-tag">02 / THE VISION</span>
        <h2>
          Don't just follow
          <span> the future.</span>
          <br />
          Understand it.
        </h2>
        <p>
          SkillScope brings skills, data, and career
          intelligence together to help people make
          more informed decisions about their future.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <a href="#home" className="wordmark">
          SkillScope<span>.</span>
        </a>
        <p>Know your skills. Own your future.</p>
        <span>© 2026 SkillScope. Built for what's next.</span>
      </footer>
    </main>
  );
}

export default App;
