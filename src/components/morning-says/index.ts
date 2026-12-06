import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-ms { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.sl-ms-card { display: grid; gap: 12px; padding: 24px; border-radius: 28px 28px 28px 6px; background: var(--card); }
.sl-ms-hrs { display: flex; align-items: center; gap: 8px; color: var(--accent); font-weight: 800; }
.sl-ms-hrs i { width: 18px; height: 18px; border-radius: 50%; box-shadow: -5px 2px 0 0 var(--accent-2); transform: rotate(-20deg); }
.sl-ms-card cite { font-style: normal; font-weight: 700; color: var(--muted); }`;

export default class MorningSays extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-morning-says", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), hours: numOf(row.hours) })).filter((row) => row.text);
    return html`<section id="mornings" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="sl-ms">${items.map((row, i) => html`<blockquote class="sl-ms-card sl-rev" style=${`--i:${i % 3}`}>${row.hours ? html`<span class="sl-ms-hrs"><i aria-hidden="true"></i>${t({ ar: `${localDigits(row.hours)} ساعات نوم`, en: `${row.hours} hours of sleep` })}</span>` : nothing}<p>${row.text}</p><cite>${row.name}</cite></blockquote>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
