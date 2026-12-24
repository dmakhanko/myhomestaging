// Подпись «ДО» в левом верхнем углу фото «до» — одна на весь сайт (главная, портфолио, блог, пост, просмотр фото).
//
// Фото считается «до», только если это известно про само фото, а не про его место на странице:
// у части объектов в паре на главной слева стоит фото «после» (так выбрано для «Кедрова», «Дмитровского неба»).
// Признаки — любой из трёх:
//   1) photoMeta[url].before === true — пометка в базе (нужна для фото из хранилища: /api/media/<id> без имени);
//   2) фото лежит в блоке photoSections с подписью «До»;
//   3) статичный файл назван «…-do.jpg» / «…-do-1.jpg» (так называем фото «до» в public/portfolio/).
const BEFORE_FILE = /-do(-\d+)?\.(jpe?g|png|webp|avif)$/i;

export function isBeforePhoto(url, item) {
  if (!url) return false;
  if (item?.photoMeta?.[url]?.before === true) return true;
  const inBeforeSection = (item?.photoSections || []).some(
    (s) => (s?.label || "").trim().toLowerCase() === "до" && (s.urls || []).includes(url)
  );
  if (inBeforeSection) return true;
  return BEFORE_FILE.test(url.split("?")[0]);
}

export default function BeforeBadge({ className = "" }) {
  return (
    <span
      className={`pointer-events-none absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 text-xs font-semibold tracking-wider text-[#333333] uppercase ${className}`}
    >
      До
    </span>
  );
}
