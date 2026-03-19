"use client";
import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 3809;
const VH_PER_FRAME = 0.5;
const VIDEO_START    = 27;
const VIDEO_INTRO_END = 43;
const FPS = 60; // ← set to your actual video FPS (check with debug overlay)

// converts seconds → frame index
const s = (sec: number) => Math.round(sec * FPS);


type Job = {
  company: string;
  location: string;
  role: string;
  period: string;
  points: string[];
  tech: string;
};

type Section = {
  id: string;
  startFrame: number;
  endFrame: number;
  label: string;
  title: string;
  subtitle: string | string[];
  type: "quote" | "hero" | "experience" | "projects" | "skills" | "about" | "education" | "resume" | "stats";
  jobs?: Job[];
};

const SECTIONS: Section[] = [
  {
    id: "Q1",
    startFrame: s(0),
    endFrame:   s(2),
    label: "",
    title: "",
    subtitle: ["We're not just fighting to win…", "We're fighting for everyone who believes in something greater."],
    type: "quote",
  },
  {
    id: "Q2",
    startFrame: s(0),
    endFrame:   s(6),
    label: "",
    title: "",
    subtitle: ["Then let us show them…", "what unity looks like."],
    type: "quote",
  },
  {
    id: "home",
    startFrame: s(0),
    endFrame:   s(18),
    label: "01 / 08",
    title: "Gautam Kumar Mahli",
    subtitle: "  Full-Stack Developer ",
    type: "hero",
  },
  {
    id: "resume",
    startFrame: s(18.5),
    endFrame:   s(23.5),
    label: "02 / 08",
    title: "Resume",
    subtitle: "",
    type: "resume",
  },
  {
    id: "experience",
    startFrame: s(27),
    endFrame:   s(34),
    label: "03 / 08",
    title: "Experience",
    subtitle: "",
    type: "experience",
    jobs: [
      {
        company: "ANPTCO",
        location: "Oman · Remote",
        role: "Full Stack Developer",
        period: "Aug 2025 – Present",
        points: [
          "IoT Fuel Truck Monitoring with GPS telemetry & tamper detection",
          "Live demo delivered to Oman stakeholders",
          "RBAC dashboards · multi-sensor architecture",
        ],
        tech: "FastAPI · Go · MongoDB · React · IoT",
        
      },
      {
        company: "Roam Mobility",
        location: "Bangalore · Remote",
        role: "SDE Intern",
        period: "Jun 2025 – Jul 2025",
        points: [
          "Cut Django backend runtime from 15 min → 1–2 min",
          "AWS Lambda pipelines with IAM-scoped roles",
          "Migrated to Go with goroutines for high-volume APIs",
        ],
        tech: "Python · Go · Django · AWS · MongoDB",
      },
    ],
  },
  {
    id: "projects",
    startFrame: s(33.5),
    endFrame:   s(41.5),
    label: "04 / 08",
    title: "Projects",
    subtitle: "",
    type: "projects",
  },
  {
    id: "skills",
    startFrame: s(40),
    endFrame:   s(46),
    label: "05 / 08",
    title: "Technical Skills",
    subtitle: "",
    type: "skills",
  },
  // {
  //   id: "stats",
  //   startFrame: s(66.5),
  //   endFrame:   s(76.5),
  //   label: "06 / 08",
  //   title: "By The Numbers",
  //   subtitle: "",
  //   type: "stats",
  // },
  {
    id: "about",
    startFrame: s(43.4),
    endFrame:   s(49.4),
    label: "07 / 08",
    title: "About Me",
    subtitle: "BIT Mesra CSE · Ranchi, Jharkhand · Open to Remote Roles",
    type: "about",
  },
  {
    id: "education",
    startFrame: s(93),
    endFrame:   s(126.9),   // ← s(TOTAL_FRAMES / FPS)
    label: "08 / 08",
    title: "Education",
    subtitle: "",
    type: "education",
  },
];


