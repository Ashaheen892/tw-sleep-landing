/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&family=Baloo+Bhaijaan+2:wght@400;500;600;700&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("sl-kit-font", on);
  const current = document.getElementById("sl-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "sl-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("sl-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--sl-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".sl-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".sl-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#1c1f3a; --ink-soft:#3b3f63; --muted:#7d80a3; --line:#dfe0ee; --page:#f1f0f7; --card:#ffffff; --soft:#e6e5f1; --soft-2:#d4d3e6; --accent:#3f4a8a; --accent-2:#e9c46a;`;
const DARK = `--ink:#eef0ff; --ink-soft:#cfd2ee; --muted:#9a9dc0; --line:rgba(238,240,255,.12); --page:#0d0f24; --card:#171a36; --soft:#1f2344; --soft-2:#2a2f56; --accent:#7f8ae0; --accent-2:#f0d27e;`;

export const baseCss = `
html[data-lp-editing="0"] .sl-empty, html[data-lp-editing="0"] .sl-hint { display: none !important; }
.sl-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.sl-host) { background: #f1f0f7; }
html.sl-mode-light { ${LIGHT} }
html.sl-mode-dark { ${DARK} }
html.sl-mode-dark body:has(.sl-host) { background: #0d0f24; }
.component-card:has(> .sl-host:not(:empty)) { min-height: 0; }
.sl-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--sl-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.sl-kit-font .sl-root { --display:'Noto Nastaliq Urdu', serif; --sans:'Baloo Bhaijaan 2', system-ui, sans-serif; font-family: var(--sans); }
.sl-root.sl-light { ${LIGHT} }
.sl-root.sl-dark, html.sl-mode-dark .sl-root.sl-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.sl-mode-light) body:has(.sl-host) { background: #0d0f24; }
  html:not(.sl-mode-light) .sl-root.sl-auto { ${DARK} }
}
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
