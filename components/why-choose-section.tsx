"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import Reveal, { useInView } from "@/components/reveal";

const CARDS = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    rotate: "-6deg",
    y: "24px",
    delay: 0,
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    rotate: "0deg",
    y: "0px",
    delay: 120,
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    rotate: "6deg",
    y: "24px",
    delay: 240,
  },
];

export default function WhyChooseSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section className="section relative isolate overflow-hidden bg-[#00418d] text-white">
      {/* Full-bleed background: image + brand overlay, so there is no white band behind the cards. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/homepage/why_choose_banner_2.png" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a4d]/80 via-[#00418d]/70 to-[#001a4d]/90" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="absolute bottom-0 left-1/2 w-full max-w-2xl -translate-x-1/2 translate-y-1/3 opacity-25"
        />
      </div>

      <div className="container-page">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            Why Choose Skill<span className="text-brand-red">Kwiz</span>?
          </h2>
          <p className="text-blue-100">
            Discover our unique value propositions designed to enhance your recruitment strategy. Experience the
            difference SkillKwiz can make in your organization.
          </p>
        </Reveal>

        {/* Cards fan out (desktop) or stack (mobile) when scrolled into view. */}
        <div
          ref={ref}
          className={cn(
            "fan mx-auto grid max-w-5xl gap-6 md:grid-cols-3 md:gap-5 lg:gap-8",
            inView && "is-visible"
          )}
        >
          {CARDS.map((card) => (
            <article
              key={card.title}
              className={cn(
                "fan-card flex flex-col items-center rounded-2xl bg-white p-6 text-center text-slate-800 shadow-xl hover:shadow-2xl",
                card.rotate === "0deg" && "md:z-10"
              )}
              style={
                {
                  "--fan-r": card.rotate,
                  "--fan-y": card.y,
                  transitionDelay: `${card.delay}ms`,
                } as CSSProperties
              }
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-brand-lighter">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.icon} alt="" className="h-20 w-20 object-cover" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-brand">{card.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{card.text}</p>
            </article>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <h3 className="mb-3 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-6 max-w-2xl text-blue-100">
            Take the first step towards transforming your hiring process. Make selections in line with our tried and
            tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full bg-[#f7d03e] px-8 py-3 font-semibold text-black transition hover:brightness-95"
          >
            Get Started
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
