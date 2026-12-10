"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";

type FooterProps = {
  onContactClick: () => void;
};

export default function Footer({ onContactClick }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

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
          gsap.fromTo(
            ".footer-animate",
            { y: 25 },
            {
              y: 0,
              duration: 0.8,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: footer,
                start: "top 90%",
                once: true,
              },
            },
          );
        }, footer);
      },
      {
        rootMargin: "200px 0px",
        threshold: 0,
      },
    );

    observer.observe(footer);

    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[#142136] px-6 py-16 text-white sm:py-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        {/* Animated Logo */}

        <a
          href="#home"
          aria-label="Return to homepage"
          className="footer-animate group relative mb-10"
        >
          <span className="inline-block text-5xl font-black tracking-tighter transition-transform duration-300 motion-safe:group-hover:scale-110">
            SB
          </span>

          <span className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-xs text-blue-300 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Back to top
            <ArrowUp size={14} />
          </span>
        </a>

        {/* Back to Top */}

        <a
          href="#home"
          className="footer-animate mb-10 flex items-center gap-2 text-sm text-blue-300 transition-colors hover:text-white"
        >
          Back to top
          <ArrowUp size={16} />
        </a>

        {/* Footer Navigation */}

        <nav
          aria-label="Footer navigation"
          className="footer-animate mb-12 flex flex-wrap justify-center gap-x-10 gap-y-5"
        >
          <a
            href="https://github.com/Bellorini11"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium transition-colors hover:text-blue-300"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/stephen-bellorini-09a406418"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium transition-colors hover:text-blue-300"
          >
            LinkedIn
          </a>

          <button
            type="button"
            onClick={onContactClick}
            className="font-medium transition-colors hover:text-blue-300"
          >
            Contact
          </button>

          <a
            href="/stephen-bellorini-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Stephen's résumé"
            className="font-medium transition-colors hover:text-blue-300"
          >
            Résumé
          </a>
        </nav>

        {/* Divider */}

        <div className="mb-8 h-px w-full max-w-xl bg-white/15" />

        {/* Copyright */}

        <div className="footer-animate text-center">
          <p className="mb-2 text-sm font-medium">
            Designed &amp; Developed by Stephen Bellorini
          </p>

          <p className="text-sm text-slate-400">
            Copyright &copy; {new Date().getFullYear()} Stephen Bellorini
          </p>
        </div>
      </div>
    </footer>
  );
}
