const projects = [
  {
    title: "VELORE – Timeless Elegance",
    description:
      "A premium luxury watch e-commerce website with a sophisticated, elegant interface built purely with vanilla web technologies.",
    features: [
      "Responsive Design",
      "Luxury UI & Product Showcase",
      "Collections Section",
      "Smooth Interactive Navigation",
    ],
    tech: "HTML • CSS • JavaScript",
    github: "https://github.com/Snehdeep06/VELORE---timeless-elegance",
    live: null,
  },
  {
    title: "LUXE – Modern Fashion & Lifestyle",
    description:
      "A modern luxury fashion and lifestyle e-commerce website focused on elegant design and smooth product presentation.",
    features: [
      "Responsive Layout",
      "Product Collections & Cards",
      "Modern Landing Page",
      "Smooth User Experience",
    ],
    tech: "HTML • CSS • JavaScript",
    github: "https://github.com/Snehdeep06/Luxe---modern-fashion-and-lifestyle",
    live: null,
  },
  {
    title: "Cyber Security Incident Reporting",
    description:
      "A full-stack web platform for reporting, managing and tracking cybersecurity incidents with role-based access.",
    features: [
      "Role-Based Dashboards (Admin / Analyst / Employee)",
      "Incident Reporting & Management",
      "Status Tracking with Charts",
      "JWT Authentication",
    ],
    tech: "React.js • Node.js • Express.js • MongoDB",
    github: "https://github.com/Snehdeep06/Cyber-security-incident-reporting",
    live: null,
  },
  {
    title: "Sprouts & Beans – E-Commerce",
    description:
      "A full-stack MERN e-commerce application for managing products and providing a complete online shopping experience.",
    features: [
      "Product Listing & Details",
      "Shopping Cart",
      "User Authentication",
      "REST API Integration",
    ],
    tech: "React.js • Node.js • Express.js • MongoDB",
    github: "https://github.com/Snehdeep06/Sprouts-Beans",
    live: null,
  },
  {
    title: "SkillSprint – Placement Prep",
    description:
      "A full-stack personal learning & project tracker to help students prepare for placements with an organized dashboard.",
    features: [
      "Course & Progress Tracker",
      "Notes Management",
      "Project Tracker with Charts",
      "JWT Auth & Dark Mode",
    ],
    tech: "React.js • Vite • Tailwind CSS • Node.js • Express.js • MongoDB",
    github: "https://github.com/Snehdeep06/Placement-prep",
    live: null,
  },
  {
    title: "Student Management System",
    description:
      "A web-based application for efficiently managing student information, records and data in an organized interface.",
    features: [
      "Student Records Management",
      "Add / Edit / Delete Students",
      "Organized Dashboard",
      "Responsive Interface",
    ],
    tech: "HTML • CSS • JavaScript",
    github: "https://github.com/Snehdeep06",
    live: null,
  },
];

function Projects() {
  return (
    <section className="part" id="projects">
      <div className="head">
        <p className="tag">Featured Work</p>
        <h2>My Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            {/* Title */}
            <h3 className="project-title">{project.title}</h3>

            {/* Description */}
            <p className="project-desc">{project.description}</p>

            {/* Features */}
            <p className="project-label">Features</p>
            <ul className="project-features">
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            {/* Tech Stack */}
            <p className="project-label">Tech Stack</p>
            <p className="project-tech">{project.tech}</p>

            {/* Buttons */}
            <div className="project-btns">
              {project.github && (
                <a
                  href={project.github}
                  className="proj-btn proj-btn--gh"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  className="proj-btn proj-btn--live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
