// Сверка запасных данных сайта с базой.
//
// Запасные данные (lib/fallback-content.json через lib/mock.js) сайт показывает, только если база недоступна
// (lib/content.js), а админка берёт их как стартовый шаблон при пустой базе. Раньше их правили руками,
// и они отстали от базы: старый телефон, нет части объектов. Теперь это копия базы, которую делает этот скрипт.
//
// Запуск (из папки проекта): MONGO_URL=... [DB_NAME=...] npm run sync-fallback
//   --check  ничего не записывать, только сказать, отстали ли запасные данные от базы (код выхода 1, если отстали)
//
// Что делает:
//  1) читает содержимое сайта из базы (site_content, _id "default");
//  2) копирует каждую картинку /api/media/<id>, на которую оно ссылается, в public/fallback-media/<id>.<расширение>:
//     картинки лежат в той же базе, и без неё запасная версия осталась бы с пустыми рамками;
//  3) в копии содержимого заменяет /api/media/<id> на /fallback-media/<id>.<расширение> — и в значениях,
//     и в ключах (подписи к фото photoMeta хранятся по адресу картинки);
//  4) пишет lib/fallback-content.json; файлы в public/fallback-media, на которые больше никто не ссылается, удаляет.
// Если на какую-то картинку есть ссылка, а самой картинки в хранилище нет, ничего не записывается.

import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GridFSBucket, MongoClient, ObjectId } from "mongodb";

// С некоторых сетей системный DNS не отвечает на SRV-запрос Atlas. FALLBACK_DNS=system — оставить системный.
if (process.env.FALLBACK_DNS !== "system") {
  dns.setServers((process.env.FALLBACK_DNS || "8.8.8.8,1.1.1.1").split(","));
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const JSON_PATH = path.join(ROOT, "lib", "fallback-content.json");
const MEDIA_DIR = path.join(ROOT, "public", "fallback-media");
const MEDIA_URL = "/fallback-media/";
const REQUIRED = ["seo", "brand", "nav", "hero", "servicesSection", "portfolio", "processSteps", "blog", "reviews"];
const EXT = { "image/jpeg": "jpg", "image/jpg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg", "image/avif": "avif" };
const MEDIA_RE = /\/api\/media\/([0-9a-f]{24})/g;
const checkOnly = process.argv.includes("--check");

// Формат — по первым байтам файла: в хранилище почти всё помечено image/jpeg, хотя многие файлы на деле WebP и PNG
function sniffExt(buf) {
  const head = buf.subarray(0, 64).toString("latin1");
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (head.startsWith("\x89PNG")) return "png";
  if (head.startsWith("RIFF") && head.slice(8, 12) === "WEBP") return "webp";
  if (head.startsWith("GIF8")) return "gif";
  if (head.slice(4, 12) === "ftypavif") return "avif";
  if (/^\s*(<\?xml|<svg)/.test(head)) return "svg";
  return null;
}

function collectIds(value, ids) {
  if (typeof value === "string") {
    for (const m of value.matchAll(MEDIA_RE)) ids.add(m[1]);
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      collectIds(k, ids);
      collectIds(v, ids);
    }
  }
  return ids;
}

function rewrite(value, names) {
  const fix = (s) => s.replace(MEDIA_RE, (_, id) => MEDIA_URL + names.get(id));
  if (typeof value === "string") return fix(value);
  if (Array.isArray(value)) return value.map((v) => rewrite(v, names));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [fix(k), rewrite(v, names)]));
  }
  return value;
}

async function main() {
  if (!process.env.MONGO_URL) throw new Error("нет MONGO_URL в окружении");
  const client = await new MongoClient(process.env.MONGO_URL, { serverSelectionTimeoutMS: 20000 }).connect();
  try {
    const db = client.db(process.env.DB_NAME || "homestaging");
    const doc = await db.collection("site_content").findOne({ _id: "default" });
    const content = doc?.content;
    if (!content) throw new Error("в базе нет содержимого сайта (site_content/default)");
    const missingKeys = REQUIRED.filter((k) => content[k] === undefined || content[k] === null);
    if (missingKeys.length) throw new Error("в базе нет разделов: " + missingKeys.join(", "));

    // Картинки: скачать из хранилища все, на которые ссылается содержимое
    const bucket = new GridFSBucket(db, { bucketName: "site_media" });
    const ids = [...collectIds(content, new Set())].sort();
    const files = new Map(); // id -> { name, data }
    const missing = [];
    for (const id of ids) {
      const [meta] = await bucket.find({ _id: new ObjectId(id) }).toArray();
      if (!meta) { missing.push(id); continue; }
      const chunks = [];
      for await (const chunk of bucket.openDownloadStream(meta._id)) chunks.push(chunk);
      const data = Buffer.concat(chunks);
      const type = (meta.metadata?.content_type || "").toLowerCase();
      const ext = sniffExt(data) || EXT[type];
      if (!ext) throw new Error(`картинка ${id}: не удалось понять формат (в хранилище помечена «${type}»)`);
      files.set(id, { name: `${id}.${ext}`, data });
    }
    if (missing.length) {
      throw new Error("в содержимом есть ссылки на картинки, которых нет в хранилище (на живом сайте они тоже битые): "
        + missing.map((id) => "/api/media/" + id).join(", ") + ". Ничего не записано.");
    }

    const names = new Map([...files].map(([id, f]) => [id, f.name]));
    const fallback = { updatedAt: doc.updated_at ?? null, content: rewrite(content, names) };
    const json = JSON.stringify(fallback, null, 2) + "\n";

    // Что изменится
    // Переводы строк не считаем: git на Windows может превратить \n в \r\n при выкладке файла
    const oldJson = fs.existsSync(JSON_PATH) ? fs.readFileSync(JSON_PATH, "utf8").replace(/\r\n/g, "\n") : "";
    const existing = fs.existsSync(MEDIA_DIR) ? fs.readdirSync(MEDIA_DIR) : [];
    const wanted = new Set([...files.values()].map((f) => f.name));
    const toWrite = [...files.values()].filter((f) => {
      const p = path.join(MEDIA_DIR, f.name);
      return !fs.existsSync(p) || !fs.readFileSync(p).equals(f.data);
    });
    const toDelete = existing.filter((n) => !wanted.has(n));
    const jsonChanged = oldJson !== json;

    console.log(`База: содержимое от ${fallback.updatedAt ?? "?"}, картинок ${files.size}.`);
    console.log(`Текст запасных данных: ${jsonChanged ? "отстал от базы" : "совпадает с базой"}.`);
    console.log(`Картинки: новых или изменённых ${toWrite.length}, лишних ${toDelete.length}.`);
    const stale = jsonChanged || toWrite.length > 0 || toDelete.length > 0;

    if (checkOnly) {
      console.log(stale ? "Запасные данные отстали — запустите без --check." : "Запасные данные совпадают с базой.");
      process.exitCode = stale ? 1 : 0;
      return;
    }
    if (!stale) { console.log("Менять нечего."); return; }

    fs.mkdirSync(MEDIA_DIR, { recursive: true });
    for (const f of toWrite) fs.writeFileSync(path.join(MEDIA_DIR, f.name), f.data);
    for (const n of toDelete) fs.unlinkSync(path.join(MEDIA_DIR, n));
    if (jsonChanged) fs.writeFileSync(JSON_PATH, json);
    console.log("Записано: lib/fallback-content.json и public/fallback-media/. Проверьте сборку и закоммитьте.");
  } finally {
    await client.close();
  }
}

main().catch((e) => { console.error("ОШИБКА:", e.message); process.exit(1); });
