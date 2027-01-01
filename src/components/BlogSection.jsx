import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { blogs } from "@/lib/blogs";
import Reveal from "./Reveal";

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

export default function BlogSection() {
  const posts = blogs.slice(0, 3);

  return (
    <section id="blog" className="bg-[#f4f5f8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
            <Asterisk className="h-4 w-4 text-[#2f6fe0]" />
            Latest Blog
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl md:text-[2.75rem]">
            Repair Tips &amp; Tech Insights for Your Home &amp; Office
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Simple guides on computer repair, CCTV and printer care from our technicians.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal
              as="article"
              key={post.slug}
              delay={i * 120}
              className="flex flex-col rounded-[22px] bg-white p-5 shadow-[0_1px_2px_rgba(8,28,61,0.04)] ring-1 ring-navy/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/11] overflow-hidden rounded-2xl">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col px-1 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2f6fe0]">
                  {post.category}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug text-navy">
                  <Link href={`/blog/${post.slug}`} className="transition hover:text-brand">
                    {post.title}
                  </Link>
                </h3>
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
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-bold text-white shadow-lg shadow-navy/20 transition hover:bg-brand"
          >
            View All Blogs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
