// Запасные данные сайта.
// Где нужны: lib/content.js показывает их, если база недоступна, и дополняет ими поля, которых нет в базе;
// components/AdminV2.jsx берёт их как стартовый шаблон, когда база пустая.
//
// Не править руками: это копия базы вместе с картинками (lib/fallback-content.json + public/fallback-media/).
// Обновить после правок на сайте: MONGO_URL=... npm run sync-fallback (подробности — scripts/sync-fallback.mjs).
// Проверить, не отстала ли копия: MONGO_URL=... npm run sync-fallback -- --check
import fallback from "./fallback-content.json";

const content = fallback.content;

export const seo = content.seo;
export const brand = content.brand;
export const nav = content.nav;
export const hero = content.hero;
export const servicesSection = content.servicesSection;
export const portfolio = content.portfolio;
export const processSteps = content.processSteps;
export const blog = content.blog;
export const reviews = content.reviews;

// Заглушки для проекта без фото. В базе этого раздела нет — сайт всегда берёт его отсюда.
export const dummyImages = {
  beforeUrl: "/dummy/before.jpg",
  afterUrl: "/dummy/after.jpg",
};
