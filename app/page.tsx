import HeroSlider from "@/components/hero-slider";
import Reveal from "@/components/reveal";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Brand tagline strip */}
      <div className="bg-brand-yellow">
        <Reveal className="container-page py-4 text-center">
          <p className="text-lg font-bold text-brand md:text-xl">SkillKwiz – Verified Skills, Simplified Hiring</p>
        </Reveal>
      </div>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </>
  );
}
