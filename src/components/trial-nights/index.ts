import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-tn { display: grid; gap: 14px; }
@container (min-width: 860px) { .sl-tn { grid-template-columns: repeat(var(--n), 1fr); } }
.sl-tn-step { display: grid; justify-items: center; gap: 10px; padding: 26px 18px; border-radius: 26px; background: var(--card); text-align: center; }
.sl-tn-step i { width: 64px; height: 64px; border-radius: 50%; background: var(--soft-2); box-shadow: inset calc(var(--p) * -64px) 0 0 0 #e9c46a; transform: scaleX(-1); }
html[dir="rtl"] .sl-tn-step i { transform: none; }
.sl-tn-step em { font-style: normal; font: 700 .8rem/1 ui-monospace, monospace; color: var(--accent); }
.sl-tn-step h3 { font-family: var(--display); font-size: 1.3rem; line-height: 2; }
.sl-tn-step p { color: var(--ink-soft); font-size: .95rem; }`;

export default class TrialNights extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-trial-nights", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ night: localizedString(row.night), title: localizedString(row.title), text: localizedString(row.text) })).filter((row) => row.title);
    return html`<section id="trial" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<ol class="sl-tn" style=${`--n:${items.length}`}>${items.map((row, i) => html`<li class="sl-tn-step sl-rev" style=${`--i:${i};--p:${items.length > 1 ? 0.15 + (i / (items.length - 1)) * 0.85 : 1}`}><i aria-hidden="true"></i>${row.night ? html`<em>${row.night}</em>` : nothing}<h3>${row.title}</h3><p>${row.text}</p></li>`)}</ol>` : emptyCopy()}
      </div>
    </section>`;
  }
}
