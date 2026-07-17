import cargo from "../assets/projects/cargo.png";
import pharm from "../assets/projects/pharm.png";
import RT from "../assets/projects/RT.png";
import sysYX from "../assets/projects/sysYX.png";

export const projects = [
  {
    title: "Cargo Connect",
    description:
      "Developed a web based application which has similar functionality to indrive and other similar application but Cargo-Connect connect driver of heavy Vehicle and the companies for delivering Load.",
    highlights: [
      
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    image: cargo,
    liveUrl: "https://cargo-connect-eight.vercel.app/", 
    githubUrl: "", // optional, leave blank to hide the button
  },
  {
    title: "Pharmacy Software",
    description:
      "Developed a pharmacy desktop based application to manage the sales of medicine and keep transparency of transaction.",
    highlights: [
      
    ],
    tech: ["MERN Stack", "SQLlite", "Express.js", "React", "Node.js", "Electron"],
    image: pharm,
    liveUrl: "", 
    githubUrl: "https://github.com/asadalimcj/PharmacyStore",
  },
  {
    title: "RT-Insurance",
    description:
      "Developed a Insurance website mostly cantaing front end and admin was capable of posting blogs and used cloudinary to upload images.",
    highlights: [
      
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    image: RT,
    liveUrl: "", 
    githubUrl: "",
  },
  {
    title: "System-YX",
    description:
      "SYSTEMYX™ is an advanced AI-powered tool designed to identify systemic behavioral and environmental risk factors among youth and families. By aggregating and analyzing survey responses with validated proprietary sources, SYSTEMYX™ is a dashboard that generates individualized Vulnerability Reports that help professionals make data-driven decisions.",
    highlights: [
      
    ],
    tech: ["Nodejs", "Express", "MongoDB", "React", "chart.js", "JWT", "REST APIs"],
    image: sysYX,
    liveUrl: "https://systemyx-frontend.vercel.app/", 
    githubUrl: "",
  },

  // ── ADD FUTURE PROJECTS BELOW THIS LINE ──
  // {
  //   title: "New Project Name",
  //   description: "One or two sentence summary.",
  //   highlights: ["Bullet point achievement.", "Another one."],
  //   tech: ["Tech", "Stack"],
  //   image: newProjectImg, // import it at the top first
  //   liveUrl: "https://...",
  //   githubUrl: "https://...",
  // },
];