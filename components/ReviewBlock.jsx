import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";

// Отзывы клиентов живут в базе одним списком: content.reviews = [{ id, author, source, rating,
// status, date ("ГГГГ-ММ"), text, cardId, postSlug, screenshot?: { url, w, h } }]. Карточка портфолио
// находит свой отзыв по cardId, пост блога — по postSlug: отзыв хранится один раз и показывается везде одинаково.
// Есть screenshot — показываем настоящий скриншот с площадки (видно, что отзыв живой), текст остаётся
// в разметке для поисковиков и экранных дикторов. Нет — показываем текст карточкой.
export function findReview(content, { cardId, postSlug }) {
  return (content?.reviews || []).find(
    (r) => r?.text && ((cardId && r.cardId === cardId) || (postSlug && r.postSlug === postSlug))
  );
}

function monthYear(date) {
  const m = /^(\d{4})-(\d{2})/.exec(date || "");
  if (!m) return "";
  const s = new Date(Number(m[1]), Number(m[2]) - 1, 1).toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  return s.replace(/\s*г\.?$/, "");
}

function Stars({ rating }) {
  if (!rating) return null;
  return (
    <div className="flex items-center gap-0.5" aria-label={`Оценка ${rating} из 5`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-[#E8A05B] text-[#E8A05B]" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function ReviewBlock({ review, className = "" }) {
  if (!review?.text) return null;
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  const paragraphs = review.text.split("\n\n");
  const shot = review.screenshot?.url && review.screenshot?.w && review.screenshot?.h ? review.screenshot : null;

  if (shot) {
    const when = monthYear(review.date);
    return (
      <figure className={`bg-[#FBF6EE] p-3 sm:p-4 ${className}`}>
        <figcaption className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#787878]">
            Отзыв клиента{review.source ? ` на ${review.source}` : ""}
          </span>
          <span className="text-xs text-[#787878]">
            {["скриншот", when].filter(Boolean).join(" · ")}
          </span>
        </figcaption>
        <a
          href={shot.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-[#E6E1D7] bg-white shadow-sm"
          title="Открыть скриншот в полном размере"
        >
          <Image
            src={shot.url}
            alt={`Скриншот отзыва${review.author ? ` (${review.author})` : ""}${review.source ? ` на ${review.source}` : ""}: ${review.status || ""}, оценка ${rating} из 5`}
            width={shot.w}
            height={shot.h}
            sizes="(max-width: 640px) 100vw, 900px"
            className="block h-auto w-full"
          />
        </a>
        <div className="mt-2 px-1 text-xs text-[#787878] sm:hidden">Нажмите на скриншот, чтобы увеличить</div>
        <blockquote className="sr-only">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {review.author && <p>— {review.author}{review.source ? `, ${review.source}` : ""}</p>}
        </blockquote>
      </figure>
    );
  }

  const meta = [review.author, review.source && `отзыв на ${review.source}`, monthYear(review.date)].filter(Boolean).join(" · ");
  return (
    <figure className={`border-l-2 border-[#E8A05B] bg-[#FBF6EE] px-5 py-5 sm:px-6 ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="text-xs font-semibold tracking-wider uppercase text-[#787878]">Отзыв клиента</div>
        <Stars rating={rating} />
        {review.status && <div className="text-xs text-[#787878]">{review.status}</div>}
      </div>
      <blockquote className="mt-3 space-y-2 text-sm leading-relaxed text-[#333333]">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </blockquote>
      {meta && <figcaption className="mt-3 text-sm font-medium text-[#4A4A4A]">{meta}</figcaption>}
    </figure>
  );
}
