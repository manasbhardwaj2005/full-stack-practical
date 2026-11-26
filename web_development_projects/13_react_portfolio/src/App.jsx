import './App.css';

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <strong>Alex Dev</strong>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Hi, I'm Alex</h1>
        <p>Frontend & Full-Stack Web Developer</p>
      </header>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a web developer passionate about building clean, simple, and responsive web applications using React, Node.js, and MongoDB.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects">
          <div className="card">
            <h3>To-Do App</h3>
            <p>A simple task manager built with HTML, CSS, and JavaScript.</p>
          </div>
          <div className="card">
            <h3>Product API</h3>
            <p>A RESTful CRUD backend built with Express and MongoDB.</p>
          </div>
          <div className="card">
            <h3>E-Commerce Store</h3>
            <p>An online store with shopping cart and checkout built in React.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: alex@example.com</p>
        <p>GitHub: github.com/alexdev</p>
      </section>

      <footer>
        <p>© 2026 Alex Dev</p>
      </footer>
    </div>
  );
}