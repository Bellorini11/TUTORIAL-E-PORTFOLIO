"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import gsap from "gsap";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!isOpen) {
      dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from(modalRef.current, {
          opacity: 0,
          scale: 0.9,
          y: 30,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    }, dialog);

    return () => {
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-2xl overflow-y-auto rounded-2xl border-0 bg-transparent p-0 backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm"
    >
      <div
        ref={modalRef}
        className="relative rounded-2xl bg-[#142136] px-8 py-12 text-white shadow-2xl sm:px-14"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          className="absolute right-5 top-5 transition-transform duration-300 hover:rotate-90"
        >
          <X size={32} />
        </button>

        <h2 id="contact-title" className="pr-8 text-3xl font-bold sm:text-4xl">
          Let&apos;s have a chat!
        </h2>

        <p className="mt-3 text-lg font-semibold">
          I&apos;m currently open to new software engineering opportunities.
        </p>

        <form
          className="mt-10 space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            setStatus("Email delivery will be connected soon.");
          }}
        >
          <div>
            <label htmlFor="contact-name" className="font-semibold">
              Name
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="mt-2 w-full border-b-2 border-slate-300 bg-transparent py-3 outline-none transition-colors focus:border-blue-400"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="font-semibold">
              Email
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full border-b-2 border-slate-300 bg-transparent py-3 outline-none transition-colors focus:border-blue-400"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="font-semibold">
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="mt-2 w-full resize-y border-b-2 border-slate-300 bg-transparent py-3 outline-none transition-colors focus:border-blue-400"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-[#2563B5] px-8 py-4 text-lg font-bold transition-colors duration-300 hover:bg-[#17478C]"
          >
            Send it my way
          </button>

          {status && (
            <p role="status" className="text-sm text-blue-200">
              {status}
            </p>
          )}
        </form>
      </div>
    </dialog>
  );
}
