import { getSiteContent } from "@/lib/content";

// Читать базу при каждом запросе: иначе карта сайта застывает на момент выкладки
// и не видит объекты/посты, добавленные через админку.
export const dynamic = "force-dynamic";

const BASE_URL = "https://myhomestaging.ru";

function abs(urls) {
  const out = urls
    .filter((u) => typeof u === "string" && u && !u.startsWith("/dummy/"))
    .map((u) => (u.startsWith("http") ? u : `${BASE_URL}${u}`));
  return [...new Set(out)];
}

export default async function sitemap() {
  const content = await getSiteContent();
  const posts = (content?.blog?.posts || []).filter((p) => p.published);

  const contentUpdated = content?.updatedAt ? new Date(content.updatedAt) : new Date("2026-04-19");

  // Картинки в карте сайта (image sitemap) — Google по ним быстрее находит фото объектов.
  const cards = content?.portfolio?.cards || [];
  const homeImages = abs(cards.flatMap((c) => [c.beforeUrl, c.afterUrl]));
  const portfolioImages = abs(
    cards.flatMap((c) => {
      const list = (c.photos || []).filter(Boolean);
      return list.length ? list : [c.beforeUrl, c.afterUrl];
    })
  );

  const static_pages = [
    { url: BASE_URL, lastModified: contentUpdated, changeFrequency: "weekly", priority: 1, images: homeImages },
    { url: `${BASE_URL}/portfolio`, lastModified: contentUpdated, changeFrequency: "monthly", priority: 0.8, images: portfolioImages },
    { url: `${BASE_URL}/blog`, lastModified: contentUpdated, changeFrequency: "weekly", priority: 0.8 },
  ];

  const blog_pages = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
    images: abs(post.photos || []),
  }));

  return [...static_pages, ...blog_pages];
}
