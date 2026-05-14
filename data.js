/* ═══════════════════════════════════════════════
   Portfolio Data Store — shared by portfolio & dashboard
   ═══════════════════════════════════════════════ */

const STORAGE_KEY = 'apk_portfolio_data';

const DEFAULT_DATA = {
  profile: {
    name: "A. Prasanna Kumar",
    taglines: ["Aspiring AI Engineer", "Prompt Engineer", "Future Software Developer"],
    bio: "Computer Science Engineering student passionate about Artificial Intelligence, Prompt Engineering, and modern web technologies. Building strong foundations and preparing for real‑world impact.",
    avatar: null  // null = use avatar.png file; base64 string = uploaded image
  },
  about: {
    paragraphs: [
      "I'm a <strong>Computer Science Engineering student</strong> with a deep passion for Artificial Intelligence and the transformative potential it holds for the future. I believe AI isn't just a technology — it's a paradigm shift, and I want to be at the forefront of it.",
      "I thrive on learning new things quickly and applying them to solve real-world problems. Whether it's writing intelligent prompts, building web interfaces, or exploring machine learning concepts — I approach every challenge with curiosity and determination.",
      "I'm a <strong>fast learner, a tech enthusiast</strong>, and an aspiring engineer who is actively building the skills needed to make a meaningful impact in the AI industry."
    ],
    cards: [
      { icon: "🎓", title: "Education", value: "CSE — B.Tech" },
      { icon: "🤖", title: "Focus", value: "AI & Prompt Engineering" },
      { icon: "🚀", title: "Goal", value: "AI Engineer Role" },
      { icon: "💡", title: "Mindset", value: "Fast Learner & Builder" }
    ]
  },
  skills: [
    { category: "⌨️ Programming", items: [{ name: "Python", level: 75 }, { name: "JavaScript", level: 60 }] },
    { category: "🌐 Frontend",    items: [{ name: "HTML", level: 85 }, { name: "CSS", level: 80 }, { name: "React", level: 50 }] },
    { category: "🛠️ Tools",       items: [{ name: "Git & GitHub", level: 70 }] },
    { category: "🤖 AI",          items: [{ name: "Prompt Engineering", level: 80 }, { name: "AI Tools", level: 72 }] }
  ],
  projects: [
    { icon: "🤖", title: "AI Chatbot",     description: "An intelligent conversational AI assistant built with Python and modern LLM APIs.",          tags: ["Python","AI","API"],              github: "", status: "coming-soon" },
    { icon: "🌐", title: "Web App",         description: "A full-stack React web application with modern UI/UX principles.",                           tags: ["React","JavaScript","CSS"],       github: "", status: "coming-soon" },
    { icon: "✨", title: "Prompt Library", description: "A curated library of high-quality prompts for various AI use cases.",                         tags: ["Prompt Eng.","AI","LLM"],         github: "", status: "coming-soon" }
  ],
  certifications: [
    { icon: "📜", title: "Certification Coming Soon",  description: "Currently learning and upgrading skills",          status: "active"  },
    { icon: "🎯", title: "AI & Machine Learning",       description: "Planned certification in AI/ML fundamentals",      status: "planned" },
    { icon: "☁️", title: "Cloud & DevOps",              description: "Planned certification in cloud technologies",      status: "planned" }
  ],
  journey: [
    { phase: "Now",  number: "01", title: "Learning Foundations", description: "Mastering Python, JavaScript, React, and core AI concepts. Building strong programming fundamentals and exploring prompt engineering deeply.", active: true },
    { phase: "Soon", number: "02", title: "Building Projects",    description: "Creating real-world AI applications and web projects. Contributing to open-source and building a strong GitHub portfolio.", active: false },
    { phase: "Next", number: "03", title: "Internship Ready",     description: "Equipped with hands-on project experience, earning certifications, and ready to contribute to a professional AI team.", active: false },
    { phase: "Goal", number: "04", title: "AI Engineer Role",     description: "Working as a full-time AI Engineer — building intelligent systems, solving complex problems, and making a meaningful impact with AI.", active: false }
  ],
  contact: {
    github:   "https://github.com/",
    linkedin: "https://linkedin.com/",
    email:    "prasannakumar@example.com"
  }
};

function getPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    return JSON.parse(raw);
  } catch(e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function savePortfolioData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetPortfolioData() {
  localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}
