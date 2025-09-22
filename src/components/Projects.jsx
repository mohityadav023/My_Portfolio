import React from 'react';
import './Home.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Website",
      description: "Modern menswear shopping platform with cart functionality, payment integration, and responsive design.",
      technologies: ["React", "CSS", "JavaScript", "Payment Gateway"],
      image: "/api/placeholder/400/250",
      liveDemo: "https://your-ecommerce-demo.com",
      github: "https://github.com/yourusername/ecommerce"
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Creative portfolio showcasing glassmorphism design, 3D elements, and smooth animations.",
      technologies: ["React", "CSS", "Glassmorphism", "3D Effects"],
      image: "/api/placeholder/400/250",
      liveDemo: "https://your-portfolio-demo.com",
      github: "https://github.com/yourusername/portfolio"
    },
    {
      id: 3,
      title: "Business Landing Page",
      description: "Professional business landing page with modern UI/UX, contact forms, and service sections.",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      image: "/api/placeholder/400/250",
      liveDemo: "https://your-business-demo.com",
      github: "https://github.com/yourusername/business-landing"
    }
  ];

  return (
    <section className="projects-section">
      <div className="projects-container">
        <div className="projects-header">
          <h2 className="projects-title">Featured Projects</h2>
          <p className="projects-subtitle">
            Explore my latest work showcasing modern web development techniques and creative design solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.liveDemo} className="project-link live-demo">
                      <span>Live Demo</span>
                    </a>
                    <a href={project.github} className="project-link github">
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-name">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
