"use client";

import Link from "next/link";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  return (
    <header className="border-b border-border/60 bg-surface/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="container-page flex items-center justify-between py-3.5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-brand flex items-center justify-center text-white text-sm font-bold">
            V
          </div>
          <span className="font-semibold text-base sm:text-lg text-ink">
            Viral Gee
          </span>
        </Link>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm text-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Auth actions */}
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <Link
            href="/login"
            className="text-muted hover:text-ink transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-white font-medium hover:opacity-90 transition-colors shadow-soft"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
