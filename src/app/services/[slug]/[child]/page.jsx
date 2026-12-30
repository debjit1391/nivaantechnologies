import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ServicesHero from "@/components/ServicesHero";
import ServiceCard from "@/components/ServiceCard";
import { childImage, getCategory, serviceCategories } from "@/lib/services";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return serviceCategories.flatMap((cat) =>
    cat.children.map((ch) => ({ slug: cat.slug, child: ch.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, child } = await params;
  const cat = getCategory(slug);
  const index = cat ? cat.children.findIndex((c) => c.slug === child) : -1;
  if (!cat || index === -1)
    return pageMeta({ title: "Our Services | Nivaan Technologies", description: "Our services", path: "/services" });
  const item = cat.children[index];
  return pageMeta({
    title: `${item.title} | ${cat.menuTitle} | Nivaan Technologies`,
    description: item.summary,
    path: `/services/${cat.slug}/${item.slug}`,
    image: childImage(cat, index),
    imageAlt: `${item.title} service by Nivaan Technologies`,
    keywords: [
      item.title,
      ...(item.group ? [item.group] : []),
      cat.title,
      "Serampore",
      "Hooghly",
      "Nivaan Technologies",
    ],
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug, child } = await params;
  const cat = getCategory(slug);
  const index = cat ? cat.children.findIndex((c) => c.slug === child) : -1;
  if (!cat || index === -1) notFound();

  const item = cat.children[index];
  const image = childImage(cat, index);
  const related = cat.children
    .map((c, i) => ({ ...c, i }))
    .filter((c) => c.i !== index)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <ServicesHero
          title={item.title}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: cat.menuTitle, href: `/services/${cat.slug}` },
            { label: item.title },
          ]}
          image={cat.image}
          imageAlt={cat.imageAlt}
        />

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            {/* Main content */}
            <div className="text-center lg:text-left">
              <div className="overflow-hidden rounded-[24px] shadow-[0_18px_50px_rgba(8,28,61,0.12)]">
                <Image
                  src={image}
                  alt={`${item.title} service by Nivaan Technologies`}
                  width={1248}
                  height={832}
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="h-auto w-full"
                  priority
                />
              </div>

              <p className="mt-9 text-xs font-bold uppercase tracking-[0.18em] text-[#2f6fe0]">
                {cat.title}
                {item.group ? ` • ${item.group}` : ""}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                Overview
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-navy">{item.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{item.body}</p>

              <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-navy">
                What&apos;s Included
              </h2>
              <ul className="mt-5 grid gap-3 text-left sm:grid-cols-2">
                {item.includes.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl bg-[#f4f6fa] p-4 text-[15px] leading-snug text-slate-700 ring-1 ring-navy/5"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2f6fe0]/10 text-[#2f6fe0]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 text-center lg:text-left">
              <div className="rounded-[22px] bg-navy p-6 text-white">
                <h3 className="text-lg font-bold">Need this service?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Call us or send a message. We give a clear price before we start.
                </p>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy-mist"
                >
                  <Phone className="h-4 w-4" /> {site.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
                <Link
                  href="/#booking"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
                >
                  Book a Service <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-[22px] bg-[#f4f6fa] p-6 ring-1 ring-navy/5">
                <h3 className="text-base font-extrabold text-navy">
                  All Services in This Category
                </h3>
                <ul className="mt-4 space-y-1.5 pr-1 lg:max-h-[380px] lg:overflow-y-auto">
                  {cat.children.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/services/${cat.slug}/${c.slug}`}
                        className={`block rounded-lg px-3 py-2 text-sm leading-snug transition ${
                          c.slug === item.slug
                            ? "bg-navy font-bold text-white"
                            : "font-medium text-slate-600 hover:bg-white hover:text-navy"
                        }`}
                      >
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Related services */}
        {related.length > 0 && (
          <section className="bg-[#f4f5f8] py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                <h2 className="text-center text-2xl font-extrabold tracking-tight text-navy sm:text-left">
                  Related Services
                </h2>
                <Link
                  href={`/services/${cat.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#2f6fe0] transition hover:text-navy"
                >
                  View All <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <ServiceCard
                    key={r.slug}
                    item={{
                      title: r.title,
                      summary: r.summary,
                      image: childImage(cat, r.i),
                      imageAlt: `${r.title} service`,
                      href: `/services/${cat.slug}/${r.slug}`,
                      icon: cat.icon,
                    }}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