const PROJECTS = [
  {
    title: "IoT Fuel Truck Monitoring",
    desc: "Compartment-wise fuel tracking, GPS telemetry, tamper detection with real-time fleet dashboards delivered to Oman stakeholders.",
    tech: "FastAPI · MongoDB · React · IoT · RESTful API",
    tag: "Production",
    link: "https://liveanptco.netlify.app/",
  },
  {
    title: "T.I.E.S Platform",
    
    desc: "FastAPI backend with OTP email verification, JWT auth, RBAC for 7 user types. 40% faster MongoDB queries via index optimization.",
    tech: "FastAPI · MongoDB · JWT · Docker",
    tag: "Backend",
    link: "https://github.com/GautamMahli08/T.I.E.S-Platform.git",
  },
  {
    title: "AI Exam Prep Platform",
    desc: "RAG-based app — upload textbooks, Qdrant vector embeddings, local Ollama LLM for Q&A, practice questions and revision notes.",
    tech: "FastAPI · Qdrant · Ollama · RAG · Streamlit",
    tag: "AI / ML",
    link: "https://github.com/GautamMahli08/AI-Powered-Exam-Preparation-Platform.git",
  },
  {
    title: "Voting Application",
    desc: "JWT auth with admin/user flows, live vote count endpoints with Aadhaar-based uniqueness — one user, one vote.",
    tech: "Node.js · Express.js · MongoDB · JWT",
    tag: "Fullstack",
    link: "https://github.com/GautamMahli08/Build-Voting-app-using-Node-Js.git",
  },
  { title: "Task Management System (Kanban Based)",
      desc: "TaskFlow is a production-ready, full-stack Task Management System built with a modern tech stack, featuring secure authentication, role-based access, a Kanban board with drag & drop, real-time CRUD operations, and email verification.  Built a responsive UI, integrated REST APIs, and deployed on Vercel and Railway. Enabled seamless code conversion with error handling, improving developer productivity through an intuitive, AI-powered tool",
       tech: "FastAPI  · React  · SMTP · MongoDB  ",
        tag: "5",
         link: "https://github.com/GautamMahli08/GAUTAM_MAHLI_BTECH_10294_22___OZI_TaskManagement.git" 
        },
  { title: "Code Converter - AI",
      desc: " Developed an AI Code Converter using React.js, Node.js, and Gemini ai to translate code between languages. ", 
      tech: "HTML  · CSS · JavaScript", 
      tag: "6", 
      link: "https://github.com/GautamMahli08/Code-Converter_OpenAI.git" },


  // { title: "Project 7",  desc: "Short description of what it does and the problem it solves.", tech: "Tech · Stack · Here", tag: "Category", link: "" },
  // { title: "Project 8",  desc: "Short description of what it does and the problem it solves.", tech: "Tech · Stack · Here", tag: "Category", link: "" },
  // { title: "Project 9",  desc: "Short description of what it does and the problem it solves.", tech: "Tech · Stack · Here", tag: "Category", link: "" },
  // { title: "Project 10", desc: "Short description of what it does and the problem it solves.", tech: "Tech · Stack · Here", tag: "Category", link: "" },
  // { title: "Project 11", desc: "Short description of what it does and the problem it solves.", tech: "Tech · Stack · Here", tag: "Category", link: "" },
];

const SKILLS = [
  { category: "Languages",      items: ["Python", "Go", "JavaScript", "C++"] },
  { category: "Backend",        items: ["FastAPI", "Django", "Node.js", "Express.js", "REST APIs", "JWT"] },
  { category: "Frontend",       items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind"] },
  { category: "Databases",      items: ["MongoDB", "PostgreSQL", "MySQL", "Qdrant"] },
  { category: "Cloud / DevOps", items: ["AWS Lambda", "Docker", "Linux", "Render", "Vercel", "Netlify"] },
  { category: "Concepts",       items: ["OOP", "DSA", "DBMS", "Microservices", "IoT", "RAG"] },
];

// // ── DebugOverlay ──────────────────────────────────────────────────────────────
// function DebugOverlay({ videoRef }: { videoRef: React.RefObject<HTMLVideoElement> }) {
//   const [info, setInfo]   = useState({ time: 0, frame: 0, scroll: 0 });
//   const [snaps, setSnaps] = useState<{ label: string; frame: number; time: number }[]>([]);

//   useEffect(() => {
//     const tick = () => {
//       const video     = videoRef.current;
//       const scrollTop = window.scrollY;
//       const total     = document.documentElement.scrollHeight - window.innerHeight;
//       const fraction  = total > 0 ? Math.min(scrollTop / total, 1) : 0;
//       const frame     = Math.floor(fraction * TOTAL_FRAMES);
//       setInfo({ time: video ? parseFloat(video.currentTime.toFixed(2)) : 0, frame, scroll: parseFloat((fraction * 100).toFixed(1)) });
//     };
//     const id = setInterval(tick, 50);
//     return () => clearInterval(id);
//   }, [videoRef]);

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "s" || e.key === "S") {
//         const video     = videoRef.current;
//         const scrollTop = window.scrollY;
//         const total     = document.documentElement.scrollHeight - window.innerHeight;
//         const fraction  = total > 0 ? Math.min(scrollTop / total, 1) : 0;
//         const frame     = Math.floor(fraction * TOTAL_FRAMES);
//         const time      = video ? parseFloat(video.currentTime.toFixed(2)) : 0;
//         setSnaps((p) => [...p.slice(-4), { label: `Snap ${Date.now().toString().slice(-4)}`, frame, time }]);
//       }
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [videoRef]);

//   return (
//     <div className="space-y-1">
//       <p className="text-zinc-400 text-[10px] mb-1 uppercase tracking-widest">Live</p>
//       <p>⏱ <span className="text-yellow-400">{info.time}s</span></p>
//       <p>🎞 <span className="text-green-400">{info.frame}</span> / {TOTAL_FRAMES}</p>
//       <p>📜 <span className="text-blue-400">{info.scroll}%</span></p>
//       <div className="w-32 h-1 bg-white/10 rounded-full mt-1">
//         <div className="h-1 bg-green-400 rounded-full transition-all" style={{ width: `${info.scroll}%` }} />
//       </div>
//       {snaps.length > 0 && (
//         <div className="mt-3 border-t border-white/10 pt-2 space-y-1">
//           <p className="text-zinc-400 text-[10px] uppercase tracking-widest">Snapshots (S key)</p>
//           {snaps.map((s, i) => (
//             <p key={i} className="text-zinc-300">
//               📌 <span className="text-white font-bold">{s.frame}</span>
//               <span className="text-zinc-500 ml-1">({s.time}s)</span>
//             </p>
//           ))}
//         </div>
//       )}
//       <p className="text-zinc-600 text-[9px] mt-2">Press S to snapshot</p>
//     </div>
//   );
// }

