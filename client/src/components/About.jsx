function About() {
  return (
    <section className="part" id="about">
      <div className="head">
        <p className="tag">About Me</p>

        <h2>Who I Am</h2>
      </div>

      <div className="card">
        <p>
          I am currently pursuing B.Tech in Computer Science Engineering with a
          CGPA of <strong>9.54</strong>.
        </p>

        <br />

        <p>
          My primary focus is Full Stack Web Development using React.js,
          Node.js, Express.js, and MongoDB.
        </p>

        <br />

        <p>
          I enjoy developing responsive web applications, exploring backend
          technologies, working with databases, and improving my
          problem-solving skills through projects and continuous learning.
        </p>

        <br />

        <a href="#contact" className="btn">
          Let's Connect
        </a>
      </div>
    </section>
  );
}

export default About;