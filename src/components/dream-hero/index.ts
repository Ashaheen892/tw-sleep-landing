import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-dh { position: relative; overflow: hidden; background: radial-gradient(1.5px 1.5px at 10% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #fff, transparent), radial-gradient(2px 2px at 55% 30%, #fff8, transparent), radial-gradient(1px 1px at 75% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 88% 60%, #fff, transparent), radial-gradient(1px 1px at 45% 85%, #fffa, transparent), radial-gradient(1px 1px at 65% 50%, #fff9, transparent), radial-gradient(1.5px 1.5px at 20% 45%, #fffc, transparent), linear-gradient(180deg, #121530 0%, #23285a 70%, #3a3f78 100%); background-size: 320px 220px, 260px 180px, 400px 300px, 300px 240px, 360px 260px, 280px 200px, 340px 260px, 380px 280px, auto; color: #eef0ff; }
.sl-dh-moon { position: absolute; top: 60px; inset-inline-end: 8%; width: 110px; height: 110px; border-radius: 50%; box-shadow: -22px 10px 0 0 #e9c46a; transform: rotate(-20deg); opacity: .9; }
.sl-dh-in { position: relative; display: grid; gap: 34px; align-items: center; }
@container (min-width: 940px) { .sl-dh-in { grid-template-columns: 1fr 1fr; min-height: 640px; } }
.sl-dh-copy { display: grid; gap: 16px; justify-items: start; }
.sl-dh-title { font-family: var(--display); font-size: clamp(2.2rem, 5vw, 3.8rem); line-height: 1.9; }
.sl-dh-title em { font-style: normal; color: #e9c46a; }
.sl-dh-text { color: rgba(238,240,255,.8); max-width: 44ch; }
.sl-dh-perks { display: flex; flex-wrap: wrap; gap: 8px; }
.sl-dh-perks span { padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,.1); font-size: .88rem; }
.sl-dh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.sl-dh-buy strong { font-size: 1.7rem; color: #e9c46a; }
.sl-dh-pillow { justify-self: center; width: min(100%, 480px); aspect-ratio: 5 / 4; border-radius: 34% 34% 30% 30% / 28% 28% 22% 22%; overflow: hidden; background: #2b3068; box-shadow: 0 0 0 10px rgba(255,255,255,.08), 0 40px 70px -30px #000; }
.sl-dh-pillow img, .sl-dh-pillow .sl-ph { width: 100%; height: 100%; object-fit: cover; }`;

export default class DreamHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-dream-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const perks = rows<Record<string, any>>(cfg, "perks").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`sl-root sl-sec sl-dh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <span class="sl-dh-moon" aria-hidden="true"></span>
      <div class="sl-wrap sl-dh-in">
        <div class="sl-dh-copy sl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="sl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="sl-dh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="sl-dh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${perks.length ? html`<div class="sl-dh-perks">${perks.map((perk) => html`<span>☾ ${perk}</span>`)}</div>` : nothing}
          <div class="sl-dh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>
        <figure class="sl-dh-pillow sl-rev" style="--i:1">${img(cfg.image, title)}</figure>
      </div>
    </section>`;
  }
}
