"use client";

import { useState, type FormEvent } from "react";
import { Play } from "lucide-react";
import Reveal from "@/components/reveal";
import ThankYouModal from "@/components/thank-you-modal";
import { useSignUp } from "@/components/sign-up-provider";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Popup = { title: string; message: string; variant: "success" | "info" } | null;

export default function LoginSection() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [popup, setPopup] = useState<Popup>(null);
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
          {/* Left: Skill Assessment Library */}
          <div className="flex w-full flex-col justify-center gap-8 p-8 md:w-1/2">
            <h2 className="text-center text-3xl font-extrabold leading-tight sm:text-4xl">
              <span className="text-[#f73e5d]">SKILL</span>
              <br />
              <span className="text-[#00a8e8]">ASSESSMENT</span>
              <br />
              <span className="text-[#e8b100]">LIBRARY</span>
            </h2>
            <LibraryIcons />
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

function LibraryIcons() {
  const stroke = { strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <div className="grid grid-cols-3 gap-6 justify-items-center" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-14 w-14 animate-float" stroke="#f73e5d" {...stroke}>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill="#00a8e8" stroke="#00a8e8" />
      </svg>
      <svg viewBox="0 0 24 24" className="h-14 w-14 animate-float-delay-1" stroke="#00a8e8" {...stroke}>
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
      <div className="flex h-14 w-14 animate-float-delay-2 items-center justify-center rounded-full bg-gray-200">
        <Play className="ml-1 h-7 w-7 text-gray-700" />
      </div>
      <svg viewBox="0 0 24 24" className="h-14 w-14 animate-float-delay-1" stroke="#00a8e8" {...stroke}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <svg viewBox="0 0 24 24" className="h-14 w-14 animate-float-delay-2" stroke="#00a8e8" {...stroke}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
      <svg viewBox="0 0 24 24" className="h-14 w-14 animate-float" stroke="#e8b100" {...stroke}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    </div>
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
