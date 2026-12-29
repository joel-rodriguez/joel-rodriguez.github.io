"use client";

import { useEffect, useState } from "react";

type Project = {
  title: string;
  context: string;
  stack: string[];
  summary: string;
  description: string;
  bullets: string[];
  images?: { src: string; alt: string }[];
  videoId?: string;
  link?: string;
};

const projects: Project[] = [
  {
    title: "Oddish in a Cube",
    context: "CS 5610 · Team of 3 · 2026",
    stack: ["C++", "OpenGL", "GLSL", "FreeGLUT", "GLEW"],
    summary: "Real-time projected-grid water rendering brings Oddish to life inside a reflective, refractive cube.",
    description:
      "A real-time water rendering project inspired by a projected-grid technique paper, with Oddish in a reflective and refractive cube scene. I helped establish the modular project structure and implemented the water rendering pipeline.",
    bullets: [
      "Set up separate lighting, shadow, water, and orchestration modules, and implemented point lighting and shadow mapping as a starting foundation for the team.",
      "Built projected-grid water with ray-plane intersections, wave displacement, and finite-difference normals in GLSL shaders.",
      "Created a three-pass framebuffer pipeline for refraction, reflection, and the final scene, with animated noise sampled in the vertex shader.",
      "Adapted the reference paper’s shader techniques from HLSL to GLSL and tuned them for the team’s modern hardware.",
    ],
    images: [
      { src: "/images/oddishInACube/Screenshot%202026-12-28%20at%207.00.01%E2%80%AFPM.png", alt: "Oddish in a Cube project view three" },
      { src: "/images/oddishInACube/Screenshot%202026-12-28%20at%206.59.48%E2%80%AFPM.png", alt: "Oddish in a Cube project view one" },
      { src: "/images/oddishInACube/Screenshot%202026-12-28%20at%206.59.55%E2%80%AFPM.png", alt: "Oddish in a Cube project view two" },
    ],
  },
  {
    title: "Test Data Application",
    context: "InComm Payments · 2026",
    stack: ["Spring Boot", "Angular", "SQL Server", "Spring AI", "Ollama", "MCP"],
    summary: "An internal application for browsing and managing large test data sets, with natural-language interaction and structured AI-powered actions.",
    images: [
      { src: "/images/Ollama%20and%20Spring%20AI%20logos.png", alt: "Ollama and Spring AI logos used by the Test Data Application" },
    ],
    description:
      "Built an internal test data management application with a centralized interface for browsing and managing large datasets.",
    bullets: [
      "Integrated Spring AI + Ollama to provide natural-language data interaction for non-technical users.",
      "Implemented MCP-based tooling so the LLM can execute structured actions inside the application.",
    ],
  },
  {
    title: "EcoStylist",
    link: "https://ecostylist.vercel.app",
    videoId: "G-IQdfGyZJ4",
    context: "Sustainable Fashion Platform · Full-Stack Team Project · 2026",
    stack: ["React Native", "Expo", "TypeScript", "FastAPI", "PostgreSQL", "Supabase", "OpenAI", "FashionCLIP", "Pinecone"],
    summary: "A cross-platform sustainable fashion app for managing a digital closet, discovering outfits, tracking wardrobe use, and connecting through community features.",
    description:
      "Built a cross-platform sustainable fashion app that helps people make more use of the clothes they already own. EcoStylist combines a digital closet, AI-assisted item cataloging and outfit discovery, wardrobe-use insights, and a community for sharing, borrowing, and finding secondhand pieces. The Expo and React Native client connects to a FastAPI service that coordinates application data, authorization, and AI integrations.",
    bullets: [
      "Developed backend APIs and data flows for wardrobe inventory, outfit recommendations, closet insights, social features, borrowing, and The Rack secondhand marketplace.",
      "Built a photo-to-closet pipeline: remove image backgrounds, extract garment attributes, store photos and structured item data, then create FashionCLIP embeddings for similarity search with Pinecone.",
      "Connected the TypeScript app to authenticated FastAPI endpoints across closet, outfit, social, messaging, notifications, and marketplace experiences.",
      "Kept AI integrations and credentials behind the backend, with server-side authorization and ownership checks protecting user and community data.",
      "Worked across a large feature surface spanning outfit feedback, wardrobe wear tracking, gamification, and social borrowing workflows.",
    ],
  },
];
const startingProjectIndex = projects.findIndex((project) => project.title === "EcoStylist");

