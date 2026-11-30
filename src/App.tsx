import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Layers3, BrainCircuit, Database, Cloud, Terminal,
  MapPin, ExternalLink, BriefcaseBusiness, GraduationCap, Sparkles
} from "lucide-react";

const skills = [
  { title: "Frontend", icon: Code2, items: ["React", "TypeScript", "JavaScript", "Redux Toolkit", "RTK Query", "HTML", "CSS / SCSS", "Tailwind CSS"] },
  { title: "Backend", icon: Layers3, items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "Authentication & RBAC"] },
  { title: "Data & Search", icon: Database, items: ["MongoDB", "PostgreSQL", "OpenSearch", "SQL"] },
  { title: "Cloud & Tools", icon: Cloud, items: ["AWS", "Docker", "Linux", "Git & GitHub", "Postman", "Swagger / OpenAPI"] },
  { title: "AI & Emerging Tech", icon: BrainCircuit, items: ["AI API Integration", "Generative AI", "RAG concepts", "Agentic AI concepts", "Prompt Engineering"] }
];

const experience = [
  {
    company: "AiFa Labs Pvt. Ltd.",
    role: "Software Engineer",
    period: "Mar 2025 — Present",
    location: "Hyderabad, India",
    intro: "Contributing to VELIS, an enterprise AIOps and IT infrastructure automation platform. Working across a modular frontend and service-oriented backend ecosystem.",
    projects: [
      {
        name: "VELIS — Enterprise AIOps Platform",
        description: "A modular platform for IT operations governance, infrastructure automation, agent lifecycle management and operational visibility.",
        contributions: [
          "Worked on the React-based platform experience using React, TypeScript, Redux Toolkit and RTK Query.",
          "Contributed to a micro-frontend architecture built with Webpack 5 Module Federation, integrating independently developed platform modules.",
          "Worked with platform capabilities spanning OpsEdge (agent management), OpsGuard (privileged access management), OpsFlow (workflow orchestration) and OpsScan / Insights (automation reporting).",
          "Implemented and refined dashboard data flows, API integration, caching and loading, error and empty states.",
          "Worked with backend services and APIs across Node.js / Express and Python / FastAPI environments.",
          "Investigated integration issues involving authentication, module configuration and remote micro-frontend behavior."
        ],
        stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Webpack 5", "Module Federation", "FastAPI", "Node.js"]
      },
      {
        name: "VELIS AI Chatbot",
        description: "An AI assistant experience associated with the VELIS platform, aimed at helping users interact with platform and operational knowledge.",
        contributions: [
          "Worked in the context of the VELIS AI chatbot initiative and its integration with the wider platform.",
          "Explored retrieval-augmented generation (RAG), vector search and agentic AI concepts relevant to enterprise assistants.",
          "Focused on understanding how platform services, data sources and AI capabilities fit together."
        ],
        stack: ["Generative AI", "RAG", "AI API Integration", "Enterprise Platform"]
      },
      {
        name: "Enterprise Automation Use Cases",
        description: "Platform workflows and demonstrations for common IT operations scenarios.",
        contributions: [
          "Worked around automation scenarios such as SAP health checks, user creation across server fleets and proactive CPU threshold monitoring.",
          "Explored operational workflows for ServiceNow ticket creation, SSL lifecycle management, patching and database health checks.",
          "Built understanding of agent-based execution across Windows and Linux environments."
        ],
        stack: ["IT Automation", "Workflow Orchestration", "Linux", "Windows", "REST APIs"]
      }
    ]
  },
  {
    company: "Growth Nursery",
    role: "Full Stack Developer",
    period: "Jun 2024 — Mar 2025",
    location: "Remote",
    intro: "Worked on Ryvive, a wellness and fitness platform that connects clients with trainers and enables session bookings.",
    projects: [
      {
        name: "Ryvive — Wellness & Fitness Platform",
        description: "A wellness platform where clients can discover trainers and book training sessions.",
        contributions: [
          "Contributed as a full-stack developer to the product's web application.",
          "Worked on application features across the frontend and backend.",
          "Gained product development experience in a service-booking workflow, including the client and trainer sides of the experience."
        ],
        stack: ["Full Stack Development", "JavaScript", "React", "Node.js", "REST APIs"]
      }
    ]
  }
];

