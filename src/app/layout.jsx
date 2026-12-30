import "./globals.css";
import { site } from "@/lib/site";
import { absUrl, defaultImage, siteUrl } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nivaan Technologies | Computer Repair, CCTV & Printer Services",
  description:
    "Nivaan Technologies repairs computers and laptops, installs CCTV systems, and services printers in Serampore and Hooghly, West Bengal. Fast doorstep service, fair prices and trained technicians.",
  applicationName: site.name,
  keywords: [
    "computer repair Serampore",
    "laptop repair Hooghly",
    "CCTV installation Serampore",
    "CCTV maintenance",
    "printer repair Serampore",
    "printer refill",
    "networking setup",
    "server maintenance",
    "Nivaan Technologies",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Computer and CCTV repair services",
  alternates: { canonical: absUrl("/") },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: absUrl("/"),
    title: "Nivaan Technologies | Computer Repair, CCTV & Printer Services",
    description:
      "Doorstep computer repair, CCTV installation and maintenance, networking, server care and printer service in Serampore, Hooghly. Free check-up and clear price before work starts.",
    images: [
      {
        url: absUrl(defaultImage),
        width: 1248,
        height: 832,
        alt: "Nivaan Technologies technician repairing a desktop computer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nivaan Technologies | Computer Repair, CCTV & Printer Services",
    description:
      "Doorstep computer repair, CCTV installation and maintenance, networking, server care and printer service in Serampore, Hooghly.",
    images: [absUrl(defaultImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/logo.webp", apple: "/logo.webp" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  description:
    "Computer repair, CCTV installation and maintenance, networking, server care and printer service for homes and offices.",
  url: siteUrl,
  telephone: site.phoneRaw,
  email: site.email,
  image: absUrl("/logo.webp"),
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "68/B/1 A P Ghosh Road",
    addressLocality: "Serampore",
    addressRegion: "West Bengal",
    postalCode: "712204",
    addressCountry: "IN",
  },
  areaServed: ["Serampore", "Hooghly", "West Bengal"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "20:00",
    },
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Computer and laptop repair" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "CCTV installation and maintenance" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Printer repair, refill and AMC" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Networking and Wi-Fi setup" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Server maintenance" } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
