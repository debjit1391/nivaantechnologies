import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";
import { blogs, formatDate } from "@/lib/blogs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog | Repair Tips & Tech Insights | Nivaan Technologies",
  description:
    "Simple guides on computer repair, CCTV installation, printer service and tech care from the Nivaan Technologies team in Serampore, Hooghly.",
  path: "/blog",
  keywords: [
    "computer repair tips",
    "CCTV installation guide",
    "printer maintenance tips",
    "laptop battery replacement",
    "virus protection tips",
    "Nivaan Technologies blog",
  ],
  image: blogs[0].image,
  imageAlt: blogs[0].imageAlt,
});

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

export default function BlogListPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f4f5f8] pb-16 pt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy transition hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>

            <div className="mx-auto mt-8 max-w-2xl text-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
                <Asterisk className="h-4 w-4 text-[#2f6fe0]" />
                Our Blog
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
                Repair Tips &amp; Tech Insights
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Simple guides on computer repair, CCTV and printer care from our technicians.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
            {blogs.map((post) => (
              <Reveal key={post.slug}>
                <article className="flex h-full flex-col rounded-[22px] bg-[#f7f8fb] p-5 ring-1 ring-navy/5 transition hover:-translate-y-1 hover:shadow-lg">
                  <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/11] overflow-hidden rounded-2xl">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col px-1 pt-5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
                      <span className="font-bold uppercase tracking-[0.16em] text-[#2f6fe0]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold leading-snug text-navy">
                      <Link href={`/blog/${post.slug}`} className="transition hover:text-brand">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                    <div className="mt-auto pt-5">
                      <div className="border-t border-navy/10 pt-4">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group inline-flex items-center gap-2 text-sm font-bold text-[#2f6fe0] transition hover:text-navy"
                        >
                          Read More
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
