"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HelpCircle, Home, Newspaper, Phone, Wrench } from "lucide-react";

const tabs = [
  { key: "home", label: "Home", href: "/#home", icon: Home },
  { key: "services", label: "Services", href: "/services", icon: Wrench },
  { key: "faq", label: "FAQ", href: "/#faq", icon: HelpCircle },
  { key: "blog", label: "Blog", href: "/blog", icon: Newspaper },
  { key: "contact", label: "Contact", href: "/#contact", icon: Phone },
];

export default function MobileTabBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [section, setSection] = useState("home");

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      const faq = document.getElementById("faq");
      const contact = document.getElementById("contact");
      let next = "home";
      if (faq && faq.getBoundingClientRect().top <= line) next = "faq";
      if (contact && contact.getBoundingClientRect().top <= line) next = "contact";
      setSection(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  let active = "home";
  if (pathname.startsWith("/services")) active = "services";
  else if (pathname.startsWith("/blog")) active = "blog";
  else if (isHome) active = section;

  return (
    <nav
      aria-label="Mobile navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-end justify-between rounded-[28px] border border-navy/10 bg-white px-2 pb-2 pt-3 shadow-[0_12px_40px_rgba(8,28,61,0.18)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.key;
          return (
            <a
              key={tab.key}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className="flex flex-1 flex-col items-center gap-1 rounded-2xl py-0.5"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${
                  isActive
                    ? "-translate-y-3 bg-navy text-white shadow-lg shadow-navy/30 ring-4 ring-white"
                    : "text-slate-400"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
              </span>
              <span
                className={`text-[11px] font-bold leading-none ${
                  isActive ? "text-navy" : "text-slate-500"
                }`}
              >
                {tab.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
