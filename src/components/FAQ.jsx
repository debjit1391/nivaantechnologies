"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Do you come to my home or office?",
    a: "Yes. We offer doorstep visits for computers, printers and CCTV across the city. Some motherboard-level repairs are done at our shop for better tools and safety.",
  },
  {
    q: "How fast can you fix a laptop?",
    a: "Most common issues like screen, battery, keyboard, virus removal and software install are done the same day. Board-level repair may take 1 to 2 days.",
  },
  {
    q: "Do you give a warranty on repairs?",
    a: "Yes. Every repair and CCTV installation comes with a 90-day service warranty on parts and workmanship.",
  },
  {
    q: "How much does a CCTV installation cost?",
    a: "The price depends on the number of cameras, camera type and cable length. We do a free site survey and give you a full quote before we start.",
  },
  {
    q: "Can you recover data from a dead computer?",
    a: "In most cases, yes. We handle crashed drives, formatted drives and water-damaged laptops. We check the drive first and tell you if recovery is possible.",
  },
  {
    q: "Do you offer yearly maintenance for offices?",
    a: "Yes. Our Annual Maintenance Contracts (AMC) cover computers, printers and CCTV with priority visits and scheduled checks.",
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

export default function FAQ() {
  const [open, setOpen] = useState(1);

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
        {/* Left: heading + help card */}
        <Reveal variant="left" className="flex flex-col justify-between gap-12">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
              <Asterisk className="h-4 w-4 text-[#2f6fe0]" />
              Frequently Asked Questions
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Answers to your common repair questions.
            </h2>

            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-slate-600 lg:mx-0">
              Have questions about computer repair, CCTV or printer service? Here are answers to
              some of the most common questions from our clients.
            </p>
          </div>

          <div className="flex overflow-hidden rounded-[24px] bg-[#14171b] text-left">
            <div className="relative hidden w-[38%] shrink-0 sm:block">
              <Image
                src="/whyus-1.png"
                alt="Technician repairing a laptop"
                fill
                sizes="(max-width: 640px) 0px, 240px"
                className="object-cover"
              />
            </div>
            <div className="p-7 sm:p-8">
              <h3 className="text-xl font-bold text-white">Still Have a Question?</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                Our technicians are ready to help you choose the right fix or service for your
                home or office.
              </p>
              <a
                href={`tel:${site.phoneRaw}`}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#6ea8ff]"
              >
                Call Now: {site.phoneDisplay}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right: accordion panel */}
        <Reveal variant="right" delay={140} className="space-y-3 rounded-[28px] bg-[#f4f5f8] p-4 sm:p-5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl bg-white px-4 py-5 shadow-[0_1px_2px_rgba(8,28,61,0.04)] sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="min-w-0 text-base font-semibold text-navy sm:text-lg">
                    {i + 1}. {f.q}
                  </span>
                  <span className="shrink-0 text-[#2f6fe0]">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-4 border-t border-navy/10 pt-4 text-[15px] leading-relaxed text-slate-600">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
