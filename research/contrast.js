// Measures comment contrast in popular dark themes and writes research/contrast.csv.
// Usage: node research/contrast.js   (Node 18+, no dependencies)
"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

// [publisher, name, pinned version, theme label, VS Code Marketplace installs on 2026-10-21]
const THEMES = [
  ["GitHub", "github-vscode-theme", "6.3.5", "GitHub Dark Default", 20416000],
  ["zhuangtongfa", "Material-theme", "3.20.3", "One Dark Pro", 12853789],
  ["dracula-theme", "theme-dracula", "2.25.1", "Dracula Theme", 11074983],
  ["akamud", "vscode-theme-onedark", "2.3.0", "Atom One Dark", 7388443],
  ["teabyii", "ayu", "1.5.0", "Ayu Mirage", 4229331],
  ["johnpapa", "winteriscoming", "1.5.0", "Winter is Coming (Dark Blue)", 3760905],
  ["sdras", "night-owl", "2.1.1", "Night Owl", 3600290],
  ["enkia", "tokyo-night", "1.1.2", "Tokyo Night", 2987726],
  ["RobbOwen", "synthwave-vscode", "0.1.20", "SynthWave '84", 2562919],
  ["ahmadawais", "shades-of-purple", "7.3.6", "Shades of Purple", 2354397],
  ["wesbos", "theme-cobalt2", "2.4.3", "Cobalt2", 1908251],
  ["BeardedBear", "beardedtheme", "10.1.0", "Bearded Theme Monokai Metallian", 1525652],
  ["Catppuccin", "catppuccin-vsc", "3.19.0", "Catppuccin Mocha", 1460020],
  ["liviuschera", "noctis", "10.43.3", "Noctis", 1397902],
  ["arcticicestudio", "nord-visual-studio-code", "0.19.0", "Nord", 1295992],
  ["jdinhlife", "gruvbox", "1.29.1", "Gruvbox Dark Medium", 1078074],
  ["rocketseat", "theme-omni", "1.0.12", "Omni", 1017355],
];

// TextMate scope stack of a TypeScript line comment.
const COMMENT = ["source.ts", "comment.line.double-slash.ts"];
const DEFAULT_BG = "#1E1E1E";

const parseJsonc = (s) =>
  JSON.parse(
    s
      .replace(/^\uFEFF/, "")
      .replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m, str) => str ?? "")
      .replace(/,(\s*[}\]])/g, "$1")
  );

function unzip(buf) {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error("not a zip file");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = {};
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + size);
    if (!name.endsWith("/")) files[name] = method === 8 ? zlib.inflateRawSync(raw) : raw;
    p += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

async function download(ns, name, version) {
  const cache = path.join(__dirname, ".cache");
  const file = path.join(cache, `${ns}.${name}-${version}.vsix`);
  if (!fs.existsSync(file)) {
    const meta = await (await fetch(`https://open-vsx.org/api/${ns}/${name}/${version}`)).json();
    if (!meta.files?.download) throw new Error(`${ns}.${name}@${version} not found on Open VSX`);
    fs.mkdirSync(cache, { recursive: true });
    fs.writeFileSync(file, Buffer.from(await (await fetch(meta.files.download)).arrayBuffer()));
  }
  return unzip(fs.readFileSync(file));
}

function loadTheme(files, file) {
  const t = parseJsonc(files[file].toString("utf8"));
  const dir = path.posix.dirname(file);
  let tokens = [];
  if (t.include) tokens = loadTheme(files, path.posix.join(dir, t.include)).tokenColors;
  let tc = t.tokenColors;
  if (typeof tc === "string") tc = parseJsonc(files[path.posix.join(dir, tc)].toString("utf8")).settings;
  return { ...t, colors: t.colors || {}, tokenColors: [...tokens, ...(tc || [])] };
}

const segPrefix = (sel, scope) => scope === sel || scope.startsWith(sel + ".");

