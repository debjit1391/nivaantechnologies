import { ArrowRight, BadgeCheck, Clock, Phone } from "lucide-react";
import { site } from "@/lib/site";

const trustItems = [
  { icon: Clock, title: "Same-Day Service", text: "Fast & Reliable Doorstep Service" },
  { icon: BadgeCheck, title: "Certified Technicians", text: "Experienced & Skilled Professionals" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f3f5f9]">
      <div className="grid w-full lg:h-[calc(100vh-5rem)] lg:min-h-[620px] lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left: content */}
        <div className="relative flex items-center overflow-hidden px-5 pb-10 pt-10 sm:px-10 sm:pb-14 sm:pt-16 lg:py-20 lg:pl-[max(4rem,calc((100vw-1280px)/2+2rem))] lg:pr-12">
          {/* Soft decoration */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#2f6fe0]/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 top-0 h-44 w-44 rounded-[45%] bg-[#2f6fe0]/20" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-navy/5 blur-3xl" />

          <div className="relative w-full max-w-xl text-center sm:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/70 px-4 py-1.5 text-xs font-bold tracking-wide text-navy backdrop-blur">
              Fast <span className="text-[#2f6fe0]">•</span> Reliable{" "}
              <span className="text-[#2f6fe0]">•</span> Professional
            </span>

            <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl xl:text-6xl">
              Expert Repair{" "}
              <br className="hidden sm:inline" />
              Solutions for Your{" "}
              <br className="hidden sm:inline" />
              <span className="text-[#2463d4]">Home &amp; Office</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              From laptop and desktop repair to HD CCTV installation and printer service, Nivaan
              Technologies brings trusted doorstep support for homes and businesses.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:justify-start">
              <a
                href="#booking"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold text-white shadow-xl shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Book an Appointment
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>

              <a
                href={`tel:${site.phoneRaw}`}
                className="group inline-flex items-center gap-3 text-sm font-bold text-navy transition hover:text-brand"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2463d4] text-white shadow-lg shadow-[#2463d4]/30 transition group-hover:bg-brand">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Call Now
                  </span>
                  <span className="text-base">{site.phoneDisplay}</span>
                </span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-5 text-left sm:grid-cols-2">
              {trustItems.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/20 bg-white/70 text-navy">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[15px] font-extrabold text-navy xl:whitespace-nowrap">{title}</span>
                    <span className="mt-1 text-xs font-medium leading-snug text-slate-500 xl:whitespace-nowrap">{text}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: service photo */}
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-0">
          <img
            src="/whyus-2.png"
            alt="Nivaan Technologies technician installing a CCTV camera"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy-deep/10 lg:via-transparent lg:to-transparent" />

          {/* Emergency help card */}
          <div className="absolute bottom-4 right-4 z-10 w-[calc(100%-2rem)] max-w-[290px] rounded-2xl bg-[#1450b8] p-5 text-white shadow-2xl shadow-navy/30 sm:bottom-8 sm:right-8 sm:w-[290px] sm:p-6">
            <p className="text-lg font-extrabold leading-snug sm:text-xl">
              Need Urgent Repair Help?
            </p>
            <a
              href={`tel:${site.phoneRaw}`}
              className="group mt-4 flex items-center gap-3"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-2 ring-white/25 transition group-hover:bg-brand">
                <Phone className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold tracking-tight sm:text-xl">
                  {site.phoneDisplay}
                </span>
                <span className="text-xs font-medium text-white/75">Call Now</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
