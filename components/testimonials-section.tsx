"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";

type Testimonial = { id: number; name: string; title: string; quote: string; image: string };

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/7.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

const INTERVAL_MS = 5000;

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  const goTo = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);

  // Timer restarts on every change, so manual navigation gets a full interval.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => goTo(active + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [active, paused, goTo]);

  const visible = [-1, 0, 1].map((offset) => ({
    offset,
    t: TESTIMONIALS[(active + offset + total) % total],
  }));

  return (
    <section className="section bg-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-page">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">What Our Clients Say</h2>
        </Reveal>

        <Reveal className="relative">
          <div className="flex items-center justify-center gap-4 md:gap-6">
            {visible.map(({ offset, t }) => {
              const isCenter = offset === 0;
              return (
                <article
                  key={`${t.id}-${offset}`}
                  aria-hidden={!isCenter}
                  className={cn(
                    "flex flex-col items-center rounded-2xl bg-brand text-center text-white transition-all duration-500",
                    isCenter
                      ? "z-10 w-full max-w-xl animate-pop-in p-6 shadow-xl md:p-8"
                      : "hidden w-1/4 max-w-xs scale-95 p-4 opacity-70 shadow-md lg:flex"
                  )}
                >
                  <div
                    className={cn(
                      "relative mb-3 overflow-hidden rounded-full border-2 border-white",
                      isCenter ? "h-20 w-20" : "h-12 w-12"
                    )}
                  >
                    <Image src={t.image} alt={isCenter ? t.name : ""} fill sizes="80px" className="object-cover" />
                  </div>
                  <h3 className={cn("font-bold", isCenter ? "text-lg" : "text-sm")}>{t.name}</h3>
                  <p className={cn("text-blue-100", isCenter ? "text-sm" : "text-xs")}>{t.title}</p>
                  <div className="mb-3 mt-2 flex" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("fill-brand-yellow text-brand-yellow", isCenter ? "h-4 w-4" : "h-3 w-3")} />
                    ))}
                  </div>
                  <p className={cn(isCenter ? "text-sm md:text-base" : "line-clamp-4 text-xs")}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className="rounded-full bg-white p-2 text-brand shadow-md ring-1 ring-slate-200 transition hover:bg-brand hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    i === active ? "w-8 bg-brand" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  )}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === active}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className="rounded-full bg-white p-2 text-brand shadow-md ring-1 ring-slate-200 transition hover:bg-brand hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
