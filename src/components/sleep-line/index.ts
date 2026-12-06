import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.sl-sn { display: grid; gap: 22px; padding: clamp(26px, 5vw, 50px); border-radius: 36px; background: var(--accent); color: #fff; }
@container (min-width: 820px) { .sl-sn { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.sl-sn .sl-h2, .sl-sn .sl-kicker { color: inherit; }
.sl-sn-hours { margin-top: 8px; color: #e9c46a; font-weight: 700; }
.sl-sn-acts { display: grid; gap: 8px; }
.sl-sn-acts a { display: grid; gap: 2px; padding: 14px 20px; border-radius: 22px; background: rgba(255,255,255,.12); color: #fff; }
.sl-sn-acts a:hover { background: #e9c46a; color: #1c1f3a; }
.sl-sn-acts small { opacity: .8; font-size: .76rem; }
.sl-sn-acts b { overflow-wrap: anywhere; }`;

export default class SleepLine extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-line", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="sl-wrap">
        <div class="sl-sn sl-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="sl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="sl-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="sl-sn-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="sl-sn-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
