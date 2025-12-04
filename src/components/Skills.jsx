import React from "react";
import "../styles/global.css";

const skillsData = [
  { name: "React", percent: 85 },
  { name: "Figma", percent: 88 },
  { name: "HTML", percent: 90 },
  { name: "C#", percent: 85 },
  { name: "CSS", percent: 90 },
  { name: "JAVASCRIPT", percent: 90 },
];

const Skills = () => (
  <section className="skills-section">
    <h2 className="skills-heading">My Skills</h2>
    <p className="skills-subtitle">I work with a range of tools and technologies every day to design, build, and refine my projects.</p>

    <div className="skills-grid">
      {skillsData.map((skill) => (
        <div key={skill.name} className="skill-card">
          <h3>{skill.name}</h3>

          <div className="skill-bar-container">
            <div
              className="skill-bar-fill"
              style={{ width: `${skill.percent}%` }}
            ></div>
          </div>

          <div className="skill-percentage">{skill.percent}%</div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;












