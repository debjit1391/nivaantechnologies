import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { serviceCategories } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="bg-navy-deep pt-16 text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-flex rounded-xl bg-white p-2">
            <img src="/logo.webp" alt="Nivaan Technologies logo" className="h-14 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Nivaan Technologies is your local partner for computer repair, CCTV installation and
            printer service. Fast, honest and warranty-backed.
          </p>
        </div>

        <div>
          <h3 className="text-base font-extrabold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href.startsWith("/") ? l.href : `/${l.href}`} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-extrabold text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceCategories.map((s) => (
              <li key={s.slug}>
                <a href={`/services/${s.slug}`} className="transition hover:text-white">
                  {s.menuTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-extrabold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`tel:${site.phoneRaw}`} className="transition hover:text-white">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${site.email}`} className="break-all transition hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{site.address}</span>
            </li>
          </ul>
          <a
            href="/#booking"
            className="mt-6 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Book a Service
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 pb-28 pt-6 text-xs text-white/55 sm:px-8 lg:pb-6">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
