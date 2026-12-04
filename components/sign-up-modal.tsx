"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Modal from "@/components/modal";
import { ThankYouContent } from "@/components/thank-you-modal";

type Fields = { name: string; email: string; password: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", password: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  if (f.password.length < 8) errors.password = "Password must be at least 8 characters.";
  else if (!/[A-Za-z]/.test(f.password) || !/\d/.test(f.password))
    errors.password = "Use at least one letter and one number.";
  return errors;
}

export default function SignUpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const close = () => {
    onClose();
    // Reset after the dialog has gone so the user doesn't see it flash.
    setTimeout(() => {
      setFields(EMPTY);
      setErrors({});
      setStatus("idle");
      setShowPassword(false);
    }, 200);
  };

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus("submitting");
    // No backend in this project: simulate the request.
    setTimeout(() => setStatus("done"), 700);
  };

  const firstName = fields.name.trim().split(/\s+/)[0];

  return (
    <Modal open={open} onClose={close} labelledBy={status === "done" ? "thank-you-title" : "sign-up-title"}>
      {status === "done" ? (
        <ThankYouContent
          title={`Thank you, ${firstName}!`}
          message={`Your SkillKwiz account has been created. We've sent a confirmation email to ${fields.email.trim()}.`}
          buttonText="Continue"
          onClose={close}
        />
      ) : (
        <>
          <h2 id="sign-up-title" className="text-2xl font-bold text-brand">
            Create your account
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">Join SkillKwiz to book and manage skill assessments.</p>

          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <Field
              id="signup-name"
              label="Full name"
              autoComplete="name"
              value={fields.name}
              onChange={update("name")}
              error={errors.name}
              placeholder="e.g. Priya Sharma"
            />
            <Field
              id="signup-email"
              label="Email"
              type="email"
              autoComplete="email"
              value={fields.email}
              onChange={update("email")}
              error={errors.email}
              placeholder="you@company.com"
            />
            <div>
              <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={fields.password}
                  onChange={(e) => update("password")(e.target.value)}
                  placeholder="At least 8 characters"
                  className="field pr-12"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "signup-password-error" : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 hover:text-slate-800"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p id="signup-password-error" className="mt-1 text-sm text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full" disabled={status === "submitting"}>
              {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {status === "submitting" ? "Creating account…" : "Sign Up"}
            </button>
            <p className="text-center text-xs text-slate-500">
              By signing up you agree to SkillKwiz&apos;s terms of service and privacy policy.
            </p>
          </form>
        </>
      )}
    </Modal>
  );
}

function Field({
  id,
  label,
  error,
  onChange,
  type = "text",
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        onChange={(e) => onChange(e.target.value)}
        className="field"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
