import React from "react";
import { Typewriter } from "react-simple-typewriter";
import profileImg from "./image.jpg";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero" id="home">
      
      {/* Left Side: Content */}
      <div className="hero-left">
        <span className="hero-tag">👋 Welcome To My Portfolio</span>
        <h3>Hello, I'm</h3>
        <h1><span>Alisha</span></h1>
        <h2>
          <Typewriter
            words={["Frontend Developer", "React Developer", "Creative Designer", "UI Designer"]}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </h2>
        <p>
          I design and build responsive and modern websites using HTML, CSS, JavaScript, and React with clean code and great user experiences.
        </p>
        <div className="hero-buttons">
          <a href="contact" className="btn-primary">Hire Me</a>
          <a href="\cv.pdf" download="cv.pdf" className="btn-secondary">Download CV</a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/codewithalisha23" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/alisha-husnain-366139389?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
        </div>
      </div>

      
      <div className="hero-right">
        <div className="hero-circle" style={{ border: 'none', background: 'none' }}>
          <img src={profileImg} alt="profile" />
        </div>
      </div>

    </section>
  );
};

export default Hero;