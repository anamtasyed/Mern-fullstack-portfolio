import {Link} from "react-router-dom";
import myLogo from "./my_logo.png"

function Home() {
    const skills = [
        "Python",
        "C#",
        "JavaScript",
        "TypeScript",
        "React",
        "SQL",
        "Machine Learning",
        "RAG Systems",
        "HuggingFace",
        "Git & GitHub"
    ];

    return (
        <main className="home-page">
            <section className="hero">
                <div className="hero-content">
                  <img
                    src={myLogo}
                    alt="Syeda Anamta Aziz Logo"
                    className="hero-logo-image"
                  />
                  <h1>Welcome To My Portfolio</h1>
                  <p className="hero-description">
                     Hi! I am Anamta, studying Software Engineering Technology — Artificial Intelligence from Centennial College.
                     I enjoy building practical software solutions, exploring machine learning and AI technologies, and modern web applications. 
                     I am passionate about contimuous learning, solving real-world problems, and turning innovative meaningful technology. 
                  </p>
                  <div className="hero-buttons">
                     <Link to="/about" className="primary-button">About Me</Link>
                     <Link to="/projects"className="secondary-button">View My Projects</Link>
                  </div>
                </div>  
                <div className="hero-details">
                  <div className="goals">
                    <strong>My Goals</strong>
                    <p>Build a strong foundation in software development and artificial intelligence through practical projects.</p>
                    <p>Continue growing as a developer, gain professional experience, and contribute to useful technology solutions.</p>
                    <p>Strengthen problem-solving skills and prepare for future opportunities in software engineering and AI.</p>
                  </div>
                  <div className="hero-card">
                    <h3>Syeda Anamta Aziz</h3>
                    <p className="hero-card-subtitle">Software Engineering & AI</p>
                    <div className="hero-divider"></div>
                    <h4>AI <span>&#8226;</span> Software <span>&#8226;</span> Full-Stack Development</h4>
                    <p>Building technology with curiosity, creativity, and purpose.</p>
                    <div className="hero-tags">
                      <span>AI</span>
                      <span>Software</span>
                      <span>Web Development</span>
                    </div>
                  </div>
                </div>
            </section>

            <section className="home-technologies">
                <h2>Technologies & Tools</h2>

                <p>Building practical skills through hands-on projects and exploring technologies in software engineering and artificial intelligence.</p>
                <div className="technology-tags">
                    {skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                    ) )}
                </div>
            </section>
        </main>
    );
}

export default Home;