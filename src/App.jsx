/* eslint-disable react/no-unescaped-entities */
import React, { useMemo, useState, Suspense, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere, MeshDistortMaterial } from "@react-three/drei";
import "./index.css";

/* ------------------------------- Content -------------------------------- */
const PROFILE = {
  name: "Tanishk Raghav",
  roles: ["Data Scientist", 1500, "AI/ML Enthusiast", 1500, "Python Developer", 1500, "Data Analyst", 1500],
  email: "tanishkraghav2004@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanishk-raghav-407bb61ab/",
  github: "https://github.com/tanishkraghav",
  resume: "file:///C:/Users/hp/my-portfolio/public/TANISHK_RESUME.pdf"
};

const PROJECTS = [
  {
    title: "HR Analytics – Employee Attrition",
    desc:
      "ML pipeline to predict attrition with thorough EDA, feature engineering, classification models, SHAP explanations and Power BI dashboards for decision-makers.",
    stack: ["Python", "Pandas", "Scikit-learn", "SHAP", "Power BI"],
    details: [
      "Cleaned & validated HR data, engineered tenure/engagement features.",
      "Compared Logistic Regression, Random Forest, XGBoost; tuned with GridSearch.",
      "Built SHAP-based explainability to surface top risk drivers.",
      "Delivered Power BI dashboard with alerting views."
    ],
    links: { code: "#", demo: "#" }
  },
  {
    title: "Taxi Trip Performance Analysis",
    desc:
      "Benchmarked serial vs parallel Random Forest training (~2GB dataset), profiling I/O, CPU utilization and memory to quantify speed vs accuracy trade-offs.",
    stack: ["Python", "Pandas", "Random Forest", "Multiprocessing"],
    details: [
      "Chunked data ingestion, memory-safe preprocessing.",
      "Parallel training with multiprocessing; timing & metrics logger.",
      "Clear write-up on when parallelism wins & where it stalls."
    ],
    links: { code: "#", demo: "#" }
  },
  {
    title: "Netflix Data Insights",
    desc:
      "Data cleaning + visuals for genre/time trends and regional patterns across Movies & TV Shows. Delivered shareable visuals and story-driven insights.",
    stack: ["Python", "Pandas", "Matplotlib", "Power BI"],
    details: [
      "De-duplicated titles; standardized country/genre fields.",
      "Time-series trend analysis by type/region.",
      "Power BI pages for exec and analyst views."
    ],
    links: { code: "#", demo: "#" }
  },
  {
    title: "Jarvis 2.0 – Voice Assistant",
    desc:
      "Desktop assistant with GPT integration + custom commands for notes, search, media, reminders and mini-automations.",
    stack: ["Python", "SpeechRecognition", "NLP"],
    details: [
      "Wake-word detection and intent routing.",
      "Extensible command registry; shell/task integrations.",
      "Local TTS and safety filters."
    ],
    links: { code: "#", demo: "#" }
  },
  {
    title: "Customer Personality Analysis",
    desc:
      "Segmentation & targeting project with clustering and persona write-ups for actionable marketing.",
    stack: ["Python", "Pandas", "Scikit-learn"],
    details: [
      "Scaled numerical features; encoded categoricals.",
      "KMeans/DBSCAN trials; silhouette scoring.",
      "Persona summaries and campaign ideas."
    ],
    links: { code: "#", demo: "#" }
  }
];

const EXPERIENCE = [
  {
    org: "Future Intern",
    role: "Data Analytics Intern",
    period: "2024",
    bullets: [
      "Built analytics dashboards and data cleaning pipelines.",
      "Presented insights and recommendations to stakeholders.",
    ],
  },
  {
    org: "NullClass",
    role: "Data Analytics Intern",
    period: "2024",
    bullets: [
      "Exploratory data analysis, KPI definitions and visualizations.",
      "Automated repeatable reporting scripts."
    ],
  },
  {
    org: "C-DAC",
    role: "HPC Intern",
    period: "2024-2025",
    bullets: [
      "Hands-on with HPC cluster workflows and SLURM scheduling.",
      "Benchmarked workloads; tuned resource allocation."
    ],
  },
  {
    org: "Airtel",
    role: "Intern",
    period: "2025",
    bullets: [
      "Supported internal analytics and documentation.",
      "Collaborated to streamline processes."
    ],
  },
];

const CERTS = [
  { name: "Data Analytics & Visualization Job Simulation", org: "Forage", year: "2025" },
  { name: "SQL Bootcamp", org: "LetsUpgrade", year: "—" },
  { name: "Google Data Analytics (Ongoing)", org: "Coursera / Google", year: "—" },
];

