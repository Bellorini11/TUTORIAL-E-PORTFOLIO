import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO AND WEBSITE METADATA

export const metadata: Metadata = {
  title: "Stephen Bellorini | Software Engineer",

  description:
    "Software engineer specializing in React, Next.js, TypeScript and full-stack web development. Explore my projects, technical skills and professional experience building scalable, responsive and user-friendly web applications.",

  keywords: [
    "Stephen Bellorini",
    "Software Engineer",
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Firebase",
    "Redux Toolkit",
    "REST APIs",
    "GSAP",
    "Web Development",
    "Responsive Web Design",
    "Software Engineering Portfolio",
  ],

  authors: [
    {
      name: "Stephen Bellorini",
    },
  ],

  creator: "Stephen Bellorini",

  publisher: "Stephen Bellorini",

  // SOCIAL MEDIA SHARING

  openGraph: {
    title: "Stephen Bellorini | Software Engineer",

    description:
      "Explore my software engineering portfolio featuring modern web applications, interactive projects and full-stack development using React, Next.js and TypeScript.",

    siteName: "Stephen Bellorini Portfolio",

    locale: "en_US",

    type: "website",
  },

  // TWITTER / X SHARING

  twitter: {
    card: "summary",

    title: "Stephen Bellorini | Software Engineer",

    description:
      "Software engineering portfolio showcasing React, Next.js, TypeScript and modern web development.",
  },

  // SEARCH ENGINE INDEXING

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// ROOT WEBSITE LAYOUT

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
