import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="section-title">
        <span>CONTACT ME</span>
       
      </div>

      <div className="contact-container">


        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>lishyynain@gmail.com</p>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+03349001886</p>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>Peshawar, Pakistan</p>
            </div>
          </div>

        </div>


        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button>
            <FaPaperPlane />
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;