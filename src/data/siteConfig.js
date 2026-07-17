export const siteConfig = {
  name: "Asad Ali",
  role: "Software Engineer",
  tagline: "Building full-stack products and integrating AI into real workflows.",
  location: "Lahore, Pakistan",
  email: "asadalimcj@gmail.com",
  phone: "+92 302 9614436",

  // Used for the floating WhatsApp button + contact section.
  // Format: country code + number, digits only (no +, no spaces)
  whatsapp: "923029614436",

  social: {
    github: "https://github.com/asadalimcj",
    linkedin: "https://www.linkedin.com/in/asad-ali-b816b9389",
    instagram: "https://www.instagram.com/asadalimcj/", // <-- replace
  },

  resumeUrl: "/Resume.pdf",

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  summary:
    "Software Engineer experienced in building production-Ready web applications across the full stack, from REST APIs and authentication to responsive frontends. Now focused on integrating AI into real products using LLMs, and ML models, while continuing to grow as an engineer.",

  skills: {
    Languages: ["JavaScript","C#", "Python", "TypeScript", "SQL" ],
    Frontend: ["React.js", "Next.js", "Tailwind CSS", "Zustand", "Bootstrap"],
    Backend: ["ASP.NET Core","Node.js", "Express.js", "RESTful APIs", "JWT", "Socket.io", "WebSockets"],
    Databases: ["MongoDB", "PostgreSQL", "Firebase", "MySQL", "Supabase"],
    "AI & ML": ["Google Gemini API", "OpenAI API", "scikit-learn", "Pandas", "NumPy"],
    "DevOps & Tools": ["Git", "GitHub", "GitLab", "Vercel", "Postman", "n8n"],
  },

  experience: [
    {
      title: "Software Developer",
      company: "Xavinex",
      period: "Sep 2025 - Feb 2026",
      points: [
        "Owned features from development to deployment across different client projects.",
        "Built and maintained full-stack features using the MERN stack, collaborating with an Agile team through sprint planning, daily stand-ups, and code reviews.",
        "Designed and maintained REST APIs with JWT authentication, role-based access control (RBAC), and proper data validation for secure and reliable applications.",
        "Optimized MongoDB queries and database indexes to improve API response times and overall backend performance.",
        "Integrated third-party services such as webhooks, and external data APIs to extend application functionality.",
      ],
    },
    {
      title: "Full stack development Intern ",
      company: "Al-Khawarizmi Institute of Computer Science (KICS)",
      period: "Sep 2024 - Jan 2025",
      points: [
        "Collaborated with cross-functional teams to implement responsive designs and optimize website performance.",
        "Gained hands-on experience in full-stack development, including front-end frameworks and back-end technologies.",
      ],
    },
  ],

  education: {
    school: "University of Engineering & Technology, Lahore",
    degree: "Bachelor of Science in Computer Science",
    period: "Graduated 2026",
    cgpa: "3.50 / 4.0",
  },
};