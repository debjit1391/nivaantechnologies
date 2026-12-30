import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ServicesHero from "@/components/ServicesHero";
import ServiceList from "@/components/ServiceList";
import { serviceCategories } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Services | Computer, CCTV, Server & Printer Repair | Nivaan Technologies",
  description:
    "Full list of services from Nivaan Technologies: computer repair, networking, cloud and security, server maintenance, CCTV maintenance and printer service and AMC in Serampore, Hooghly.",
  path: "/services",
  keywords: [
    "computer repair services",
    "CCTV maintenance services",
    "printer services and AMC",
    "server maintenance",
    "network setup Serampore",
    "Nivaan Technologies services",
  ],
  imageAlt: "Nivaan Technologies service categories",
});

export default function ServicesPage() {
  const items = serviceCategories.map((c) => ({
    title: c.title,
    summary: c.excerpt,
    image: c.image,
    imageAlt: c.imageAlt,
    href: `/services/${c.slug}`,
    icon: c.icon,
  }));

  return (
    <>
      <Navbar />
      <main>
        <ServicesHero
          title="Our Services"
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          image="/services/computer-hardware-1.jpg"
          imageAlt="Nivaan Technologies technician repairing a desktop computer"
        />

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="mx-auto mb-12 max-w-2xl text-center text-base leading-relaxed text-slate-600">
              Choose a main service to see the full list of work we cover. Every service has its
              own detail page with what is included.
            </p>
            <ServiceList items={items} />
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
