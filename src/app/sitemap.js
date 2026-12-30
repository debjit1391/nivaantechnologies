import { blogs } from "@/lib/blogs";
import { serviceCategories } from "@/lib/services";
import { absUrl } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();

  const staticPages = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/blog", priority: 0.8 },
  ];

  const categoryPages = serviceCategories.map((cat) => ({
    path: `/services/${cat.slug}`,
    priority: 0.8,
  }));

  const childPages = serviceCategories.flatMap((cat) =>
    cat.children.map((ch) => ({
      path: `/services/${cat.slug}/${ch.slug}`,
      priority: 0.7,
    }))
  );

  const blogPages = blogs.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.6,
    lastModified: new Date(post.date),
  }));

  return [...staticPages, ...categoryPages, ...childPages, ...blogPages].map((p) => ({
    url: absUrl(p.path),
    lastModified: p.lastModified || now,
    changeFrequency: p.path === "/" || p.path === "/blog" ? "weekly" : "monthly",
    priority: p.priority,
  }));
}
