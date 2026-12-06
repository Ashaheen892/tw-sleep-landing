import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-cc { display: grid; gap: 22px; justify-items: center; padding: clamp(24px, 4vw, 44px); border-radius: 32px; background: linear-gradient(180deg, #121530 0%, #23285a 70%, #3a3f78 100%); color: #eef0ff; text-align: center; }
.sl-cc label { display: grid; gap: 10px; justify-items: center; font-weight: 700; }
.sl-cc input { padding: 12px 18px; border: 0; border-radius: 14px; background: rgba(255,255,255,.12); color: #fff; font: 700 1.4rem/1 ui-monospace, monospace; color-scheme: dark; }
.sl-cc-times { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.sl-cc-times div { display: grid; gap: 4px; min-width: 120px; padding: 16px; border-radius: 22px; background: rgba(255,255,255,.08); }
.sl-cc-times div.is-best { background: #e9c46a; color: #1c1f3a; }
.sl-cc-times b { font: 700 1.6rem/1 ui-monospace, monospace; }
.sl-cc-times small { opacity: .8; }`;

export default class CycleClock extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private wake = "06:30";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-cycle-clock", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const [hh, mm] = this.wake.split(":").map((n) => Number(n) || 0);
    const wakeMin = hh * 60 + mm;
    const fall = numOf(cfg.fall_minutes, 15);
    const cycles = [6, 5, 4];
    const fmt = (m: number) => { const v = ((m % 1440) + 1440) % 1440; return localDigits(`${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`); };
    return html`<section id="cycles" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        <div class="sl-cc sl-rev" aria-live="polite">
          <label>${t({ ar: "متى تريد أن تستيقظ؟", en: "When do you want to wake up?" })}<input type="time" .value=${this.wake} @input=${(e: Event) => { this.wake = (e.target as HTMLInputElement).value || "06:30"; }} /></label>
          <div class="sl-cc-times">${cycles.map((n, i) => html`<div class=${i === 1 ? "is-best" : ""}><small>${t({ ar: `${localDigits(n)} دورات`, en: `${n} cycles` })}</small><b>${fmt(wakeMin - n * 90 - fall)}</b><small>${t({ ar: `${localDigits(n * 1.5)} ساعة`, en: `${n * 1.5} h` })}</small></div>`)}</div>
          ${localizedString(cfg.note) ? html`<p>${localizedString(cfg.note)}</p>` : nothing}
        </div>
      </div>
    </section>`;
  }
}
