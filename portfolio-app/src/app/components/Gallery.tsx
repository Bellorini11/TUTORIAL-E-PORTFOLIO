"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  UserRound,
  RefreshCw,
  Sun,
  Moon,
  ShoppingCart,
  Plus,
  Minus,
  Heart,
  Code2,
  RotateCcw,
} from "lucide-react";
function subscribeToGalleryTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("gallery-theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gallery-theme-change", callback);
  };
}

function getGalleryThemeSnapshot() {
  return localStorage.getItem("gallery-theme") === "dark";
}

function getServerGalleryThemeSnapshot() {
  return false;
}

export default function Gallery() {
  const [flipped, setFlipped] = useState(false);

  const darkTheme = useSyncExternalStore(
    subscribeToGalleryTheme,
    getGalleryThemeSnapshot,
    getServerGalleryThemeSnapshot,
  );

  const [cartCount, setCartCount] = useState(0);
  const [progress, setProgress] = useState(75);
  const [liked, setLiked] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const heartRef = useRef<HTMLSpanElement>(null);

  const radius = 55;
  const circumference = 2 * Math.PI * radius;

  // Toggle and save gallery theme

  function toggleGalleryTheme() {
    const nextTheme = !darkTheme;

    localStorage.setItem("gallery-theme", nextTheme ? "dark" : "light");

    window.dispatchEvent(new Event("gallery-theme-change"));
  }

  // Gallery entrance animations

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
          gsap.utils.toArray<HTMLElement>(".gallery-card").forEach((card) => {
            gsap.fromTo(
              card,
              { y: 30 },
              {
                y: 0,
                duration: 0.7,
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

  // Animated like button

  function handleLike() {
    setLiked(!liked);

    if (
      heartRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        heartRef.current,
        { scale: 0.8 },
        {
          scale: 1,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)",
          overwrite: true,
        },
      );
    }
  }

  const cardStyle =
    "gallery-card flex flex-col rounded-2xl border border-primary/10 bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl";

  const buttonStyle =
    "flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  const outlineButton =
    "flex items-center justify-center gap-2 rounded-xl border border-primary/30 px-5 py-3 font-semibold text-primary transition hover:bg-primary/10 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  const techStyle =
    "rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary";

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-10 px-6 py-24 lg:px-12"
    >
      {/* SECTION HEADING */}

      <div className="mb-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
          Explore my development skills
        </p>

        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          Interactive <span className="text-primary">Gallery.</span>
        </h2>

        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Explore interactive components built with modern web technologies.
          Each demonstration highlights practical frontend development skills
          and real-world application functionality.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* 01 - RESUME FLIP CARD */}

        <article className={cardStyle}>
          <p className="mb-2 text-xs font-bold text-primary">
            01 — CSS TRANSFORMS
          </p>

          <h3 className="mb-3 text-2xl font-bold">Résumé Flip Card</h3>

          <p className="mb-6 text-muted">
            An interactive professional profile using three-dimensional CSS
            transformations.
          </p>

          <button
            type="button"
            aria-label="Flip professional profile card"
            aria-pressed={flipped}
            onClick={() => setFlipped(!flipped)}
            className="relative h-56 w-full rounded-2xl"
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative h-full w-full transition-transform duration-700 motion-reduce:transition-none"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* FRONT OF CARD */}

              <div
                aria-hidden={flipped}
                className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-slate-900 p-5 text-white"
                style={{
                  backfaceVisibility: "hidden",
                }}
              >
                <UserRound size={55} className="mb-4 text-blue-300" />

                <h4 className="text-xl font-bold">Stephen Bellorini</h4>

                <p className="mt-2 text-blue-300">Software Engineer</p>

                <p className="mt-4 text-xs text-slate-400">
                  Click to explore my skills
                </p>
              </div>

              {/* BACK OF CARD */}

              <div
                aria-hidden={!flipped}
                className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-blue-700 p-5 text-white"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <Code2 size={45} className="mb-3" />

                <h4 className="mb-3 text-xl font-bold">Technical Skills</h4>

                <p className="text-center leading-relaxed">
                  React • Next.js • TypeScript
                  <br />
                  Tailwind CSS • Firebase
                  <br />
                  REST APIs • GSAP
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setFlipped(!flipped)}
            className={`${outlineButton} mt-5`}
          >
            <RefreshCw size={18} />
            Flip Card
          </button>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <span className={techStyle}>React</span>
            <span className={techStyle}>CSS Transforms</span>
            <span className={techStyle}>useState</span>
          </div>
        </article>

        {/* 02 - THEME SWITCHER */}

        <article className={cardStyle}>
          <p className="mb-2 text-xs font-bold text-primary">
            02 — PERSISTENT STATE
          </p>

          <h3 className="mb-3 text-2xl font-bold">Theme Switcher</h3>

          <p className="mb-6 text-muted">
            Dynamic theme switching with persistent user preferences stored in
            localStorage.
          </p>

          <div
            className={`flex h-56 flex-col items-center justify-center rounded-2xl transition-colors duration-500 ${
              darkTheme
                ? "bg-slate-900 text-white"
                : "bg-blue-100 text-slate-900"
            }`}
          >
            {darkTheme ? (
              <Moon size={65} className="mb-4 text-blue-300" />
            ) : (
              <Sun size={65} className="mb-4 text-amber-500" />
            )}

            <h4 className="text-2xl font-bold">
              {darkTheme ? "Dark Mode" : "Light Mode"}
            </h4>

            <p className="mt-3 text-sm opacity-70">Your preference is saved</p>
          </div>

          <button
            onClick={toggleGalleryTheme}
            aria-pressed={darkTheme}
            className={`${outlineButton} mt-5`}
          >
            {darkTheme ? <Sun size={18} /> : <Moon size={18} />}
            Switch Theme
          </button>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <span className={techStyle}>useState</span>
            <span className={techStyle}>useEffect</span>
            <span className={techStyle}>localStorage</span>
          </div>
        </article>

        {/* 03 - SHOPPING CART */}

        <article className={cardStyle}>
          <p className="mb-2 text-xs font-bold text-primary">
            03 — E-COMMERCE LOGIC
          </p>

          <h3 className="mb-3 text-2xl font-bold">Shopping Cart</h3>

          <p className="mb-6 text-muted">
            Reactive cart management with dynamic quantities and automatic price
            calculations.
          </p>

          <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl bg-primary/10 p-5">
            <div className="relative mb-4">
              <ShoppingCart size={55} className="text-primary" />

              <span className="absolute -right-4 -top-3 flex h-7 min-w-7 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            </div>

            <h4 className="text-lg font-bold">Wireless Headphones</h4>

            <p className="mt-1 text-sm text-muted">$49.99 per item</p>

            <p className="mt-3 text-3xl font-black text-primary">
              ${(cartCount * 49.99).toFixed(2)}
            </p>

            <p aria-live="polite" className="mt-2 text-sm text-muted">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              aria-label="Remove item"
              disabled={cartCount === 0}
              onClick={() => setCartCount((count) => Math.max(0, count - 1))}
              className={outlineButton}
            >
              <Minus size={20} />
            </button>

            <button
              onClick={() => setCartCount((count) => count + 1)}
              className={`${buttonStyle} flex-1`}
            >
              <Plus size={20} />
              Add Item
            </button>

            <button
              aria-label="Reset shopping cart"
              disabled={cartCount === 0}
              onClick={() => setCartCount(0)}
              className={outlineButton}
            >
              <RotateCcw size={18} />
            </button>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <span className={techStyle}>React State</span>
            <span className={techStyle}>Event Handling</span>
            <span className={techStyle}>Dynamic Data</span>
          </div>
        </article>

        {/* 04 - PROGRESS TRACKER */}

        <article className={cardStyle}>
          <p className="mb-2 text-xs font-bold text-primary">
            04 — DATA VISUALIZATION
          </p>

          <h3 className="mb-3 text-2xl font-bold">Progress Tracker</h3>

          <p className="mb-6 text-muted">
            Dynamic SVG visualization that responds instantly to user-controlled
            data.
          </p>

          <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl bg-primary/10 p-4">
            <svg
              viewBox="0 0 140 140"
              className="h-44 w-44"
              role="img"
              aria-label={`Progress: ${progress}%`}
            >
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-primary/15"
              />

              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference - (progress / 100) * circumference
                }
                transform="rotate(-90 70 70)"
                className="text-primary transition-all duration-300"
                opacity={progress === 0 ? 0 : 1}
              />

              <text
                x="70"
                y="77"
                textAnchor="middle"
                fontSize="27"
                fontWeight="bold"
                fill="currentColor"
                className="text-foreground"
              >
                {progress}%
              </text>
            </svg>

            <p className="font-semibold text-primary">
              {progress === 100 ? "Goal Completed!" : "Project Completion"}
            </p>
          </div>

          <div className="mt-5">
            <label
              htmlFor="gallery-progress"
              className="mb-3 flex justify-between text-sm font-semibold"
            >
              <span>Adjust Progress</span>
              <span>{progress}%</span>
            </label>

            <input
              id="gallery-progress"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(event) => setProgress(Number(event.target.value))}
              className="h-3 w-full cursor-pointer accent-primary"
            />
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <span className={techStyle}>SVG</span>
            <span className={techStyle}>useState</span>
            <span className={techStyle}>Data Visualization</span>
          </div>
        </article>

        {/* 05 - SOCIAL ENGAGEMENT */}

        <article className={`${cardStyle} md:col-span-2`}>
          <div className="text-center">
            <p className="mb-2 text-xs font-bold text-primary">
              05 — INTERACTIVE ANIMATIONS
            </p>

            <h3 className="mb-3 text-2xl font-bold">
              Social Engagement Button
            </h3>

            <p className="mx-auto mb-6 max-w-xl text-muted">
              An animated social media interaction demonstrating conditional
              rendering, state management and GSAP animations.
            </p>
          </div>

          <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl bg-primary/10 p-6">
            <button
              onClick={handleLike}
              aria-label={liked ? "Unlike post" : "Like post"}
              aria-pressed={liked}
              className="group flex flex-col items-center gap-4"
            >
              <span ref={heartRef} className="inline-flex">
                <Heart
                  size={80}
                  fill={liked ? "#e11d48" : "none"}
                  stroke={liked ? "#e11d48" : "currentColor"}
                  strokeWidth={1.5}
                  className="text-muted transition-transform duration-300 group-hover:scale-110"
                />
              </span>

              <span aria-live="polite" className="text-3xl font-black">
                {liked ? 125 : 124} Likes
              </span>

              <span className="text-sm text-muted">
                {liked ? "Thanks for the love!" : "Click the heart to like"}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-6">
            <span className={techStyle}>GSAP</span>
            <span className={techStyle}>useRef</span>
            <span className={techStyle}>useState</span>
            <span className={techStyle}>Conditional Rendering</span>
          </div>
        </article>
      </div>
    </section>
  );
}
