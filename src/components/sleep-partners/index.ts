import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-sp { display: grid; gap: 24px; justify-items: center; text-align: center; }
.sl-sp-clouds { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px 14px; }
.sl-sp-cloud { position: relative; display: grid; gap: 2px; min-width: 170px; padding: 18px 26px; border-radius: 999px; background: var(--card); color: var(--ink); box-shadow: 0 12px 24px -18px rgba(28,31,58,.5); }
.sl-sp-cloud::before { content: ""; position: absolute; top: -18px; inset-inline-start: 24px; width: 54px; height: 40px; border-radius: 50%; background: var(--card); z-index: -1; }
.sl-sp-cloud img { max-height: 30px; width: auto; margin-inline: auto; }
.sl-sp-cloud small { color: var(--accent); font-size: .78rem; }`;

export default class SleepPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap sl-sp">
        <div class="sl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="sl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="sl-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="sl-lead">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="sl-sp-clouds sl-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="sl-sp-cloud" href=${row.url}>${inner(row)}</a>`
          : html`<div class="sl-sp-cloud">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
