export const site = {
  name: "Davis Sneed",
  url: "https://dsneedy.com",
  location: "Seattle, WA",
  email: "dlsneed1298@gmail.com",
  resume: "https://drive.google.com/file/d/1WV_ELuE6890F6jHvQhinrQz3Q0uGFg5F/view?usp=sharing",
  github: "https://github.com/dsneed123",
  linkedin: "https://www.linkedin.com/in/dsneedy",
  title: "Davis Sneed | Building the future of intelligent machines",
  description:
    "Davis Sneed designs how robots learn through teleoperation data and SOPs at Amazon Fauna, automates the work around them with AI, and builds AI agents.",
} as const;

export const hero = {
  eyebrow: ["Robot learning", "AI agents", "Automation"],
  // The accent word gets the particle underline.
  headline: { before: "Building the future of ", accent: "intelligent machines", after: "." },
  subhead:
    "I design how robots learn through teleoperation data and the SOPs behind it, automate the work around them, and build AI agents on my own hardware.",
  role: "Robotics Data Collection Researcher III at Amazon Fauna (via Apex Systems).",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
