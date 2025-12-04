import React from "react";

const Contact = () => (
  <section>
    <h2 style={{fontSize: "5rem", marginBottom:"15px"}}>Let's Work Together</h2>
    <p className="contact-description">
      Connect with me for more information or clarification. <br />
      I’m always open to exciting projects and collaborations.
    </p>
    <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", justifyContent: "center", marginBottom:"50px" }}>
      {/* Gmail */}
      <a href="mailto:karenjeancartalaba@gmail.com" target="_blank" rel="noopener noreferrer">
        <img 
          src="https://cdn-icons-png.flaticon.com/512/732/732200.png" 
          alt="Gmail" 
          style={{ width: "30px", height: "30px", cursor: "pointer" }} 
        />
      </a>

      {/* Facebook */}
      <a href="https://www.facebook.com/">
        <img 
          src="https://cdn-icons-png.flaticon.com/512/733/733547.png" 
          alt="Facebook" 
          style={{ width: "30px", height: "30px", cursor: "pointer" }} 
        />
      </a>

      {/* Phone */}
      <a href="tel:+639398685123">
        <img 
          src="https://cdn-icons-png.flaticon.com/512/724/724664.png" 
          alt="Phone" 
          style={{ width: "30px", height: "30px", cursor: "pointer" }} 
        />
      </a>
    </div>
  </section>
);

export default Contact;
