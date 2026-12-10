"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaNpm,
  FaStripe,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFirebase,
  SiRedux,
  SiVercel,
  SiGsap,
  SiFigma,
  SiReactrouter,
} from "react-icons/si";

import {
  Code2,
  MonitorSmartphone,
  Layers,
  ChartNoAxesCombined,
  Terminal,
  Globe,
} from "lucide-react";

const technologies = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    description: "Component-based user interfaces",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "currentColor",
    description: "Full-stack React framework",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    description: "Type-safe application development",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#D6B600",
    description: "Dynamic web functionality",
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
    description: "Semantic web structure",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
    description: "Responsive website styling",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
    description: "Utility-first CSS framework",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "#FF9100",
    description: "Authentication and cloud databases",
  },
  {
    name: "Redux Toolkit",
    icon: SiRedux,
    color: "#764ABC",
    description: "Global application state management",
  },
  {
    name: "Stripe",
    icon: FaStripe,
    color: "#635BFF",
    description: "Payment and subscription integration",
  },
  {
    name: "GSAP",
    icon: SiGsap,
    color: "#65A30D",
    description: "Interactive web animations",
  },
  {
    name: "REST APIs",
    icon: Globe,
    color: "#2563B5",
    description: "External data and API integration",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    description: "Source code version control",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    color: "currentColor",
    description: "Repository management and collaboration",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "currentColor",
    description: "Web application deployment",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#539E43",
    description: "JavaScript runtime environment",
  },
  {
    name: "npm",
    icon: FaNpm,
    color: "#CB3837",
    description: "Package and dependency management",
  },
  {
    name: "VS Code",
    icon: Terminal,
    color: "#007ACC",
    description: "Development and debugging environment",
  },
  {
    name: "Figma",
    icon: SiFigma,
    color: "#A259FF",
    description: "Design-to-code implementation",
  },
  {
    name: "React Router",
    icon: SiReactrouter,
    color: "#CA4245",
    description: "Client-side application navigation",
  },
];

const strengths = [
  {
    icon: Code2,
    title: "Clean, Maintainable Code",
    description:
      "Reusable components, organized architecture and readable code.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Development",
    description:
      "Consistent user experiences across desktop, tablet and mobile devices.",
  },
  {
    icon: Layers,
    title: "Scalable Applications",
    description:
      "Modular architecture, API integrations and efficient state management.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business-Driven Solutions",
    description:
      "Technology focused on improving user experiences and supporting business objectives.",
  },
];

export default function About() {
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
          gsap.from(".about-animate", {
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-introduction",
              start: "top 85%",
              once: true,
            },
          });

          gsap.fromTo(
            ".strength-card",
            {
              y: 30,
            },
            {
              y: 0,
              duration: 0.7,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: ".strengths-grid",
                start: "top 90%",
                once: true,
              },
            },
          );

          gsap.from(".technology-card", {
            opacity: 0,
            y: 25,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".technology-grid",
              start: "top 85%",
              once: true,
            },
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
      id="about"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-10 px-6 py-24 lg:px-12"
    >
      {/* SECTION HEADING */}

      <div className="mb-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
          Get to know me
        </p>

        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          A little about <span className="text-primary">me.</span>
        </h2>

        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />
      </div>

      {/* PROFESSIONAL INTRODUCTION */}

      <div className="about-introduction grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <h3 className="about-animate text-3xl font-bold text-primary">
            Software Engineer
          </h3>

          <p className="about-animate text-lg leading-relaxed">
            I&apos;m a software engineer specializing in frontend and full-stack
            development, with a passion for building responsive, scalable and
            user-friendly web applications.
          </p>

          <p className="about-animate text-lg leading-relaxed">
            My technical experience includes React, Next.js, TypeScript,
            JavaScript, Tailwind CSS, REST API integration, authentication,
            cloud databases and application state management. I enjoy
            transforming complex requirements into intuitive digital
            experiences.
          </p>

          <p className="about-animate text-lg leading-relaxed">
            Combining software development with an entrepreneurial background, I
            bring a business-oriented approach to engineering. I understand the
            importance of solving real problems, improving operational
            efficiency and delivering meaningful value to both users and
            businesses.
          </p>

          <p className="about-animate text-lg font-semibold text-primary">
            My goal is to build software that not only works well, but makes a
            difference.
          </p>
        </div>

        {/* PROFESSIONAL STRENGTHS */}

        <div className="strengths-grid grid gap-4">
          {strengths.map((strength) => {
            const Icon = strength.icon;

            return (
              <div
                key={strength.title}
                className="strength-card group flex items-start gap-5 rounded-2xl border border-primary/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon
                    size={30}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div>
                  <h4 className="mb-2 text-lg font-bold">{strength.title}</h4>

                  <p className="leading-relaxed text-muted">
                    {strength.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TECHNOLOGY STACK HEADING */}

      <div className="mb-12 mt-28 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
          My development toolkit
        </p>

        <h3 className="text-4xl font-black tracking-tight sm:text-5xl">
          My Technology <span className="text-primary">Stack.</span>
        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          The languages, frameworks, libraries and tools I use to transform
          ideas into functional software applications.
        </p>
      </div>

      {/* TECHNOLOGY GRID */}

      <div className="technology-grid grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {technologies.map((technology) => {
          const Icon = technology.icon;

          return (
            <div
              key={technology.name}
              className="technology-card group flex min-h-44 flex-col items-center justify-center rounded-2xl border border-primary/10 bg-card p-5 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <Icon
                size={52}
                style={{ color: technology.color }}
                className="mb-4 transition-transform duration-300 ease-out group-hover:scale-125"
                aria-hidden="true"
              />

              <h4 className="font-bold">{technology.name}</h4>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                {technology.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
