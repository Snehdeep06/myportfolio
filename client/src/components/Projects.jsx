const projects = [
  {
    title: "VELORE – Timeless Elegance",
    description:
      "A premium luxury watch e-commerce website developed using HTML, CSS and JavaScript.",
    features: [
      "Responsive Design",
      "Modern UI",
      "Product Showcase",
      "Collections Section",
      "Interactive Navigation",
    ],
    tech: "HTML • CSS • JavaScript",
    github: "#",
    live: "#",
  },
  {
    title: "Luxe – Fashion & Lifestyle",
    description:
      "A modern fashion and lifestyle website featuring elegant layouts and responsive pages.",
    features: [
      "Responsive Layout",
      "Collections",
      "Modern Landing Page",
      "Product Cards",
      "Interactive Sections",
    ],
    tech: "HTML • CSS • JavaScript",
    github: "#",
    live: "#",
  },
  {
    title: "Nabha – Regional Language Learning Platform",
    description:
      "A responsive web application designed to promote regional language learning.",
    features: [
      "Interactive UI",
      "Responsive Design",
      "Easy Navigation",
      "React Components",
    ],
    tech: "React.js • CSS • JavaScript",
    github: "#",
    live: "#",
  },
  {
    title: "Employee Management System",
    description:
      "A full-stack CRUD application for managing employee records.",
    features: [
      "Create Employee",
      "Update Employee",
      "Delete Employee",
      "Search Employee",
      "MongoDB Database",
      "REST APIs",
    ],
    tech: "React • Node • Express • MongoDB",
    github: "#",
    live: "#",
  },
];

function Projects() {
  return (
    <section className="part" id="projects">
      <div className="head">
        <p className="tag">Featured Work</p>
        <h2>My Projects</h2>
      </div>

      <div className="grid grid2">
        {projects.map((project, index) => (
          <div className="card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <strong>Features</strong>

            <ul>
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <strong>Tech Stack</strong>

            <p>{project.tech}</p>

            <div className="btns">
              <a href={project.github} className="btn">
                GitHub
              </a>

              <a href={project.live} className="btn">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;