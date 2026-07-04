import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Developer Intern</h4>
                <h5>DheeCodingLab · Bengaluru</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Worked on Java-based application development and backend functionalities. Gained hands-on experience in software development workflows, debugging, OOP system design, and database queries.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in ECE</h4>
                <h5>Poojya Doddappa Appa College of Engineering</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              Bachelor of Technology in Electronics and Communication Engineering. Built a strong foundation in logic design, computer networks, microprocessor interfacing, and software engineering. Graduating in 2026 with a **CGPA of 8.4 / 10**.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IBM Java Developer</h4>
                <h5>Professional Certificate · Coursera</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Rigorous professional training in advanced Java programming, OOP principles, data structures, exception handling, multithreading, and JDBC database connectivity.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>NPTEL Certifications</h4>
                <h5>IIT Kharagpur / IIT Madras</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              Successfully completed certifications in **Design and Implementation of Human-Computer Interface** (HCI design methodologies) and **Introduction to Industry 4.0 and Industrial Internet of Things (IIoT)**.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
