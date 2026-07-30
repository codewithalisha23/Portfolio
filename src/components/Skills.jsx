import React from 'react';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaBootstrap, 
  FaGitAlt, 
  FaGithub 
} from "react-icons/fa";
import { 
  SiTailwindcss, 
  SiVite,
  SiCplusplus
} from "react-icons/si";
import { TbBrandVisualStudio } from "react-icons/tb";
import './style.css';

const Skills = () => {
  const skillsData = [
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React JS" },
    { icon: <FaBootstrap />, name: "Bootstrap" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiVite />, name: "Vite" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <TbBrandVisualStudio />, name: "Visual Studio" },
    { icon: <SiCplusplus />, name: "C++" },
    
  ];

  return (
 <section id="skills" className="skills-section">
  <h2 className="skills-heading">MY SKILLS</h2>

  <div className="skills-grid">
    {skillsData.map((skill, index) => (
      <div key={index} className="skill-item">
        <div className="skill-icon-wrapper">
          {skill.icon}
        </div>

        <p className="skill-name">{skill.name}</p>
      </div>
    ))}
  </div>
</section>
  );
};

export default Skills;// import React from "react";
// import {
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaReact,
//   FaBootstrap,
//   FaGitAlt,
//   FaGithub,
// } from "react-icons/fa";

// import {
//   SiTailwindcss,
//   SiVite,
// } from "react-icons/si";
// import { TbBrandVisualStudio } from "react-icons/tb";

// const skills = [
//   {
//     icon: <FaHtml5 />,
//     name: "HTML5",
//     percent: "95%",
//   },
//   {
//     icon: <FaCss3Alt />,
//     name: "CSS3",
//     percent: "92%",
//   },
//   {
//     icon: <FaJs />,
//     name: "JavaScript",
//     percent: "88%",
//   },
//   {
//     icon: <FaReact />,
//     name: "React JS",
//     percent: "85%",
//   },
//   {
//     icon: <FaBootstrap />,
//     name: "Bootstrap",
//     percent: "90%",
//   },
//   {
//     icon: <SiTailwindcss />,
//     name: "Tailwind",
//     percent: "82%",
//   },
//   {
//     icon: <FaGitAlt />,
//     name: "Git",
//     percent: "85%",
//   },
//   {
//     icon: <FaGithub />,
//     name: "GitHub",
//     percent: "88%",
//   },
//   {
//     icon: <SiVite />,
//     name: "Vite",
//     percent: "85%",
//   },
//   {
//     icon: <TbBrandVisualStudio />,
//     name: "VS Code",
//     percent: "95%",
//   },
// ];

// const Skills = () => {
//   return (
//     <section className="skills" id="skills">

//       <h4>MY SKILLS</h4>

//       <h2>
//         Technologies <span>I Use</span>
//       </h2>

//       <div className="skills-grid">

//         {skills.map((skill, index) => (

//           <div className="skill-card" key={index}>

//             <div className="skill-icon">
//               {skill.icon}
//             </div>

//             <h3>{skill.name}</h3>

//             <div className="progress">

//               <div
//                 className="progress-bar"
//                 style={{ width: skill.percent }}
//               ></div>

//             </div>
                                                                                                                  
//             <span>{skill.percent}</span>

//           </div>

//         ))}

//       </div>

//     </section>
//   );
// };

// export default Skills;