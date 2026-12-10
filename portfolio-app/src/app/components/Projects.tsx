"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Monitor, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Skinstric AI",
    category: "AI Skincare Analysis",
    image: "/projects/skinstric.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "REST API"],
    description:
      "An interactive skincare analysis application featuring camera access, image uploads, demographic analysis, API integration and responsive user interfaces.",
    value:
      "Simplifies the digital skincare assessment process by providing users with an intuitive, guided experience for submitting images and viewing personalized analysis results.",
    github: "https://github.com/Bellorini11/skinstric-internship",
    live: "https://skinstric-internship-pied.vercel.app",
  },
  {
    id: 2,
    title: "Summarist",
    category: "Full-Stack Subscription Platform",
    image: "/projects/summarist.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Redux Toolkit",
      "Stripe",
    ],
    description:
      "A digital book summary platform featuring user authentication, cloud database integration, personalized content, application state management and subscription integration.",
    value:
      "Provides users with convenient access to educational content while establishing the technical foundation for a subscription-based business model.",
    github: "https://github.com/Bellorini11/summarist-nextjs",
    live: "https://summarist-nextjs.vercel.app",
  },
  {
    id: 3,
    title: "Ultraverse NFT",
    category: "Digital Marketplace",
    image: "/projects/ultraverse.png",
    technologies: [
      "React",
      "JavaScript",
      "CSS3",
      "REST API",
      "React Router",
      "React Slick",
    ],
    description:
      "A responsive NFT marketplace interface featuring dynamic collections, trending items, top sellers, interactive carousels and asynchronous API data retrieval.",
    value:
      "Improves digital asset discovery through organized marketplace content, intuitive navigation and skeleton loading states that enhance the browsing experience.",
    github: "https://github.com/Bellorini11/stephen-internship",
    live: "https://stephen-internship-szhc.vercel.app",
  },
  {
    id: 4,
    title: "Simplified Flix",
    category: "Movie Discovery Application",
    image: "/projects/simplified-flix.png",
    technologies: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router",
      "OMDb API",
    ],
    description:
      "A dynamic movie discovery application featuring real-time search, movie details, ratings, asynchronous API requests and responsive search results.",
    value:
      "Streamlines movie discovery by allowing users to quickly search, evaluate and explore entertainment content through a centralized and intuitive interface.",
    github: "https://github.com/Bellorini11/Home-Interview-Project",
    live: "https://home-interview-project.vercel.app",
  },
  {
    id: 5,
    title: "Library React",
    category: "E-Commerce Bookstore",
    image: "/projects/library.png",
    technologies: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router",
      "Font Awesome",
    ],
    description:
      "An interactive e-commerce bookstore featuring product listings, detailed product pages, price and rating filters, shopping cart management and dynamic order calculations.",
    value:
      "Enhances the online shopping experience by simplifying product discovery, supporting informed purchasing decisions and providing intuitive shopping cart functionality.",
    github: "https://github.com/Bellorini11/library-react",
    live: "https://library-react-vbhs-rouge.vercel.app",
  },
];

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="project-card overflow-hidden rounded-3xl border border-primary/10 bg-card shadow-lg transition-shadow duration-300 hover:shadow-2xl">
      {/* PROJECT SCREENSHOT */}

      <div className="group relative aspect-video overflow-hidden bg-slate-900">
        {!imageError ? (
          <Image
            src={project.image}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            onError={() => setImageError(true)}
            className="object-cover object-top transition-all duration-700 lg:pointer-fine:motion-safe:group-hover:scale-105 lg:pointer-fine:group-hover:blur-sm lg:pointer-fine:group-focus-within:blur-sm"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
            <Monitor size={70} className="text-blue-300" />

            <h3 className="text-3xl font-bold">{project.title}</h3>

            <p className="text-sm text-slate-400">
              Project screenshot coming soon
            </p>
          </div>
        )}

        {/* PROJECT NUMBER */}

        <div className="absolute left-5 top-5 rounded-full bg-slate-900/80 px-4 py-2 text-xs font-bold tracking-widest text-white">
          PROJECT 0{project.id}
        </div>

        {/* DESKTOP HOVER OVERLAY */}

        <div className="pointer-events-none absolute inset-0 hidden flex-col items-center justify-center bg-slate-950/85 p-6 text-center text-white opacity-0 transition-opacity duration-500 lg:pointer-fine:flex lg:pointer-fine:group-hover:pointer-events-auto lg:pointer-fine:group-hover:opacity-100 lg:pointer-fine:group-focus-within:pointer-events-auto lg:pointer-fine:group-focus-within:opacity-100">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-300">
            {project.category}
          </p>

          <h3 className="mb-4 text-3xl font-black sm:text-5xl">
            {project.title}
          </h3>

          <p className="hidden max-w-xl leading-relaxed text-slate-200 sm:block">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 font-semibold transition hover:bg-white hover:text-slate-900"
              >
                <FaGithub size={20} />
                GitHub
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
              >
                <ExternalLink size={20} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE AND TABLET PROJECT LINKS */}

      <div className="grid grid-cols-2 gap-3 border-b border-primary/10 p-4 lg:pointer-fine:hidden">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/30 px-3 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 active:scale-95"
          >
            <FaGithub size={19} />
            GitHub
          </a>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2563b5] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#17478c] active:scale-95"
          >
            <ExternalLink size={18} />
            Live Demo
          </a>
        )}
      </div>

      {/* PROJECT INFORMATION */}

      <div className="p-6 sm:p-10">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              {project.category}
            </p>

            <h3 className="text-3xl font-black sm:text-4xl">{project.title}</h3>
          </div>

          <ArrowUpRight size={30} className="text-primary" aria-hidden="true" />
        </div>

        {/* TECHNOLOGY STACK */}

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold text-primary"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* PROJECT DESCRIPTION */}

        <p className="mb-6 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        {/* BUSINESS VALUE */}

        <div className="mb-8 rounded-r-xl border-l-4 border-primary bg-primary/5 p-5">
          <h4 className="mb-2 font-bold text-primary">
            Business &amp; User Value
          </h4>

          <p className="leading-relaxed">{project.value}</p>
        </div>

        {/* DESKTOP PROJECT LINKS */}

        <div className="hidden flex-wrap gap-4 lg:pointer-fine:flex">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-primary/30 px-6 py-3 font-semibold text-primary transition hover:bg-primary/10 active:scale-95"
            >
              <FaGithub size={22} />
              View Source Code
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#2563b5] px-6 py-3 font-semibold text-white transition hover:brightness-110 active:scale-95"
            >
              <ExternalLink size={20} />
              Live Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ctx: gsap.Context | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }

        observer.disconnect();

        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
            gsap.fromTo(
              card,
              { y: 40 },
              {
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  once: true,
                },
              },
            );
          });
        }, section);
      },
      {
        rootMargin: "200px 0px",
        threshold: 0,
      },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, []);
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-10 px-6 py-24 lg:px-12"
    >
      {/* SECTION HEADING */}

      <div className="mb-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
          From concept to code
        </p>

        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          Featured <span className="text-primary">Projects.</span>
        </h2>

        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          A selection of software applications I&apos;ve developed using modern
          web technologies, demonstrating technical problem-solving, responsive
          design and a commitment to delivering meaningful business and user
          value.
        </p>
      </div>

      {/* PROJECT CARDS */}

      <div className="mx-auto grid max-w-5xl gap-16">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
