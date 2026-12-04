"use client";

import Image from "next/image";
import { Abril_Fatface } from "next/font/google";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSignUp } from "@/components/sign-up-provider";
import HeroIllustration from "@/components/hero-illustration";

type Slide = {
  title: string;
  text: string;
  /** Path in /public, or null to show the inline SVG illustration. */
  image: string | null;
  imageAlt: string;
};

/*
 * The 4 banner slides, in the same order and with the same titles as the
 * reference site (skillkwizz-website.vercel.app). The supporting line under
 * each title is the reference project's own slide description.
 * Edit this array to change the banner; nothing else needs to change.
 */
const SLIDES: Slide[] = [
  {
    title: "Skill Assessment",
    text: "Evaluate your knowledge with our comprehensive skill tests",
    image: null, // light inline illustration (replaces the old photo)
    imageAlt: "",
  },
  {
    title: "Quiz Excellence",
    text: "Interactive quizzes designed by industry experts",
    image: "/images/hero/quiz-excellence.jpg",
    imageAlt: "A hand pointing to the one candidate who stands out from a line of people",
  },
  {
    title: "Learning Journey",
    text: "Continuous improvement through personalized feedback",
    image: "/images/hero/learning-journey.jpg",
    imageAlt: "Candidates taking assessments at computer workstations",
  },
  {
    title: "Hiring Simplified",
    text: "Connect verified skills with the right opportunities",
    image: "/images/hero/hiring-simplified.jpg",
    imageAlt: "A ‘Tested’ seal next to a stack of books topped with a graduation cap",
  },
];

// Heavy serif headline, as used for the hero heading on skillkwiz.com.
const headlineFont = Abril_Fatface({ weight: "400", subsets: ["latin"], display: "swap" });

/** Main banner headline, word for word from skillkwiz.com. Shown above every slide. */
const HEADLINE = "The World’s Largest Skill Assessment Library";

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
      <div className="container-page pt-8 text-center md:pt-10">
        <h1 className={cn(headlineFont.className, "text-[1.75rem] leading-tight text-[#85312f] sm:text-4xl lg:text-5xl")}>
          {HEADLINE}
        </h1>
      </div>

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
          const Heading = "h2";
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
              <div className="container-page grid items-center gap-8 pb-6 pt-6 md:grid-cols-2 md:gap-12 md:pb-8 md:pt-8">
                <div
                  className={cn(
                    "order-2 text-center transition-all delay-200 duration-700 md:order-1 md:text-left",
                    active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  )}
                >
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    <span className="text-brand-red">{String(i + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
                  </p>
                  <Heading className="mb-4 bg-gradient-to-r from-[#2f6fe4] via-[#7d8aa0] to-[#f2c312] bg-clip-text pb-1 text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </Heading>
                  <p className="mx-auto mb-7 max-w-xl text-base text-slate-600 md:mx-0 md:text-xl">{slide.text}</p>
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
        <span className="min-w-[3.5rem] text-center text-sm font-semibold tabular-nums text-slate-500" aria-live="polite">
          {index + 1} / {count}
        </span>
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
