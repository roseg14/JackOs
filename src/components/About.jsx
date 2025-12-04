import React, { forwardRef } from "react";
import "../styles/global.css";

const About = forwardRef((props, ref) => (
  <section className="about-section" ref={ref}>
    <div className="about-container">
      <h1 className="about-heading">About Me</h1>
      <p className="about-description">
        <p>
          As a Bachelor of Science in Information Technology student, I’m eager to transform knowledge into impact. 
          Passionate about growth and innovation, I thrive on applying my technical skills in real-world environments—building solutions that are both functional and forward-thinking.
      </p>
      </p>

      <div className="about-buttons">
        <a
          href="https://www.canva.com/design/DAG6aOCpdaU/SVmA_eOgeJZEVclMgh6nfw/edit?utm_content=DAG6aOCpdaU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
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
