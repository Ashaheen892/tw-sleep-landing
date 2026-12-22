var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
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
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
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
const css = `.sl-sn { display: grid; gap: 22px; padding: clamp(26px, 5vw, 50px); border-radius: 36px; background: var(--accent); color: #fff; }
@container (min-width: 820px) { .sl-sn { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.sl-sn .sl-h2, .sl-sn .sl-kicker { color: inherit; }
.sl-sn-hours { margin-top: 8px; color: #e9c46a; font-weight: 700; }
.sl-sn-acts { display: grid; gap: 8px; }
.sl-sn-acts a { display: grid; gap: 2px; padding: 14px 20px; border-radius: 22px; background: rgba(255,255,255,.12); color: #fff; }
.sl-sn-acts a:hover { background: #e9c46a; color: #1c1f3a; }
.sl-sn-acts small { opacity: .8; font-size: .76rem; }
.sl-sn-acts b { overflow-wrap: anywhere; }`, _SleepLine = class _SleepLine extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "sl-sleep-line", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
    return html`<section id="contact" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="sl-wrap">
        <div class="sl-sn sl-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="sl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="sl-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="sl-sn-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="sl-sn-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
};
__name(_SleepLine, "SleepLine");
let SleepLine = _SleepLine;
__decorateClass([
  property({ type: Object })
], SleepLine.prototype, "config");
typeof SleepLine < "u" && SleepLine.registerSallaComponent("salla-sleep-line");
export {
  SleepLine as default
};
