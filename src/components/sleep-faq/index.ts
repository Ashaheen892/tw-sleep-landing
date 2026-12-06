import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-fq { max-width: 860px; margin-inline: auto; display: grid; gap: 10px; }
.sl-fq details { border-radius: 26px; background: var(--card); }
.sl-fq summary { list-style: none; display: flex; align-items: center; gap: 14px; padding: 18px 22px; cursor: pointer; font-weight: 700; }
.sl-fq summary::-webkit-details-marker { display: none; }
.sl-fq summary::before { content: ""; flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--soft-2); transition: box-shadow .3s, background .3s; }
.sl-fq details[open] summary::before { background: transparent; box-shadow: -6px 3px 0 0 var(--accent-2); transform: rotate(-20deg); }
.sl-fq p { padding: 0 22px 20px; padding-inline-start: 58px; color: var(--ink-soft); }`;

export default class SleepFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="sl-fq">${items.map((row, at) => html`<details class="sl-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