// ── Main Component ────────────────────────────────────────────────────────────
export default function FrameCanvas() {
  const videoRef   = useRef<HTMLVideoElement>(null);
  const rafRef     = useRef<number>(0);
  const seekingRef = useRef<boolean>(false);

  const [ready,          setReady]          = useState(false);
  const [entered,        setEntered]        = useState(false);
  const [enterVisible,   setEnterVisible]   = useState(true);
  const [introPlaying,   setIntroPlaying]   = useState(false);
  const [introVisible,   setIntroVisible]   = useState(false);
  const [activeSection,  setActiveSection]  = useState(-1);
  const [contentOpacity, setContentOpacity] = useState(0);

  const handleEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    setEnterVisible(false);
    setTimeout(() => {
      setEntered(true);
      setIntroPlaying(true);
      setIntroVisible(true);
      video.muted = true;
      video.currentTime = VIDEO_START;
      video.play().catch((err) => {
        console.error("Play failed:", err);
        video.currentTime = VIDEO_INTRO_END;
        setIntroVisible(false);
        setTimeout(() => {
          setIntroPlaying(false);
          setReady(true);
          document.body.setAttribute("data-ready", "true");
        }, 800);
      });
    }, 600);
  };

  useEffect(() => {
    const video = videoRef.current!;
    const onTimeUpdate = () => {
      if (introPlaying && video.currentTime >= VIDEO_INTRO_END) {
        video.pause();
        video.currentTime = VIDEO_INTRO_END;
        setIntroVisible(false);
        setTimeout(() => {
          setIntroPlaying(false);
          setReady(true);
          document.body.setAttribute("data-ready", "true");
        }, 900);
      }
    };
    const onSeeking = () => { seekingRef.current = true; };
    const onSeeked  = () => { seekingRef.current = false; };
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("seeking",    onSeeking);
    video.addEventListener("seeked",     onSeeked);
    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("seeking",    onSeeking);
      video.removeEventListener("seeked",     onSeeked);
    };
  }, [introPlaying]);

  useEffect(() => {
    if (!ready) return;
    let animating = true;
    let lastTarget = VIDEO_INTRO_END;
    const loop = () => {
      if (!animating) return;
      const video = videoRef.current;
      if (video) {
        const dur = video.duration - VIDEO_INTRO_END;
        if (dur > 0 && !isNaN(dur) && !seekingRef.current) {
          const scrollTop   = window.scrollY;
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const fraction    = totalHeight > 0 ? Math.min(scrollTop / totalHeight, 1) : 0;
          const targetTime  = VIDEO_INTRO_END + fraction * dur;
          if (Math.abs(targetTime - lastTarget) > 0.016) {
            lastTarget = targetTime;
            video.currentTime = targetTime;
          }
          const frameIndex   = Math.floor(fraction * TOTAL_FRAMES);
          const sectionIndex = SECTIONS.findIndex(
            (s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame
          );
          if (sectionIndex !== -1) {
            const section       = SECTIONS[sectionIndex];
            const frameRange    = section.endFrame - section.startFrame;
            const withinSection = (frameIndex - section.startFrame) / frameRange;
            let opacity = 0;
            if (withinSection >= 0.5 && withinSection < 0.95) {
              opacity = Math.min(1, (withinSection - 0.5) / 0.1);
            } else if (withinSection >= 0.95) {
              opacity = Math.max(0, (1 - withinSection) / 0.05);
            }
            setActiveSection((p) => (p !== sectionIndex ? sectionIndex : p));
            setContentOpacity(opacity);
          } else {
            setActiveSection((p) => (p !== -1 ? -1 : p));
            setContentOpacity((p) => (p !== 0 ? 0 : p));
          }
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { animating = false; cancelAnimationFrame(rafRef.current); };
  }, [ready]);

  const currentSection = SECTIONS[activeSection] ?? null;

  return (
    <>
      {/* ── Click to Enter ─────────────────────────────────────── */}
      <div
  className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
  style={{
    opacity: enterVisible ? 1 : 0,
    transition: "opacity 0.6s ease-in-out",
    pointerEvents: entered ? "none" : "auto",
    background: "radial-gradient(ellipse at 60% 40%, rgba(30,30,30,1) 0%, rgba(0,0,0,1) 70%)",
  }}
  onClick={!entered ? handleEnter : undefined}
>
  {/* Subtle grid */}
  <div
    className="absolute inset-0"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }}
  />

  {/* Top-left corner accent */}
  <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-white/10" />

  {/* Bottom-right corner accent */}
  <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-white/10" />

  {/* Glow blob center */}
  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.04) 0%, transparent 60%)",
    }}
  />

  {/* Horizontal line top */}
  <div className="absolute top-10 left-0 right-0 h-px bg-white/5" />

  {/* Horizontal line bottom */}
  <div className="absolute bottom-10 left-0 right-0 h-px bg-white/5" />

  {/* Content */}
  <div className="relative flex flex-col items-center text-center px-8 max-w-3xl">

    {/* Top label with lines */}
    <div className="flex items-center gap-4 mb-8">
      <div className="w-12 h-px bg-white/20" />
      <p className="text-zinc-500 text-[10px] tracking-[0.6em] uppercase">Portfolio · 2026</p>
      <div className="w-12 h-px bg-white/20" />
    </div>

    {/* Main heading */}
    <h1
      className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-3 leading-tight"
      style={{ textShadow: "0 0 60px rgba(255,255,255,0.35)" }}
    >
      It's not who I am underneath…
    </h1>
    <h1
      className="text-zinc-500 text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight"
      style={{ textShadow: "0 0 60px rgba(255,255,255,0.05)" }}
    >
      it's what I deploy that defines me.
    </h1>

    {/* Name */}
    <p className="text-zinc-600 text-xs tracking-[0.8em] uppercase mb-14">
      GAUTAM KUMAR MAHLI
    </p>

    {/* CTA */}
    <div className="flex flex-col items-center gap-3 group">
      <div className="w-14 h-14 rounded-full border border-white/15 flex items-center justify-center group-hover:border-white/50 group-hover:bg-white/5 group-hover:scale-110 transition-all duration-300">
        <svg
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="white" strokeWidth="1.5"
          className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
      <span className="text-zinc-600 text-[10px] tracking-[0.5em] uppercase group-hover:text-zinc-300 transition-colors duration-300">
        Click to Enter
      </span>
    </div>
  </div>

  {/* Bottom left meta */}
  <div className="absolute bottom-8 left-8 text-zinc-700 text-[10px] tracking-widest uppercase">
    Full-Stack · IoT · Backend
  </div>

  {/* Bottom right meta */}
  <div className="absolute bottom-8 right-8 text-zinc-700 text-[10px] tracking-widest uppercase">
    Scroll to explore ↓
  </div>
