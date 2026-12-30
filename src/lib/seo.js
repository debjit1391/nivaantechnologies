import { site } from "./site";

// Set NEXT_PUBLIC_SITE_URL in .env.local to your live domain (for example https://www.yourdomain.com).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/+$/, "");

export const defaultImage = "/services/computer-hardware-1.jpg";

export function absUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Build SEO metadata for one page: title, description, canonical link,
 * Open Graph (WhatsApp, Facebook) and Twitter/X card tags.
 */
export function pageMeta({
  title,
  description,
  path = "/",
  image = defaultImage,
  imageAlt,
  type = "website",
  keywords = [],
  article,
}) {
  const url = absUrl(path);
  const imageUrl = image.startsWith("http") ? image : absUrl(image);
  const alt = imageAlt || title;

  return {
    title,
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: site.name,
      url,
      title,
      description,
      images: [{ url: imageUrl, width: 1248, height: 832, alt }],
      ...(article || {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
