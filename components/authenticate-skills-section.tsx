import Image from "next/image";
import Reveal from "@/components/reveal";

function TiltedPair({
  top,
  bottom,
  side,
}: {
  top: { src: string; alt: string };
  bottom: { src: string; alt: string };
  side: "left" | "right";
}) {
  const isLeft = side === "left";
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[300px] lg:h-[420px]">
      <div
        className={`absolute top-0 z-10 h-[78%] w-[72%] overflow-hidden rounded-2xl shadow-xl transition-transform duration-500 hover:rotate-0 ${
          isLeft ? "left-0 -rotate-6" : "right-0 rotate-6"
        }`}
      >
        <Image src={top.src} alt={top.alt} fill sizes="(min-width: 768px) 220px, 60vw" className="object-cover" />
      </div>
      <div
        className={`absolute bottom-0 h-[78%] w-[72%] overflow-hidden rounded-2xl shadow-lg transition-transform duration-500 hover:rotate-0 ${
          isLeft ? "right-0 rotate-3" : "left-0 -rotate-3"
        }`}
      >
        <Image src={bottom.src} alt={bottom.alt} fill sizes="(min-width: 768px) 220px, 60vw" className="object-cover" />
      </div>
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="section overflow-hidden bg-white">
      <div className="container-page grid items-center gap-10 md:grid-cols-[1fr_1.1fr_1fr]">
        <Reveal variant="left" className="hidden md:block">
          <TiltedPair
            side="left"
            top={{ src: "/images/homepage/skills_1.png", alt: "Professional working at night" }}
            bottom={{ src: "/images/homepage/skills_2.png", alt: "Professional in a tech environment" }}
          />
        </Reveal>

        <Reveal className="text-center">
          <h2 className="mb-4 text-3xl font-bold text-brand md:text-4xl">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="text-slate-700">
            SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing
            centers provide authenticated skill assessments, giving you instant access to verified
            reports—eliminating the need for lengthy technical interviews.
          </p>
        </Reveal>

        <Reveal variant="right" className="hidden md:block">
          <TiltedPair
            side="right"
            top={{ src: "/images/homepage/skills_3.png", alt: "Professional at a workstation" }}
            bottom={{ src: "/images/homepage/skills_4.png", alt: "Business professional looking at a digital interface" }}
          />
        </Reveal>

        {/* Mobile: simple, untilted image row */}
        <Reveal className="grid grid-cols-2 gap-3 md:hidden">
          {["skills_1", "skills_3"].map((name) => (
            <div key={name} className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md">
              <Image src={`/images/homepage/${name}.png`} alt="" fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
