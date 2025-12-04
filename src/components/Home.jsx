import React from "react";
import "../styles/global.css";
import profileImg from "../assets/jack.jpg";

const Home = ({ setActiveSection }) => (
  <section className="home-section">
    <div className="home-container">
      {/* Left side: Text */}
      <div className="home-text">
        <h1>Hi, I'm JACK</h1>
        <h2>Web Designer</h2>
        <p>
          <h5>
            A committed IT student with a strong drive to expand knowledge and refine skills. 
            Motivated by a passion for growth and adaptability, I view every challenge as an opportunity to learn and prepare for future success.
          </h5>
        </p>
        {/* Functional button */}
        <button
          className="cta-button"
          onClick={() => setActiveSection("About")}
        >
          Learn More!
        </button>
      </div>

      {/* Right side: Image */}
      <div className="home-image">
        <img
          src={profileImg}
          alt="Jack Profile"
          className="profile-image"
        />
      </div>
    </div>
  </section>
);

export default Home;
