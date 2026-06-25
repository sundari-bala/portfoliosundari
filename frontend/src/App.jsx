import "./App.css";

function App() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Hi, I'm <span>Sundari</span>
          </h1>
          <h2>MERN Stack Developer</h2>
          <p>
            Passionate about building responsive web applications using
            MongoDB, Express.js, React, and Node.js.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a MERN Stack Developer and Engineering student with a passion
          for creating modern, user-friendly web applications. I enjoy solving
          real-world problems through code and continuously learning new
          technologies.
        </p>
      </section>

      {/* Skills */}
      <section className="section">
        <h2>Skills</h2>

        <div className="skills">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">React</div>
          <div className="card">Node.js</div>
          <div className="card">Express.js</div>
          <div className="card">MongoDB Atlas</div>
          <div className="card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="projects">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>
              Personal portfolio built using React and modern CSS showcasing my
              skills and projects.
            </p>
          </div>

          <div className="project-card">
            <h3>Student Management System</h3>
            <p>
              MERN application for managing student records with CRUD
              operations.
            </p>
          </div>

          <div className="project-card">
            <h3>Attendance Management System</h3>
            <p>
              Full-stack MERN application that stores the daily attendance of
              students in MongoDB Atlas. Built using React.js, Express.js,
              Node.js, and MongoDB. The system allows users to mark attendance,
              manage student records, and securely store attendance data in the
              cloud.
            </p>

            <a
              href="https://attendance-system-1-frontend-1kya.onrender.com"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              View Live Project
            </a>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <h2>Education</h2>

        <div className="project-card">
          <h3>B.E. Electronics & Instrumentation Engineering</h3>
          <p>Currently pursuing Engineering.</p>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <h2>Contact Me</h2>

        <p>📧 sundarisundari84804@gmail.com</p>
        <p>📱 +91 8754349549</p>

        <div className="buttons">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}

export default App;