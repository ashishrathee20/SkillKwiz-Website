"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import Reveal from "@/components/reveal";
import Modal from "@/components/modal";
import VideoPlayer from "@/components/video-player";
import ThankYouModal from "@/components/thank-you-modal";
import { useSignUp } from "@/components/sign-up-provider";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Popup = { title: string; message: string; variant: "success" | "info" } | null;

export default function LoginSection() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [popup, setPopup] = useState<Popup>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const { openSignUp } = useSignUp();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setError("Please enter a valid email address.");
    if (!password) return setError("Please enter your password.");
    setError("");
    setPopup({
      title: "Welcome back!",
      message: `You're signed in as ${email.trim()}.`,
      variant: "success",
    });
    setPassword("");
  };

  const onForgotPassword = () => {
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter your email above and we'll send you a reset link.");
      return;
    }
    setError("");
    setPopup({
      title: "Check your inbox",
      message: `We've sent a password reset link to ${email.trim()}.`,
      variant: "success",
    });
  };

  const onSocial = (provider: string) =>
    setPopup({
      title: `${provider} sign-in`,
      message: `Signing in with ${provider} is coming soon. Please use your email and password for now.`,
      variant: "info",
    });

  return (
    <section className="section bg-[#000c2a]">
      <Reveal variant="zoom" className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:flex-row">
          {/* Left: Skill Assessment Library – the design artwork, with a play button that opens the video. */}
          <div className="flex w-full flex-col justify-center p-5 sm:p-8 md:w-1/2">
            <h2 className="sr-only">Skill Assessment Library</h2>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group relative block w-full overflow-hidden rounded-xl focus-visible:outline-offset-4"
              aria-label="Play video: Skill Assessment Library – how SkillKwiz assessments work"
            >
              <Image
                src="/images/homepage/skill-assessment-library.png"
                alt="Skill Assessment Library: targeted tests, analytics, reports and candidate insights"
                width={661}
                height={504}
                sizes="(min-width: 768px) 440px, 90vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/85 text-white shadow-xl transition-transform group-hover:scale-110">
                  <span className="absolute inset-0 animate-ping rounded-full bg-slate-800/30" aria-hidden="true" />
                  <Play className="relative ml-1 h-7 w-7 fill-white" aria-hidden="true" />
                </span>
              </span>
            </button>
            <p className="mt-4 text-center text-sm text-slate-600">
              Technical, professional and soft-skill assessments in one library.{" "}
              <button type="button" onClick={() => setVideoOpen(true)} className="font-semibold text-brand hover:underline">
                Watch the video
              </button>
            </p>
          </div>

          {/* Right: Sign-in form */}
          <div className="flex w-full items-center bg-brand p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">Sign in to Skill Kwiz</h2>

              <form className="space-y-4" onSubmit={onSubmit} noValidate>
                <div>
                  <label htmlFor="home-login-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="home-login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md bg-gray-100 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>
                <div>
                  <label htmlFor="home-login-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="home-login-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md bg-gray-100 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-md bg-red-500/15 px-3 py-2 text-sm text-red-100">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-white">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>
                  <button type="button" onClick={onForgotPassword} className="hover:underline">
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-medium text-white transition hover:brightness-95"
                >
                  Sign In
                </button>

                <p className="text-center text-sm text-blue-100">
                  New to SkillKwiz?{" "}
                  <button type="button" onClick={openSignUp} className="font-semibold text-white underline-offset-4 hover:underline">
                    Create an account
                  </button>
                </p>

                <div className="text-center text-white">
                  <p className="mb-2">— Or Login with —</p>
                  <div className="flex justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSocial("Google")}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:scale-105"
                      aria-label="Sign in with Google"
                    >
                      <GoogleIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSocial("Apple")}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:scale-105"
                      aria-label="Sign in with Apple"
                    >
                      <AppleIcon />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Reveal>

      <Modal open={videoOpen} onClose={() => setVideoOpen(false)} labelledBy="library-video-title" className="max-w-4xl p-4 sm:p-6">
        <h2 id="library-video-title" className="mb-3 pr-10 text-lg font-bold text-brand">
          Skill Assessment Library – how SkillKwiz works
        </h2>
        <VideoPlayer
          src="/images/aboutpage/about_video.mp4"
          poster="/images/aboutpage/about_video_poster.jpg"
          title="How SkillKwiz makes hiring standardized and unbiased"
          autoPlay
        />
      </Modal>

      <ThankYouModal
        open={popup !== null}
        onClose={() => setPopup(null)}
        title={popup?.title}
        message={popup?.message ?? ""}
        variant={popup?.variant}
      />
    </section>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#000" aria-hidden="true">
      <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.84-3.49.84-.72 0-1.83-.82-3.01-.8-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.47-3.7zM14.08 5.84c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.02.08 2.07-.52 2.71-1.28z" />
    </svg>
  );
}
