"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSignUp } from "@/components/sign-up-provider";
import HeroIllustration from "@/components/hero-illustration";

type Slide = {
  eyebrow: string;
  title: string;
  text: string;
  /** Path in /public, or null to show the inline SVG illustration. */
  image: string | null;
  imageAlt: string;
};

/*
 * Banner copy. Slide 1's heading is the hero heading on skillkwiz.com.
 * The remaining copy comes from the SkillKwiz brand text used across this site.
 * Edit this array to change the banner text; nothing else needs to change.
 */
const SLIDES: Slide[] = [
  {
    eyebrow: "SkillKwiz – How much do you know?",
    title: "The World’s Largest Skill Assessment Library",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    image: null,
    imageAlt: "",
  },
  {
    eyebrow: "Secure Testing",
    title: "Assessments in Secure Centers",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers, including biometric verification.",
    image: "/images/hero/secure-centers.jpg",
    imageAlt: "Candidates taking assessments at computer workstations in a secure testing center",
  },
  {
    eyebrow: "Verified Reports",
    title: "Verified Skills, Simplified Hiring",
    text: "SkillKwiz ensures professionals are evaluated accurately in their chosen fields, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.",
    image: "/images/hero/verified-skills.jpg",
    imageAlt: "A hand pointing to the one candidate who stands out from a line of people",
  },
  {
    eyebrow: "Get Started",
    title: "Join the Talent Revolution",
    text: "Take the first step towards transforming your hiring process. Make selections in line with our tried and tested platform.",
    image: "/images/hero/talent-revolution.jpg",
    imageAlt: "A ‘Tested’ seal next to a stack of books topped with a graduation cap",
  },
];

const AUTOPLAY_MS = 6000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);
  const { openSignUp } = useSignUp();
  const count = SLIDES.length;

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause autoplay while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Autoplay: restarts the timer whenever the slide changes.
  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reducedMotion, next]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#f3f8ff] via-white to-[#fff7ed]"
      aria-roledescription="carousel"
      aria-label="SkillKwiz highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slide track: every slide has the same height (the tallest), so nothing jumps. */}
      <div
        className="flex transition-transform duration-700 motion-reduce:transition-none"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      >
        {SLIDES.map((slide, i) => {
          const active = i === index;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.title}
              className="w-full shrink-0"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
            >
              <div className="container-page grid items-center gap-8 pb-6 pt-8 md:grid-cols-2 md:gap-12 md:pb-10 md:pt-14">
                <div
                  className={cn(
                    "order-2 text-center transition-all delay-200 duration-700 md:order-1 md:text-left",
                    active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  )}
                >
                  <p className="mb-3 inline-block rounded-full bg-brand-lighter/50 px-4 py-1 text-sm font-semibold text-brand">
                    {slide.eyebrow}
                  </p>
                  <Heading className="mb-4 text-3xl font-extrabold leading-tight text-brand-purple sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </Heading>
                  <p className="mx-auto mb-7 max-w-xl text-base text-slate-600 md:mx-0 md:text-lg">{slide.text}</p>
                  <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                    <Link href="/services" className="btn-primary">
                      Get Started
                    </Link>
                    <button type="button" onClick={openSignUp} className="btn-outline">
                      Sign Up
                    </button>
                  </div>
                </div>

                <div
                  className={cn(
                    "order-1 transition-all duration-700 md:order-2",
                    active ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  )}
                >
                  <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
                    {slide.image ? (
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-contain p-4"
                        priority={i === 0}
                      />
                    ) : (
                      <HeroIllustration className="h-full w-full" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls sit below the slides, so they never cover text or images. */}
      <div className="container-page flex items-center justify-center gap-4 pb-8">
        <button
          type="button"
          onClick={prev}
          className="rounded-full bg-white p-2 text-brand shadow-md ring-1 ring-slate-200 transition hover:bg-brand hover:text-white"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}: ${s.title}`}
              aria-current={i === index}
              className={cn(
                "relative h-2.5 overflow-hidden rounded-full transition-all duration-300",
                i === index ? "w-10 bg-brand-red/30" : "w-2.5 bg-slate-300 hover:bg-slate-400"
              )}
            >
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="absolute inset-0 origin-left rounded-full bg-brand-red"
                  style={{
                    animation:
                      paused || reducedMotion ? undefined : `progress ${AUTOPLAY_MS}ms linear forwards`,
                    transform: paused || reducedMotion ? "scaleX(1)" : undefined,
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="rounded-full bg-white p-2 text-brand shadow-md ring-1 ring-slate-200 transition hover:bg-brand hover:text-white"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
