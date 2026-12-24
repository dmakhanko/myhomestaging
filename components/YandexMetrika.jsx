"use client";

// Яндекс Метрика (счётчик 115580073, с 24.12.2026) — на всех страницах сайта, кроме админки.
//
// Сайт переключает страницы без перезагрузки (App Router), поэтому просмотр («hit») отправляем сами
// при каждой смене адреса; автоматический первый просмотр выключен (defer: true), чтобы не считать дважды.
//
// Цели (их нужно один раз завести в Метрике: «JavaScript-событие» с этими идентификаторами):
//   lead      — заявка успешно отправлена (вызов reachGoal("lead") в форме);
//   phone     — нажали «позвонить» (tel:);
//   telegram  — перешли в Telegram (t.me);
//   whatsapp  — перешли в WhatsApp (wa.me);
//   avito     — перешли на Авито.
// Клики по контактам ловятся в одном месте — и обычные ссылки <a href>, и кнопки с window.open(...),
// так что новая кнопка «позвонить» где угодно на сайте посчитается без правок здесь.
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export const METRIKA_ID = 115580073;

const isAdminPath = (p) => (p || "").startsWith("/admin");

// Очередь вызовов до загрузки tag.js — так же, как в официальном коде Метрики.
function ensureYm() {
  if (typeof window === "undefined") return false;
  if (!window.ym) {
    window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
  }
  return true;
}

let initialized = false;
function initOnce() {
  if (initialized || !ensureYm()) return;
  initialized = true;
  window.ym(METRIKA_ID, "init", {
    defer: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
}

export function reachGoal(goal) {
  try {
    if (typeof window === "undefined" || isAdminPath(window.location.pathname)) return;
    initOnce();
    window.ym(METRIKA_ID, "reachGoal", goal);
  } catch {
    /* статистика не должна ломать сайт */
  }
}

function goalForUrl(url) {
  const u = String(url || "");
  if (u.startsWith("tel:")) return "phone";
  if (u.startsWith("tg:") || /(^|\/\/)(www\.)?t\.me\//.test(u)) return "telegram";
  if (/(^|\/\/)(api\.)?wa\.me\//.test(u) || u.startsWith("whatsapp:")) return "whatsapp";
  if (/(^|\/\/)(www\.|m\.)?avito\.ru/.test(u)) return "avito";
  return null;
}

export default function YandexMetrika() {
  const pathname = usePathname();
  const admin = isAdminPath(pathname);
  const lastUrl = useRef(null);

  // Просмотр страницы — на каждую смену адреса.
  useEffect(() => {
    if (admin || !pathname) return;
    initOnce();
    const url = window.location.href;
    if (lastUrl.current === url) return;
    const referer = lastUrl.current;
    lastUrl.current = url;
    // Заголовок новой страницы проставляется чуть позже смены адреса.
    const t = setTimeout(() => {
      try {
        window.ym(METRIKA_ID, "hit", url, referer ? { title: document.title, referer } : { title: document.title });
      } catch { /* не ломаем сайт */ }
    }, 0);
    return () => clearTimeout(t);
  }, [pathname, admin]);

  // Клики по контактам: ссылки и кнопки с window.open.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target?.closest?.("a[href]");
      const g = a && goalForUrl(a.getAttribute("href"));
      if (g) reachGoal(g);
    };
    document.addEventListener("click", onClick, true);

    let restoreOpen = null;
    if (!window.__metrikaOpenWrapped) {
      const original = window.open;
      window.open = function (url, ...rest) {
        const g = goalForUrl(url);
        if (g) reachGoal(g);
        return original.call(window, url, ...rest);
      };
      window.__metrikaOpenWrapped = true;
      restoreOpen = () => { window.open = original; window.__metrikaOpenWrapped = false; };
    }
    return () => {
      document.removeEventListener("click", onClick, true);
      if (restoreOpen) restoreOpen();
    };
  }, []);

  if (admin) return null;
  return (
    <>
      <Script id="yandex-metrika" src="https://mc.yandex.ru/metrika/tag.js" strategy="afterInteractive" />
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://mc.yandex.ru/watch/${METRIKA_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
        </div>
      </noscript>
    </>
  );
}
