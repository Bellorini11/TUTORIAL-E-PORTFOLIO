"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { X, Send, CheckCircle, AlertCircle } from "lucide-react";
import gsap from "gsap";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const captchaRef = useRef<ReCAPTCHA>(null);
  const submittingRef = useRef(false);

  const [isSending, setIsSending] = useState(false);

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const [errorMessage, setErrorMessage] = useState("");

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // OPEN AND CLOSE MODAL

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const animation = reducedMotion
        ? null
        : gsap.fromTo(
            dialog,
            {
              opacity: 0,
              scale: 0.92,
              y: 25,
            },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.4,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );

      return () => {
        animation?.kill();

        document.body.style.overflow = previousOverflow;

        if (dialog.open) {
          dialog.close();
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // HANDLE FORM SUBMISSION

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formRef.current || submittingRef.current) {
      return;
    }

    if (!captchaToken) {
      setStatus("error");
      setErrorMessage("Please complete the security verification.");
      return;
    }

    const formData = new FormData(formRef.current);

    submittingRef.current = true;

    setIsSending(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Missing EmailJS configuration.");
      }

      // SEND EMAIL WITH RECAPTCHA TOKEN

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          "g-recaptcha-response": captchaToken,
        },
        {
          publicKey,
          limitRate: {
            id: "portfolio-contact",
            throttle: 10000,
          },
        },
      );

      setStatus("success");

      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus("error");

      setErrorMessage(
        "Unable to send your message. Please try again in a moment.",
      );
    } finally {
      captchaRef.current?.reset();

      setCaptchaToken(null);

      submittingRef.current = false;

      setIsSending(false);
    }
  }

  // HANDLE MODAL CLOSE

  function handleClose() {
    if (submittingRef.current) return;

    setStatus("idle");
    setErrorMessage("");

    captchaRef.current?.reset();
    setCaptchaToken(null);

    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-[#142136] p-0 text-white shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-10">
        {/* CLOSE BUTTON */}

        <button
          type="button"
          onClick={handleClose}
          disabled={isSending}
          aria-label="Close contact form"
          className="absolute right-5 top-5 rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          <X size={24} />
        </button>

        {/* MODAL HEADING */}

        <h2
          id="contact-title"
          className="mb-3 pr-8 text-3xl font-bold sm:text-4xl"
        >
          Let&apos;s have a chat!
        </h2>

        <p className="mb-8 leading-relaxed text-slate-300">
          I&apos;m currently open to new software engineering opportunities.
          I&apos;d love to hear from you!
        </p>

        {/* CONTACT FORM */}

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
          {/* NAME FIELD */}

          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-medium"
            >
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              maxLength={100}
              required
              disabled={isSending}
              className="w-full rounded-lg border border-slate-600 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            />
          </div>

          {/* EMAIL FIELD */}

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-medium"
            >
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Your email address"
              autoComplete="email"
              maxLength={254}
              required
              disabled={isSending}
              className="w-full rounded-lg border border-slate-600 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            />
          </div>

          {/* MESSAGE FIELD */}

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-medium"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your opportunity..."
              rows={5}
              maxLength={3000}
              required
              disabled={isSending}
              className="w-full resize-y rounded-lg border border-slate-600 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            />
          </div>

          {/* GOOGLE RECAPTCHA */}

          <div className="flex flex-col items-center gap-2">
            {siteKey ? (
              <ReCAPTCHA
                className="portfolio-recaptcha"
                ref={captchaRef}
                sitekey={siteKey}
                theme="dark"
                size="normal"
                onChange={(token: string | null) => {
                  setCaptchaToken(token);
                }}
                onExpired={() => {
                  setCaptchaToken(null);
                }}
                onErrored={() => {
                  setCaptchaToken(null);

                  setStatus("error");

                  setErrorMessage(
                    "Security verification failed. Please try again.",
                  );
                }}
              />
            ) : (
              <p className="text-sm text-red-300">
                Security verification is not configured.
              </p>
            )}

            <p className="text-center text-xs text-slate-400">
              Security verification helps prevent automated spam.
            </p>
          </div>

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            disabled={isSending || !captchaToken}
            className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#2563b5] px-6 py-4 font-semibold text-white transition hover:bg-[#17478c] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Sending...
              </>
            ) : (
              <>
                <Send size={19} />
                Send Message
              </>
            )}
          </button>

          {/* SUCCESS MESSAGE */}

          {status === "success" && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-green-300"
            >
              <CheckCircle size={22} className="shrink-0" />

              <div>
                <p className="font-semibold">Message sent successfully!</p>

                <p className="mt-1 text-sm">
                  Thank you for reaching out. I look forward to connecting with
                  you!
                </p>
              </div>
            </div>
          )}

          {/* ERROR MESSAGE */}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300"
            >
              <AlertCircle size={22} className="shrink-0" />

              <div>
                <p className="font-semibold">{errorMessage}</p>
              </div>
            </div>
          )}
        </form>
      </div>
    </dialog>
  );
}
