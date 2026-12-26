"use client";

import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import { Calendar } from "lucide-react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import ReviewBlock, { findReview } from "@/components/ReviewBlock";
import BeforeBadge, { isBeforePhoto } from "@/components/BeforeBadge";
import LeadCta, { CaseCtaButton } from "@/components/LeadCta";

// photoMeta (необязательно): { [url]: { alt, w, h } } — своё описание фото и next/image (WebP/AVIF, нужный размер).
function Thumb({ url, alt, meta }) {
  if (meta?.[url]) {
    return <Image src={url} alt={meta[url].alt || alt} fill sizes="(max-width: 640px) 50vw, 300px" className="object-cover" />;
  }
  return <img src={url} alt={alt} className="h-full w-full object-cover" loading="lazy" />;
}

function PhotoSections({ post, postTitle }) {
  const sections = post.photoSections || [];
  const photos = (post.photos || []).filter(Boolean);
  const meta = post.photoMeta;

  if (sections.length > 0) {
    return (
      <div className="mt-6 space-y-4">
        {sections.map((section, si) => (
          <div key={si}>
            <div className="grid gap-2 grid-cols-2 sm:grid-cols-3">
              {(section.urls || []).map((url, idx) => (
                <div key={idx} className="relative overflow-hidden bg-[#E8DED6] aspect-[4/3]">
                  <Thumb url={url} meta={meta} alt={`Хоумстейджинг ${postTitle} — ${section.label.toLowerCase()}, фото ${idx + 1}`} />
                  {/* На фото — только «ДО» (решение 24.12): «После» не подписываем нигде. */}
                  {isBeforePhoto(url, post) && <BeforeBadge />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (photos.length === 0) return null;
  return (
    <div className="mt-6 grid gap-2 grid-cols-2 sm:grid-cols-3">
      {photos.map((url, idx) => (
        <div key={idx} className="relative overflow-hidden bg-[#E8DED6] aspect-[4/3]">
          <Thumb url={url} meta={meta} alt={`Хоумстейджинг ${postTitle} — фото ${idx + 1}`} />
          {isBeforePhoto(url, post) && <BeforeBadge />}
        </div>
      ))}
    </div>
  );
}

export default function BlogClient({ content }) {
  const router = useRouter();

  const handleNav = useCallback((id) => {
    if (id === "blog") return;
    if (id === "portfolio") { router.push("/portfolio"); return; }
    router.push("/");
  }, [router]);

  const { brand, blog, nav } = content || {};
  const publishedPosts = (blog?.posts || []).filter((p) => p.published);
  const navWithBlog = [...(nav || []), { id: "blog", label: "БЛОГ", isLink: true }];

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <SiteHeader brand={brand || {}} nav={navWithBlog} onNav={handleNav} activeSection="blog" />

      <main className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="font-display text-3xl tracking-tight text-[#333333] sm:text-4xl">Блог</h1>
        <p className="mt-2 text-base text-[#4A4A4A]">
          Статьи о хоумстейджинге от {brand?.person || "эксперта"}
        </p>

        <div className="mt-8 space-y-10">
          {publishedPosts.length === 0 && (
            <div className="m3-card p-8 text-center">
              <div className="text-lg font-medium text-[#333333]">Статей пока нет</div>
              <div className="mt-2 text-[#4A4A4A]">Скоро здесь появятся материалы о хоумстейджинге</div>
            </div>
          )}

          {publishedPosts.map((post) => (
            <article key={post.id} className="m3-card overflow-hidden p-6 sm:p-8">
              <h2 className="font-display text-xl tracking-tight text-[#333333] sm:text-2xl">
                {post.title}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-[#787878]">
                <Calendar className="h-3.5 w-3.5" />
                <span className="text-sm">
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString("ru-RU", { year: "numeric", month: "long", day: "numeric" })
                    : "Без даты"}
                </span>
              </div>

              <PhotoSections post={post} postTitle={post.title} />

              <ReviewBlock review={findReview(content, { postSlug: post.slug })} className="mt-6" />

              {post.content && (
                <div className="mt-6 space-y-3 text-sm text-[#4A4A4A] leading-relaxed">
                  {post.content.split("\n\n").map((paragraph, idx) => (
                    <p key={idx} className="whitespace-pre-line">{paragraph}</p>
                  ))}
                </div>
              )}

              <CaseCtaButton title={post.title} className="mt-6" />
            </article>
          ))}
        </div>

        {publishedPosts.length > 0 && <LeadCta className="mt-12" />}

        <footer className="mt-14 border-t border-[#E6E1D7] py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#333333]">{brand?.name}</div>
              <div className="mt-1 text-xs text-[#4A4A4A]/55">© {new Date().getFullYear()}</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
