import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.sl-rl-media { position: relative; overflow: hidden; background: #111; }
.sl-rl-media > video, .sl-rl-media > img, .sl-rl-media > iframe, .sl-rl-media > .sl-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.sl-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.sl-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.sl-rl-sl { position: relative; display: grid; gap: 22px; align-items: center; padding: clamp(18px, 3vw, 30px); border-radius: 36px; background: var(--card); }
@container (min-width: 820px) { .sl-rl-sl { grid-template-columns: 300px 1fr; } }
.sl-rl-sl .sl-rl-media { aspect-ratio: 9 / 16; border-radius: 26px; }
.sl-rl-sl-txt { display: grid; gap: 12px; align-content: center; }
.sl-rl-sl-txt b { font-family: var(--display); font-size: clamp(1.6rem, 3.6vw, 2.4rem); line-height: 1.3; }
.sl-rl-sl-txt small { color: var(--muted); }
.sl-rl-bars2 { display: flex; gap: 6px; }
.sl-rl-bars2 button { flex: 1; height: 6px; padding: 0; border: 0; border-radius: 99px; background: var(--soft-2); cursor: pointer; overflow: hidden; }
.sl-rl-bars2 button.is-on { background: linear-gradient(90deg, var(--accent) 50%, var(--soft-2) 50%) 100% 0 / 200% 100%; animation: sl-fill 6s linear forwards; }
html[dir="rtl"] .sl-rl-bars2 button.is-on { background: linear-gradient(270deg, var(--accent) 50%, var(--soft-2) 50%) 0 0 / 200% 100%; animation-name: sl-fillr; }
@keyframes sl-fill { to { background-position: 0 0; } }
@keyframes sl-fillr { to { background-position: 100% 0; } }`;

export default class SleepReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private auto = 0;
  protected firstUpdated() {
    this.auto = window.setInterval(() => {
      if (!this.isConnected) { window.clearInterval(this.auto); return; }
      if (this.active >= 0 || this.matches(":hover")) return;
      const n = this.querySelectorAll("[data-slide]").length;
      if (n > 1) this.at = (this.at + 1) % n;
    }, 6000);
  }
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="sl-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="sl-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="sl-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "sl-sleep-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const clip = clips[at];
    return html`<section id="reels" class=${`sl-root sl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="sl-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="sl-rl-sl sl-rev">
          ${clips.map((_, i) => html`<i data-slide=${i} hidden></i>`)}
          <div class="sl-rl-media">${this.media(clip, at)}</div>
          <div class="sl-rl-sl-txt" aria-live="polite">
            <span class="sl-rl-bars2">${clips.map((row, i) => html`<button type="button" aria-label=${row.name} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; this.active = -1; }}></button>`)}</span>
            <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
            ${clip.button ? renderCta(clip.button, clip.url) : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
