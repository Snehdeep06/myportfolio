import profile from "../assets/image1.png";

function Hero() {
  return (
    <section className="part hero" id="home">
      <div className="box left">
        <p className="tag">
          Jaipur, Rajasthan • Open to Internship
        </p>

        <h1>
          Hi, I'm <span>Snehdeep Kaur</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p>
          Computer Science Engineering student passionate about building modern,
          responsive and scalable web applications using the MERN Stack. I enjoy
          solving real-world problems through clean code and continuously
          learning new technologies.
        </p>

        <div className="btns">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="mid">
        <div className="imgbox">
          <img src={profile} alt="Snehdeep Kaur" />
        </div>
      </div>

     
    </section>
  );
}

export default Hero;