const github = "https://github.com/Ayuuusshhhhhhhhh";

export const profile = {
  name: "Ayush Baranwal",
  role: "Full Stack Developer",
  location: "Kolkata, India",
  email: "ayushbaranwal2004@gmail.com",
  phone: "+91 6290201293",
  tel: "+916290201293",
  github,
  linkedin: "https://www.linkedin.com/in/ayush-baranwal-9031b8256/",
  leetcode: "https://leetcode.com/u/chutpagluuuuU/",
};
export const sections = [
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Contact",
];
export const projects = [
  {
    name: "CivicTrack",
    subtitle: "Citizen Complaint Management System",
    repo: github + "/CivicTrack",
    live: "https://civic-track-sable.vercel.app/",
    category: "Civic technology",
    summary:
      "A shared record for residents and municipal teams, from the first photo of a broken streetlight to the update that marks it resolved.",
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
      "Zod",
      "JWT",
    ],
    details: [
      "Citizens file reports with optional photos, then follow status changes in their dashboard. Administrators assign departments, record decisions and resolve complaints.",
      "An atomic counter issues complaint IDs. Indexed queries keep filtered lists efficient, while signed Cloudinary uploads handle photo evidence.",
      "Routes, controllers, services and models separate HTTP handling from workflow rules. JWT sessions enforce role-based access, with Zod validation and centralized error handling.",
      "Integration, smoke and end-to-end suites cover authentication, submissions and administrative workflows. Responsive forms include accessible labels and validation feedback.",
    ],
    screens: [
      ["civic", "Landing page"],
      ["citizen", "Citizen dashboard"],
      ["manage", "Complaint management"],
    ],
  },
  {
    name: "STUB",
    subtitle: "URL Shortener",
    repo: github + "/url-shortener",
    live: "https://url-shortener-beta-peach.vercel.app/",
    category: "Developer tools",
    summary:
      "A claim ticket for a long URL. Create a shareable short link, copy it in one click and track visits as each redirect happens.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    details: [
      "Public submissions get a unique short code. Rate limits and server-side URL validation protect the creation endpoint.",
      "Each HTTP redirect increments the visit count with MongoDB’s atomic $inc operator so concurrent visits do not overwrite each other.",
      "An API key protects administrative endpoints and the URL management dashboard.",
    ],
    screens: [["stub", "URL shortening interface"]],
  },
];
export const additional = [
  [
    "Stock Portfolio Website",
    "A portfolio tracker that combines market prices with transaction history. Redis caches external API quotes, while JWT authentication protects account data.",
    "React · Node.js / Express · MongoDB · Redis",
    github + "/stock-portfolio-website",
  ],
  [
    "FreeChat",
    "A real-time chat application where people join rooms, exchange messages and see who is online as members join or leave.",
    "Node.js · Express.js · Socket.IO",
    github + "/chat-app",
  ],
  [
    "Email Subscription System",
    "An email subscription service with address verification, scheduled comic delivery and an unsubscribe workflow.",
    "PHP · Email verification · CRON",
    github + "/email-subscription-system",
  ],
];
export const skills = [
  ["Programming languages", "JavaScript, TypeScript, Java, C, PHP"],
  ["Frontend", "React.js, Next.js, HTML5, CSS3, Tailwind CSS"],
  ["Backend", "Node.js, Express.js, REST APIs, Socket.IO"],
  ["Databases & caching", "MongoDB, MySQL, Redis"],
  ["Tools & platforms", "Git, GitHub, Postman, Cloudinary, Vercel, Render"],
  [
    "Core concepts",
    "Data Structures and Algorithms, OOP, DBMS, JWT Authentication, Role-Based Access Control",
  ],
];
export const experience = {
  title: "Frontend Developer",
  organization: "KIIT Robotics Society",
  dates: "2023–2025",
  location: "Bhubaneswar, India",
  highlights: [
    "Proposed and built the React.js and JavaScript frontend for KIIT Fest. The festival officially adopted and deployed it.",
    "Worked with the frontend team to turn design requirements into interfaces for university events.",
    "Interviewed 10–12 prospective members and helped assess candidates for the technical team.",
  ],
};
