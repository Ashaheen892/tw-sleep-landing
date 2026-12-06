import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.sl-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: sl-ofin .35s ease; }
@keyframes sl-ofin { from { opacity: 0; } }
.sl-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.sl-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.sl-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.sl-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.sl-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.sl-of-time b { font-variant-numeric: tabular-nums; }
.sl-of-note { display: block; opacity: .75; font-size: .76rem; }
.sl-of-pic img, .sl-of-pic .sl-ph { width: 100%; height: 100%; object-fit: cover; }

.sl-of-card { position: relative; overflow: hidden; display: grid; gap: 22px; align-items: center; max-width: 880px; margin-inline: auto; padding: clamp(34px, 5vw, 52px) clamp(24px, 4vw, 46px); border-radius: 40px; background: radial-gradient(1.5px 1.5px at 10% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #fff, transparent), radial-gradient(2px 2px at 55% 30%, #fff8, transparent), radial-gradient(1px 1px at 75% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 88% 60%, #fff, transparent), radial-gradient(1px 1px at 45% 85%, #fffa, transparent), radial-gradient(1px 1px at 65% 50%, #fff9, transparent), radial-gradient(1.5px 1.5px at 20% 45%, #fffc, transparent), linear-gradient(180deg, #121530 0%, #23285a 70%, #3a3f78 100%); background-size: 300px 200px, 240px 160px, 380px 280px, 280px 220px, 340px 240px, 260px 180px, 320px 240px, 360px 260px, auto; color: #eef0ff; }
@container (min-width: 760px) { .sl-of-card { grid-template-columns: auto 1fr 200px; } }
.sl-of-moon { position: absolute; top: -60px; inset-inline-start: -60px; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(circle at 60% 60%, rgba(233,196,106,.35), transparent 65%); }
.sl-of-big { position: relative; font-size: clamp(3.6rem, 9vw, 5.4rem); font-weight: 800; line-height: 1; color: #e9c46a; }
.sl-of-body { position: relative; display: grid; gap: 10px; justify-items: start; }
.sl-of-kick { color: #b6badf; font-weight: 700; }
.sl-of-title { font-family: var(--display); font-weight: 600; font-size: clamp(1.6rem, 3.6vw, 2.2rem); line-height: 2; }
.sl-of-code { border-radius: 999px; overflow: hidden; background: rgba(255,255,255,.1); }
.sl-of-code code { color: #fff; }
.sl-of-code button { background: #e9c46a; color: #1c1f3a; }
.sl-of-pic { position: relative; aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 8px rgba(255,255,255,.1); }`;

export default class SleepOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "sl-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`sl-of-card ${inPop ? "is-pop" : "sl-rev"}`}>
      <span class="sl-of-moon" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="sl-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="sl-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="sl-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="sl-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="sl-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="sl-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="sl-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="sl-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="sl-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`sl-root sl-sec sl-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="sl-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="sl-of-popin"><button type="button" class="sl-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
