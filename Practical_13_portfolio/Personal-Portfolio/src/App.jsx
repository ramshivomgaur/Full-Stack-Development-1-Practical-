import { useState } from 'react'
import './App.css'

const skills = ['HTML & CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git & GitHub', 'Responsive design']

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Ram Shiv Om Gaur home">r<span>.</span></a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Say hello <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> MCA STUDENT <span className="eyebrow-divider">/</span> GLA UNIVERSITY</div>
          <h1 className="hero-name">Hi, I’m<br /><span className="name-highlight">Ram Shiv Om Gaur.</span></h1>
          <p className="hero-description">An MCA student at GLA University, passionate about web development, learning new technologies, and creating modern, responsive, and user-friendly applications.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#about">About me <Arrow diagonal /></a>
            <a className="text-link" href="#contact">Let’s talk <Arrow /></a>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </div>
        <div className="hero-art" aria-label="Illustrated developer workspace" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-caption"><span>FIG. 01</span> CURRENT STATE: BUILDING</div>
          <div className="art-window">
            <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>my-next-big-thing.jsx</span><span className="window-menu">···</span></div>
            <div className="editor-content">
              <span className="line-number">01</span><div><span className="code-pink">const</span> <span className="code-white">dream</span> <span className="code-muted">=</span> <span className="code-orange">{'{'}</span></div>
              <span className="line-number">02</span><div>&nbsp;&nbsp;<span className="code-pink">build</span><span className="code-muted">:</span> <span className="code-green">“something useful”</span><span className="code-muted">,</span></div>
              <span className="line-number">03</span><div>&nbsp;&nbsp;<span className="code-pink">learn</span><span className="code-muted">:</span> <span className="code-green">“every single day”</span><span className="code-muted">,</span></div>
              <span className="line-number">04</span><div>&nbsp;&nbsp;<span className="code-pink">coffee</span><span className="code-muted">:</span> <span className="code-orange">true</span><span className="code-muted">,</span></div>
              <span className="line-number">05</span><div><span className="code-orange">{'}'}</span></div>
              <span className="line-number">06</span><div className="code-cursor">▍</div>
            </div>
            <div className="editor-status"><span><i /> ALL SYSTEMS CURIOUS</span><span>UTF-8&nbsp;&nbsp; JS</span></div>
          </div>
          <div className="float-note note-top"><span>✳</span> curious by default</div>
          <div className="float-note note-bottom">MADE WITH INTENTION <span>↗</span></div>
          <div className="art-stamp">R<br /><span>—</span><br />G</div>
        </div>
        <div className="hero-footer"><span>BASED IN INDIA · WORKING EVERYWHERE</span><span>SCROLL A LITTLE <span className="down-arrow">↓</span></span></div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-label"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="about-content">
          <h2>Passionate about the web.<br /><span>Always learning what’s next.</span></h2>
          <div className="about-bottom">
            <p>I’m Ram Shiv Om Gaur, an MCA student at GLA University. I’m passionate about web development, learning new technologies, and creating modern, responsive, and user-friendly applications.</p>
            <div className="about-aside"><span className="aside-star">✳</span><span>STUDENT TODAY.<br />BUILDER ALWAYS.</span></div>
          </div>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-label"><span>02</span> MY TOOLKIT</div>
        <div className="skills-layout"><h2>Tools I use.<br /><span>Things I’m learning.</span></h2><div className="skills-right"><p>Still growing, always experimenting. Here’s what’s on my workbench lately.</p><div className="skill-list">{skills.map((skill, index) => <span className="skill-chip" key={skill}><i>{String(index + 1).padStart(2, '0')}</i>{skill}<span className="chip-star">✳</span></span>)}</div></div></div>
      </section>

      <footer className="contact section-wrap" id="contact">
        <div className="section-label"><span>03</span> YOUR TURN</div>
        <div className="contact-main"><div><p className="contact-kicker">HAVE A PROJECT, AN IDEA, OR A GOOD BOOK?</p><h2>My inbox is<br /><span>always open.</span></h2></div><a className="contact-circle" href="mailto:hello@example.com" aria-label="Email Ram Shiv Om Gaur"><span>LET’S MAKE<br />SOMETHING<br />GOOD TOGETHER</span><Arrow diagonal /></a></div>
        <div className="contact-bottom"><a href="mailto:hello@example.com">hello@example.com <Arrow diagonal /></a><div className="social-links"><a href="https://github.com/ramshivomgaur" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href="https://www.linkedin.com/in/ram-shiv-om-gaur-01n/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a></div><span className="copyright">© 2025 RAM SHIV OM GAUR · BUILT WITH CARE, AND REACT.</span></div>
      </footer>
    </main>
  )
}

export default App
