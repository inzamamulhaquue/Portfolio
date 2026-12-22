// All portfolio content lives here (no backend or database needed).
// Edit this file to update the site.

export const hero = {
  name: "Inzamamul Haque",
  title: "Full Stack AI Developer",
  description:
    "Full Stack Developer with 3+ years of experience building production web applications with the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js. I build REST APIs, third-party integrations (shipping, WhatsApp, push notifications), automation workflows and AI-powered apps, with a focus on performance, clean code and reliable production support.",
  email: "inz01haq@gmail.com",
  phone: "+91 7631856488",
  whatsapp: "+91 7631856488",
  linkedin: "https://www.linkedin.com/in/inzamamul-haque-bb7275234/",
  github: "https://github.com/inzamamulhaquue",
  resume: process.env.PUBLIC_URL + "/Inzamamul_Haque_Resume.pdf",
};

export const services = [
  {
    title: "Full Stack Development",
    description:
      "End-to-end web applications with React.js, Next.js, Node.js and MongoDB, from UI to deployment.",
    icons: ["react", "nextjs", "nodejs", "mongodb"],
  },
  {
    title: "Backend & APIs",
    description:
      "REST APIs, microservices and third-party integrations such as shipping, WhatsApp, email and push notifications.",
    icons: ["nodejs", "express", "postman"],
  },
  {
    title: "AI-Powered Apps",
    description:
      "Adding AI features to products with OpenAI and Claude APIs, like turning voice notes into structured records.",
    icons: ["javascript", "nodejs"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Deploying and running apps on AWS with Docker and CI/CD pipelines.",
    icons: ["aws", "docker", "github"],
  },
];

export const skills = [
  {
    category: "Frontend",
    description: "React.js, Next.js, Redux, HTML5, CSS3, Bootstrap",
    skills: ["react", "nextjs", "redux", "html5", "css3", "bootstrap"],
  },
  {
    category: "Backend",
    description: "Node.js, Express.js, REST APIs, Socket.io, Microservices, OAuth",
    skills: ["nodejs", "express", "restapi", "socketio", "microservices", "oauth"],
  },
  {
    category: "Languages",
    description: "JavaScript (ES6+), TypeScript, Python",
    skills: ["javascript", "typescript", "python"],
  },
  {
    category: "Databases",
    description: "MongoDB, MySQL",
    skills: ["mongodb", "mysql"],
  },
  {
    category: "Cloud / DevOps / Tools",
    description: "AWS (S3, EC2, API Gateway), Docker, CI/CD, Git, GitHub, Postman",
    skills: ["aws", "docker", "cicd", "git", "github", "postman"],
  },
  {
    category: "AI",
    description: "OpenAI and Claude APIs, Prompt Engineering",
    skills: ["aiapis"],
  },
];

export const experiences = [
  {
    role: "Full Stack Developer",
    company: "HARNS Technology, Mumbai",
    duration: "Oct 2025 – Present",
    description: [
      "Built the J&T shipment module, WhatsApp marketing module and mobile push notification module for the e-commerce website libsimarkah.com; set up email and WhatsApp triggers for order and customer events.",
      "Developed coggo.ai, an AI veterinary scribe (mobile app and website) that turns a vet's voice recording into SOAP notes and medical records in about 20 seconds.",
      "Built and maintained the Times of India advertisement platform (new.response4u.com) using Node.js and React.js.",
      "Maintain and improve woovet.com, a pet clinic management platform: production fixes, support tickets and feature updates.",
      "Employee of the Quarter (2026).",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Tele Global International, Pune",
    duration: "Sep 2023 – Sep 2025",
    description: [
      "Built TryThat.ai, a real-estate platform with AI-powered features, OAuth login, enquiry system and CRM modules.",
      "Built and deployed a scalable MERN e-commerce application, improving transaction handling by 40%.",
      "Developed reusable Node.js and React.js modules; debugged system integrations, reducing support tickets by 30%.",
    ],
  },
  {
    role: "JavaScript Developer Intern",
    company: "AICT Pvt. Ltd, Durgapur",
    duration: "Nov 2022 – Apr 2023",
    description: ["Modularized UI into reusable React components, reducing duplicate code."],
  },
  {
    role: "Software Developer Intern",
    company: "Ardent Pvt. Ltd, Kolkata",
    duration: "Jul 2022 – Nov 2022",
    description: ["Developed reusable React components with Node.js and JavaScript."],
  },
];

export const projects = [
  {
    title: "coggo.ai",
    description: "AI veterinary scribe: a vet talks through the exam and the SOAP note is ready in about 20 seconds. Mobile app and website.",
    technologies: "AI, React, Node.js, Mobile App",
    link: "https://www.coggo.ai/",
  },
  {
    title: "libsimarkah.com",
    description: "E-commerce website: J&T shipment, WhatsApp marketing and mobile push notification modules, order workflows and reports.",
    technologies: "Node.js, React.js, MongoDB, WhatsApp API",
    link: "https://libsimarkah.com/",
  },
  {
    title: "woovet.com",
    description: "Pet clinic management platform: production fixes, support tickets and feature updates.",
    technologies: "Full Stack, Production Support",
    link: "https://woovet.com/",
  },
  {
    title: "new.response4u.com",
    description: "Times of India advertisement platform with artwork workflows, email triggers and an uploads module.",
    technologies: "Node.js, React.js",
    link: "https://new.response4u.com/",
  },
  {
    title: "TryThat.ai",
    description: "Real-estate platform with AI-powered features, OAuth login, enquiry system and CRM modules.",
    technologies: "MERN, OAuth, AI",
    link: "https://trythat.ai/",
  },
];

export const contacts = [
  { platform: "LinkedIn", icon: "linkedin", link: "https://www.linkedin.com/in/inzamamul-haque-bb7275234/" },
  { platform: "GitHub", icon: "github", link: "https://github.com/inzamamulhaquue" },
  { platform: "inz01haq@gmail.com", icon: "email", link: "mailto:inz01haq@gmail.com" },
  { platform: "+91 7631856488", icon: "phone", link: "tel:+917631856488" },
];
