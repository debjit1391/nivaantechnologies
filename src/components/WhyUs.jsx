import Image from "next/image";
import { ArrowRight, BadgeCheck, ShieldCheck, Wrench } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: BadgeCheck,
    title: "Trusted Repair Professionals",
    text: "Our trained and experienced technicians fix laptops, cameras and printers with care and attention to detail.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Parts & Equipment",
    text: "We use reliable parts, genuine consumables and modern tools to give you a repair that lasts.",
  },
];

function Asterisk({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
      <g transform="translate(50 50)">
        {[0, 45, 90, 135].map((deg) => (
          <rect key={deg} x="-11" y="-46" width="22" height="92" rx="6" transform={`rotate(${deg})`} />
        ))}
      </g>
    </svg>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* Oval photo collage */}
        <Reveal variant="left" className="relative mx-auto w-full max-w-lg">
          {/* Big circle */}
          <div className="relative aspect-square w-[80%] overflow-hidden rounded-full ring-2 ring-brand ring-offset-[6px] ring-offset-white">
            <Image
              src="/whyus-1.png"
              alt="Technician repairing a laptop"
              fill
              sizes="(max-width: 1024px) 60vw, 380px"
              className="object-cover"
            />
          </div>

          {/* Small circle, overlapping */}
          <div className="absolute -bottom-4 -right-2 aspect-square w-[56%] overflow-hidden rounded-full border-[6px] border-white shadow-[0_18px_50px_rgba(8,28,61,0.22)] ring-2 ring-navy/10">
            <Image
              src="/whyus-2.png"
              alt="Technician installing a CCTV camera"
              fill
              sizes="(max-width: 1024px) 45vw, 280px"
              className="object-cover"
            />
          </div>

          {/* Accents */}
          <Asterisk className="absolute right-[2%] top-[2%] h-20 w-20 animate-float-slow text-brand sm:h-24 sm:w-24" />
          <span className="absolute bottom-[22%] left-[6%] h-3 w-3 rounded-full bg-brand" />
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="absolute -bottom-10 left-[24%] h-10 w-10 text-navy"
            fill="currentColor"
          >
            <path d="M12 0c.6 7.2 4.8 11.4 12 12-7.2.6-11.4 4.8-12 12-.6-7.2-4.8-11.4-12-12C7.2 11.4 11.4 7.2 12 0Z" />
          </svg>
        </Reveal>

        {/* Text */}
        <Reveal variant="right" delay={120} className="relative text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-1.5 text-sm font-semibold text-navy shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Why Choose Nivaan
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl md:text-[2.6rem]">
            Service with care, quality &amp; consistency
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base lg:mx-0">
            We provide dependable repair and installation services for homes, shops and offices.
            Our trained team fixes the problem right the first time.
          </p>

          <div className="mt-8 text-left">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`flex gap-5 py-6 ${i > 0 ? "border-t border-navy/10" : ""}`}
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/25">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{f.title}</h3>
                    <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-slate-600">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#contact"
            className="group mt-4 inline-flex items-center gap-3 rounded-full bg-navy pl-7 pr-2 py-2 text-sm font-bold text-white shadow-lg shadow-navy/20 transition hover:bg-brand"
          >
            More About Us
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy transition group-hover:translate-x-1 group-hover:text-brand">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <span className="absolute -right-2 bottom-24 h-2.5 w-2.5 rounded-full bg-brand" />
          <Wrench aria-hidden="true" className="pointer-events-none absolute -right-4 top-4 hidden h-10 w-10 rotate-12 text-navy/10 lg:block" />
        </Reveal>
      </div>
    </section>
  );
}
