import React from "react";
import "../styles/global.css";

const Home = ({ setActiveSection }) => (
  <section className="home-section">
    <div className="home-container">
      {/* Left side: Text */}
      <div className="home-text">
        <h1>Hi, I'm GERCAN</h1>
        <h2>Data Analyst</h2>
        <p>
          <h5>
            A dedicated IT student, eager to learn and master new skills. 
            Driven by passion to grow, adapt, and embrace challenges as 
            stepping stones toward future opportunities.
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
          src="https://scontent.fceb3-1.fna.fbcdn.net/v/t39.30808-6/480872505_1156686932806464_8324497378056838207_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeE5SFj-YkrwKOUJsHgyqyV-UTNFCPtDOw5RM0UI-0M7Dquaj38HrhoLWUN6ArAi8mbZDru2-0UajpkkKguH9gn6&_nc_ohc=YtNyWKqB0yMQ7kNvwGZsG4h&_nc_oc=AdnUDG2LbHFiYe9hxy4VuYQD-8E08C4Vpze8vWqcRAqvOOpy-79RC95UUQv8s-rTTD8&_nc_zt=23&_nc_ht=scontent.fceb3-1.fna&_nc_gid=B03idM2xjcI6Y7NH2k2ofA&oh=00_Afm5tZ6jJBdPTyK5laJLlACWOcfus6d6VSVNAT8z2oJqhA&oe=69357C7B"
          alt="GERCAN Profile"
          className="profile-image"
        />
      </div>
    </div>
  </section>
);

export default Home;
