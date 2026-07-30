import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">


      <div className="footer-social">

        <a href="https://github.com/codewithalisha23" target="_blank">
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/alisha-husnain-366139389?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank">
          <FaLinkedin />
        </a>

        <a href="#" target="_blank">
          <FaInstagram />
        </a>

      </div>

  

      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaArrowUp />
      </button>

      <div className="footer-bottom">

        <p>
          © 2026 made by React 
        </p>

      </div>

    </footer>
  );
};

export default Footer;