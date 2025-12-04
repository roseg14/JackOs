import React, { forwardRef } from "react";
import "../styles/global.css";

const About = forwardRef((props, ref) => (
  <section className="about-section" ref={ref}>
    <div className="about-container">
      <h1 className="about-heading">About Me</h1>
      <p className="about-description">
        <p>
          I am a Bachelor of Science in Information Technology student, eager to put my knowledge and skills into practice. 
          Passionate about growth and innovation, I look forward to applying my expertise in real-world professional environments.
        </p>
      </p>

      <div className="about-buttons">
        <a
          href="https://www.canva.com/design/DAG6bL2odLo/FeSIlBtfqsJgqtZW2ewo4Q/edit?utm_content=DAG6bL2odLo&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          View Resume
        </a>
      </div>

      <p className="about-note">
        Updated December 2025 • Canva
      </p>
    </div>
  </section>
));

export default About;
