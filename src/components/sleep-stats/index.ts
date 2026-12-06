import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.sl-ss { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; padding: 30px 20px; border-radius: 32px; background: radial-gradient(1.5px 1.5px at 10% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #fff, transparent), radial-gradient(2px 2px at 55% 30%, #fff8, transparent), radial-gradient(1px 1px at 75% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 88% 60%, #fff, transparent), radial-gradient(1px 1px at 45% 85%, #fffa, transparent), radial-gradient(1px 1px at 65% 50%, #fff9, transparent), radial-gradient(1.5px 1.5px at 20% 45%, #fffc, transparent), linear-gradient(180deg, #121530 0%, #23285a 70%, #3a3f78 100%); background-size: 300px 200px, 240px 160px, 380px 280px, 280px 220px, 340px 240px, 260px 180px, 320px 240px, 360px 260px, auto; color: #eef0ff; }
.sl-ss-star { display: grid; justify-items: center; gap: 4px; width: 200px; padding: 14px; text-align: center; }
.sl-ss-star::before { content: "✦"; color: #e9c46a; font-size: 1.4rem; }
.sl-ss-star b { font-size: 2.4rem; line-height: 1.2; }
.sl-ss-star span { opacity: .8; font-size: .9rem; }`;

export default class SleepStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".sl-ss-star b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="sl-ss sl-rev">${items.map((row) => html`<div class="sl-ss-star"><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