const personalProjects = [
  {
    name: "Chapp",
    type: "Personal project",
    description: "A personal software project built as part of my independent product development work.",
    stack: ["JavaScript", "Web Development"],
    href: "https://github.com/rahuldoty/Chapp",
    repo: "github.com/rahuldoty/Chapp",
    mark: "CH"
  },
  {
    name: "Senoopsy Blogpost",
    type: "Personal project",
    description: "A blog-focused web project developed independently to explore and build practical web application features.",
    stack: ["JavaScript", "Web Development"],
    href: "https://github.com/senoopsy/blogpost",
    repo: "github.com/senoopsy/blogpost",
    mark: "SB"
  }
];

const navItems = ["About", "Skills", "Experience", "Projects", "Contact"];

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label"><span />{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<number[]>([0]);

  const toggleExperience = (index: number) => {
    setExpanded((current) => current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index]);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" onClick={closeMenu} className="font-extrabold tracking-tight text-lg">
            rahul<span className="text-rust">.</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => <a key={item} className="nav-link" href={`#${item.toLowerCase()}`}>{item}</a>)}
            <a className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:border-rust hover:bg-rust" href="mailto:rahuldoty@gmail.com">Let's talk <ArrowUpRight size={15} className="ml-1 inline" /></a>
          </nav>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-navy px-5 py-4 md:hidden">
          {navItems.map((item) => <a key={item} onClick={closeMenu} className="block py-3 text-sm text-white/80" href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>}
      </header>

      <main>
        <section id="home" className="hero-grid relative overflow-hidden bg-navy pt-36 text-white">
          <div className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-rust/20 blur-[100px]" />
          <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-blue-400/10 blur-[100px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-12 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:pb-32">
            <div className="max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-white/75">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> OPEN TO OPPORTUNITIES
              </div>
              <p className="mb-4 font-mono text-sm text-rust">HELLO, I'M RAHUL YADAGIRI</p>
              <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                I build for the web<span className="text-rust">.</span><br />
                <span className="text-white/55">And explore what's next.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Full Stack Engineer building scalable web applications and reliable backend systems with React, TypeScript, Node.js and Python, alongside practical AI-powered product experiences.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a64f2e]">Explore my work <ArrowRight size={16} /></a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10">Get in touch <Mail size={16} /></a>
              </div>
              <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2"><MapPin size={15} /> Hyderabad, India</span>
                <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://github.com/rahuldoty" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a>
                <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://www.linkedin.com/in/rahuly/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} /></a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm lg:ml-auto">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-rust/40" />
              <div className="relative rounded-[1.7rem] border border-white/15 bg-[#172844] p-7 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-mono text-xs text-slate-400">CURRENT FOCUS</span>
                  <Sparkles size={17} className="text-rust" />
                </div>
                <div className="py-8">
                  <p className="font-mono text-xs text-rust">01 / ENGINEERING</p>
                  <h3 className="mt-3 text-2xl font-bold">Full Stack Development</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Building end-to-end product experiences, from interfaces to APIs.</p>
                </div>
                <div className="border-t border-white/10 py-7">
                  <p className="font-mono text-xs text-rust">02 / EXPLORATION</p>
                  <h3 className="mt-3 text-2xl font-bold">AI Engineering</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Learning RAG, agentic systems and practical AI integrations.</p>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-xs text-slate-300">
                  <span>Always learning. Always building.</span><Code2 size={16} className="text-rust" />
                </div>
              </div>
            </div>
          </div>
          <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-white/50 transition hover:text-white sm:flex">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        </section>

        <section id="about" className="section-wrap">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div><SectionLabel>01 / ABOUT ME</SectionLabel><h2 className="section-title">Curious by nature.<br /><span className="text-rust">Engineer by choice.</span></h2></div>
            <div className="max-w-3xl">
              <p className="text-lg leading-9 text-slate-600">I'm Rahul, a Software Engineer from Hyderabad, India. I enjoy turning ideas into reliable digital experiences — from crafting responsive interfaces to connecting services, APIs and data.</p>
              <p className="mt-5 leading-8 text-slate-600">My professional experience includes working on enterprise IT operations software, modular frontend architecture and wellness technology. I like understanding how systems work end to end, solving practical engineering problems and continuously expanding my toolkit.</p>
              <p className="mt-5 leading-8 text-slate-600">I also work with emerging AI technologies, including Generative AI, retrieval-augmented generation and agentic AI concepts, and explore how they can make software products more useful.</p>
              <div className="mt-9 grid gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3">
                <div><p className="font-mono text-xs text-rust">EDUCATION</p><p className="mt-2 font-bold">B.Tech, Computer Science</p><p className="mt-1 text-sm text-muted">2023</p></div>
                <div><p className="font-mono text-xs text-rust">BASED IN</p><p className="mt-2 font-bold">Hyderabad, India</p><p className="mt-1 text-sm text-muted">Open to opportunities</p></div>
                <div><p className="font-mono text-xs text-rust">INTERESTS</p><p className="mt-2 font-bold">Full Stack + AI</p><p className="mt-1 text-sm text-muted">Building & learning</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-[#eef0f2]">
          <div className="section-wrap">
            <SectionLabel>02 / TOOLKIT</SectionLabel>
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="section-title">Technologies I <span className="text-rust">work with.</span></h2><p className="max-w-md leading-7 text-muted">A practical toolkit across frontend, backend, data and cloud — plus the AI concepts I'm actively developing.</p></div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {skills.map(({ title, icon: Icon, items }, index) => <div key={title} className="skill-card">
                <div className="mb-6 flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white"><Icon size={20} /></div><span className="font-mono text-xs text-slate-400">0{index + 1}</span></div>
                <h3 className="text-lg font-extrabold">{title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">{items.map((item) => <span key={item} className="skill-pill">{item}</span>)}</div>
              </div>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap">
          <SectionLabel>03 / EXPERIENCE</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="section-title">Where I've <span className="text-rust">made an impact.</span></h2><p className="max-w-md leading-7 text-muted">Professional experience and the products I've contributed to along the way.</p></div>
          <div className="space-y-5">
            {experience.map((job, index) => <article key={job.company} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
              <button onClick={() => toggleExperience(index)} className="flex w-full flex-col gap-5 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div><p className="font-mono text-xs text-rust">{job.period}</p><h3 className="mt-2 text-2xl font-extrabold">{job.company}</h3><p className="mt-1 font-semibold text-slate-600">{job.role} <span className="px-2 text-slate-300">/</span><span className="font-normal text-muted">{job.location}</span></p></div>
                <div className="flex items-center gap-3 self-start sm:self-center"><span className="text-xs text-muted">{expanded.includes(index) ? "Hide details" : "View details"}</span><span className={`flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition ${expanded.includes(index) ? "rotate-90 bg-navy text-white" : ""}`}><ArrowRight size={17} /></span></div>
              </button>
              {expanded.includes(index) && <div className="border-t border-slate-100 px-6 pb-8 pt-6 sm:px-8">
                <p className="mb-7 max-w-4xl leading-7 text-slate-600">{job.intro}</p>
                <div className="space-y-5">{job.projects.map((project) => <div key={project.name} className="rounded-xl bg-paper p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-rust">PROJECT / PRODUCT</p><h4 className="mt-2 text-lg font-extrabold">{project.name}</h4></div><BriefcaseBusiness size={19} className="text-slate-400" /></div>
                  <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
                  <ul className="mt-4 space-y-2">{project.contributions.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />{point}</li>)}</ul>
                  <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[10px] text-slate-600">{tag}</span>)}</div>
                </div>)}</div>
              </div>}
            </article>)}
          </div>
        </section>

        <section id="projects" className="bg-navy text-white">
          <div className="section-wrap">
            <SectionLabel>04 / PERSONAL PROJECTS</SectionLabel>
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="section-title text-white">Things I've built <span className="text-rust">myself.</span></h2><p className="max-w-md leading-7 text-slate-400">A selection of independent projects. Company products are documented separately in my experience.</p></div>
            <div className="grid gap-5 md:grid-cols-2">
              {personalProjects.map((project, index) => <article key={project.name} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#172844] p-7 transition hover:-translate-y-1 hover:border-rust/60 sm:p-9">
                <div className="flex items-start justify-between"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rust/15 font-mono text-lg font-bold text-rust">{project.mark}</div><span className="font-mono text-xs text-slate-500">0{index + 1}</span></div>
                <p className="mt-9 font-mono text-[10px] uppercase tracking-[.18em] text-rust">{project.type}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{project.name}</h3>
                <p className="mt-4 min-h-[72px] leading-7 text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-300">{tag}</span>)}</div>
                <a href={project.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:text-rust">View repository <ExternalLink size={15} /></a>
              </article>)}
            </div>
            <div className="mt-8 text-sm text-slate-400">More on <a className="text-white underline decoration-rust underline-offset-4 hover:text-rust" href="https://github.com/rahuldoty" target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="inline" size={13} /></a></div>
          </div>
        </section>

        <section className="section-wrap">
          <div className="grid gap-12 lg:grid-cols-2">
            <div><SectionLabel>05 / EDUCATION</SectionLabel><div className="mt-7 flex gap-5"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><GraduationCap /></div><div><h3 className="text-xl font-extrabold">Pallavi Engineering College</h3><p className="mt-1 text-slate-600">B.Tech — Computer Science and Engineering</p><p className="mt-2 font-mono text-xs text-rust">GRADUATED 2023</p></div></div></div>
            <div><SectionLabel>06 / CERTIFICATION</SectionLabel><div className="mt-7 flex gap-5"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rust/10 text-rust"><Terminal /></div><div><h3 className="text-xl font-extrabold">Full Stack Web Developer BootCamp</h3><p className="mt-1 text-slate-600">Udemy</p><p className="mt-2 text-sm text-muted">Professional learning and hands-on development.</p></div></div></div>
          </div>
        </section>

        <section id="contact" className="bg-[#eef0f2]">
          <div className="section-wrap">
            <div className="rounded-[2rem] bg-navy px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
              <SectionLabel>07 / CONTACT</SectionLabel>
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div><h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Have an idea? Let's build <span className="text-rust">something meaningful.</span></h2><p className="mt-5 max-w-xl leading-7 text-slate-400">I'm open to connecting with teams, developers and people working on interesting products.</p><a href="mailto:rahuldoty@gmail.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3.5 text-sm font-bold transition hover:bg-[#a64f2e]">Say hello <ArrowUpRight size={16} /></a></div>
                <div className="flex flex-wrap gap-3 lg:flex-col"><a href="https://www.linkedin.com/in/rahuly/" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a><a href="https://github.com/rahuldoty" target="_blank" rel="noreferrer" className="social-link"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a><a href="mailto:rahuldoty@gmail.com" className="social-link"><Mail size={17} /> Email <ArrowUpRight size={14} /></a></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy px-5 py-7 text-white/50 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs sm:flex-row"><p>© {new Date().getFullYear()} Rahul Yadagiri. Built with React, TypeScript & Tailwind CSS.</p><a href="#home" className="transition hover:text-white">Back to top ↑</a></div>
      </footer>
    </div>
  );
}

export default App;
