import Link from "next/link";
import Image from "next/image";

export default function ServicesHero({ title, crumbs, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <Image
        src={image}
        alt={imageAlt || ""}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy/40" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 text-center sm:px-8 sm:py-20 sm:text-left lg:py-24">
        <h1 className="mx-auto max-w-3xl break-words sm:mx-0 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-white/70 sm:justify-start"
        >
          {crumbs.map((c, i) => (
            <span key={`${c.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span className="text-white/40">/</span>}
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white/95">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
