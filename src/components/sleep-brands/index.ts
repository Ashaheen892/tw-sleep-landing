import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-sb { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; }
.sl-sb-moon { display: grid; justify-items: center; gap: 8px; width: 150px; color: var(--ink); text-align: center; }
.sl-sb-moon figure { position: relative; width: 110px; height: 110px; border-radius: 50%; overflow: hidden; background: #e9c46a; box-shadow: 0 0 0 6px var(--card), 0 0 30px rgba(233,196,106,.45); }
.sl-sb-moon img { width: 100%; height: 100%; object-fit: cover; }
.sl-sb-moon figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 1.8rem; color: #1c1f3a; }
.sl-sb-moon small { color: var(--muted); font-size: .78rem; }`;

export default class SleepBrands extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-brands", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="sl-sb">${items.map((row, at) => row.url
          ? html`<a class="sl-sb-moon sl-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="sl-sb-moon sl-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