</div>


     {/* ── Intro Overlay ──────────────────────────────────────── */}
{entered && introPlaying && (
  <div
    className="fixed inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
    style={{ background: "rgba(0,0,0,0.72)", opacity: introVisible ? 1 : 0, transition: "opacity 0.9s ease-in-out" }}
  >
    <div className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)" }} />

    <div className="relative flex flex-col items-center text-center px-8">
      <p
        className="text-white text-3xl md:text-5xl font-bold tracking-wide mb-4 max-w-2xl leading-tight"
        style={{
          textShadow: "0 2px 60px rgba(255,255,255,0.25)",
          transform: introVisible ? "translateY(0)" : "translateY(-16px)",
          transition: "transform 0.9s ease-in-out",
        }}
      >
        Every system has a weakness.<br />
        <span className="text-zinc-400">I find it. I fix it.</span>
      </p>
      <p
        className="text-zinc-300 text-sm tracking-[0.5em] uppercase mb-12"
        style={{
          transform: introVisible ? "translateY(0)" : "translateY(-10px)",
          transition: "transform 0.9s ease-in-out 0.08s",
          opacity: introVisible ? 1 : 0,
        }}
      >
        This isn't just a portfolio… it's an origin story.
      </p>
      <div
        className="w-6 h-6 border border-white/20 border-t-white rounded-full animate-spin mb-6"
        style={{ opacity: introVisible ? 1 : 0, transition: "opacity 0.4s ease-in-out" }}
      />
      <p
        className="text-zinc-600 text-xs tracking-[0.5em] uppercase"
        style={{ opacity: introVisible ? 0 : 1, transition: "opacity 0.5s ease-in-out 0.3s" }}
      >
        entering
      </p>
    </div>

    {/* ── Skip Intro Button ── */}
    <button
      className="absolute bottom-10 right-10 pointer-events-auto flex items-center gap-2 px-5 py-2.5 border border-white/15 rounded-full text-xs text-zinc-500 tracking-[0.3em] uppercase hover:border-white/40 hover:text-white transition-all duration-300 group"
      style={{ opacity: introVisible ? 1 : 0, transition: "opacity 0.5s ease-in-out 0.4s" }}
      onClick={() => {
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        video.currentTime = VIDEO_INTRO_END;
        setIntroVisible(false);
        setTimeout(() => {
          setIntroPlaying(false);
          setReady(true);
          document.body.setAttribute("data-ready", "true");
        }, 900);
      }}
    >
      Skip Intro
      <svg
        width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2"
        className="group-hover:translate-x-0.5 transition-transform duration-200"
      >
        <path d="M5 4l10 8-10 8V4zM19 4v16" />
      </svg>
    </button>
  </div>
)}


      <div id="home" className="absolute top-0" />

      {/* ── Scroll Video Section ───────────────────────────────── */}
      <div className="relative" style={{ height: `${TOTAL_FRAMES * VH_PER_FRAME}vh` }}>
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">

          <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" muted playsInline preload="auto">
            <source src="/video/sequence_fast.mp4" type="video/mp4" />
          </video>

          {/* DEBUG — remove after tuning */}
          {ready && (
            <div className="absolute top-4 left-4 z-50 bg-black/80 text-white text-xs font-mono px-3 py-2 rounded-lg pointer-events-none">
              {/* <DebugOverlay videoRef={videoRef} /> */}
            </div>
          )}

          {/* ── Content Overlay ─────────────────────────────────── */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-8 pointer-events-none"
            style={{ opacity: contentOpacity, transition: "opacity 0.1s linear" }}
          >
            <div className="absolute inset-0 bg-black/35 backdrop-blur-[0.5px]" />

            {currentSection && (
              <div className="relative z-10 flex flex-col items-center pointer-events-auto w-full max-w-5xl px-6">

                {/* ── QUOTE ── */}
                {currentSection.type === "quote" && (
                  <div className="flex flex-col items-center text-center">
                    <div className="w-8 h-px bg-white/20 mb-6" />
                    {(currentSection.subtitle as string[]).map((line, i) => (
                      <p key={i}
                        className="text-white text-2xl md:text-4xl font-light italic tracking-wide leading-relaxed mb-2"
                        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                        {line}
                      </p>
                    ))}
                    <div className="w-8 h-px bg-white/20 mt-6" />
                  </div>
                )}

                {/* ── HERO ── */}
                {currentSection.type === "hero" && (
                  <div className="flex flex-col items-center text-center">
                    {currentSection.label && (
                      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-3">{currentSection.label}</p>
                    )}
                    <h2 className="text-5xl md:text-7xl font-bold mb-5 tracking-tight"
                      style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                      {currentSection.title}
                    </h2>
                    <p className="text-lg md:text-2xl text-zinc-300 max-w-2xl"
                      style={{ textShadow: "0 1px 20px rgba(0,0,0,0.9)" }}>
                      {currentSection.subtitle as string}
                    </p>
                    <div className="w-12 h-px bg-white/30 mt-8 mb-8" />
                    {currentSection.id === "home" && (
                      <div className="flex gap-6 text-sm tracking-widest uppercase">
                        <a href="https://github.com/GautamMahli08" target="_blank"
                          className="text-zinc-400 hover:text-white transition-colors">GitHub</a>
                        <a href="https://linkedin.com/in/gautam-mahli-b33108200" target="_blank"
                          className="text-zinc-400 hover:text-white transition-colors">LinkedIn</a>
                        <a href="https://leetcode.com/u/Gautam_Mahli08" target="_blank"
                          className="text-zinc-400 hover:text-white transition-colors">LeetCode</a>
                      </div>
                    )}
                  </div>
                )}

                {/* ── RESUME ── */}
                {currentSection.type === "resume" && (
                  <div className="flex flex-col items-center text-center max-w-xl">
                    <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-3">{currentSection.label}</p>
                    <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
                      style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                      Resume
                    </h2>
                    <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                      Get my full resume : projects, experience, tech stack and more.
                    </p>

                    {/* Download button */}
                    <a
                      href="https://github.com/GautamMahli08/Resume/blob/main/AWS%20MahLee.pdf"
                      download
                      className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-sm font-semibold tracking-widest hover:bg-zinc-200 hover:scale-105 transition-all duration-300 mb-5"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                      Get MY Resume
                    </a>

                    {/* View online */}
                    <a
                      href="/resume/Gautam_Mahli_Resume.pdf"
                      target="_blank"
                      className="text-zinc-500 text-xs tracking-widest uppercase hover:text-white transition-colors duration-200 group flex flex-col items-center gap-1 mb-10"
                    >
                      View Online
                      <span className="block w-0 group-hover:w-full h-px bg-white transition-all duration-300" />
                    </a>

                    {/* Quick stat pills */}
                    <div className="grid grid-cols-3 gap-4 w-full">
                      {[
                        { value: "2+",  unit: "Companies"  },
                        { value: "5+", unit: "Projects"   },
                        { value: "10+", unit: "Tools"      },
                      ].map((s) => (
                        <div key={s.unit}
                          className="border border-white/10 rounded-xl p-4 bg-black/40 backdrop-blur-sm text-center hover:border-white/20 transition-all duration-300">
                          <p className="text-white text-2xl font-bold">{s.value}</p>
                          <p className="text-zinc-500 text-[10px] uppercase tracking-widest mt-1">{s.unit}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── EXPERIENCE ── */}
                {currentSection.type === "experience" && (
                  <div className="w-full">
                    <div className="flex flex-col items-center mb-6">
                      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-2">{currentSection.label}</p>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tight"
                        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                        {currentSection.title}
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                      {currentSection.jobs?.map((job, i) => (
                        <div key={i}
                          className="border border-white/10 rounded-2xl p-5 bg-black/80 backdrop-blur-md hover:border-white/25 transition-all duration-300">
                          <div className="flex items-start justify-between mb-3 gap-2">
                            <div>
                              <h3 className="text-white font-bold text-base leading-tight">{job.company}</h3>
                              <p className="text-zinc-500 text-xs tracking-widest uppercase mt-0.5">{job.location}</p>
                            </div>
                            <span className="text-zinc-600 text-xs whitespace-nowrap border border-white/10 px-2 py-1 rounded-full">
                              {job.period}
                            </span>
                          </div>
                          <p className="text-zinc-300 text-sm font-medium mb-3">{job.role}</p>
                          <ul className="space-y-1.5 mb-4">
                            {job.points.map((pt, j) => (
                              <li key={j} className="flex items-start gap-2 text-zinc-400 text-sm">
                                <span className="text-white/30 mt-1 shrink-0">▸</span>{pt}
                              </li>
                            ))}
                          </ul>
                          <p className="text-[10px] text-zinc-600 uppercase tracking-widest border-t border-white/5 pt-3">
                            {job.tech}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── PROJECTS ── */}
                {currentSection.type === "projects" && (
  <div className="w-full">
    
    {/* HEADER */}
    <div className="flex flex-col items-center mb-10">
      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-2">
        {currentSection.label}
      </p>

      <h2
        className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}
      >
        Projects
      </h2>

      <p className="text-zinc-500 text-sm tracking-wide text-center max-w-md">
        From IoT platforms to AI tools — built to solve real problems.
      </p>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
      
      {PROJECTS.slice(0, 6).map((project) => (
        
        <a
          key={project.title}
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative h-full border border-white/10 rounded-xl p-5 bg-black/80 backdrop-blur-md 
          hover:border-white/30 transition-all duration-300 group overflow-hidden 
          flex flex-col justify-between hover:scale-[1.02]"
        >

          {/* HOVER GLOW */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 70%)",
            }}
          />

          {/* CONTENT */}
          <div className="flex flex-col h-full justify-between">
            
            <div>
              <div className="flex justify-between items-start mb-3 gap-2">
                
                <h3 className="text-base font-semibold text-zinc-200 group-hover:text-white transition-colors leading-snug">
                  {project.title}
                </h3>

                <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-zinc-500 whitespace-nowrap">
                  {project.tag}
                </span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.desc}
              </p>
            </div>

            {/* FOOTER */}
            <p className="text-xs text-zinc-300 uppercase tracking-wide border-t border-white/10 pt-3 font-medium">
  {project.tech}
</p>
          </div>
        </a>
      ))}
    </div>
  </div>
)}

                {/* ── SKILLS ── */}
                {currentSection.type === "skills" && (
                  <div className="w-full">
                    <div className="flex flex-col items-center mb-6">
                      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-2">{currentSection.label}</p>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tight"
                        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                        Technical Skills
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                      {SKILLS.map((group) => (
                        <div key={group.category}
                          className="border border-white/10 rounded-xl p-4 bg-black/80 backdrop-blur-md hover:border-white/20 transition-all duration-300 group">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-white transition-colors" />
                            <h3 className="text-[10px] uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                              {group.category}
                            </h3>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <span key={item}
                                className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── STATS ── */}
                {currentSection.type === "stats" && (
                  <div className="w-full max-w-3xl">
                    <div className="flex flex-col items-center mb-8">
                      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-2">{currentSection.label}</p>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tight"
                        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                        By The Numbers
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {[
                        { value: "15→2", unit: "Min runtime cut",  desc: "Django refactor at Roam"      },
                        { value: "40%",  unit: "Faster DB queries", desc: "MongoDB index optimization"   },
                        { value: "7",    unit: "User roles built",  desc: "RBAC in T.I.E.S platform"    },
                        { value: "10+",  unit: "Projects shipped",  desc: "From IoT to AI/ML"           },
                      ].map((s) => (
                        <div key={s.unit}
                          className="border border-white/10 rounded-2xl p-5 bg-black/80 backdrop-blur-md hover:border-white/25 transition-all duration-300 text-center group">
                          <p className="text-white text-3xl font-bold mb-1 group-hover:scale-110 transition-transform duration-300">
                            {s.value}
                          </p>
                          <p className="text-zinc-300 text-xs font-medium uppercase tracking-widest mb-2">{s.unit}</p>
                          <p className="text-zinc-600 text-[10px] leading-relaxed">{s.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border border-white/10 rounded-2xl p-5 bg-black/80 backdrop-blur-md">
                      <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-3">Core Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {["Python", "Go", "FastAPI", "React", "Next.js", "MongoDB", "AWS", "Docker", "IoT", "RAG", "JWT", "REST"].map((t) => (
                          <span key={t}
                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-200 cursor-default">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── ABOUT ── */}
                {currentSection.type === "about" && (
                  <div className="flex flex-col items-center text-center max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-3">{currentSection.label}</p>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
                      style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                      About Me
                    </h2>
                    <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-6">
                      I’m a Full-Stack Developer and IoT Engineer from BIT Mesra, Ranchi, specializing in building production-ready systems. From real-time fleet monitoring dashboards to AI-powered RAG applications, I focus on scalable, high-performance solutions that solve real-world problems.
                    </p>
                    <div className="grid grid-cols-3 gap-4 w-full mt-2">
                      {[
                        { label: "Backend",  value: "FastAPI · Go · Nodejs" },
                        { label: "Frontend", value: "React · Next.js"     },
                        { label: "Cloud",    value: "AWS · Docker"        },
                      ].map((item) => (
                        <div key={item.label}
                          className="border border-white/10 rounded-xl p-3 bg-black/40 backdrop-blur-sm text-center">
                          <p className="text-white text-xs font-semibold mb-1">{item.label}</p>
                          <p className="text-zinc-500 text-[10px]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="w-12 h-px bg-white/20 mt-8 mb-6" />
                    <div className="flex gap-6 text-xs tracking-widest uppercase">
                      <a href="https://github.com/GautamMahli08" target="_blank"
                        className="text-zinc-500 hover:text-white transition-colors">GitHub</a>
                      <a href="https://linkedin.com/in/gautam-mahli-b33108200" target="_blank"
                        className="text-zinc-500 hover:text-white transition-colors">LinkedIn</a>
                      <a href="https://leetcode.com/u/Gautam_Mahli08" target="_blank"
                        className="text-zinc-500 hover:text-white transition-colors">LeetCode</a>
                    </div>
                  </div>
                )}

                {/* ── EDUCATION ── */}
                {currentSection.type === "education" && (
                  <div className="w-full max-w-2xl">
                    <div className="flex flex-col items-center mb-6">
                      <p className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-2">{currentSection.label}</p>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tight"
                        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.9)" }}>
                        Education
                      </h2>
                    </div>
                    <div className="border border-white/10 rounded-2xl p-6 bg-black/80 backdrop-blur-md hover:border-white/20 transition-all duration-300">
                      <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                        <div>
                          <h3 className="text-white font-bold text-base">BE — Computer Science & Engineering</h3>
                          <p className="text-zinc-400 text-sm mt-1">Birla Institute of Technology, Mesra</p>
                          <p className="text-zinc-600 text-xs mt-0.5">Ranchi, Jharkhand</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-zinc-500">2021 – 2025</span>
                          <span className="text-xs text-zinc-600">CGPA: 6.57</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP"].map((s) => (
                          <span key={s}
                            className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-zinc-500">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* Scroll hint */}
            {contentOpacity > 0.5 && (
              <div className="absolute bottom-10 flex flex-col items-center gap-2 text-zinc-400 text-xs tracking-widest animate-bounce pointer-events-none">
                <span>SCROLL</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </div>
            )}
          </div>

          {/* ── Progress Dots ───────────────────────────────────── */}
          {ready && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
              {SECTIONS.map((s, i) => (
                <div key={i} title={s.title}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeSection === i ? "bg-white scale-150" : "bg-zinc-700"
                  }`}
                  onClick={() => {
                    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
                    window.scrollTo({ top: (s.startFrame / TOTAL_FRAMES) * totalHeight, behavior: "smooth" });
                  }}
                />
              ))}
            </div>
          )}

        </div>
      </div>

      {/* ══════════════════════════════════════
          EXPERIENCE (static)
      ══════════════════════════════════════ */}
      <section id="experience" className="bg-zinc-950 text-white px-8 py-28 flex flex-col items-center">
        <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-3">Work History</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center tracking-tight">Experience</h2>
        <p className="text-zinc-500 text-sm mb-16 text-center max-w-xl">
          Built production systems, cut runtimes, shipped to real stakeholders.
        </p>
        <div className="max-w-4xl w-full flex flex-col gap-0">

          {/* ANPTCO */}
          <div className="relative pl-10 pb-14 border-l border-white/10 hover:border-white/30 transition-colors duration-300 group">
            <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-white group-hover:scale-125 transition-transform duration-300" />
            <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
              <div>
                <h3 className="text-xl font-semibold text-white">Full Stack Developer</h3>
                <p className="text-zinc-400 text-sm mt-0.5">ANPTCO · <span className="text-zinc-500">Remote (Oman)</span></p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-zinc-500 whitespace-nowrap">Aug 2025 – Present</span>
            </div>
            <ul className="mt-4 space-y-2">
              {[
                "Built IoT Fuel Truck Monitoring platform with compartment-wise tracking & GPS telemetry",
                "Delivered live demo to Oman stakeholders — real-time fleet dashboards & alert monitoring",
                "Designed production-extensible system with multi-sensor readiness & RBAC dashboards",
                "Implemented tamper detection events and audit-friendly event logs",
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-white/30 mt-1 shrink-0">▸</span>{pt}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-5">
              {["FastAPI", "Go", "MongoDB", "React", "IoT", "RESTful API"].map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-zinc-400">{t}</span>
              ))}
            </div>
          </div>

          {/* Roam Mobility */}
          <div className="relative pl-10 pb-4 border-l border-white/10 hover:border-white/30 transition-colors duration-300 group">
            <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-600 group-hover:bg-white group-hover:scale-125 transition-all duration-300" />
            <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
              <div>
                <h3 className="text-xl font-semibold text-white">Software Development Engineer Intern</h3>
                <p className="text-zinc-400 text-sm mt-0.5">Roam Mobility Pvt Ltd · <span className="text-zinc-500">Remote (Bangalore)</span></p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-zinc-500 whitespace-nowrap">Jun 2025 – Jul 2025</span>
            </div>
            <ul className="mt-4 space-y-2">
              {[
                <span key="a">Refactored Django backend — cut runtime from <span className="text-white font-semibold">15 min → 1–2 min</span></span>,
                "Built AWS Lambda automation pipelines with IAM-scoped roles and event triggers",
                "Migrated backend to Go with goroutines for high-volume concurrent API processing",
                "Eliminated incomplete runs via validation checks and safer execution paths",
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-white/30 mt-1 shrink-0">▸</span>{pt}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-5">
              {["Python", "MongoDB", "AWS", "Go", "Django"].map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-zinc-400">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROJECTS (static)
      ══════════════════════════════════════ */}
      <section id="projects" className="bg-black text-white px-8 py-28 flex flex-col items-center">
        <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-3">My Work</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center tracking-tight">Projects</h2>
        <p className="text-zinc-500 text-sm mb-16 text-center max-w-xl">
          From IoT platforms to AI tools — built to solve real problems.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl w-full">
          {PROJECTS.map((project) => (
            <div key={project.title}
              className="relative border border-white/10 rounded-2xl p-6 hover:border-white/25 transition-all duration-300 bg-white/[0.02] hover:bg-white/[0.05] flex flex-col justify-between group overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at top left, rgba(255,255,255,0.04), transparent 70%)" }} />
              <div>
                <div className="flex justify-between items-start mb-3 gap-2">
                  <h3 className="text-base font-semibold text-zinc-200 group-hover:text-white transition-colors leading-snug">{project.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-zinc-600 whitespace-nowrap shrink-0">{project.tag}</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed mb-4">{project.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                <p className="text-[10px] text-zinc-700 uppercase tracking-widest">{project.tech}</p>
                {project.link && (
                  <a href={project.link} target="_blank"
                    className="text-xs text-zinc-500 hover:text-white transition-colors ml-2 whitespace-nowrap">View →</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SKILLS (static)
      ══════════════════════════════════════ */}
      <section id="skills" className="bg-zinc-950 text-white px-8 py-28 flex flex-col items-center">
        <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-3">What I Know</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center tracking-tight">Skills</h2>
        <p className="text-zinc-500 text-sm mb-16 text-center max-w-xl">
          Full-stack across backend, frontend, cloud, and IoT systems.
        </p>
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((group) => (
            <div key={group.category}
              className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 group">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white transition-colors duration-300" />
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-300">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          EDUCATION (static)
      ══════════════════════════════════════ */}
      <section id="education" className="bg-black text-white px-8 py-28 flex flex-col items-center">
        <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-3">Academic Background</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center tracking-tight">Education</h2>
        <p className="text-zinc-500 text-sm mb-16 text-center max-w-xl">
          Computer Science foundation from one of India's premier institutes.
        </p>
        <div className="max-w-4xl w-full">
          <div className="border border-white/10 rounded-2xl p-8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white">BE — Computer Science & Engineering</h3>
                <p className="text-zinc-400 text-sm mt-1">Birla Institute of Technology, Mesra · <span className="text-zinc-500">Ranchi, Jharkhand</span></p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-zinc-500">2021 – 2025</span>
                <span className="text-xs text-zinc-600">CGPA: 6.57</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
              {["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP"].map((s) => (
                <span key={s} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-zinc-500">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <section id="contact" className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)" }} />

        <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-3">Get In Touch</p>
        <h2 className="text-5xl md:text-7xl font-bold mb-5 text-center tracking-tight">Let's Talk</h2>
        <p className="text-zinc-500 text-base md:text-lg mb-12 text-center max-w-md leading-relaxed">
          Open to freelance projects, full-time roles,<br className="hidden md:block" /> and interesting collaborations.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-14">
          <a href="mailto:mahligautam83@gmail.com"
            className="px-8 py-4 bg-white text-black rounded-full text-sm font-semibold tracking-widest hover:bg-zinc-100 hover:scale-105 transition-all duration-300">
            mahligautam83@gmail.com
          </a>
          <a href="tel:+919031474036"
            className="px-8 py-4 border border-white/20 rounded-full text-sm tracking-widest hover:bg-white hover:text-black hover:scale-105 transition-all duration-300">
            +91 9031474036
          </a>
        </div>

        <div className="w-16 h-px bg-white/10 mb-10" />

        <div className="flex gap-8 text-zinc-600 text-xs tracking-[0.4em] uppercase">
          {[
            { label: "GitHub",   href: "https://github.com/GautamMahli08" },
            { label: "LinkedIn", href: "https://linkedin.com/in/gautam-mahli-b33108200" },
            { label: "LeetCode", href: "https://leetcode.com/u/Gautam_Mahli08" },
          ].map((link) => (
            <a key={link.label} href={link.href} target="_blank"
              className="hover:text-white transition-colors duration-200 group flex flex-col items-center gap-1">
              {link.label}
              <span className="block w-0 group-hover:w-full h-px bg-white transition-all duration-300" />
            </a>
          ))}
        </div>

        <p className="absolute bottom-6 text-zinc-700 text-xs tracking-widest">© 2026 Gautam Kumar Mahli</p>
      </section>
    </>
  );
}
