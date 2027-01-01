"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";

export default function ServiceList({ items, pageSize = 3, cardBg }) {
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const visible = items.slice((page - 1) * pageSize, page * pageSize);

  const goTo = (next) => {
    if (next < 1 || next > totalPages || next === page) return;
    setPage(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const btnBase =
    "flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-bold transition";

  return (
    <div ref={topRef} className="scroll-mt-28">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <Reveal key={`${page}-${item.href}`} delay={i * 110} className="h-full">
            <ServiceCard item={item} cardBg={cardBg} />
          </Reveal>
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Services pagination"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
            className={`${btnBase} bg-white text-navy ring-1 ring-navy/10 hover:bg-navy-mist disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={`${btnBase} ${
                n === page
                  ? "bg-navy text-white shadow-lg shadow-navy/20"
                  : "bg-white text-navy ring-1 ring-navy/10 hover:bg-navy-mist"
              }`}
            >
              {n}
            </button>
          ))}

          <button
            type="button"
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
            className={`${btnBase} bg-white text-navy ring-1 ring-navy/10 hover:bg-navy-mist disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
