import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.sl-ff { display: grid; gap: 24px; padding: clamp(22px, 4vw, 40px); border-radius: 32px; background: var(--card); }
@container (min-width: 860px) { .sl-ff { grid-template-columns: 1fr 1fr; align-items: center; } }
.sl-ff-poses { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.sl-ff-poses button { padding: 10px 18px; border: 0; border-radius: 999px; background: var(--soft); color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.sl-ff-poses button.is-on { background: var(--accent); color: #fff; }
.sl-ff label { display: grid; gap: 10px; font-weight: 700; }
.sl-ff input { accent-color: var(--accent); }
.sl-ff-scale { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; }
.sl-ff-scale span { height: 44px; border-radius: 10px; background: color-mix(in srgb, var(--accent) calc(var(--k) * 9%), var(--soft)); }
.sl-ff-scale span.is-on { box-shadow: 0 0 0 3px var(--accent-2); transform: translateY(-6px); }
.sl-ff-ends { display: flex; justify-content: space-between; margin-top: 8px; color: var(--muted); font-size: .84rem; }
.sl-ff-pick { margin-top: 18px; padding: 16px 18px; border-radius: 18px; background: var(--soft); }
.sl-ff-pick b { font-size: 1.2rem; color: var(--accent); }`;

export default class FirmnessFinder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private pose = 0;
  @state() private kg = 75;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-firmness-finder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const poses = rows<Record<string, any>>(cfg, "poses").map((row) => ({ name: localizedString(row.name), base: numOf(row.base, 5) })).filter((row) => row.name);
    const picks = rows<Record<string, any>>(cfg, "picks").map((row) => ({ name: localizedString(row.name), from: numOf(row.from, 1), to: numOf(row.to, 10) })).filter((row) => row.name);
    const pose = poses[Math.min(this.pose, Math.max(0, poses.length - 1))];
    const level = pose ? Math.max(1, Math.min(10, Math.round(pose.base + (this.kg - 75) / 20))) : 5;
    const hit = picks.find((row) => level >= row.from && level <= row.to);
    return html`<section id="firmness" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${pose ? html`<div class="sl-ff sl-rev">
          <div>
            <div class="sl-ff-poses" role="radiogroup">${poses.map((row, i) => html`<button type="button" role="radio" aria-checked=${row === pose ? "true" : "false"} class=${row === pose ? "is-on" : ""} @click=${() => { this.pose = i; }}>${row.name}</button>`)}</div>
            <label>${t({ ar: `وزنك: ${localDigits(this.kg)} كغ`, en: `Your weight: ${this.kg} kg` })}<input type="range" min="40" max="150" .value=${String(this.kg)} @input=${(e: Event) => { this.kg = Number((e.target as HTMLInputElement).value); }} /></label>
          </div>
          <div aria-live="polite">
            <div class="sl-ff-scale">${Array.from({ length: 10 }, (_, k) => html`<span class=${k + 1 === level ? "is-on" : ""} style=${`--k:${k + 1}`}></span>`)}</div>
            <div class="sl-ff-ends"><span>${t({ ar: "طري", en: "Soft" })}</span><span>${t({ ar: `الصلابة ${localDigits(level)} من ١٠`, en: `Firmness ${level}/10` })}</span><span>${t({ ar: "صلب", en: "Firm" })}</span></div>
            ${hit ? html`<p class="sl-ff-pick">${t({ ar: "يناسبك: ", en: "Your match: " })}<b>${hit.name}</b></p>` : nothing}
            <div style="margin-top:14px">${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
