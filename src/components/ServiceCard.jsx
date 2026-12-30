import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Wrench } from "lucide-react";
import { serviceIcons } from "./serviceIcons";

export default function ServiceCard({ item, cardBg = "bg-[#f4f6fa]" }) {
  const Icon = serviceIcons[item.icon] || Wrench;

  return (
    <article
      className={`group flex h-full flex-col rounded-[22px] p-4 ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(8,28,61,0.12)] ${cardBg}`}
    >
      <Link href={item.href} className="relative block aspect-[16/11] overflow-hidden rounded-2xl">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30">
          <Icon className="h-5 w-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-5">
        <h3 className="text-lg font-bold leading-snug text-navy">
          <Link href={item.href} className="transition hover:text-brand">
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
        <div className="mt-auto pt-5">
          <Link
            href={item.href}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-navy transition group-hover:text-brand"
          >
            Read More
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white transition group-hover:translate-x-1">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
