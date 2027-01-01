"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Rakesh Sharma",
    role: "Shop owner",
    text: "Nivaan Technologies installed 8 CCTV cameras in my shop. The wiring is neat and I can watch everything from my phone. Good work at a fair price.",
  },
  {
    name: "Priya Menon",
    role: "Homemaker",
    text: "My laptop stopped turning on. They came home the same day, found a power fault, and fixed it. The bill was exactly what they quoted.",
  },
  {
    name: "Amit Verma",
    role: "Office manager",
    text: "Our office printer was down for days. Their technician repaired it in one visit and set up network printing for all our desks. Highly recommended.",
  },
  {
    name: "Sneha Patel",
    role: "Student",
    text: "My hard drive crashed before my exams. They recovered all my project files. Very calm and helpful team.",
  },
];

const pages = [
  [reviews[0], reviews[1]],
  [reviews[2], reviews[3]],
];

const stats = [
  { value: "98%", label: "Happy customers, glad to recommend us." },
  { value: "5,000+", label: "Repairs completed in homes and offices." },
  { value: "1,200+", label: "CCTV cameras installed and supported." },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setPage((p) => (p + 1) % pages.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="reviews" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand">Reviews</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Trusted by homes &amp; offices
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Real words from customers who called us for repair, CCTV and printer service.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.85fr_1fr] lg:items-stretch">
          {/* Reviews card */}
          <Reveal
            variant="left"
            className="flex min-w-0 flex-col rounded-[1.75rem] border border-navy/10 bg-white p-6 shadow-[0_20px_60px_rgba(8,28,61,0.06)] sm:p-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="overflow-hidden">
              <div
                className="flex w-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${page * 100}%)` }}
              >
                {pages.map((pair, pi) => (
                  <div key={pi} className="grid w-full shrink-0 gap-8 sm:grid-cols-2 sm:gap-0">
                    {pair.map((r, i) => (
                      <figure
                        key={r.name}
                        className={
                          i === 0
                            ? "sm:pr-9"
                            : "border-t border-navy/10 pt-8 sm:border-l sm:border-t-0 sm:pl-9 sm:pt-0"
                        }
                      >
                        <div className="flex gap-1" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <Star key={s} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>

                        <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-500">
                          “{r.text}”
                        </blockquote>

                        <div className="mt-6 border-t border-navy/10 pt-5">
                          <figcaption className="flex items-center justify-between gap-4">
                            <span className="flex items-center gap-3">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-soft to-navy text-sm font-extrabold text-white">
                                {r.name.charAt(0)}
                              </span>
                              <span className="flex flex-col leading-tight">
                                <span className="text-[15px] font-extrabold text-navy">{r.name}</span>
                                <span className="mt-0.5 text-xs font-medium text-slate-400">
                                  {r.role}
                                </span>
                              </span>
                            </span>
                            <Quote className="h-7 w-7 shrink-0 rotate-180 fill-yellow-400 text-yellow-400" />
                          </figcaption>
                        </div>
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination dots */}
            <div className="mt-auto flex items-center justify-center gap-2.5 pt-9">
              {pages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`Show review set ${i + 1}`}
                  aria-current={page === i ? "true" : undefined}
                  className={`rounded-full transition-all ${
                    page === i
                      ? "h-3.5 w-3.5 border-[3px] border-yellow-400 bg-white"
                      : "h-2.5 w-2.5 bg-navy/15 hover:bg-navy/30"
                  }`}
                />
              ))}
            </div>
          </Reveal>

          {/* Stats photo card */}
          <Reveal variant="right" delay={140} className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] bg-navy lg:min-h-0">
            <img
              src="/whyus-1.png"
              alt="Nivaan Technologies technician repairing a laptop"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy/70 to-navy-deep/90" />

            <div className="relative flex h-full flex-col justify-center gap-8 p-8 text-white sm:p-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</p>
                  <p className="mt-1.5 max-w-[230px] text-sm leading-snug text-white/80">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