function ProjectMedia({ project }: { project: Project }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = project.images;

  if (project.videoId) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${project.videoId}`}
          title={`${project.title} project video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  if (images?.length) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950">
        <img
          src={images[activeImage].src}
          alt={images[activeImage].alt}
          className="aspect-video w-full object-contain"
        />
        {images.length > 1 && (
          <div className="flex items-center justify-between bg-slate-950/80 px-3 py-2">
            <button
              type="button"
              aria-label="Previous project image"
              onClick={() => setActiveImage((activeImage + images.length - 1) % images.length)}
              className="rounded px-3 py-1 text-orange-200 hover:bg-slate-800"
            >Previous</button>
            <span className="text-sm text-slate-400" aria-live="polite">{activeImage + 1} / {images.length}</span>
            <button
              type="button"
              aria-label="Next project image"
              onClick={() => setActiveImage((activeImage + 1) % images.length)}
              className="rounded px-3 py-1 text-orange-200 hover:bg-slate-800"
            >Next</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex aspect-video items-center justify-center rounded-xl border border-slate-700/70 bg-slate-950/70 text-sm text-slate-500">
      Project media coming soon
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/50 md:grid md:grid-cols-2 md:overflow-hidden"
      >
        <div className="p-4 sm:p-6 md:flex md:min-h-0 md:items-center">
          <div className="w-full md:sticky md:top-0">
            <ProjectMedia project={project} />
          </div>
        </div>
        <div className="min-h-0 border-t border-slate-700/70 p-5 sm:p-7 md:overflow-y-auto md:border-l md:border-t-0">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 id="project-modal-title" className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{project.context}</p>
            </div>
            <button type="button" onClick={onClose} aria-label="Close project details" className="rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white">✕</button>
          </div>
          <p className="leading-relaxed text-slate-300">{project.description}</p>
          {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-orange-200 underline decoration-orange-200/40 underline-offset-4 hover:text-orange-100">Visit EcoStylist ↗</a>}
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-slate-300">
            {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => <span key={item} className="pill">{item}</span>)}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProject, setActiveProject] = useState(startingProjectIndex);

  const moveProject = (direction: number) => {
    setActiveProject((current) => (current + direction + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="section-wrap">
      <h2 className="section-title">Projects</h2>
      <div className="relative mx-auto h-[760px] max-w-6xl overflow-hidden sm:h-[720px] lg:h-[700px]">
        {projects.map((project, index) => {
          const offset = (index - activeProject + projects.length) % projects.length;
          const position = offset === 0 ? 0 : offset === 1 ? 1 : -1;
          const isActive = position === 0;
          return (
            <article
              key={project.title}
              aria-hidden={!isActive}
              className={`card absolute left-1/2 top-2 flex h-[720px] w-[88%] max-w-xl -translate-x-1/2 flex-col overflow-y-auto transition-all duration-500 ease-out sm:h-[680px] lg:h-[660px] ${
                isActive
                  ? "z-20 scale-100 opacity-100 blur-0"
                  : "pointer-events-none z-10 scale-[0.88] opacity-45 blur-[2px]"
              }`}
              style={{
                transform: `translateX(calc(-50% + ${position * 72}%)) scale(${isActive ? 1 : 0.88})`,
              }}
            >
              <div className="mb-5">
                <ProjectMedia project={project} />
              </div>
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{project.context}</p>
              <p className="mt-3 flex-1 text-slate-300">{project.summary}</p>
              {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="mt-3 self-start text-sm text-orange-200 underline decoration-orange-200/40 underline-offset-4 hover:text-orange-100">ecostylist.vercel.app ↗</a>}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => <span key={item} className="pill">{item}</span>)}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                tabIndex={isActive ? 0 : -1}
                className="mt-5 self-start rounded-lg border border-orange-300/35 bg-orange-300/[0.08] px-4 py-2 text-sm font-medium text-orange-100 transition hover:bg-orange-300/[0.16]"
              >Read more</button>
            </article>
          );
        })}
        <button
          type="button"
          onClick={() => moveProject(-1)}
          aria-label="Previous project"
          className="absolute left-1 top-1/2 z-30 -translate-y-1/2 rounded-full border border-stone-600 bg-slate-950/90 p-3 text-white shadow-lg transition hover:border-orange-300 hover:text-orange-100 sm:left-3"
        >←</button>
        <button
          type="button"
          onClick={() => moveProject(1)}
          aria-label="Next project"
          className="absolute right-1 top-1/2 z-30 -translate-y-1/2 rounded-full border border-stone-600 bg-slate-950/90 p-3 text-white shadow-lg transition hover:border-orange-300 hover:text-orange-100 sm:right-3"
        >→</button>
      </div>
      <p className="mt-2 text-center text-sm text-slate-400" aria-live="polite">{((activeProject - startingProjectIndex + projects.length) % projects.length) + 1} / {projects.length}</p>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
