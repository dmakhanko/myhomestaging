import React from "react";
import { Star } from "lucide-react";

// Отзывы клиентов живут в базе одним списком: content.reviews = [{ id, author, source, rating,
// status, date ("ГГГГ-ММ"), text, cardId, postSlug }]. Карточка портфолио находит свой отзыв по cardId,
// пост блога — по postSlug: текст хранится один раз и показывается везде одинаково.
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

export default function ReviewBlock({ review, className = "" }) {
  if (!review?.text) return null;
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  const meta = [review.author, review.source && `отзыв на ${review.source}`, monthYear(review.date)].filter(Boolean).join(" · ");

  return (
    <figure className={`border-l-2 border-[#E8A05B] bg-[#FBF6EE] px-5 py-5 sm:px-6 ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="text-xs font-semibold tracking-wider uppercase text-[#787878]">Отзыв клиента</div>
        {rating > 0 && (
          <div className="flex items-center gap-0.5" aria-label={`Оценка ${rating} из 5`}>
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-[#E8A05B] text-[#E8A05B]" aria-hidden="true" />
            ))}
          </div>
        )}
        {review.status && <div className="text-xs text-[#787878]">{review.status}</div>}
      </div>
      <blockquote className="mt-3 space-y-2 text-sm leading-relaxed text-[#333333]">
        {review.text.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </blockquote>
      {meta && <figcaption className="mt-3 text-sm font-medium text-[#4A4A4A]">{meta}</figcaption>}
    </figure>
  );
}
