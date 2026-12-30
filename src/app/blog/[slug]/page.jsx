import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { blogs, formatDate, getBlog } from "@/lib/blogs";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post)
    return pageMeta({ title: "Blog | Nivaan Technologies", description: "Repair tips and tech insights", path: "/blog" });
  return pageMeta({
    title: `${post.title} | Nivaan Technologies Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
    keywords: [post.title, post.category, "repair tips", "Serampore", "Hooghly", "Nivaan Technologies"],
    article: {
      publishedTime: post.date,
      authors: [site.name],
      section: post.category,
      tags: [post.category],
    },
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();

  const others = blogs.filter((b) => b.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <article>
          {/* Header */}
          <section className="bg-[#f4f5f8] pb-14 pt-14">
            <div className="mx-auto max-w-4xl px-5 text-center sm:px-8 sm:text-left">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy transition hover:text-brand"
              >
                <ArrowLeft className="h-4 w-4" /> All Blogs
              </Link>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#2f6fe0]">
                {post.category}
              </p>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl md:text-5xl">
                {post.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-500 sm:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" /> {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {post.readTime}
                </span>
                <span>By Nivaan Technologies</span>
              </div>
            </div>
          </section>

          {/* Cover image + body */}
          <section className="bg-white pb-16 pt-2">
            <div className="mx-auto max-w-4xl px-5 sm:px-8">
              <div className="overflow-hidden rounded-[24px] shadow-[0_18px_50px_rgba(8,28,61,0.12)]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1248}
                  height={832}
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="h-auto w-full"
                  priority
                />
              </div>

              <div className="mt-10">
                <p className="text-lg font-medium leading-relaxed text-navy">{post.excerpt}</p>

                <div className="mt-8">
                  {post.content.map((block, i) => {
                    if (block.type === "h2") {
                      return (
                        <h2
                          key={i}
                          className="mt-9 text-2xl font-extrabold tracking-tight text-navy"
                        >
                          {block.text}
                        </h2>
                      );
                    }
                    if (block.type === "ul") {
                      return (
                        <ul key={i} className="mt-4 space-y-2.5">
                          {block.items.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-slate-600">
                              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={i} className="mt-4 text-base leading-relaxed text-slate-600">
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 flex flex-col items-center gap-5 rounded-[24px] bg-navy p-6 text-center sm:flex-row sm:items-center sm:justify-between sm:p-8 sm:text-left">
                <div>
                  <h3 className="text-xl font-bold text-white">Need help with this problem?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Call our team or book a doorstep visit. We give a clear price before we start.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap justify-center gap-3">
                  <a
                    href={`tel:${site.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy-mist"
                  >
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <Link
                    href="/#booking"
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
                  >
                    Book a Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </article>

        {/* More articles */}
        <section className="bg-[#f4f5f8] py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-navy sm:text-left">More Articles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-navy/5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={b.image}
                      alt={b.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2f6fe0]">
                      {b.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold leading-snug text-navy transition group-hover:text-brand">
                      {b.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-[#2f6fe0]">
                      Read More
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
