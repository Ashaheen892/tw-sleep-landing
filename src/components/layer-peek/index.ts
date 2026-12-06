import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-lp { display: grid; gap: 26px; align-items: center; }
@container (min-width: 860px) { .sl-lp { grid-template-columns: 1.1fr 1fr; } }
.sl-lp-stack { display: grid; gap: 0; perspective: 900px; }
.sl-lp-stack button { position: relative; height: calc(var(--h) * 1px); margin-top: -6px; border: 0; border-radius: 18px; background: var(--c); color: #fff; font: inherit; font-weight: 700; text-align: start; padding-inline: 22px; cursor: pointer; transform: rotateX(28deg); box-shadow: 0 10px 18px -12px rgba(0,0,0,.5); transition: transform .3s; }
.sl-lp-stack button.is-on { transform: rotateX(28deg) translateX(-14px) scale(1.02); outline: 3px solid var(--accent-2); }
html[dir="rtl"] .sl-lp-stack button.is-on { transform: rotateX(28deg) translateX(14px) scale(1.02); }
.sl-lp-info { display: grid; gap: 10px; padding: 24px; border-radius: 24px; background: var(--card); }
.sl-lp-info h3 { font-family: var(--display); font-size: 1.6rem; line-height: 2; }
.sl-lp-info b { color: var(--accent); }`;

export default class LayerPeek extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-layer-peek", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tones = ["#f4f1ea", "#c9cbe8", "#8d93c9", "#5a63a8", "#3f4a8a", "#2a3166"];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), cm: numOf(row.cm, 4), text: localizedString(row.text) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="layers" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="sl-lp">
          <div class="sl-lp-stack sl-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--h:${34 + row.cm * 6};--c:${tones[i % tones.length]};color:${i ? "#fff" : "#1c1f3a"}`} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
          <div class="sl-lp-info sl-rev" style="--i:1" role="tabpanel" aria-live="polite"><h3>${item.name}</h3><b>${t({ ar: `${localDigits(item.cm)} سم`, en: `${item.cm} cm` })}</b><p>${item.text}</p></div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
