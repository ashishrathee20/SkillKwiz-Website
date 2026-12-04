"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import Reveal from "@/components/reveal";

type Post = { img: string; title: string; subtitle: string; file: string };

const FEATURED: Post[] = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    file: "/downloads/why-upskilling-matters-in-2025.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    file: "/downloads/the-psychology-behind-gamification.pdf",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    file: "/downloads/soft-skills-vs-hard-skills.pdf",
  },
];

const SECONDARY: Post[] = [
  {
    img: "/images/blogpage/4.png",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    file: "/downloads/why-tech-skills-are-essential-in-2025.pdf",
  },
  {
    img: "/images/blogpage/5.png",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    file: "/downloads/why-motivation-is-key-to-skill-development.pdf",
  },
];

const ARTICLES = [
  { img: "/images/blogpage/6.png", title: "The Future of Online Learning" },
  { img: "/images/blogpage/7.png", title: "5 Essential Skills to Boost Your Career in 2025" },
  { img: "/images/blogpage/8.png", title: "How Gamification Enhances Learning & Engagement" },
  { img: "/images/blogpage/1.png", title: "5 Essential Skills to Boost Your Career in 2025" },
  { img: "/images/blogpage/4.png", title: "The Power of Microlearning" },
  { img: "/images/blogpage/2.png", title: "Revolutionizing the Way We Learn" },
];

/** Blue link that downloads the article as a PDF. */
function DownloadLink({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <a
      href={post.file}
      download
      className={`download-link ${className}`}
      aria-label={`${post.subtitle} – download PDF`}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      {post.subtitle}
    </a>
  );
}

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <section className="section bg-white">
        <div className="container-page">
          <Reveal className="mb-10 text-center">
            <h1 className="mb-4 text-3xl font-bold text-brand md:text-4xl">Mastering Knowledge &amp; Growth</h1>
            <p className="mx-auto max-w-3xl text-slate-600">
              In a world of constant change, continuous learning is the key to success...
            </p>
          </Reveal>

          {/* Indicators */}
          <div className="mb-8 flex justify-center gap-2" aria-hidden="true">
            {FEATURED.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  hoveredIndex === index ? "w-40 bg-brand md:w-64" : "w-16 bg-brand-lighter md:w-24"
                }`}
              />
            ))}
          </div>

          {/* Featured posts */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {FEATURED.map((post, index) => (
              <Reveal key={post.title} delay={index * 120}>
                <article
                  className="group flex h-full flex-col"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-4 aspect-[19/12] overflow-hidden rounded-xl">
                    <Image
                      src={post.img}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h2 className="mb-2 text-lg font-bold">{post.title}</h2>
                  <DownloadLink post={post} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary posts */}
      <section className="section bg-slate-50">
        <div className="container-page grid grid-cols-1 gap-8 md:grid-cols-2">
          {SECONDARY.map((post, i) => (
            <Reveal key={post.title} variant={i === 0 ? "left" : "right"}>
              <article className="group flex h-full flex-col">
                <div className="relative mb-4 h-60 overflow-hidden rounded-xl">
                  <Image
                    src={post.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="mb-2 text-xl font-bold">{post.title}</h2>
                <DownloadLink post={post} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Knowledge articles */}
      <section className="section bg-white">
        <div className="container-page">
          <Reveal>
            <h2 className="mb-4 text-3xl font-bold text-brand">Mastering Knowledge &amp; Growth</h2>
            <p className="mb-10 max-w-4xl text-slate-600">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen your skills, and stay inspired with
              insights that empower you to achieve more in both your personal and professional journey.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARTICLES.map((a, i) => (
              <Reveal key={i} delay={(i % 2) * 100}>
                <article className="flex items-center gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                    <Image src={a.img} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-slate-500">Trends to Watch in 2025</p>
                    <h3 className="text-lg font-bold">{a.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
