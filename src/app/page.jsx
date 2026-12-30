import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Nivaan Technologies | Computer Repair, CCTV & Printer Services in Serampore",
  description:
    "Computer and laptop repair, CCTV installation and maintenance, printer service, networking and server care at your doorstep in Serampore, Hooghly. Same-day service, 90-day warranty and free check-up.",
  path: "/",
  keywords: [
    "computer repair Serampore",
    "laptop repair near me",
    "CCTV installation Serampore",
    "CCTV repair Hooghly",
    "printer repair Serampore",
    "printer refill near me",
    "Wi-Fi setup",
    "data recovery Serampore",
    "Nivaan Technologies",
  ],
  imageAlt: "Nivaan Technologies technician repairing a desktop computer",
});

const strip = [
  "Laptop Screen Repair",
  "CCTV Installation",
  "Printer Refill",
  "Data Recovery",
  "Wi-Fi Setup",
  "SSD Upgrade",
  "Virus Removal",
  "CCTV AMC",
  "Doorstep Service",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Marquee strip */}
        <div className="overflow-hidden border-y border-navy/5 bg-navy py-4 text-white">
          <div className="flex w-max animate-marquee gap-10 pr-10">
            {[...strip, ...strip].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-wider text-white/85">
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
            ))}
          </div>
        </div>

        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <WhyUs />
        </Reveal>
        <Reveal>
          <Process />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <FAQ />
        </Reveal>
        <Reveal>
          <BookingForm />
        </Reveal>
        <Reveal>
          <BlogSection />
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
