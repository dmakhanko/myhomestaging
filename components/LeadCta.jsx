"use client";

// Кнопки «оставить заявку» на страницах без формы (портфолио, блог, пост).
// Форма живёт на главной (#contact). Чтобы Оксана видела, какой проект привёл клиента,
// кнопка у проекта запоминает его название, а главная подставляет его в форму плашкой
// «Как в проекте: …» и в начало сообщения заявки.
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "leadTopic";
export const LEAD_CTA_TEXT = "Расскажите о вашей квартире — обсудим задачу и примерный бюджет.";

// «ЖК «Саларьево парк», Москва — квартира под сдачу» → «ЖК «Саларьево парк», Москва»
export function shortCaseTitle(title = "") {
  return title.split(" — ")[0].split(": ")[0].trim();
}

export function rememberLeadTopic(value, label = "Как в проекте") {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ label, value }));
  } catch {}
}

export function takeLeadTopic() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const t = JSON.parse(raw);
    return t && t.value ? t : null;
  } catch {
    return null;
  }
}

function useGoToForm() {
  const router = useRouter();
  return (topic) => {
    if (topic) rememberLeadTopic(shortCaseTitle(topic));
    router.push("/#contact");
  };
}

// Тихая кнопка под конкретным проектом.
export function CaseCtaButton({ title, className = "" }) {
  const go = useGoToForm();
  return (
    <button
      type="button"
      onClick={() => go(title)}
      className={`inline-flex items-center rounded-full border border-[#333333]/20 bg-transparent px-4 py-2 text-sm font-medium text-[#333333] transition-colors hover:bg-[#333333]/5 ${className}`}
    >
      Обсудить похожую квартиру
      <ArrowRight className="ml-2 h-4 w-4" />
    </button>
  );
}

// Блок в конце страницы.
export default function LeadCta({ topic = "", className = "" }) {
  const go = useGoToForm();
  return (
    <div className={`text-center ${className}`}>
      <p className="text-sm text-[#4A4A4A]">{LEAD_CTA_TEXT}</p>
      <Button
        className="mt-3 rounded-full bg-[#333333] px-8 py-5 text-sm font-medium text-white hover:bg-[#1a1a1a]"
        onClick={() => go(topic)}
      >
        Оставить заявку
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