/* ------------------------------ 3D Elements ------------------------------- */
function HeroSphere() {
  return (
    <>
      <Stars radius={80} depth={40} count={2500} factor={4} fade />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <Sphere args={[1.8, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          distort={0.35}
          speed={1.2}
          color="#60A5FA"  /* tailwind indigo-400-ish */
          metalness={0.1}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </Sphere>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
    </>
  );
}

/* --------------------------------- UI ------------------------------------ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#certs", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gray-950/60 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        <a href="#" className="font-semibold tracking-wide">{PROFILE.name}</a>
        <div className="hidden md:flex gap-6 text-sm">
          {links.map(l => <a key={l.href} href={l.href} className="hover:text-indigo-300">{l.label}</a>)}
        </div>
        <button className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          <svg width="24" height="24" fill="currentColor"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="py-2 border-b border-white/10" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function SectionHeader({ kicker, title, center }) {
  return (
    <div className={`${center ? "text-center" : ""} mb-10`}>
      {kicker && <p className="uppercase tracking-widest text-xs text-indigo-300/80">{kicker}</p>}
      <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-sky-400 to-purple-400">
        {title}
      </h2>
    </div>
  );
}

function Badge({ children }) {
  return <span className="px-2 py-1 text-xs rounded-full bg-white/10 border border-white/10">{children}</span>;
}

function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30"
      aria-label="Scroll to top"
      title="Back to top"
    >
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4l-7 7h4v9h6v-9h4z"/></svg>
    </button>
  );
}

/* ------------------------------ Project Modal ---------------------------- */
function Modal({ open, onClose, project }) {
  if (!open || !project) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="max-w-xl w-full bg-gray-900/95 border border-white/10 rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <button onClick={onClose} aria-label="Close">
            <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <p className="text-gray-300 mt-2">{project.desc}</p>
        <div className="flex flex-wrap gap-2 mt-3">{project.stack.map(s => <Badge key={s}>{s}</Badge>)}</div>
        <ul className="list-disc ml-5 mt-4 text-sm text-gray-300 space-y-1">
          {project.details?.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
        <div className="mt-5 flex gap-3">
          <a href={project.links?.code} target="_blank" rel="noreferrer" className="text-sm inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10">Code</a>
          <a href={project.links?.demo} target="_blank" rel="noreferrer" className="text-sm inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500">Demo</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- App ---------------------------------- */
export default function App() {
  const [modalProject, setModalProject] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="bg-gray-950 text-gray-100 antialiased">
      <Navbar />
      {/* HERO */}
      <header id="hero" className="relative min-h-[95vh] pt-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black" />
        <div className="absolute inset-0 -z-10 opacity-60">
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <Suspense fallback={null}>
              <HeroSphere />
            </Suspense>
          </Canvas>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Hi, I'm{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">
                {PROFILE.name}
              </span>
            </h1>
            <div className="mt-4 text-xl md:text-2xl text-indigo-200">
              <TypeAnimation sequence={PROFILE.roles} speed={45} repeat={Infinity} />
            </div>
            <p className="mt-6 text-gray-300 max-w-xl mx-auto lg:mx-0">
              I build data-driven products & dashboards, train ML models, and craft clean UIs. Curious, pragmatic, and obsessed with quality.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-indigo-600 hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/25">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 12h18M12 3l9 9-9 9"/></svg>
                View Projects
              </a>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16v16H4z"/><path d="M22 6L12 13 2 6"/></svg>
                Email
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h4v16H4zM9 9h4v11H9zM14 9h4v11h-4z"/></svg>
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12,.5a12,12,0,0,0-3.79,23.4c.6.11.82-.26.82-.58s0-1,0-2c-3.34.73-4-1.61-4-1.61A3.13,3.13,0,0,0,3.64,18c-1.09-.75.08-.74.08-.74a2.46,2.46,0,0,1,1.79,1.2A2.5,2.5,0,0,0,9,19.5a2.49,2.49,0,0,1,.75-1.56c-2.66-.3-5.46-1.33-5.46-5.91A4.63,4.63,0,0,1,5,8.33a4.3,4.3,0,0,1,.12-3.17S6.64,4.94,9,6.59a12.09,12.09,0,0,1,6,0c2.33-1.65,3.84-1.43,3.84-1.43a4.3,4.3,0,0,1,.12,3.17,4.63,4.63,0,0,1,1.24,3.58c0,4.59-2.8,5.6-5.47,5.9A2.79,2.79,0,0,1,15,19.5c0,1.27,0,2.29,0,2.6s.22.69.82.57A12,12,0,0,0,12,.5Z"/></svg>
                GitHub
              </a>
              <motion.a
  href="/TANISHK_RESUME.pdf"
  download
  whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(59,130,246,0.8)" }}
  whileTap={{ scale: 0.95 }}
  className="px-6 py-3 mt-6 inline-block rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg transition duration-300"
>
  📄 Download Resume
</motion.a>
            </div>
          </motion.div>

          {/* Quick stats */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="grid sm:grid-cols-2 gap-4">
            {[
              { k: "Specialties", v: "AI/ML, Analytics, Python" },
              { k: "Dashboards", v: "Power BI, custom React" },
              { k: "Data", v: "~2GB+ datasets wrangled" },
              { k: "Ops", v: "HPC + SLURM exposure" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl p-5 bg-white/5 border border-white/10 backdrop-blur">
                <p className="text-sm text-gray-300">{s.k}</p>
                <p className="text-xl font-semibold mt-1">{s.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader kicker="About" title="Who I Am" center />
        <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center text-gray-300">
          I’m a computer science student and Python developer with hands-on experience in Data Analytics, Visualization, and AI/ML. 
          I’ve interned at C-DAC (HPC), Airtel, NullClass, and Future Intern — delivering dashboards, analytics, and ML projects. 
          I love squeezing insights from messy data and turning them into polished products.
        </motion.p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-white/5 border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader kicker="Work" title="Selected Projects" center />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROJECTS.map((p) => (
              <Tilt key={p.title} tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable glareMaxOpacity={0.2} className="w-full">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  onClick={() => { setModalProject(p); setOpenModal(true); }}
                  className="h-full cursor-pointer rounded-2xl p-6 bg-gray-900/70 border border-white/10 backdrop-blur hover:border-indigo-400/40 transition"
                >
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-300 line-clamp-3">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s => <Badge key={s}>{s}</Badge>)}</div>
                  <div className="mt-5 text-xs text-indigo-300 opacity-80">Click to view details</div>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader kicker="Capabilities" title="Skills Snapshot" center />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { name: "Python", lvl: 90 },
            { name: "AI/ML", lvl: 80 },
            { name: "Data Analysis", lvl: 85 },
            { name: "Power BI", lvl: 80 },
            { name: "SQL", lvl: 75 },
            { name: "React / Tailwind", lvl: 70 },
          ].map((s) => (
            <div key={s.name}>
              <div className="flex justify-between text-sm mb-2">
                <span>{s.name}</span>
                <span className="text-indigo-300">{s.lvl}%</span>
              </div>
              <div className="h-2 rounded bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.lvl}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE (custom timeline) */}
      <section id="experience" className="bg-white/5 border-y border-white/10 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader kicker="Journey" title="Internships & Experience" center />
          <div className="relative pl-6 md:pl-10">
            {/* vertical line */}
            <div className="absolute left-2 md:left-4 top-0 bottom-0 w-[2px] bg-white/10" />
            <div className="space-y-8">
              {EXPERIENCE.map((e, idx) => (
                <motion.div
                  key={e.org + idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  {/* dot */}
                  <div className="absolute -left-1 md:-left-[6px] top-1.5 h-3 w-3 rounded-full bg-indigo-500 border-2 border-gray-900" />
                  <div className="rounded-2xl p-5 bg-gray-900/80 border border-white/10 backdrop-blur">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold">{e.role} · <span className="text-indigo-300">{e.org}</span></h3>
                      <span className="text-xs bg-white/10 px-2 py-1 rounded-full border border-white/10">{e.period}</span>
                    </div>
                    <ul className="mt-3 list-disc ml-5 text-sm text-gray-300 space-y-1">
                      {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certs" className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader kicker="Proof" title="Certifications" center />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CERTS.map((c) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur"
            >
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-sm text-indigo-300 mt-1">{c.org}</p>
              {c.year !== "—" && <p className="text-xs text-gray-400 mt-2">Year: {c.year}</p>}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white/5 border-y border-white/10 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionHeader kicker="Say hello" title="Let's Work Together" center />
          <p className="text-gray-300 max-w-2xl mx-auto">
            Have a role, project, or idea? I’d love to hear from you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-indigo-600 hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/25">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16v16H4z"/><path d="M22 6L12 13 2 6"/></svg>
              {PROFILE.email}
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h4v16H4zM9 9h4v11H9zM14 9h4v11h-4z"/></svg>
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12,.5a12,12,0,0,0-3.79,23.4c.6.11.82-.26.82-.58s0-1,0-2c-3.34.73-4-1.61-4-1.61A3.13,3.13,0,0,0,3.64,18c-1.09-.75.08-.74.08-.74a2.46,2.46,0,0,1,1.79,1.2A2.5,2.5,0,0,0,9,19.5a2.49,2.49,0,0,1,.75-1.56c-2.66-.3-5.46-1.33-5.46-5.91A4.63,4.63,0,0,1,5,8.33a4.3,4.3,0,0,1,.12-3.17S6.64,4.94,9,6.59a12.09,12.09,0,0,1,6,0c2.33-1.65,3.84-1.43,3.84-1.43a4.3,4.3,0,0,1,.12,3.17,4.63,4.63,0,0,1,1.24,3.58c0,4.59-2.8,5.6-5.47,5.9A2.79,2.79,0,0,1,15,19.5c0,1.27,0,2.29,0,2.6s.22.69.82.57A12,12,0,0,0,12,.5Z"/></svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="text-center text-sm text-gray-400 py-8">
        © {year} {PROFILE.name}. Built with React, Tailwind, Framer Motion & Three.js.
      </footer>

      <Modal open={openModal} onClose={() => setOpenModal(false)} project={modalProject} />
      <ScrollToTop />
    </div>
  );
}
