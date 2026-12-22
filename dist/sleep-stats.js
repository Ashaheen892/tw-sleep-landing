var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "sl-dark" : scheme === "light" ? "sl-light" : "sl-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&family=Baloo+Bhaijaan+2:wght@400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("sl-kit-font", on), document.getElementById("sl-fonts")) return;
  const link = document.createElement("link");
  link.id = "sl-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("sl-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--sl-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".sl-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".sl-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#1c1f3a; --ink-soft:#3b3f63; --muted:#7d80a3; --line:#dfe0ee; --page:#f1f0f7; --card:#ffffff; --soft:#e6e5f1; --soft-2:#d4d3e6; --accent:#3f4a8a; --accent-2:#e9c46a;", DARK = "--ink:#eef0ff; --ink-soft:#cfd2ee; --muted:#9a9dc0; --line:rgba(238,240,255,.12); --page:#0d0f24; --card:#171a36; --soft:#1f2344; --soft-2:#2a2f56; --accent:#7f8ae0; --accent-2:#f0d27e;", baseCss = `
html[data-lp-editing="0"] .sl-empty, html[data-lp-editing="0"] .sl-hint { display: none !important; }
.sl-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.sl-host) { background: #f1f0f7; }
.component-card:has(> .sl-host:not(:empty)) { min-height: 0; }
.sl-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--sl-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.sl-root.sl-light { ${LIGHT} }
.sl-root.sl-dark { ${DARK} }
.sl-root *, .sl-root *::before, .sl-root *::after { box-sizing: border-box; }
.sl-root img { max-width: 100%; display: block; }
.sl-root :where(a) { color: inherit; text-decoration: none; }
.sl-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.sl-root :where(ul, ol) { padding: 0; list-style: none; }
.sl-root :where(button, a, input, select, textarea) { font: inherit; }
.sl-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.sl-sec { padding-block: clamp(56px, 8vw, 112px); }
.sl-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.sl-head.is-start { margin-inline: 0; text-align: start; }
.sl-lead { color: var(--muted); margin-top: 10px; }
.sl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.sl-root a.sl-btn, .sl-root button.sl-btn { color: var(--color-primary-reverse, #fff); }
.sl-root a.sl-btn.ghost, .sl-root button.sl-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.sl-root a.sl-btn.ghost:hover, .sl-root button.sl-btn.ghost:hover { border-color: var(--ink); }
.sl-root a.sl-btn.light, .sl-root button.sl-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.sl-btn:focus-visible, .sl-root a:focus-visible, .sl-root button:focus-visible, .sl-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.sl-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.sl-rev.in { opacity: 1; transform: none; }
.sl-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.sl-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.sl-hint { font-size: .72rem; color: var(--muted); }
.sl-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 6px; color: var(--accent); font-size: .95rem; font-weight: 700; }
.sl-kicker::before { content: ""; width: 14px; height: 14px; border-radius: 50%; box-shadow: -4px 2px 0 0 var(--accent-2); transform: rotate(-20deg); }
.sl-dh .sl-kicker, .sl-sn .sl-kicker { color: #e9c46a; }
.sl-h2 { font-family: var(--display); font-weight: 600; font-size: clamp(1.8rem, 4.4vw, 2.7rem); line-height: 2.1; }
.sl-btn { border-radius: 999px; padding-inline: 28px; font-weight: 700; }
.sl-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .sl-rev { opacity: 1; transform: none; transition: none; }
  .sl-root *, .sl-root *::before, .sl-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="sl-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="sl-head ${extra}">
    ${kicker ? html`<p class="sl-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="sl-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="sl-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
const AR = "٠١٢٣٤٥٦٧٨٩", NUM = /[+-]?[\d٠-٩]+(?:[.,٫٬][\d٠-٩]+)*/;
function parse(text) {
  const match = text.match(NUM);
  if (!match || match.index === void 0) return null;
  const raw = match[0], arabic = /[٠-٩]/.test(raw), latin = raw.replace(/[٠-٩]/g, (d) => String(AR.indexOf(d))), decimalMark = /[.٫](\d+)$/.exec(latin), decimals = decimalMark && decimalMark[1].length < 3 ? decimalMark[1].length : 0, grouped = /[,٬]/.test(latin) || !decimals && /[.٫]\d{3}/.test(latin), clean = decimals ? latin.replace(/[,٬]/g, "").replace(/[٫]/, ".") : latin.replace(/[.,٫٬]/g, ""), value = Number(clean);
  return !Number.isFinite(value) || value === 0 ? null : { before: text.slice(0, match.index), after: text.slice(match.index + raw.length), value, decimals, arabic, grouped };
}
__name(parse, "parse");
function format(n, p) {
  let out = p.decimals ? n.toFixed(p.decimals) : String(Math.round(n));
  return p.grouped && (out = out.replace(/\B(?=(\d{3})+(?!\d))/g, p.arabic ? "٬" : ",")), p.arabic && (out = out.replace(/\d/g, (d) => AR[Number(d)]).replace(".", "٫")), p.before + out + p.after;
}
__name(format, "format");
const done = /* @__PURE__ */ new WeakSet();
function countUp(root, selector, duration = 1400) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches, nodes = Array.from(root.querySelectorAll(selector)).filter((el) => !done.has(el));
  if (reduced || !nodes.length || !("IntersectionObserver" in window)) return () => {
  };
  const frames = /* @__PURE__ */ new Set(), io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const final = el.dataset.countFinal || el.textContent || "", parsed = parse(final);
      if (!parsed) return;
      el.dataset.countFinal = final, done.add(el);
      const start = performance.now(), tick = /* @__PURE__ */ __name((now) => {
        const k = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? format(parsed.value * eased, parsed) : final, k < 1 && frames.add(requestAnimationFrame(tick));
      }, "tick");
      el.textContent = format(0, parsed), frames.add(requestAnimationFrame(tick));
    });
  }, { threshold: 0.4 });
  return nodes.forEach((el) => io.observe(el)), () => {
    io.disconnect(), frames.forEach((id) => cancelAnimationFrame(id));
  };
}
__name(countUp, "countUp");
function mount(host, id, css2) {
  host.classList.add("sl-host"), injectFonts(), injectStyles("sl-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.sl-ss { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; padding: 30px 20px; border-radius: 32px; background: radial-gradient(1.5px 1.5px at 10% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #fff, transparent), radial-gradient(2px 2px at 55% 30%, #fff8, transparent), radial-gradient(1px 1px at 75% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 88% 60%, #fff, transparent), radial-gradient(1px 1px at 45% 85%, #fffa, transparent), radial-gradient(1px 1px at 65% 50%, #fff9, transparent), radial-gradient(1.5px 1.5px at 20% 45%, #fffc, transparent), linear-gradient(180deg, #121530 0%, #23285a 70%, #3a3f78 100%); background-size: 300px 200px, 240px 160px, 380px 280px, 280px 220px, 340px 240px, 260px 180px, 320px 240px, 360px 260px, auto; color: #eef0ff; }
.sl-ss-star { display: grid; justify-items: center; gap: 4px; width: 200px; padding: 14px; text-align: center; }
.sl-ss-star::before { content: "✦"; color: #e9c46a; font-size: 1.4rem; }
.sl-ss-star b { font-size: 2.4rem; line-height: 1.2; }
.sl-ss-star span { opacity: .8; font-size: .9rem; }`, _SleepStats = class _SleepStats extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.stopCount = () => {
    };
  }
  updated() {
    const cfg = getConfig(this.config);
    cfg.count_up !== void 0 && cfg.count_up !== "" && !flag(cfg.count_up) || (this.stopCount(), this.stopCount = countUp(this, ".sl-ss-star b"));
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "sl-sleep-stats", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopCount(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value);
    return html`<section id="stats" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="sl-ss sl-rev">${items.map((row) => html`<div class="sl-ss-star"><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SleepStats, "SleepStats");
let SleepStats = _SleepStats;
__decorateClass([
  property({ type: Object })
], SleepStats.prototype, "config");
typeof SleepStats < "u" && SleepStats.registerSallaComponent("salla-sleep-stats");
export {
  SleepStats as default
};
