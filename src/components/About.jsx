import React from "react";
import profileImg from "./image.jpg";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaCode,
  FaAward,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-left">

        <div className="about-image">

          <img
            src={profileImg}
            alt="Profile"
          />

        </div>

      </div>

      <div className="about-right">

        <span>ABOUT ME</span>

        <h2>
          Passionate Frontend
          <br />
          <span>Developer</span>
        </h2>

        <p>
          Hello! I'm <strong>Alisha</strong>, a passionate Frontend Developer
          who loves building beautiful, responsive and interactive websites.
          I enjoy learning new technologies and transforming ideas into
          modern web experiences using HTML, CSS, JavaScript and React.
        </p>

        <div className="about-cards">

          <div className="about-card">
            <FaLaptopCode />
            <h4>Experience</h4>
            <p>Frontend Projects</p>
          </div>

          <div className="about-card">
            <FaCode />
            <h4>Skills</h4>
            <p>HTML • CSS • JS • React • Git • GitHub </p>
          </div>

          <div className="about-card">
            <FaUserGraduate />
            <h4>Learning</h4>
            <p>Frontend Development</p>
          </div>

          <div className="about-card">
            <FaAward />
            <h4>Goal</h4>
            <p>Become Full Stack Developer</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;