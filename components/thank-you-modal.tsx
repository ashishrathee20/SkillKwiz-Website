"use client";

import { CheckCircle2, Info } from "lucide-react";
import Modal from "@/components/modal";

type Variant = "success" | "info";

type ThankYouModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  buttonText?: string;
  variant?: Variant;
};

export default function ThankYouModal({
  open,
  onClose,
  title = "Thank you!",
  message,
  buttonText = "Close",
  variant = "success",
}: ThankYouModalProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="thank-you-title" className="text-center">
      <ThankYouContent title={title} message={message} buttonText={buttonText} onClose={onClose} variant={variant} />
    </Modal>
  );
}

/** The popup body on its own, so it can also be shown inside another modal. */
export function ThankYouContent({
  title,
  message,
  buttonText,
  onClose,
  variant = "success",
}: {
  title: string;
  message: string;
  buttonText: string;
  onClose: () => void;
  variant?: Variant;
}) {
  const Icon = variant === "success" ? CheckCircle2 : Info;
  return (
    <div className="text-center">
      <div
        className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${
          variant === "success" ? "bg-emerald-100" : "bg-brand-lighter/60"
        }`}
      >
        <Icon className={`h-9 w-9 ${variant === "success" ? "text-emerald-600" : "text-brand"}`} aria-hidden="true" />
      </div>
      <h2 id="thank-you-title" className="mb-2 text-2xl font-bold text-brand">
        {title}
      </h2>
      <p className="mb-6 text-slate-600">{message}</p>
      <button type="button" onClick={onClose} className="btn-primary w-full sm:w-auto sm:px-10" data-autofocus>
        {buttonText}
      </button>
    </div>
  );
}
