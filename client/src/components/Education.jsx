function Education() {
  return (
    <section className="part" id="education">
      <div className="head">
        <p className="tag">Education</p>
        <h2>Academic Background</h2>
      </div>

      <div className="grid">
        <div className="card">
          <h3>B.Tech – Computer Science Engineering</h3>
          <h4>Jaipur Engineering College</h4>
          <p>2023 – 2027</p>
          <p>
            CGPA : <strong>9.54</strong>
          </p>
        </div>

        <div className="card">
          <h3>Senior Secondary (Class XII)</h3>
          <p>CBSE Board</p>
          <p>2023</p>
          <p>
            CGPA : <strong>8.0</strong>
          </p>
        </div>

        <div className="card">
          <h3>Secondary (Class X)</h3>
          <p>CBSE Board</p>
          <p>2021</p>
          <p>
            CGPA : <strong>8.84</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;