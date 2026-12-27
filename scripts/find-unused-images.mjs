// Mencari file di public/images yang tidak disebut di kode.
// Jalankan dari root proyek:  node scripts/find-unused-images.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const IMG_DIR = "public/images";
const SRC_DIRS = ["src"];
const CODE_EXT = /\.(tsx?|jsx?|css|mdx?|json)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const code = SRC_DIRS.flatMap(walk)
  .filter((f) => CODE_EXT.test(f))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");

const images = walk(IMG_DIR).map((f) =>
  relative("public", f).split(sep).join("/"),
);
const unused = images.filter((img) => !code.includes(img));

console.log(`Total gambar: ${images.length}, tidak terpakai: ${unused.length}\n`);
for (const f of unused) console.log("  /" + f);
console.log(
  "\nCek manual dulu: nama yang disusun lewat template string (mis. `hero-${n}.svg`) tidak terdeteksi.",
);
