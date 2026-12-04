"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import SignUpModal from "@/components/sign-up-modal";

type SignUpContextValue = { openSignUp: () => void };

const SignUpContext = createContext<SignUpContextValue | null>(null);

/** Lets any component (header, hero, forms) open the shared sign-up modal. */
export function SignUpProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSignUp = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openSignUp }), [openSignUp]);

  return (
    <SignUpContext.Provider value={value}>
      {children}
      <SignUpModal open={open} onClose={() => setOpen(false)} />
    </SignUpContext.Provider>
  );
}

export function useSignUp() {
  const ctx = useContext(SignUpContext);
  if (!ctx) throw new Error("useSignUp must be used inside <SignUpProvider>");
  return ctx;
}

/** Drop-in button for server components (e.g. the About page). */
export function SignUpButton({ className, children = "Sign Up" }: { className?: string; children?: ReactNode }) {
  const { openSignUp } = useSignUp();
  return (
    <button type="button" onClick={openSignUp} className={className ?? "btn-primary"}>
      {children}
    </button>
  );
}
