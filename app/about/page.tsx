import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/reveal";
import VideoPlayer from "@/components/video-player";
import { SignUpButton } from "@/components/sign-up-provider";

export const metadata: Metadata = {
  title: "About Us | SkillKwiz",
  description: "Who we are, our vision, mission and purpose, and the leadership behind SkillKwiz.",
};

const FEATURES = [
  { title: "OUR VISION", icon: "/images/aboutpage/eye.gif" },
  { title: "OUR MISSION", icon: "/images/aboutpage/mission.gif" },
  { title: "OUR PURPOSE", icon: "/images/aboutpage/purpose.gif" },
];

const FEATURE_TEXT =
  "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.";

const TEAM_IMAGES = [
  { src: "/images/aboutpage/about_who_we_are-0.png", anim: "animate-float" },
  { src: "/images/aboutpage/about_who_we_are-1.png", anim: "animate-float-delay-1 md:mt-10" },
  { src: "/images/aboutpage/about_who_we_are-2.png", anim: "animate-float-delay-2" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#00418d] text-white">
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/homepage/banner_video_poster.jpg"
          aria-hidden="true"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-[#001a4d]/50" aria-hidden="true" />
        <Reveal className="container-page py-16 text-center md:py-24">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">ELEVATE YOUR BUSINESS</h1>
          <p className="mx-auto mb-8 max-w-3xl text-blue-50">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust, Respect And Security. Our Objective Is
            To Provide You With Accurate Insights Into The Skill Levels Of Your Current And Prospective Workforce.
          </p>
          <SignUpButton />
        </Reveal>
      </section>

      {/* Vision / Mission / Purpose */}
      <section className="section bg-white">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="group flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center shadow-lg ring-1 ring-slate-100 transition-colors duration-500 hover:bg-brand">
                <Image
                  src={f.icon}
                  alt=""
                  width={128}
                  height={128}
                  className="mb-4 h-28 w-28 object-contain"
                  unoptimized
                />
                <h2 className="font-bold text-brand-ink transition-colors group-hover:text-white">{f.title}</h2>
                {/* Always visible on touch screens; revealed on hover on desktop. */}
                <p className="mt-3 text-sm text-slate-600 transition-all duration-500 group-hover:text-white md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100">
                  {FEATURE_TEXT}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Who we are */}
      <section className="section bg-slate-50">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <h2 className="mb-5 text-3xl font-bold text-brand md:text-4xl">Who We Are ?</h2>
            <p className="mb-6 text-lg text-brand-ink">
              We are your partner in skill assessment. Our expertise lies in assessing skill levels in people and
              quantifying them...
            </p>
            <blockquote className="border-l-4 border-brand-red pl-4 text-brand-ink">
              <p className="mb-3 italic">
                &ldquo;SkillKwiz has a single purpose and that is to create stakeholder value...&rdquo;
              </p>
              <footer className="text-sm">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </footer>
            </blockquote>
          </Reveal>

          <Reveal variant="right" className="grid grid-cols-3 gap-3 sm:gap-4">
            {TEAM_IMAGES.map((img) => (
              <div key={img.src} className={`relative aspect-[3/8] overflow-hidden rounded-2xl shadow-lg ${img.anim}`}>
                <Image src={img.src} alt="SkillKwiz team collaboration" fill sizes="(min-width: 768px) 16vw, 30vw" className="object-cover" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CEO */}
      <section className="section bg-white">
        <div className="container-page grid items-center gap-8 md:grid-cols-3">
          <Reveal variant="left" className="mx-auto w-full max-w-xs md:max-w-none">
            <div className="overflow-hidden rounded-2xl bg-brand-red shadow-lg">
              <div className="p-4">
                <Image
                  src="/images/aboutpage/Venugopal.png"
                  alt="Venugopal B A, CEO of SkillKwiz"
                  width={453}
                  height={399}
                  className="h-auto w-full rounded-lg"
                />
              </div>
              <p className="pb-3 text-center text-xl font-bold text-white">CEO</p>
            </div>
          </Reveal>
          <Reveal variant="right" className="space-y-5 text-brand-ink md:col-span-2">
            <p>
              Venugopal B A, a veteran leader in the IT industry with experience spanning 24 years in senior leadership
              roles, has chosen to take on the mantle of leading SkillKwiz. His understanding of one of the key
              challenges faced by the services sector gave birth to the vision that is SkillKwiz today.
            </p>
            <p>
              With a rich background in the technology industry, he aims to establish SkillKwiz as an AI first and
              foremost company. He is poised to take SkillKwiz to its next level of growth by turning it into a company
              that is shaped entirely by the market it serves.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="mb-6 text-center text-3xl font-bold text-brand md:text-4xl">See SkillKwiz in Action</h2>
            <VideoPlayer
              src="/images/aboutpage/about_video.mp4"
              poster="/images/aboutpage/about_video_poster.jpg"
              title="How SkillKwiz makes hiring standardized and unbiased"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
