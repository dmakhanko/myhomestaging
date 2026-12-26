// Плашки проекта: срок работ и бюджет. Подписи «Срок» и «Бюджет» стоят в самих плашках,
// чтобы сумму проекта не приняли за цену услуг Оксаны (цены услуг — в «Услугах и ценах»).
// Если в базе подпись уже написана словами («Бюджет …», «2 месяца»), повторно не добавляем.
export const BUDGET_NOTE = "В бюджете проекта — мебель, техника и работы. Цены на мои услуги — в разделе";

// «145 000 ₽» не должна рваться на «145 / 000 ₽» на узком экране: неразрывные пробелы внутри суммы.
export function keepNumbersTogether(text) {
  if (!text) return text;
  return text.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/(\d) (₽|руб\.|тыс\.)/g, "$1\u00a0$2");
}

function labeled(label, value) {
  if (!value) return "";
  return /^[~≈\d]/.test(value.trim()) ? `${label} ${value.trim()}` : value;
}

export default function CaseBadges({ card, color, className = "px-2 py-1" }) {
  const items = [labeled("Срок", card.badgeTime), labeled("Бюджет", card.badgeCost)].filter(Boolean);
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((text) => (
        <span
          key={text}
          className={`whitespace-nowrap rounded-full text-xs font-medium text-[#4A4A4A] ${className}`}
          style={{ backgroundColor: `${color}40` }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}
