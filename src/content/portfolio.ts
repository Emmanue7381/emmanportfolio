/**
 * All editable portfolio content lives here.
 * Replace placeholder values (marked "TODO") with real details when available.
 */
import portraitAsset from "@/assets/emmy photo.jpeg";
import pattaImage from "@/assets/patta.png";
import responsiveImage from "@/assets/rural healthcare.png";

export const profile = {
  firstName: "Emmanuel",
  lastName: "Ebenezer",
  logo: "EMMANUEL",
  headline: "Full-Stack Developer | AI/ML Enthusiast | Aspiring Gen AI Engineer",
  intro:
    "I'm a Computer Science Engineering student passionate about building modern web applications and exploring the possibilities of Artificial Intelligence and Machine Learning. I enjoy turning ideas into practical digital solutions through development, creativity, and continuous learning.",
  rotatingFocus: ["Full-Stack Development", "AI & Machine Learning", "Generative AI"],
  /** Profile photo shown in the hero panel. Empty shows the monogram. */
  photoUrl: portraitAsset,
  resumeUrl: "/2026%20RESUME%20EMMAN.pdf",
  tagline: "Building for the web today, engineering with AI tomorrow.",
};

export const chatbot = {
  title: "Let’s talk",
  subtitle: "Emmanuel’s portfolio assistant",
  serviceLabel: "Chat via webhook",
  greeting: "Hey there!",
  introduction: "Ask me about Emmanuel’s projects, skills, or experience.",
  prompts: [
    "Tell me about his projects",
    "What technologies does he use?",
    "How can I contact him?",
  ],
  inputPlaceholder: "Write a message...",
  sendingPlaceholder: "Waiting for a reply...",
  sendLabel: "Send message",
  closeLabel: "Close chat",
  openLabel: "Open chat assistant",
  webhookUrl: "https://emmyportfolio.app.n8n.cloud/webhook/portfolio-chat",
  requestError: "I couldn’t get a reply. Please try again.",
  unexpectedResponse: "The chat service returned an unexpected response.",
  testWebhookNotListening:
    "The n8n test webhook isn't listening. Start a test execution, or switch to its active production webhook URL.",
  footerNote: "Messages are sent to the chat service",
};

export const contact = {
  email: "emmanebe097@gmail.com",
  // Free public key from web3forms.com (created for emmanebe097@gmail.com). Safe to keep here.
  web3formsKey: "e89cb328-df76-4ed4-93ea-eb1c0d809b7e",
  phone: "+91 74485 55546",
  linkedin: "https://www.linkedin.com/in/emmanuel-ebenezer-02511a331/",
  linkedinLabel: "linkedin.com/in/emmanuel-ebenezer-02511a331",
  github: "https://github.com/Emmanue7381",
  githubLabel: "github.com/Emmanue7381",
  location: "Chennai, India", // TODO: confirm
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm Emmanuel Ebenezer, currently pursuing my Bachelor of Engineering in Computer Science and Engineering at KCG College of Technology.",
    "I have a strong interest in Full-Stack Web Development and Artificial Intelligence. I have developed multiple responsive websites and experimented with Machine Learning models to solve practical problems.",
    "I am continuously improving my technical knowledge, exploring new technologies, and working towards becoming a skilled Generative AI Engineer.",
  ],
  academics: [
    { label: "Degree", value: "B.E. Computer Science and Engineering" },
    { label: "Institution", value: "KCG College of Technology" },
    { label: "Current Year", value: "Third Year" },
    { label: "Expected Graduation", value: "2028" },
    { label: "CGPA", value: "8.2" },
  ],
  interests: ["Movies", "Gaming", "Technology", "Exploring AI innovations"],
};

export type SkillGroupIcon = "frontend" | "backend" | "database" | "ai" | "design";

export const skillGroups: { title: string; icon: SkillGroupIcon; skills: string[] }[] = [
  {
    title: "Frontend Development",
    icon: "frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  { title: "Backend Development", icon: "backend", skills: ["Java", "Python"] },
  { title: "Database", icon: "database", skills: ["MongoDB"] },
  {
    title: "AI & Machine Learning",
    icon: "ai",
    skills: ["Machine Learning", "Python", "ML Model Development", "AI Technologies"],
  },
  { title: "Design", icon: "design", skills: ["Canva", "Poster Design", "Graphic Design"] },
];

export const experience = [
  {
    role: "Full-Stack Development Intern",
    org: "Besant Technologies",
    type: "Summer Internship",
    period: "Summer · Dates to be added", // TODO
    points: [
      "Completed a summer internship in Full-Stack Development using Java.",
      "Gained practical exposure to web development.",
      "Learned about frontend and backend development workflows.",
    ],
  },
  {
    role: "Freelance Poster Designer",
    org: "Independent",
    type: "Freelance",
    period: "Ongoing", // TODO
    points: [
      "Create creative and visually appealing poster designs.",
      "Work on graphic design requirements.",
      "Focus on visual communication and creative presentation.",
    ],
  },
];

export const projects = [
  {
    title: "Patta Document Confidence Detection",
    category: "Machine Learning",
    description:
      "Developed a Machine Learning model to detect and assess confidence in Patta documents.",
    tech: ["Machine Learning"], // TODO: add exact technologies
    image: pattaImage,
    liveUrl: "", // TODO
    githubUrl: "", // TODO
  },
  {
    title: "Rural Healthcare System",
    category: "Healthcare Technology",
    description:
      "A rural healthcare platform for monitoring clinic queues, patient tokens, and health centre activity.",
    tech: ["Healthcare System"],
    image: responsiveImage,
    liveUrl: "", // TODO
    githubUrl: "", // TODO
  },
];

export type ServiceIcon = "fullstack" | "frontend" | "responsive" | "ml" | "ai" | "design";

export const services: { title: string; icon: ServiceIcon; points: string[] }[] = [
  {
    title: "Full-Stack Web Development",
    icon: "fullstack",
    points: ["Development of modern web applications.", "Frontend and backend integration."],
  },
  {
    title: "Frontend Development",
    icon: "frontend",
    points: ["Responsive websites.", "Interactive user interfaces."],
  },
  {
    title: "Responsive Web Design",
    icon: "responsive",
    points: ["Mobile-friendly layouts.", "Cross-device compatibility."],
  },
  {
    title: "Machine Learning Development",
    icon: "ml",
    points: ["ML model development.", "Data-driven solutions."],
  },
  {
    title: "AI-Based Application Development",
    icon: "ai",
    points: ["AI-powered applications.", "Intelligent software solutions."],
  },
  {
    title: "Poster & Graphic Design",
    icon: "design",
    points: ["Creative poster designs.", "Promotional and digital graphics."],
  },
];

export const careerGoals = [
  {
    label: "Short-Term Goal",
    text: "To become an expert in Artificial Intelligence and continuously strengthen my knowledge of advanced AI technologies.",
  },
  {
    label: "Long-Term Goal",
    text: "To establish my career as a Generative AI Engineer and contribute to building innovative AI-powered solutions.",
  },
];
