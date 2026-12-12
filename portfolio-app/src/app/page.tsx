"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Moon, Sun, FileText, Mail, Mouse, Menu, X, Code2 } from "lucide-react";

import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";

import gsap from "gsap";
import dynamic from "next/dynamic";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

const ContactModal = dynamic(() => import("./components/ContactModal"), {
  ssr: false,
});
function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

function getThemeSnapshot() {
  return localStorage.getItem("theme") === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

export default function Home() {
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  // THEME SETTINGS

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  function toggleTheme() {
    const nextTheme = !darkMode;

    localStorage.setItem("theme", nextTheme ? "dark" : "light");

    window.dispatchEvent(new Event("theme-change"));
  }

  // GSAP ANIMATIONS

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 35,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
      });

      gsap.from(".developer-graphic", {
        opacity: 0,
        scale: 0.85,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.to(".developer-graphic", {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* DESKTOP NAVIGATION */}

      <header className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-12">
        <a
          href="#home"
          className="text-4xl font-black tracking-tighter text-primary"
        >
          SB.
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-semibold transition-colors hover:text-primary"
            >
              {link.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="font-semibold transition-colors hover:text-primary"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="rounded-full p-2 transition hover:bg-card"
          >
            {darkMode ? <Sun size={23} /> : <Moon size={23} />}
          </button>
        </nav>

        {/* MOBILE NAVIGATION BUTTONS */}

        <div className="flex items-center gap-4 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun size={23} /> : <Moon size={23} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION MENU */}

      {menuOpen && (
        <nav className="mx-6 flex flex-col gap-5 rounded-2xl bg-card p-6 shadow-lg md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold hover:text-primary"
            >
              {link.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setContactOpen(true);
            }}
            className="text-left font-semibold hover:text-primary"
          >
            Contact
          </button>
        </nav>
      )}

      {/* HERO SECTION */}

      <section
        id="home"
        ref={heroRef}
        className="relative mx-auto flex min-h-[calc(100svh-96px)] max-w-7xl flex-col items-center justify-center gap-12 px-6 pb-24 pt-10 md:flex-row lg:px-12"
      >
        {/* INTRODUCTION */}

        <div className="w-full md:w-3/5">
          <h1 className="hero-animate text-4xl font-black leading-tight tracking-tight sm:text-6xl md:text-5xl lg:text-8xl">
            Hey,
            <span className="block text-primary">I&apos;m Stephen.</span>
          </h1>

          <p className="hero-animate mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
            I&apos;m a{" "}
            <strong className="text-primary">software engineer</strong>{" "}
            passionate about designing and building innovative, scalable and
            user-friendly web applications that deliver real business value.
          </p>

          <div className="hero-animate mt-6 flex flex-wrap items-center gap-5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-secondary"
            >
              View Projects
            </a>

            <a
              href="#about"
              className="text-lg font-bold text-primary hover:underline"
            >
              More About Me
            </a>
          </div>
          {/* SOCIAL LINKS */}

          <div className="hero-animate mt-7 flex gap-4">
            <a
              href="https://github.com/Bellorini11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition hover:-translate-y-1 hover:bg-secondary"
            >
              <Github size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/stephen-bellorini-09a406418"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Stephen's LinkedIn profile"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition hover:scale-110 hover:bg-secondary"
            >
              <Linkedin size={24} />
            </a>

            <a
              href="/stephen-bellorini-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Stephen's résumé"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition hover:-translate-y-1 hover:bg-secondary"
            >
              <FileText size={23} />
            </a>
          </div>
        </div>

        {/* DEVELOPER ILLUSTRATION */}

        <div className="developer-graphic w-full max-w-md md:w-2/5">
          <div className="relative">
            <div className="rounded-2xl border-8 border-slate-700 bg-slate-900 p-6 shadow-2xl">
              <div className="mb-6 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="space-y-3 font-mono text-xs sm:text-sm">
                <p className="text-purple-400">const developer = {"{"}</p>

                <p className="pl-4 text-sky-300">
                  name:{" "}
                  <span className="text-green-300">&quot;Stephen&quot;,</span>
                </p>

                <p className="pl-4 text-sky-300">skills: [</p>

                <p className="pl-8 text-green-300">&quot;React&quot;,</p>

                <p className="pl-8 text-green-300">&quot;Next.js&quot;,</p>

                <p className="pl-8 text-green-300">&quot;TypeScript&quot;</p>

                <p className="pl-4 text-sky-300">],</p>

                <p className="pl-4 text-sky-300">
                  passion:{" "}
                  <span className="text-green-300">&quot;Building&quot;</span>
                </p>

                <p className="text-purple-400">{"};"}</p>
              </div>

              <div className="mt-5 flex justify-end">
                <Code2 size={42} className="text-sky-400" />
              </div>
            </div>

            <div className="mx-auto h-4 w-[108%] translate-x-[-3.7%] rounded-b-3xl bg-slate-400 shadow-lg" />

            <div className="mx-auto h-2 w-1/3 rounded-b-xl bg-slate-500" />
          </div>
        </div>

        {/* ANIMATED SCROLL INDICATOR */}

        <a
          href="#projects"
          aria-label="Scroll to featured projects"
          className="group absolute bottom-8 left-1/2 -translate-x-1/2 text-primary motion-safe:animate-bounce"
        >
          <Mouse
            size={30}
            className="transition-transform duration-300 ease-in-out group-hover:scale-140 group-focus-visible:scale-140"
          />
        </a>
      </section>

      {/* PORTFOLIO SECTIONS */}

      <Projects />
      <About />
      <Gallery />
      <Footer onContactClick={() => setContactOpen(true)} />

      {/* FLOATING CONTACT BUTTON */}

      <button
        type="button"
        onClick={() => setContactOpen(true)}
        aria-label="Contact Stephen"
        className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-secondary text-white shadow-xl transition hover:scale-110 sm:flex"
      >
        <Mail size={26} />
      </button>

      {/* CONTACT MODAL */}

      {contactOpen && (
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      )}
    </main>
  );
}