// Most specific matching rule wins; later rules win ties.
function resolve(theme, stack) {
  let best = { score: -1, fg: theme.colors["editor.foreground"] || null };
  theme.tokenColors.forEach((rule, idx) => {
    if (!rule.settings?.foreground || !rule.scope) return;
    const scopes = Array.isArray(rule.scope) ? rule.scope : String(rule.scope).split(",");
    for (const raw of scopes) {
      const parts = raw.trim().split(/\s+/).filter(Boolean);
      if (!parts.length || parts.some((s) => s.startsWith("-"))) continue;
      if (!segPrefix(parts[parts.length - 1], stack[stack.length - 1])) continue;
      let k = stack.length - 2;
      let ok = true;
      for (let i = parts.length - 2; i >= 0; i--) {
        while (k >= 0 && !segPrefix(parts[i], stack[k])) k--;
        if (k < 0) { ok = false; break; }
        k--;
      }
      if (!ok) continue;
      const score = parts[parts.length - 1].split(".").length * 100 + parts.length * 10 + idx / 1e6;
      if (score >= best.score) best = { score, fg: rule.settings.foreground };
    }
  });
  return best.fg;
}

const rgba = (h) => {
  h = h.replace("#", "");
  if (h.length <= 4) h = [...h].map((c) => c + c).join("");
  const n = [0, 2, 4, 6].map((i) => parseInt(h.slice(i, i + 2) || "ff", 16) / 255);
  return n;
};
const toHex = (c) => "#" + c.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const over = (fg, bg) => {
  const [r, g, b, a] = rgba(fg);
  const [R, G, B] = rgba(bg);
  return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];
};
const lum = ([r, g, b]) => {
  const l = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * l(r) + 0.7152 * l(g) + 0.0722 * l(b);
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

function measure(theme, label, id, version, installs) {
  const bgRaw = theme.colors["editor.background"] || DEFAULT_BG;
  const bg = over(bgRaw, DEFAULT_BG);
  const fgRaw = resolve(theme, COMMENT) || "#CCCCCC";
  const fg = over(fgRaw, toHex(bg));
  const ratio = contrast(fg, bg);
  return { label, id, version, installs, bg: bgRaw.toUpperCase(), comment: fgRaw.toUpperCase(), shown: toHex(fg), ratio };
}

(async () => {
  const rows = [];
  for (const [ns, name, version, label, installs] of THEMES) {
    const files = await download(ns, name, version);
    const pkg = JSON.parse(files["extension/package.json"].toString("utf8"));
    const entry = (pkg.contributes?.themes || []).find((t) => (t.label || t.id) === label);
    if (!entry) throw new Error(`${label} not found in ${ns}.${name}@${version}`);
    const theme = loadTheme(files, path.posix.join("extension", entry.path.replace(/^\.\//, "")));
    rows.push(measure(theme, label, `${ns}.${name}`, version, installs));
  }

  const own = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"));
  const ownTheme = loadTheme({ "themes/zenith-neon.json": fs.readFileSync(path.join(__dirname, "..", "themes", "zenith-neon.json")) }, "themes/zenith-neon.json");
  const zenith = measure(ownTheme, "Zenith Neon", `${own.publisher}.${own.name}`, own.version, "");

  const header = "theme,extension,version,marketplace_installs_2026_10_21,editor_background,comment_colour,comment_as_rendered,contrast,passes_aa_4_5,passes_aaa_7";
  const line = (r) =>
    [JSON.stringify(r.label), r.id, r.version, r.installs, r.bg, r.comment, r.shown, r.ratio.toFixed(2), r.ratio >= 4.5, r.ratio >= 7].join(",");
  fs.writeFileSync(path.join(__dirname, "contrast.csv"), [header, ...rows.map(line), line(zenith)].join("\n") + "\n");

  const aa = rows.filter((r) => r.ratio >= 4.5).length;
  const aaa = rows.filter((r) => r.ratio >= 7).length;
  const total = rows.reduce((s, r) => s + r.installs, 0);
  for (const r of [...rows, zenith]) console.log(r.ratio.toFixed(2).padStart(6), " ", r.label);
  console.log(`\n${rows.length} themes, ${total.toLocaleString("en-US")} installs combined`);
  console.log(`comments >= 7:1: ${aaa}   comments >= 4.5:1: ${aa}   below 4.5:1: ${rows.length - aa}`);
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
