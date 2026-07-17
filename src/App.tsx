import { useState, useRef } from "react";
import { 
  Mail, 
  MapPin, 
  Globe, 
  FileText, 
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Award,
  Cpu,
  Terminal,
  Trophy,
  Users,
  BookOpen,
  Sparkles,
  Zap,
  Calendar,
  Flame,
  Layers,
  X,
  Phone,
  Printer,
  Download,
  Linkedin
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import ScrollAnimationBackground from "./ScrollAnimationBackground";

// Permanent Classic Red Theme configuration
const THEME = {
  name: "Classic Red",
  primary: "#ef4444", // red-500
  accent: "#f87171", // red-400
  glow: "rgba(239, 68, 68, 0.15)",
  textClass: "text-red-500",
  borderClass: "border-red-500/20",
  bgClass: "bg-red-500"
};

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isJourneyOpen, setIsJourneyOpen] = useState(false);
  const journeyScrollRef = useRef<HTMLDivElement>(null);
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    "PROGRAMMING": false,
    "AI & ML": false,
    "DEVELOPMENT": false,
    "PRODUCTIVITY": false
  });

  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 500], [1, 1.3], { clamp: true });

  const toggleCat = (catName: string) => {
    setExpandedCats(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  // Personal & academic profile content
  const content = {
    firstName: "VIGNEAS",
    lastName: "SWAGAT",
    subtitle: "AI & ML ENGINEER // STUDENT LEADER",
    careerObjective: "To become an AI Engineer who develops innovative and scalable intelligent systems that solve real-world challenges while continuously growing as a technology leader and lifelong learner.",
    description: "I'm a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Kalasalingam Academy of Research and Education (KARE). Passionate about solving real-world problems through technology, I enjoy building innovative projects, organizing technical events, and continuously expanding my skills in AI, software development, and leadership.",
    philosophy: "I believe great engineers don't just write code; they create meaningful solutions that improve lives.",
    
    // Quick Stats Info
    stats: [
      { icon: <BookOpen className="text-red-500" size={18} />, label: "DEGREE", value: "B.Tech CSE (AI & ML)" },
      { icon: <MapPin className="text-red-500" size={18} />, label: "LOCATION", value: "Tamil Nadu, India" },
      { icon: <Award className="text-red-500" size={18} />, label: "INSTITUTION", value: "Kalasalingam Academy (KARE)" },
      { icon: <Sparkles className="text-red-500" size={18} />, label: "ROLE", value: "Public Relations & Student Leader" }
    ],

    // Quick tags for a bento-like header
    quickTags: [
      "B.Tech CSE (AI & ML)",
      "Kalasalingam Academy of Research and Education",
      "Tamil Nadu, India",
      "AI Enthusiast",
      "Event Organizer",
      "Public Relations Leader",
      "Multiple Technical Competition Winner",
      "Lifelong Learner"
    ],

    // Featured Projects
    projects: [
      {
        id: "01",
        title: "SMART OBSTACLE SHOE",
        category: "WEARABLE AI & IOT",
        desc: "AI-assisted wearable safety solution designed for visually impaired and elderly individuals, utilizing high-precision sensory arrays.",
        bullets: [
          "Ultrasonic obstacle detection",
          "Real-time buzzer and haptic alerts",
          "Highly portable & compact design",
          "Low-cost implementation for accessibility"
        ],
        tech: ["Arduino Uno", "Ultrasonic Sensor", "Embedded Systems", "Buzzer Alert"],
        image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "02",
        title: "TECHNICAL SYMPOSIUM MANAGEMENT",
        category: "EVENT MANAGEMENT",
        desc: "Planned and managed a university technical symposium by creating posters, registration forms, certificates, rule books, evaluation sheets, and coordinating participants from registration to prize distribution.",
        bullets: [
          "Google Forms & registration setup",
          "Certificate & rulebook design",
          "Participant & timeline coordination",
          "Publicity & student canvassing",
          "End-to-end logistics execution"
        ],
        tech: ["Project Management", "Communication", "Documentation", "Canva", "Google Workspace"],
        image: "/symposium.png"
      },
      {
        id: "03",
        title: "SIH 2026 PROBLEM RESEARCH",
        category: "RESEARCH & IDEATION",
        desc: "Conducted research on Smart India Hackathon problem statements, analyzed feasibility, proposed solution roadmaps, and explored AI-driven approaches for solving real-world challenges.",
        bullets: [
          "Problem feasibility analysis",
          "Solution roadmap design",
          "Deep research & exploration",
          "Thorough documentation & papers",
          "AI application integration"
        ],
        tech: ["Research", "Solution Design", "AI Applications", "Feasibility", "Documentation"],
        image: "/sih_research.png"
      }
    ],

    // Leadership Experience & Roles
    leadership: [
      {
        num: "01",
        role: "PUBLIC RELATIONS HEAD",
        org: "IUCEE STUDENT CHAPTER",
        desc: "Directly responsible for student engagement, event promotion, public communication, team coordination, and organization branding across chapters."
      },
      {
        num: "02",
        role: "CLASS REPRESENTATIVE",
        org: "KALASALINGAM ACADEMY (KARE)",
        desc: "Representing student voices, coordinating directly with academic faculty, streamlining student communication, and handling day-to-day academic management."
      },
      {
        num: "03",
        role: "TECHNICAL EVENT ORGANIZER",
        org: "KARE SYMPOSIUMS",
        desc: "Successfully planned and executed technical symposium activities: poster creation, rulebook preparation, registration, certificate generation, and volunteer coordination."
      }
    ],

    // Technical Skills
    techSkills: [
      { category: "PROGRAMMING", skills: ["Python", "Java", "C Programming"] },
      { category: "AI & ML", skills: ["Artificial Intelligence", "Machine Learning", "NumPy", "Pandas (Learning)"] },
      { category: "DEVELOPMENT", skills: ["Git & GitHub", "VS Code", "Arduino", "Basic MATLAB"] },
      { category: "PRODUCTIVITY", skills: ["Microsoft Office", "Google Workspace", "Canva"] }
    ],

    // Core Soft Skills
    softSkills: [
      "Leadership", "Communication", "Critical Thinking", "Time Management", 
      "Creativity", "Adaptability", "Teamwork", "Fast Learning", "Public Speaking", 
      "Analytical Thinking", "Decision Making", "Project Planning", "Public Relations",
      "Poster & Certificate Design", "Technical Writing", "Team Coordination"
    ],

    // Experience summary points
    expSummary: [
      { title: "Student Leader", org: "KARE", points: ["Event Management", "Student Coordination", "Public Relations", "Team Leadership"] },
      { title: "Technical Event Coordinator", org: "KARE", points: ["Planning & Execution", "Volunteer Management", "Poster & Publicity Design", "Registration & Certificate Generation"] }
    ],

    // Education
    education: {
      degree: "Bachelor of Technology (B.Tech)",
      major: "Computer Science Engineering (Artificial Intelligence & Machine Learning)",
      school: "Kalasalingam Academy of Research and Education (KARE)",
      duration: "Expected Graduation: 2029"
    },

    // Interests
    interests: [
      "Artificial Intelligence", "Machine Learning", "Computer Vision", "Software Development", 
      "Hackathons", "Open Source", "Innovation", "Embedded Systems", "Robotics", 
      "Problem Solving", "Public Speaking", "Leadership", "Photography", "Content Creation"
    ],

    // Certifications
    certifications: [
      "Art of Coding Using AI Tools",
      "Technical Workshops",
      "AI & Programming Learning Programs",
      "Professional Development Sessions"
    ],

    // Achievements list
    achievements: [
      { title: "1st Prize Ghostbusters Quiz", detail: "Halloween 2K25", highlight: "Winner" },
      { title: "2nd Prize Bio Inspired Design Competition", detail: "VINTRA 2025", highlight: "Runner-Up" },
      { title: "Edu Run 2025 Participant", detail: "Academic Sports Event", highlight: "Participation" },
      { title: "Organized Technical Symposium Events", detail: "Coordinated registration & logistics", highlight: "Leadership" }
    ],

    // Contact and Links
    contact: {
      email: "nsvigneasswagat@gmail.com",
      location: "Tamil Nadu, India",
      website: "vigneas.design",
      socials: [
        { name: "LinkedIn", url: "https://www.linkedin.com/in/vigneas-swagat-n-s" },
        { name: "GitHub", url: "https://github.com/Vigneas" },
        { name: "Instagram", url: "https://www.instagram.com/vigneasv?igsh=eDNjdjNnajRnZDR3" }
      ]
    },
    collabHeading: "WANT TO BUILD A MASTERPIECE?",
    collabText: "I'm always open to discussing new products, custom designs, or opportunities to bring your digital vision to life with pure craft.",
    buttonText: "INITIATE CORRESPONDENCE",
    quoteText: "GOOD DESIGN IS INTELLIGENCE MADE VISIBLE."
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-neutral-800 selection:text-white relative">
      <ScrollAnimationBackground />
      
      <div className="relative z-10">
        {/* Editorial Navigation Top bar */}
      <header className="border-b border-neutral-900 bg-black/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 animate-fade-in">
            <div className="w-2.5 h-2.5 rounded-full animate-pulse bg-red-500"></div>
            <span className="font-mono text-sm tracking-[0.25em] text-neutral-300 font-bold uppercase">
              VIGNEAS SWAGAT // OFFICIAL PORTFOLIO
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsJourneyOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-500/5 hover:bg-red-500/15 text-red-500 font-mono text-[10px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-sm hover:shadow-[0_0_12px_rgba(239,68,68,0.25)] hover:border-red-500/40"
            >
              <Sparkles size={11} className="animate-pulse" />
              <span>🌟 FIRST YEAR JOURNEY</span>
            </button>
            <span className="font-mono text-[10px] tracking-widest text-neutral-500">AI & ML CSE STUDENT</span>
          </div>
        </div>
      </header>

      {/* Main Layout - Elegant center-aligned full-width canvas */}
      <div className="flex flex-col max-w-[1920px] mx-auto bg-transparent">
        
        <main className="flex-1">
          {/* Outer container with generous padding and space for high-end editorial structure */}
          <div className="max-w-[1240px] mx-auto bg-transparent border-x border-neutral-900/40 py-16 px-6 sm:px-12 md:px-20 relative flex flex-col justify-start gap-24">
            
            {/* HERO BG WASH EFFECT */}
            <div className="absolute inset-x-0 top-0 h-[600px] pointer-events-none z-0 overflow-hidden select-none">
              <div className="absolute left-1/2 -translate-x-1/2 top-[-10%] w-[80%] h-[100%] rounded-full bg-gradient-to-b from-red-600/10 via-red-950/2 to-transparent blur-[140px] mix-blend-screen"></div>
            </div>

            {/* HEADER SUBTITLE METADATA RAIL - Generous Spacing & Big typography */}
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center w-full pb-6 border-b border-neutral-900 font-mono text-xs tracking-[0.25em] text-neutral-400 gap-4 select-none">
              <div className="flex items-center gap-2.5">
                <span className="text-red-500 font-bold text-sm animate-pulse">●</span>
                <span className="font-extrabold text-red-500 text-sm">B.TECH CSE (AI & ML)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-widest text-neutral-300 text-[11px] uppercase">
                  KALASALINGAM ACADEMY OF RESEARCH & EDUCATION
                </span>
                <span className="text-sm text-red-500">→</span>
              </div>
            </div>

            {/* MONUMENTAL HERO TITLE & BRAND CONTENT - Extra spacing & massive typographic structure */}
            <section className="relative z-10 w-full flex flex-col justify-center items-center text-center select-none pt-8 pb-4">
              
              <div className="font-mono text-xs sm:text-sm tracking-[0.4em] text-neutral-500 mb-6 uppercase font-bold">
                HI, I'M
              </div>

              {/* MASSIVE BRANDED NAME WITH ELEGANT SPACING */}
              <motion.div style={{ scale }} className="origin-center select-text flex flex-col items-center">
                <h1 className="font-display text-[9vw] sm:text-[8vw] md:text-[7vw] lg:text-[6.5vw] font-black tracking-[0.25em] pl-[0.25em] leading-none uppercase select-text transition-all duration-300 text-white hover:text-red-500 text-center">
                  {content.firstName}
                </h1>
                <h1 className="font-display text-[9vw] sm:text-[8vw] md:text-[7vw] lg:text-[6.5vw] font-black tracking-[0.25em] pl-[0.25em] leading-none uppercase select-text transition-all duration-300 mt-2 text-white hover:text-red-500 text-center">
                  {content.lastName}
                </h1>
              </motion.div>

              <div className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold mt-8 mb-12 uppercase text-red-500">
                {content.subtitle}
              </div>

              {/* CAREER OBJECTIVE CALLOUT - High Contrast Big Text Block */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl mx-auto border-y border-neutral-900 py-14 sm:py-16 my-12 sm:my-16 px-6 sm:px-12 bg-neutral-950/25 backdrop-blur-sm shadow-xl"
              >
                <p className="font-space text-lg sm:text-xl md:text-2xl font-medium tracking-wide text-neutral-200 leading-relaxed italic select-text">
                  “ {content.careerObjective} ”
                </p>
                <div className="mt-6 font-mono text-[11px] tracking-[0.25em] text-red-500 uppercase font-bold">
                  — CAREER VISION
                </div>
              </motion.div>

              {/* PROFILE INTRO DESCRIPTION - Enlarged text spacing */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 max-w-3xl mx-auto space-y-6 select-text text-center"
              >
                <p className="text-neutral-300 text-base sm:text-lg md:text-xl leading-relaxed">
                  {content.description}
                </p>
                <p className="text-red-400 font-display text-lg sm:text-xl md:text-2xl font-black tracking-wide uppercase">
                  {content.philosophy}
                </p>
              </motion.div>

            </section>

            {/* FIRST YEAR JOURNEY CARD TRIGGER */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setIsJourneyOpen(true)}
              className="p-8 rounded-2xl border border-red-500/10 bg-gradient-to-r from-red-950/10 via-neutral-950/40 to-red-950/5 backdrop-blur-md relative overflow-hidden group cursor-pointer hover:border-red-500/35 transition-all duration-500 select-none shadow-lg"
            >
              <div className="absolute right-[-10%] top-[-30%] w-60 h-60 rounded-full bg-red-600/5 blur-[80px] group-hover:bg-red-600/10 transition-colors duration-500"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                    <span className="font-mono text-[10px] tracking-[0.25em] text-red-400 font-bold uppercase">🌟 SPECIAL CHRONICLE</span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-black text-white tracking-widest uppercase">
                    FIRST YEAR JOURNEY
                  </h3>
                  <p className="text-neutral-400 text-sm max-w-xl">
                    Explore my complete first-year milestones, technical workshops, hackathons, and professional growth as an AI Engineer.
                  </p>
                </div>

                <div className="flex items-center gap-2 px-5 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-black font-mono text-xs font-bold tracking-widest uppercase group-hover:scale-105 transition-transform duration-300">
                  <span>ENTER CHRONICLE</span>
                  <ChevronRight size={15} />
                </div>
              </div>
            </motion.div>

            {/* QUICK STATS & SPECIFICATIONS GRID - Bento Styled */}
            <section className="relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.stats.map((stat, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm flex items-center gap-4 hover:border-neutral-800 transition-colors hover:scale-[1.02] duration-300"
                  >
                    <div className="p-3.5 rounded-lg bg-neutral-900 shrink-0">
                      {stat.icon}
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-neutral-500 block uppercase font-bold">
                        {stat.label}
                      </span>
                      <span className="text-neutral-200 font-extrabold tracking-wider text-xs sm:text-sm uppercase block mt-0.5">
                        {stat.value}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* QUICK PERSONAL STATS BULLETS */}
              <div className="mt-8 flex flex-wrap gap-2 justify-center">
                {content.quickTags.map((tag, idx) => (
                  <motion.span 
                    key={idx} 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                    className="px-4 py-2 rounded-full border border-neutral-900 bg-neutral-950/10 text-xs font-mono text-neutral-400 tracking-wider hover:border-red-500/30 hover:text-white transition-all duration-300"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </section>

            {/* FEATURED PROJECTS SECTION */}
            <section className="relative z-20 pt-8">
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex justify-between items-end border-b border-neutral-900 pb-5 mb-12 select-none"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold uppercase text-red-500">
                    FEATURED PORTFOLIO INITIATIVES
                  </span>
                </div>
                <div className="font-mono text-[10px] tracking-widest text-neutral-500">
                  CREATING SOLUTIONS THAT MATTER
                </div>
              </motion.div>

              {/* Dynamic Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.projects.map((project, idx) => (
                  <motion.div 
                    key={project.id} 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col bg-neutral-950/20 border border-neutral-900 rounded-xl overflow-hidden hover:border-neutral-800 transition-all hover:translate-y-[-6px] duration-300"
                  >
                    {/* Project visual with category tag */}
                    <div className="relative h-56 bg-neutral-900 overflow-hidden shrink-0 border-b border-neutral-900 flex justify-center items-center">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
                      />
                      
                      {/* Project Index Box */}
                      <div className="absolute top-5 left-5 w-8 h-8 flex items-center justify-center text-xs font-mono font-black text-black rounded-sm shadow-lg bg-red-500">
                        {project.id}
                      </div>
                      
                      {/* Badge representation */}
                      <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-sm rounded border border-neutral-800 font-mono text-[9px] text-red-400 font-bold tracking-widest uppercase">
                        {project.category}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-black tracking-wider text-white uppercase select-text group-hover:text-red-500 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-neutral-400 text-sm leading-relaxed select-text">
                          {project.desc}
                        </p>

                        {/* Bullet highlights */}
                        <ul className="space-y-1.5 pt-2 border-t border-neutral-900">
                          {project.bullets.map((bullet, index) => (
                            <li key={index} className="flex items-center gap-2 text-xs text-neutral-300">
                              <span className="w-1 h-1 rounded-full bg-red-500 shrink-0"></span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Tags & Button */}
                      <div className="space-y-4 pt-4 border-t border-neutral-900/50">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 font-mono text-[9px] text-neutral-400 uppercase">
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono group/btn cursor-pointer text-red-500 font-extrabold tracking-widest pt-2">
                          <span>EXPLORE SPECIFICATIONS</span>
                          <ChevronRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

            </section>

            {/* HONORS, ACHIEVEMENTS & CERTIFICATIONS */}
            <section className="relative z-20 pt-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border-b border-neutral-900 pb-5 mb-12 select-none"
              >
                <span className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold uppercase text-red-500">
                  HONORS & RECOGNITION
                </span>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Achievements Timeline */}
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Trophy className="text-red-500" size={20} />
                    <span>SYMPOSIUMS & COMPETITIONS</span>
                  </h3>

                  <div className="space-y-4">
                    {content.achievements.map((ach, idx) => (
                      <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/20 flex items-start justify-between gap-4 hover:border-neutral-800 transition-colors"
                      >
                        <div className="space-y-1">
                          <h4 className="font-display text-base sm:text-lg font-black tracking-wide text-neutral-100 uppercase">
                            {ach.title}
                          </h4>
                          <p className="text-neutral-400 text-sm">
                            {ach.detail}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-[9px] uppercase font-bold tracking-widest">
                          {ach.highlight}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Certifications and Lifelong Learning */}
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Award className="text-red-500 animate-pulse" size={20} />
                    <span>PROFESSIONAL CERTIFICATIONS</span>
                  </h3>

                  <div className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-6">
                    <div className="grid grid-cols-1 gap-4">
                      {content.certifications.map((cert, idx) => (
                        <motion.div 
                          key={idx} 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: idx * 0.08 }}
                          className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-900/50 border border-neutral-900"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></div>
                          <span className="font-mono text-xs sm:text-sm text-neutral-200 font-bold uppercase">{cert}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Humorous PDF / Pokemon Note requested by user */}
                    <p className="font-mono text-[10px] text-neutral-500 leading-relaxed italic border-t border-neutral-900 pt-4 text-center">
                      “ Add certificates as they grow. Humans enjoy collecting PDFs almost as much as Pokémon. ”
                    </p>
                  </div>

                  {/* KARE Academic block */}
                  <div className="p-6 rounded-xl border border-neutral-900 bg-red-500/5 flex items-start gap-4">
                    <div className="p-3 rounded bg-red-500/10 text-red-400 shrink-0">
                      <BookOpen size={22} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-red-500 block uppercase font-bold">EDUCATION</span>
                      <h5 className="font-display text-base font-black text-white uppercase mt-1">
                        {content.education.degree}
                      </h5>
                      <p className="text-neutral-200 text-xs sm:text-sm font-semibold mt-0.5">
                        {content.education.major}
                      </p>
                      <p className="text-neutral-400 text-xs mt-1.5">
                        {content.education.school}
                      </p>
                      <span className="inline-block mt-3 px-2.5 py-0.5 rounded bg-neutral-900 text-neutral-400 font-mono text-[10px] uppercase border border-neutral-800">
                        {content.education.duration}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* LEADERSHIP & STUDENT ROLES - High profile steps alignment */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-20 pt-8">
              
              {/* Left Column: 1st Year Experience Timeline */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-8"
              >
                <div className="border-b border-neutral-900 pb-4 mb-8 select-none">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold uppercase text-red-500">
                    1ST YEAR EXPERIENCE TIMELINE
                  </span>
                </div>

                <div className="space-y-10 relative pl-4 border-l border-neutral-900/60 ml-2">
                  {/* Timeline Node 1: IUCEE KARE Student Chapter */}
                  <motion.div 
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="relative space-y-4"
                  >
                    {/* Bullet marker */}
                    <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></div>
                    
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] tracking-widest text-red-400 block uppercase font-bold">
                        IKSC · FULL-TIME · 11 MOS
                      </span>
                      <h4 className="font-display text-2xl font-black tracking-widest text-white uppercase">
                        IUCEE KARE STUDENT CHAPTER
                      </h4>
                    </div>

                    {/* Sub-roles nested inside IUCEE */}
                    <div className="pl-4 border-l border-neutral-900/40 space-y-4 py-1">
                      {/* Sub-role 1 */}
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative"
                      >
                        <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-neutral-600"></div>
                        <h5 className="font-display text-lg font-bold text-neutral-200 uppercase">Head of Public Relations</h5>
                        <p className="font-mono text-[10px] text-neutral-500 uppercase">Apr 2026 - Present · 4 mos</p>
                      </motion.div>

                      {/* Sub-role 2 */}
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="relative"
                      >
                        <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-neutral-600"></div>
                        <h5 className="font-display text-lg font-bold text-neutral-200 uppercase">Student Member</h5>
                        <p className="font-mono text-[10px] text-neutral-500 uppercase">Sep 2025 - Apr 2026 · 8 mos · On-site</p>
                      </motion.div>
                    </div>

                    {/* Skills footer */}
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-neutral-950 border border-neutral-900 font-mono text-[9px] text-neutral-400 uppercase">
                        Leadership
                      </span>
                      <span className="px-2 py-0.5 rounded bg-neutral-950 border border-neutral-900 font-mono text-[9px] text-neutral-400 uppercase">
                        Student Programming
                      </span>
                      <span className="px-2 py-0.5 rounded bg-neutral-950 border border-neutral-900 font-mono text-[9px] text-neutral-400 uppercase">
                        +7 skills
                      </span>
                    </div>
                  </motion.div>

                  {/* Timeline Node 2: IDREA */}
                  <motion.div 
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="relative space-y-3"
                  >
                    {/* Bullet marker */}
                    <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></div>

                    <div className="space-y-1">
                      <span className="font-mono text-[9px] tracking-widest text-red-400 block uppercase font-bold">
                        IDREA · MEMBER · FULL-TIME · 10 MOS
                      </span>
                      <h4 className="font-display text-2xl font-black tracking-widest text-white uppercase">
                        IDREA MEMBER
                      </h4>
                      <p className="font-mono text-[10px] text-neutral-400 uppercase">
                        Oct 2025 - Present · Madurai, Tamil Nadu, India
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right Column: Experience Summary & Interests */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-8"
              >
                <div className="border-b border-neutral-900 pb-4 mb-8 select-none">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold uppercase text-red-500">
                    ORGANIZATION EXPERIENCE SUMMARY
                  </span>
                </div>

                {/* Experience bullet layout */}
                <div className="space-y-6">
                  {content.expSummary.map((exp, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.15 }}
                      className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/20 space-y-3 hover:border-neutral-800 transition-colors"
                    >
                      <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                        <h4 className="font-display text-base font-black text-white uppercase">{exp.title}</h4>
                        <span className="font-mono text-[10px] text-red-400 font-bold uppercase">{exp.org}</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {exp.points.map((p, pIdx) => (
                          <li key={pIdx} className="flex items-center gap-2 text-xs text-neutral-300">
                            <span className="w-1 h-1 rounded-full bg-red-500"></span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Personal Interests Area */}
                <div className="space-y-4 pt-4">
                  <span className="font-mono text-[10px] tracking-widest text-neutral-500 block uppercase font-bold">TECHNICAL & ACADEMIC INTERESTS</span>
                  <div className="flex flex-wrap gap-2">
                    {content.interests.map((int, idx) => (
                      <motion.span 
                        key={idx} 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                        className="px-3 py-1.5 rounded-lg border border-neutral-900 bg-neutral-950/40 text-xs font-mono text-neutral-400 hover:border-red-500/20 hover:text-white transition-colors duration-300"
                      >
                        {int}
                      </motion.span>
                    ))}
                  </div>
                </div>

              </motion.div>

            </div>

            {/* DETAILED SKILLS EXPERTISE GROUPS */}
            <section className="relative z-20 pt-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border-b border-neutral-900 pb-5 mb-12 select-none flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
              >
                <span className="font-mono text-xs sm:text-sm tracking-[0.3em] font-extrabold uppercase text-red-500">
                  DEVELOPER SKILL MATRIX
                </span>
                <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
                  Tap headings to expand or collapse
                </span>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {content.techSkills.map((cat, idx) => {
                  const isExpanded = expandedCats[cat.category];
                  return (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="space-y-2 p-4 rounded-xl border border-neutral-900/40 bg-neutral-950/5 hover:bg-neutral-950/10 transition-all"
                    >
                      <button 
                        onClick={() => toggleCat(cat.category)}
                        className="w-full flex items-center justify-between border-b border-neutral-900 pb-2.5 cursor-pointer hover:text-red-500 transition-colors group text-left outline-none"
                      >
                        <div className="flex items-center gap-2">
                          <Terminal className="text-red-500 shrink-0 group-hover:scale-110 transition-transform" size={15} />
                          <h4 className="font-mono text-xs font-extrabold text-neutral-200 group-hover:text-red-500 tracking-widest uppercase">{cat.category}</h4>
                        </div>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="text-neutral-500 group-hover:text-red-500" size={15} />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden flex flex-col gap-2 pt-2 pb-1"
                          >
                            {cat.skills.map((skill, sIdx) => (
                              <div key={sIdx} className="px-4 py-2.5 rounded bg-neutral-950/40 border border-neutral-900/60 font-mono text-xs text-neutral-300 hover:border-red-500/20 hover:bg-neutral-900 transition-colors flex items-center justify-between">
                                <span>{skill}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>

              {/* Personal Soft skills section */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-12 p-6 sm:p-8 rounded-xl border border-neutral-900 bg-neutral-950/10 space-y-5"
              >
                <div className="flex items-center gap-2">
                  <Users className="text-red-500" size={18} />
                  <span className="font-mono text-xs tracking-widest font-extrabold text-neutral-300 uppercase">LEADERSHIP & CRITICAL SOFT SKILLS</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {content.softSkills.map((skill, idx) => (
                    <motion.span 
                      key={idx} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.03 }}
                      className="px-3.5 py-2 rounded-lg border border-neutral-900 bg-black text-xs font-mono text-neutral-300 hover:border-red-500/30 transition-colors font-medium cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* COLLABORATE / CONNECT SECTION - Bold, grand visual branding */}
            <section className="pt-16 border-t border-neutral-900 relative z-20">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                
                {/* Intro Left */}
                <motion.div 
                  initial={{ opacity: 0, x: -35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-5 space-y-6"
                >
                  <span className="font-mono text-xs tracking-[0.3em] font-extrabold uppercase block text-red-500 select-none">
                    LET'S COLLABORATE
                  </span>
                  <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase leading-tight select-text">
                    {content.collabHeading}
                  </h3>
                  <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-[380px] select-text">
                    {content.collabText}
                  </p>
                </motion.div>

                {/* Fields and Details Right */}
                <motion.div 
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-7 space-y-5 w-full"
                >
                  
                  {/* Email */}
                  <div className="group flex items-center justify-between p-5 rounded-xl border border-neutral-900 bg-neutral-950/30 hover:border-neutral-850 hover:bg-neutral-950/50 transition-all duration-300">
                    <div className="flex items-center gap-4">
                      <Mail size={18} className="text-neutral-500 group-hover:text-red-500 transition-colors" />
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-neutral-500 block uppercase select-none font-bold">EMAIL</span>
                        <span className="text-sm sm:text-base font-mono font-bold text-neutral-200 select-text">
                          {content.contact.email}
                        </span>
                      </div>
                    </div>
                    <a href={`mailto:${content.contact.email}`} className="text-neutral-500 group-hover:text-white transition-colors">
                      <ExternalLink size={16} />
                    </a>
                  </div>

                  {/* Location */}
                  <div className="flex items-center justify-between p-5 rounded-xl border border-neutral-900 bg-neutral-950/30">
                    <div className="flex items-center gap-4">
                      <MapPin size={18} className="text-neutral-500" />
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-neutral-500 block uppercase select-none font-bold">LOCATION</span>
                        <span className="text-sm sm:text-base font-mono font-bold text-neutral-200 select-text">
                          {content.contact.location}
                        </span>
                      </div>
                    </div>
                  </div>

                </motion.div>

              </div>

            </section>

            {/* MONOSPACE QUOTE & SOCIAL FOOTER */}
            <footer className="pt-16 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-8 font-mono text-xs relative z-20 mb-4">
              
              {/* Connect Block */}
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <span className="text-neutral-500 uppercase tracking-[0.2em] select-none font-bold">CONNECT</span>
                <div className="flex gap-5">
                  {content.contact.socials.map((soc, idx) => (
                    <a 
                      key={idx} 
                      href={soc.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-neutral-400 hover:text-white hover:underline transition-all uppercase font-bold"
                    >
                      {soc.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quote Block - Made larger and italic */}
              <div className="text-neutral-300 max-w-[400px] text-center md:text-left italic border-l-4 border-red-500 pl-5 py-1.5 leading-relaxed text-sm">
                “ {content.quoteText} ”
              </div>

              {/* Download Resume Link */}
              <button 
                onClick={() => setIsResumeOpen(true)}
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-all font-bold text-xs"
              >
                <FileText size={16} className="text-red-500" />
                <span className="tracking-widest">VIEW / DOWNLOAD CV</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 font-normal">PDF</span>
              </button>

            </footer>

          </div>
        </main>

      </div>

      {/* Interactive CV Modal & PDF Exporter */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
          >
            
            {/* Custom Print Stylesheet (scoped inside modal) */}
            <style>{`
              @media print {
                body {
                  background: white !important;
                  color: black !important;
                }
                /* Hide all background content, modals controls, scrollbars */
                body > *:not(#printable-resume-container) {
                  display: none !important;
                  height: 0 !important;
                  overflow: hidden !important;
                }
                #printable-resume-container {
                  position: absolute !important;
                  left: 0 !important;
                  top: 0 !important;
                  width: 100% !important;
                  height: auto !important;
                  background: white !important;
                  padding: 0 !important;
                  margin: 0 !important;
                }
                .no-print {
                  display: none !important;
                }
              }
            `}</style>

            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              id="printable-resume-container" 
              className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8 max-h-[90vh]"
            >
            
            {/* Modal Controls Bar (Hidden during Print) */}
            <div className="no-print flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950 sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <FileText className="text-red-500" size={18} />
                <span className="font-mono text-xs tracking-widest text-neutral-300 font-bold uppercase">
                  VIGNEAS SWAGAT // INTERACTIVE RESUME PREVIEW
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-black font-mono text-xs font-bold transition-all"
                  title="Print or Save as PDF"
                >
                  <Printer size={14} />
                  <span>PRINT / SAVE PDF</span>
                </button>
                <button 
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Resume Content Body */}
            <div className="overflow-y-auto p-4 sm:p-8 md:p-12 bg-zinc-100 text-zinc-900">
              
              <div id="printable-resume" className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-xl shadow-sm border border-zinc-200 text-zinc-800 font-sans relative overflow-hidden">
                
                {/* Subtle visual touch resembling the screenshot background overlay */}
                <div className="absolute right-0 top-12 w-64 h-64 rounded-full bg-zinc-100 -mr-20 z-0 pointer-events-none opacity-60"></div>
                
                {/* Header Section */}
                <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start border-b-2 border-zinc-200 pb-6 mb-8 gap-4">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-red-500 tracking-[0.2em] uppercase block">
                      RESUME 2026
                    </span>
                    <h2 className="text-5xl sm:text-6xl font-black tracking-tight text-zinc-950 uppercase leading-none">
                      VIGNEAS
                    </h2>
                    <h2 className="text-5xl sm:text-6xl font-black tracking-tight text-red-500 uppercase leading-none mt-1">
                      SWAGAT
                    </h2>
                    <span className="inline-block mt-3 px-3 py-1 bg-red-500 text-white font-mono text-[10px] tracking-widest font-extrabold rounded uppercase">
                      AI & ML UG STUDENT
                    </span>
                  </div>

                  {/* Contact details */}
                  <div className="space-y-2.5 sm:text-right font-mono text-xs text-zinc-600 sm:self-end">
                    <div className="flex sm:justify-end items-center gap-2">
                      <Phone size={13} className="text-red-500" />
                      <span className="font-semibold text-zinc-800">9345543923</span>
                    </div>
                    <div className="flex sm:justify-end items-center gap-2">
                      <Mail size={13} className="text-red-500" />
                      <span className="font-semibold text-zinc-800">nsvigneasswagat@gmail.com</span>
                    </div>
                    <div className="flex sm:justify-end items-center gap-2">
                      <MapPin size={13} className="text-red-500" />
                      <span className="font-semibold text-zinc-800">Tamil Nadu, India</span>
                    </div>
                  </div>
                </div>

                {/* Main Two Column Resume Grid */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
                  
                  {/* Left Column (Skills & Certifications) */}
                  <div className="md:col-span-5 space-y-8">
                    
                    {/* Skills Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-black tracking-widest text-red-500 uppercase border-b-2 border-red-500/20 pb-1.5 flex items-center gap-2">
                        <Terminal size={16} />
                        <span>SKILLS</span>
                      </h3>
                      <ul className="space-y-2 font-medium text-xs sm:text-sm text-zinc-700">
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Leadership & Team Coordination</span>
                        </li>
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Decision-Making & Problem Solving</span>
                        </li>
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Event Planning & Management</span>
                        </li>
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Vibe coding, Canva, Basic video editing</span>
                        </li>
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Quick Learning & Tech Adaptability</span>
                        </li>
                        <li className="py-1 border-b border-zinc-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Time Management & Prioritization</span>
                        </li>
                      </ul>
                    </div>

                    {/* Certifications Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-black tracking-widest text-red-500 uppercase border-b-2 border-red-500/20 pb-1.5 flex items-center gap-2">
                        <Award size={16} />
                        <span>CERTIFICATIONS</span>
                      </h3>
                      <ul className="space-y-3.5 text-xs text-zinc-700 leading-relaxed">
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            <span className="font-bold text-zinc-900">1st Prize – Tamil Essay Competition</span> (Voters Competition), Kalasalingam Academy of Research and Education | <span className="font-mono text-[10px] bg-zinc-100 px-1 py-0.5 rounded text-zinc-600 font-bold">Aug 2025</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            <span className="font-bold text-zinc-900">2nd Prize – Bio Inspired Design</span>, Vintra 2025 | <span className="font-mono text-[10px] bg-zinc-100 px-1 py-0.5 rounded text-zinc-600 font-bold">Oct–Nov 2025</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            <span className="font-bold text-zinc-900">1st Prize – Ghostbusters Quiz</span>, Halloween 2K25 | <span className="font-mono text-[10px] bg-zinc-100 px-1 py-0.5 rounded text-zinc-600 font-bold">Oct 2025</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            Participated in <span className="font-semibold text-zinc-900">Technical Symposiums & Project Expos</span> (SRM Madurai, SIT Madurai, KARE)
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            Attended <span className="font-semibold text-zinc-900">IoT & Skill Workshops</span> (Raspberry Pi, Canva, Vibe Coding) – IKSC
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                          <div>
                            Social Participation: <span className="font-semibold text-zinc-900">Edu Run 2025</span> (Run for Education) – Nizhal Trust
                          </div>
                        </li>
                      </ul>
                    </div>

                  </div>

                  {/* Right Column (Education & Experience) */}
                  <div className="md:col-span-7 space-y-8">
                    
                    {/* Education Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-black tracking-widest text-red-500 uppercase border-b-2 border-red-500/20 pb-1.5 flex items-center gap-2">
                        <BookOpen size={16} />
                        <span>EDUCATION</span>
                      </h3>
                      <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-100 space-y-2">
                        <h4 className="font-bold text-sm sm:text-base text-zinc-900">
                          Bachelor Of Technology In Computer Science
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-700 font-semibold">
                          Artificial Intelligence & Machine Learning, KARE
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 font-bold">
                          Expected Graduation: May 2029
                        </p>
                      </div>
                    </div>

                    {/* Experience Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-black tracking-widest text-red-500 uppercase border-b-2 border-red-500/20 pb-1.5 flex items-center gap-2">
                        <Layers size={16} />
                        <span>EXPERIENCE</span>
                      </h3>
                      <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                        <li className="flex items-start gap-2 pb-2.5 border-b border-zinc-100/50">
                          <span className="text-red-500 font-bold shrink-0 mt-1">•</span>
                          <div>
                            <span className="font-bold text-zinc-950">Student Leadership & Event Support</span>
                            <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded font-mono ml-2">IKSC</span>
                            <p className="text-zinc-600 text-xs mt-1">
                              Actively coordinate, manage, and promote multi-stakeholder workshops and chapter symposiums.
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2 pb-2.5 border-b border-zinc-100/50">
                          <span className="text-red-500 font-bold shrink-0 mt-1">•</span>
                          <div>
                            <span className="font-bold text-zinc-950">Beginner Coding Projects</span>
                            <span className="text-[10px] bg-zinc-200 text-zinc-800 font-bold px-1.5 py-0.5 rounded font-mono ml-2">Vibe Coding</span>
                            <p className="text-zinc-600 text-xs mt-1">
                              Building responsive AI prototype widgets and interactive microservices with accelerated dev iterations.
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2 pb-2.5 border-b border-zinc-100/50">
                          <span className="text-red-500 font-bold shrink-0 mt-1">•</span>
                          <div>
                            <span className="font-bold text-zinc-950">Creative Design & Media Support</span>
                            <span className="text-[10px] bg-zinc-200 text-zinc-800 font-bold px-1.5 py-0.5 rounded font-mono ml-2">Canva / Video</span>
                            <p className="text-zinc-600 text-xs mt-1">
                              Crafting beautiful marketing posters, designing certificates, and editing introductory videos for technical activities.
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2 pb-2.5 border-b border-zinc-100/50">
                          <span className="text-red-500 font-bold shrink-0 mt-1">•</span>
                          <div>
                            <span className="font-bold text-zinc-950">Academic Symposium Engagement</span>
                            <p className="text-zinc-600 text-xs mt-1">
                              Actively participated in technical events during inter- and intra-college symposiums.
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-500 font-bold shrink-0 mt-1">•</span>
                          <div>
                            <span className="font-bold text-zinc-950">Class Representative (CR)</span>
                            <p className="text-zinc-600 text-xs mt-1">
                              Leading student communication, academic management coordination, and liaison with university faculty.
                            </p>
                          </div>
                        </li>
                      </ul>
                    </div>

                  </div>

                </div>

                {/* Footer disclaimer */}
                <div className="mt-12 pt-6 border-t border-zinc-200 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                  <span>RESUME PREVIEW // VIGNEAS SWAGAT</span>
                  <span>PREMIUM DIGITAL BUILD</span>
                </div>

              </div>

            </div>

          </motion.div>

        </motion.div>
      )}
      </AnimatePresence>

      {/* Interactive First Year Journey Modal */}
      <AnimatePresence>
        {isJourneyOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
          >
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8 max-h-[90vh]"
            >
            
            {/* Modal scroll-driven canvas background */}
            <ScrollAnimationBackground containerRef={journeyScrollRef} opacity={0.25} />

            {/* Modal Controls Bar */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Sparkles className="text-red-500 animate-pulse" size={18} />
                <span className="font-mono text-xs tracking-widest text-neutral-300 font-bold uppercase">
                  FIRST YEAR JOURNEY // CHRONICLE
                </span>
              </div>
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.linkedin.com/in/vigneas-swagat-n-s" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-650 text-black font-mono text-[10px] font-bold tracking-widest uppercase transition-all duration-300"
                >
                  <Linkedin size={11} />
                  <span>LINKEDIN</span>
                </a>
                <button 
                  onClick={() => setIsJourneyOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-neutral-900 text-neutral-400 hover:text-white transition-all cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Content Body */}
            <div ref={journeyScrollRef} className="overflow-y-auto p-6 sm:p-10 space-y-12 bg-transparent text-neutral-100 font-sans relative z-10">
              
              {/* Intro Title & Description */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: journeyScrollRef, once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 max-w-3xl border-b border-neutral-900 pb-8"
              >
                <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold text-red-500 uppercase block">
                  🌟 FIRST YEAR JOURNEY
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-black tracking-wide text-white uppercase">
                  Milestones, Learning & Achievements
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                  My first year of engineering was dedicated to exploring diverse domains, participating in national-level events, conducting research, building AI-based solutions, and developing leadership skills through technical communities. Each experience strengthened my foundation as an aspiring AI Engineer.
                </p>
              </motion.div>

              {/* Section 1: Featured Milestones */}
              <div className="space-y-6">
                <motion.h3 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.5 }}
                  className="font-display text-2xl font-black text-red-500 uppercase tracking-widest border-b border-neutral-900 pb-2"
                >
                  🚀 Featured Milestones
                </motion.h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  {/* Milestone 1: AI Privacy Protection */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900">
                        <img src="/privacy_system.png" alt="AI Privacy Protection" className="w-full h-full object-cover opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">AI + Computer Vision + Embedded Systems</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">AI Privacy Protection System</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Developed an intelligent privacy protection prototype capable of detecting nearby cameras using OpenCV and triggering infrared interference to reduce unauthorized image capture.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["Python", "OpenCV", "Arduino", "IR Sensors"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Milestone 2: Robot Jacobian Control */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900">
                        <img src="/robotic_control.png" alt="Robotics Jacobian Control" className="w-full h-full object-cover opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">Research & robotic manipulators</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">Robotic Jacobian Control</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Presented paper: <span className="text-neutral-200">"AI-Enhanced Singularity Safe Jacobian Control for Robotic Manipulators"</span> at the National Conference (NCMEA-2025), focusing on AI-assisted robotic controls.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["AI", "Robotics", "Applied Math"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Milestone 3: React Web Dev */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900">
                        <img src="/web_development.png" alt="React Web Dev" className="w-full h-full object-cover opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">Frontend Web Development</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">React.js Development</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Completed intensive hands-on workshop on modern web application development using React.js, gaining practical experience in component-based frontend development.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["React.js", "Architecture", "Web Dev"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Milestone 4: UI/UX Figma */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900">
                        <img src="/figma_design.png" alt="UI/UX Figma Design" className="w-full h-full object-cover opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">UI/UX Figma Challenge</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">UI/UX Design Challenge</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Designed a complete website interface and promotional poster during the Design Therapy Challenge using Figma while learning user-centered design principles.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["Figma", "UI Design", "UX Specs"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Milestone 5: PCB Training */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900">
                        <img src="/pcb_iot.png" alt="PCB Design and IoT" className="w-full h-full object-cover opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">Hardware & Circuits</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">PCB Hands-on Training</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Completed practical PCB design and manufacturing training covering electronic circuit development, soldering fundamentals, and component assembly.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["Circuits", "Soldering", "PCB Layout"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Milestone 6: Raspberry Pi IoT */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: journeyScrollRef, once: true }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-neutral-900 rounded-xl bg-neutral-950/40 p-5 space-y-4 hover:border-neutral-800 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="h-40 rounded-lg overflow-hidden bg-neutral-950/60 flex items-center justify-center border border-neutral-900 flex-col gap-2">
                        <Cpu className="text-red-500 animate-pulse" size={32} />
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">PI CONCEPTS</span>
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-red-400 tracking-wider font-bold block uppercase">Embedded Systems & Pi</span>
                        <h4 className="font-display text-xl font-bold text-white uppercase">Raspberry Pi Workshop</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Participated in the Peer2Peer "IoT Unlocked: Powered by Pi" program, gaining practical exposure to Raspberry Pi, IoT fundamentals, and embedded system development.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                      {["Raspberry Pi", "IoT Platform", "Pi OS"].map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-400 uppercase">{tech}</span>
                      ))}
                    </div>
                  </motion.div>

                </div>
              </div>

              {/* Section 2: Hackathons, Programs & Growth columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Hackathons column */}
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-6"
                >
                  <h3 className="font-display text-2xl font-black text-red-500 uppercase tracking-widest border-b border-neutral-900 pb-2 flex items-center gap-2">
                    <Trophy size={18} />
                    <span>🏆 Competitions & Hackathons</span>
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-900/50 space-y-1">
                      <span className="font-mono text-[9px] text-red-400 font-bold uppercase">National Level Hackathon</span>
                      <h4 className="font-display text-lg font-bold text-neutral-200 uppercase">Metamorphosis Hackathon</h4>
                      <p className="text-neutral-500 text-xs font-mono">SRM MCET · Participant</p>
                    </div>

                    <div className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-900/50 space-y-1">
                      <span className="font-mono text-[9px] text-red-400 font-bold uppercase">National Symposium</span>
                      <h4 className="font-display text-lg font-bold text-neutral-200 uppercase">Fusion Festa 2025</h4>
                      <p className="text-neutral-500 text-xs font-mono">Project Expo & Technical Events · Participant</p>
                    </div>

                    <div className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-900/50 space-y-1">
                      <span className="font-mono text-[9px] text-red-400 font-bold uppercase">Design & Code Challenges</span>
                      <h4 className="font-display text-lg font-bold text-neutral-200 uppercase">Design & VIBE Coding Challenge</h4>
                      <p className="text-neutral-500 text-xs font-mono">Figma Web UI & Coding Challenges · Participant</p>
                    </div>
                  </div>
                </motion.div>

                {/* Workshops & Programs Column */}
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-6"
                >
                  <h3 className="font-display text-2xl font-black text-red-500 uppercase tracking-widest border-b border-neutral-900 pb-2 flex items-center gap-2">
                    <Award size={18} />
                    <span>🎓 Workshops & Tech Programs</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px] text-neutral-300">
                    {[
                      "Art of Coding using AI Tools",
                      "React.js Web Development",
                      "PCB Design & Manufacturing",
                      "Raspberry Pi & IoT",
                      "Aerospace Engineering Seminar",
                      "AI & Computer Vision Sessions",
                      "Design Thinking & UI/UX",
                      "Startup & Innovation Summit"
                    ].map(prog => (
                      <div key={prog} className="flex items-center gap-2.5 p-2 rounded bg-neutral-900/40 border border-neutral-900/60">
                        <span className="w-1 h-1 rounded-full bg-red-500"></span>
                        <span className="uppercase">{prog}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

              </div>

              {/* Section 3: Seminars, Leadership & growth */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Seminars */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-4"
                >
                  <h4 className="font-mono text-xs tracking-wider text-red-400 font-bold uppercase border-b border-neutral-900 pb-1.5">
                    🌍 Conferences & Seminars
                  </h4>
                  <ul className="space-y-2 text-xs font-mono text-neutral-300">
                    {[
                      "High-Speed Aerospace Systems",
                      "Computational Fluid Dynamics (CFD)",
                      "Rocket Propulsion",
                      "Finite Element Analysis (FEM)",
                      "Artificial Intelligence & Robotics"
                    ].map(sem => (
                      <li key={sem} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        <span className="uppercase">{sem}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Leadership & Community */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-4"
                >
                  <h4 className="font-mono text-xs tracking-wider text-red-400 font-bold uppercase border-b border-neutral-900 pb-1.5">
                    💼 Leadership & Community
                  </h4>
                  <div className="space-y-3.5 text-xs font-sans">
                    <div>
                      <h5 className="font-bold text-white uppercase">Public Relations Head</h5>
                      <p className="text-neutral-500 font-mono text-[10px]">IUCEE KARE Student Chapter</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-white uppercase">Class Representative</h5>
                      <p className="text-neutral-500 font-mono text-[10px]">Liaison & Communication coordinator</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-white uppercase">Technical Event Organizer</h5>
                      <p className="text-neutral-400 text-[10px]">Symposium rules, form registrations, posters, certificates.</p>
                    </div>
                  </div>
                </motion.div>

                {/* Professional Growth */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: journeyScrollRef, once: true }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/30 backdrop-blur-sm space-y-4"
                >
                  <h4 className="font-mono text-xs tracking-wider text-red-400 font-bold uppercase border-b border-neutral-900 pb-1.5">
                    🌱 Professional Growth
                  </h4>
                  <ul className="space-y-2 text-xs font-mono text-neutral-300">
                    {[
                      "Startup Networking Events",
                      "Innovation Meetups",
                      "Nature & Leadership Trek",
                      "Technical Communities Interaction",
                      "Peer Learning Initiatives"
                    ].map(item => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        <span className="uppercase">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

              </div>

              {/* Technical Stack */}
              <motion.div 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: journeyScrollRef, once: true }}
                transition={{ duration: 0.6 }}
                className="p-6 rounded-xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-sm space-y-5"
              >
                <h4 className="font-mono text-xs tracking-wider text-red-400 font-bold uppercase border-b border-neutral-900 pb-1.5">
                  🛠 Technical Stack Explorer
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Languages</span>
                    <div className="flex flex-wrap gap-1">
                      {["Python", "Java", "C"].map(l => (
                        <span key={l} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-300">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">AI & Data</span>
                    <div className="flex flex-wrap gap-1">
                      {["OpenCV", "Machine Learning", "Vision"].map(l => (
                        <span key={l} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-300">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Web</span>
                    <div className="flex flex-wrap gap-1">
                      {["HTML", "CSS", "React.js"].map(l => (
                        <span key={l} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-300">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Embedded</span>
                    <div className="flex flex-wrap gap-1">
                      {["Arduino", "Raspberry Pi", "PCB", "Sensors"].map(l => (
                        <span key={l} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-300">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Tools</span>
                    <div className="flex flex-wrap gap-1">
                      {["Git", "Figma", "Canva", "VS Code"].map(l => (
                        <span key={l} className="px-2 py-0.5 rounded bg-neutral-900 text-[9px] font-mono text-neutral-300">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* LinkedIn Redirect Link */}
              <div className="border-t border-neutral-900 pt-6 flex justify-between items-center text-xs font-mono text-neutral-500">
                <span>FIRST YEAR CHRONICLE // VIGNEAS SWAGAT</span>
                <a 
                  href="https://www.linkedin.com/in/vigneas-swagat-n-s" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-red-400 hover:text-white uppercase font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink size={12} />
                </a>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      </div>

    </div>
  );
}
