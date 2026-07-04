import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-inner">
        <div className="about-me">
          <h3 className="title">About Me</h3>
          <p className="para">
            I am a final-year Electronics and Communication Engineering student with a strong passion for software development, problem-solving, and building real-world applications. My primary focus is Full Stack Java Development using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript. I enjoy developing scalable applications, designing clean user experiences, and continuously improving my technical skills through projects, internships, and professional certifications.
          </p>
        </div>
        <div className="about-image-wrap">
          <img
            src="/images/mahek-about.png"
            alt="Profile"
            className="about-profile-img"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
