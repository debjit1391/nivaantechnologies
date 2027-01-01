import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";
import { serviceCategories } from "@/lib/services";

export default function Services() {
  const items = serviceCategories.map((c) => ({
    title: c.title,
    summary: c.excerpt,
    image: c.image,
    imageAlt: c.imageAlt,
    href: `/services/${c.slug}`,
    icon: c.icon,
  }));

  return (
    <section id="services" className="relative overflow-hidden bg-navy-mist/60 py-16 sm:py-24">
      {/* Soft brand glow, same as the contact section */}
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
            <Sparkles className="h-4 w-4 text-[#2f6fe0]" />
            Our Services
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl md:text-[2.75rem]">
            Complete Repair Services For{" "}
            <br className="hidden sm:inline" />
            Every Home &amp; Business
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Computer repair, networking, server care, CCTV maintenance and printer service — all
            under one roof.
          </p>
        </Reveal>

        {/* Main service cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.href} delay={(i % 3) * 110} className="h-full">
              <ServiceCard
                item={item}
                cardBg="bg-white shadow-[0_1px_2px_rgba(8,28,61,0.04)]"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white shadow-lg shadow-navy/20 transition hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            View All Services
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Bottom line */}
        <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-slate-600 sm:text-[15px]">
          <span className="rounded-full bg-[#2f6fe0] px-3 py-0.5 text-xs font-bold text-white">Free</span>
          Not sure what is wrong? Tell us the problem and get a free check-up.
          <a href="#booking" className="font-bold text-[#2f6fe0] underline underline-offset-4 transition hover:text-navy">
            Book a Visit
          </a>
        </p>
      </div>
    </section>
  );
}
