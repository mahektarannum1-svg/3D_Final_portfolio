import { useState } from "react";
import {
  FaJava,
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiSpring,
  SiPostman,
  SiArduino,
} from "react-icons/si";
import { TbApi, TbBrandCpp } from "react-icons/tb";
import "./styles/TechStack.css";

const skillCategories = [
  {
    title: "Languages",
    emoji: "⌨️",
    skills: [
      { name: "Java", icon: FaJava, color: "#f89820", level: "Advanced" },
      { name: "Python", icon: FaPython, color: "#3776ab", level: "Intermediate" },
      { name: "C Language", icon: TbBrandCpp, color: "#a8b9cc", level: "Intermediate" },
      { name: "JavaScript", icon: FaJs, color: "#f7df1e", level: "Intermediate" },
    ],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    skills: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f", level: "Advanced" },
      { name: "Spring MVC", icon: SiSpring, color: "#6db33f", level: "Advanced" },
      { name: "Hibernate ORM", icon: SiHibernate, color: "#b5a374", level: "Intermediate" },
      { name: "REST APIs", icon: TbApi, color: "#5eead4", level: "Advanced" },
    ],
  },
  {
    title: "Databases & Tools",
    emoji: "🗄️",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479a1", level: "Advanced" },
      { name: "JDBC", icon: FaDatabase, color: "#f89820", level: "Advanced" },
      { name: "Git", icon: FaGitAlt, color: "#f05032", level: "Advanced" },
      { name: "GitHub", icon: FaGithub, color: "#c9d1d9", level: "Advanced" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37", level: "Intermediate" },
    ],
  },
  {
    title: "Frontend & IoT",
    emoji: "🖥️",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#e34f26", level: "Intermediate" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572b6", level: "Intermediate" },
      { name: "JavaScript", icon: FaJs, color: "#f7df1e", level: "Intermediate" },
      { name: "Arduino IoT", icon: SiArduino, color: "#00979d", level: "Intermediate" },
    ],
  },
];

const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="techstack-section section-container" id="skills">
      <div className="techstack-header">
        <h2>My <span>Tech Stack</span></h2>
        <p className="techstack-sub">Tools &amp; technologies I work with</p>
      </div>

      <div className="techstack-container">
        {/* Category Tabs */}
        <div className="techstack-tabs" data-cursor="disable">
          {skillCategories.map((cat, idx) => (
            <button
              key={idx}
              className={`techstack-tab ${idx === activeCategory ? "active" : ""}`}
              onClick={() => setActiveCategory(idx)}
            >
              <span className="tab-emoji">{cat.emoji}</span>
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="techstack-grid" key={activeCategory}>
          {skillCategories[activeCategory].skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <div
                className="skill-card"
                key={idx}
                style={{ "--hover-color": skill.color } as React.CSSProperties}
              >
                {/* Corner accents */}
                <span className="sc-corner sc-tl" />
                <span className="sc-corner sc-tr" />
                <span className="sc-corner sc-bl" />
                <span className="sc-corner sc-br" />

                <div className="skill-icon-wrapper" style={{ color: skill.color }}>
                  <Icon className="skill-icon" />
                </div>
                <div className="skill-info">
                  <h4>{skill.name}</h4>
                  <span
                    className={`skill-level skill-level--${skill.level.toLowerCase()}`}
                  >
                    {skill.level}
                  </span>
                </div>

                {/* Radial glow on hover */}
                <div
                  className="skill-card-glow"
                  style={{
                    background: `radial-gradient(circle at 30% 40%, ${skill.color}22 0%, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
