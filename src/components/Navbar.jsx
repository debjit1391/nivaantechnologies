"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import MobileTabBar from "./MobileTabBar";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  // Section links stay on the home page, even from the other pages.
  const to = (href) => (href.startsWith("/") || isHome ? href : `/${href}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {scrolled && <div className="h-20" aria-hidden="true" />}
      <header
        className={`inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "fixed animate-header-down bg-white/90 shadow-[0_8px_30px_rgba(8,28,61,0.08)] backdrop-blur-xl"
            : "relative bg-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href={to("#home")} className="flex items-center gap-3" aria-label="Nivaan Technologies home">
            <img src="/logo.webp" alt="Nivaan Technologies logo" className="h-12 w-auto rounded-lg" />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-lg font-extrabold tracking-tight text-navy">NIVAAN</span>
              <span className="text-[11px] font-bold tracking-[0.22em] text-brand">TECHNOLOGIES</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={to(link.href)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-navy-mist hover:text-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.phoneRaw}`}
              className="flex items-center gap-2 text-sm font-bold text-navy transition hover:text-brand"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <a
              href={to("#booking")}
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Book a Service
            </a>
          </div>

          <a
            href={`tel:${site.phoneRaw}`}
            aria-label={`Call Nivaan Technologies at ${site.phoneDisplay}`}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/25 lg:hidden"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>
      </header>

      <MobileTabBar />
    </>
  );
}
