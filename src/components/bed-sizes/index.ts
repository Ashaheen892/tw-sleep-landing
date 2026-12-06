import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-bs { display: grid; gap: 26px; align-items: center; }
@container (min-width: 860px) { .sl-bs { grid-template-columns: 1fr 1fr; } }
.sl-bs-room { display: grid; place-items: center; min-height: 320px; padding: 20px; border-radius: 28px; background: repeating-linear-gradient(90deg, var(--soft) 0 40px, var(--soft-2) 40px 41px); }
.sl-bs-bed { position: relative; width: calc(var(--w) * 1.3px); height: calc(var(--l) * 1.3px); border-radius: 14px; background: #fff; box-shadow: inset 0 46px 0 #c9cbe8, 0 16px 24px -14px rgba(0,0,0,.4); transition: width .4s, height .4s; }
.sl-bs-bed::after { content: attr(data-size); position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; font: 700 .8rem/1 ui-monospace, monospace; color: #3f4a8a; }
.sl-bs-list { display: grid; gap: 8px; }
.sl-bs-list > button { display: grid; grid-template-columns: 1fr auto; gap: 10px; padding: 16px 20px; border: 2px solid var(--line); border-radius: 18px; background: var(--card); color: var(--ink); text-align: start; font: inherit; cursor: pointer; }
.sl-bs-list > button.is-on { border-color: var(--accent); }
.sl-bs-list small { grid-column: 1 / -1; color: var(--muted); }
.sl-bs-list strong { color: var(--accent); }`;

export default class BedSizes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-bed-sizes", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), w: numOf(row.width, 120), l: numOf(row.length, 200), price: numOf(row.price) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="sizes" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="sl-bs">
          <div class="sl-bs-room sl-rev" aria-hidden="true"><span class="sl-bs-bed" data-size=${`${item.w}×${item.l}`} style=${`--w:${item.w};--l:${item.l}`}></span></div>
          <div class="sl-bs-list sl-rev" style="--i:1" role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}><b>${row.name}</b><strong>${priceText(row.price)}</strong><small>${localDigits(row.w)} × ${localDigits(row.l)} ${t({ ar: "سم", en: "cm" })}</small></button>`)}
            <div style="margin-top:8px">${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
