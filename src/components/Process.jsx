import { CalendarCheck, ClipboardCheck, PhoneCall, Wrench } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Tell us the problem",
    text: "Call or send the booking form. Describe the fault and share photos if you can.",
  },
  {
    icon: CalendarCheck,
    step: "02",
    title: "Get a clear quote",
    text: "We check the device and give you a price and time before any work starts.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "We fix it",
    text: "Our technician repairs it at your place, or at our shop for deep board-level work.",
  },
  {
    icon: ClipboardCheck,
    step: "04",
    title: "Test & warranty",
    text: "We test everything with you, hand over a warranty slip, and stay available after service.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-navy-deep py-16 sm:py-24 text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-navy-soft/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand">How It Works</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Simple process. No surprises.
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Four steps from first call to a working device.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                as="li"
                key={s.step}
                delay={i * 110}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition hover:-translate-y-1 hover:border-brand/50 hover:bg-white/10"
              >
                <span className="absolute right-6 top-6 text-4xl font-extrabold text-white/10">{s.step}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
