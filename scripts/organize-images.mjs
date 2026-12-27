// Memindahkan gambar ke subfolder dan memperbarui path di src/.
//   node scripts/organize-images.mjs           -> pratinjau saja
//   node scripts/organize-images.mjs --apply   -> jalankan
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const APPLY = process.argv.includes("--apply");
const IMG = "public/images";

// Urutan penting: aturan pertama yang cocok dipakai.
const rules = [
  [/^(layanan|menu|kontak)-hero\.png$/, "heroes"],
  [/^(about-|proses-)/, "about"],
  [/^(layanan-|paket-)/, "layanan"],
  [/^(mie-ayam-|menu-)/, "menu"],
  [/^menu-photo-ring\.svg$|^section-wave\.svg$/, "ui"],
  [/^(icon-|social-)/, "icons"],
  [/^(logo-|c3d11dc9)/, "brand"],
  [/^(hero-|pelanggan-)/, "home"],
];

// menu-photo-ring harus dicek sebelum aturan menu-
rules.unshift(rules.splice(4, 1)[0]);

const rename = { "c3d11dc913305957e61bb281a8f49b1fa0b68bbb.png": "logo-sheet.png" };

const files = readdirSync(IMG).filter((f) => statSync(join(IMG, f)).isFile());
const plan = [];
const skipped = [];
for (const f of files) {
  const hit = rules.find(([re]) => re.test(f));
  if (!hit) { skipped.push(f); continue; }
  plan.push({ from: f, to: `${hit[1]}/${rename[f] ?? f}` });
}

console.log(APPLY ? "MENJALANKAN\n" : "PRATINJAU (tambahkan --apply untuk menjalankan)\n");
for (const p of plan) console.log(`  ${p.from}  ->  ${p.to}`);
if (skipped.length) console.log("\nTidak cocok aturan, dibiarkan:\n  " + skipped.join("\n  "));
if (!APPLY) process.exit(0);

for (const p of plan) {
  mkdirSync(join(IMG, p.to.split("/")[0]), { recursive: true });
  renameSync(join(IMG, p.from), join(IMG, p.to));
}

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let changed = 0;
for (const file of walk("src").filter((f) => /\.(tsx?|css|mdx?)$/.test(f))) {
  let text = readFileSync(file, "utf8");
  const before = text;
  for (const p of plan) {
    text = text.replace(
      new RegExp(`/images/${esc(p.from)}(?![A-Za-z0-9._-])`, "g"),
      `/images/${p.to}`,
    );
  }
  if (text !== before) { writeFileSync(file, text); changed++; }
}
console.log(`\nSelesai. ${plan.length} gambar dipindah, ${changed} file kode diperbarui.`);

// Verifikasi: semua path /images/... di kode harus ada filenya.
const missing = new Set();
for (const file of walk("src").filter((f) => /\.(tsx?|css)$/.test(f))) {
  for (const m of readFileSync(file, "utf8").matchAll(/\/images\/[A-Za-z0-9_\-./]+\.(?:png|jpe?g|svg|webp)/g)) {
    if (!existsSync(join("public", m[0]))) missing.add(`${m[0]}   (${relative(".", file).split(sep).join("/")})`);
  }
}
console.log(missing.size ? "\nPath di kode yang filenya TIDAK ADA:\n  " + [...missing].join("\n  ") : "\nSemua path gambar di kode valid.");
