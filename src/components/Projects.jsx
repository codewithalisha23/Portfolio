import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";

const projects = [
  {
    title: "E-commerce Webiste",
    description:
      "A modern E-commerce built with HTML CSS and JS featuring smooth animations and responsive design.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    github: "https://github.com/codewithalisha23/home-decor-project",
    live: "https://thecuratedhome.netlify.app/",
    tech: [<FaReact />, <FaCss3Alt />],
  },
  {
    title: "Restuarant Website",
    description:
      "A responsive restuarant website built with HTML, CSS and JAVASCRIPT featuring an attractive menu smooth animations and modern UI design",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/039/854/847/small_2x/ai-generated-craft-beef-burger-and-french-fries-on-wooden-table-isolated-on-black-background-neural-network-ai-generated-photo.jpg",
    github: "https://github.com/codewithalisha23/codewithalisha233",
    live: "",
    tech: [<FaHtml5 />, <FaCss3Alt />, <IoLogoJavascript />],
  },
  {
    title: "Card Layout",
    description:
      "Aspiring front-end developer dedicated to mastering React.js and building seamless user experiences. Always eager to learn technologies and build impactful web projects.",
    image:
      "https://s3-alpha.figma.com/hub/file/3538392265/956b6edb-a4f1-4b3d-a0bc-9aff5d8f8596-cover.png",
    github: "https://github.com/codewithalisha23/react-project",
    live: "https://mprofilecardd.netlify.app/",
    github2: "https://github.com/codewithalisha23/3card-project", 
    live2: "https://profileuijsx.netlify.app/",
    tech: [<FaReact />, <IoLogoJavascript />],
  },
  {
    title:"Responsive Website",
    description: "An elegant, modern, and fully responsive E-commerce Web Application dedicated to showcasing premium jewelry collections. Built with a user-centric design, it allows customers to explore luxury rings and jewelry categories seamlessly",
    image: "https://www.southjewellery.com/wp-content/uploads/2015/09/simple_diamond_necklace_designs.jpg",
    github: "https://github.com/codewithalisha23/codewithalisha23",
    live: "https://jwellerysite.netlify.app/",
    tech: [<FaReact />, <IoLogoJavascript />],
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="section-title">
        <span>MY ASSIGNMENT PROJECTS</span>
      </div>

      <div className="project-container">
        {projects.map((item, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="project-content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="tech-icons">
                {item.tech.map((icon, i) => (
                  <span key={i}>{icon}</span>
                ))}
              </div>

              <div className="project-buttons">
                {/* Upar ke 2 Buttons */}
                <a href={item.github} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>

                <a href={item.live} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>

                {/* Niche ke 2 Extra Buttons (Sirf wahi card me dikhenge jahan links mojood honge) */}
                {item.github2 && (
                  <a href={item.github2} target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub 2
                  </a>
                )}

                {item.live2 && (
                  <a href={item.live2} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> Live Demo 2
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;