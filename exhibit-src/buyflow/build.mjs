// 바이플로우 전시물 빌드: 서식·가짜 서버를 서비스 워커 하나로 묶고, 정적 파일을 그대로 복사한다.
// 사용: node exhibit-src/buyflow/build.mjs  →  exhibits/buyflow/{sw.js, static/}
import { build } from "esbuild";
import { cpSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, "../../exhibits/buyflow");
const names = (d) => Object.fromEntries(readdirSync(join(SRC, d)).map((n) => [n, 1]));

const templates = {
  name: "templates",
  setup(b) {
    b.onResolve({ filter: /^virtual:templates$/ }, () => ({ path: "templates", namespace: "virtual" }));
    b.onLoad({ filter: /.*/, namespace: "virtual" }, () => {
      const t = {};
      for (const n of readdirSync(join(SRC, "templates"))) t[n] = readFileSync(join(SRC, "templates", n), "utf8");
      t.__static = { css: names("static/css"), core: names("static/js/core") };
      return { contents: "export default " + JSON.stringify(t), loader: "js" };
    });
  },
};

await build({ entryPoints: [join(SRC, "fake/sw.js")], outfile: join(OUT, "sw.js"), bundle: true, format: "iife", minify: true, target: "es2020",
  charset: "utf8", plugins: [templates], logLevel: "warning" });
if (process.argv.includes("--check")) {
  const out = join(SRC, "../../node_modules/.cache/buyflow-check.mjs");
  await build({ entryPoints: [join(SRC, "fake/check.js")], outfile: out, bundle: true, format: "esm", platform: "node", plugins: [templates], logLevel: "warning" });
  await import("file://" + out.replace(/\\/g, "/"));
}
rmSync(join(OUT, "static"), { recursive: true, force: true });
cpSync(join(SRC, "static"), join(OUT, "static"), { recursive: true });
console.log("buyflow 전시물 빌드:", OUT);
