import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ServicesHero from "@/components/ServicesHero";
import ServiceList from "@/components/ServiceList";
import { childImage, getCategory, serviceCategories } from "@/lib/services";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return serviceCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return pageMeta({ title: "Our Services | Nivaan Technologies", description: "Our services", path: "/services" });
  return pageMeta({
    title: `${cat.title} in Serampore | Nivaan Technologies`,
    description: cat.excerpt,
    path: `/services/${cat.slug}`,
    image: cat.image,
    imageAlt: cat.imageAlt,
    keywords: [
      cat.title,
      cat.menuTitle,
      ...cat.children.slice(0, 8).map((c) => c.title),
      "Serampore",
      "Hooghly",
    ],
  });
}

export default async function ServiceCategoryPage({ params }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const items = cat.children.map((ch, i) => ({
    title: ch.title,
    summary: ch.summary,
    image: childImage(cat, i),
    imageAlt: `${ch.title} service by Nivaan Technologies`,
    href: `/services/${cat.slug}/${ch.slug}`,
    icon: cat.icon,
  }));

  return (
    <>
      <Navbar />
      <main>
        <ServicesHero
          title={cat.title}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: cat.menuTitle },
          ]}
          image={cat.image}
          imageAlt={cat.imageAlt}
        />

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="mx-auto mb-12 max-w-3xl text-center text-base leading-relaxed text-slate-600">
              {cat.intro}
            </p>

            <ServiceList items={items} />

            <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-[22px] bg-navy px-6 py-7 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Need help choosing the right service?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">
                  Call our team and get a free check-up and a clear price before work starts.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-center gap-3">
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy-mist"
                >
                  <Phone className="h-4 w-4" /> {site.phoneDisplay}
                </a>
                <Link
                  href="/#booking"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
                >
                  Book a Service <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
