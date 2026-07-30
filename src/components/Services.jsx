import React from "react";
import {
  FaLaptopCode,
  FaReact,
  FaPaintBrush,
  FaMobileAlt,
  FaVideo,
  FaCode,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    desc: "Building responsive and modern websites using HTML, CSS and JavaScript.",
  },
  {
    icon: <FaReact />,
    title: "React Development",
    desc: "Creating reusable React components with clean architecture.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    desc: "Designing elegant, beautiful and user-friendly interfaces.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    desc: "Making websites perfect for Desktop, Tablet and Mobile.",
  },
  {
    icon: <FaVideo />,
    title: "Video Editing",
    desc: "Professional editing for social media and YouTube content.",
  },
  {
    icon: <FaCode />,
    title: "Web Optimization",
    desc: "Fast loading, clean code and SEO-friendly web applications.",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <span style={{ color: "#ff9f1c" }}>MY SERVICES</span>

      <h2>
        What <span>I Do</span>
      </h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;