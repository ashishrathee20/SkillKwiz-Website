"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSignUp } from "@/components/sign-up-provider";

// Same menu as the skillkwiz.com header. "Resources" opens the articles page;
// "Investors" has no page yet, so it is shown but not clickable.
const NAV: { href?: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Resources" },
  { label: "Investors" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { openSignUp } = useSignUp();

  // Close the mobile menu after navigating.
  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const signUp = () => {
    setIsMenuOpen(false);
    openSignUp();
  };

  return (
    // Sticky (not fixed): the header takes up its own space, so page
    // content and banners always start below it and never slide under it.
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur transition-shadow",
        scrolled ? "border-slate-200 shadow-md" : "border-transparent"
      )}
    >
      <nav className="container-page flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <Link href="/" className="flex shrink-0 items-center" aria-label="SkillKwiz home">
          <Image
            src="/images/logo.svg"
            alt="SkillKwiz – How much do you know?"
            width={452}
            height={118}
            priority
            className="h-12 w-auto md:h-14"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 whitespace-nowrap lg:flex xl:gap-3">
          {NAV.map((item) => {
            if (!item.href) {
              return (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title="Coming soon"
                  className="cursor-default px-3 py-2 text-[15px] font-medium text-slate-800 xl:px-4"
                >
                  {item.label}
                </span>
              );
            }
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative px-3 py-2 text-[15px] font-medium transition-colors xl:px-4",
                  active ? "text-[#c2185b]" : "text-slate-800 hover:text-brand"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-brand to-brand-red transition-transform duration-300 xl:inset-x-4",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
          <button type="button" onClick={openSignUp} className="btn-primary ml-2 px-5 py-2 text-sm">
            Sign Up
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
          onClick={() => setIsMenuOpen((o) => !o)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full animate-slide-down border-b border-slate-200 bg-white shadow-lg lg:hidden"
        >
          <div className="container-page flex flex-col py-3">
            {NAV.map((item) =>
              !item.href ? (
                <span
                  key={item.label}
                  aria-disabled="true"
                  className="cursor-default rounded-lg px-3 py-3 text-base font-medium text-slate-800"
                >
                  {item.label}
                </span>
              ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-3 text-base font-medium",
                  pathname === item.href ? "bg-brand-lighter/40 text-[#c2185b]" : "text-slate-800 hover:bg-slate-50"
                )}
              >
                {item.label}
              </Link>
              )
            )}
            <button type="button" onClick={signUp} className="btn-primary mt-3 w-full">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
