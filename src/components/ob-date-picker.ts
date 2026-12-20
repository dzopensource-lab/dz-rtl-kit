/**
 * dz-rtl-kit · <ob-date-picker> — date input with optional Hijri display
 * @author Oussama Boudinar <oussama@dzopensource-lab.dev>
 * @license MIT
 */

import { toHijri } from "../core/hijri.js";

const CSS = [
  ":host { display: block; font-family: var(--ob-font-arabic, system-ui); }",
  "label { display: block; margin-bottom: 0.375rem; font-size: 0.875rem; font-weight: 500; }",
  "input { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #d1d5db; border-radius: 8px; font-family: inherit; font-size: 1rem; }",
  "input:focus { outline: 2px solid var(--ob-color-primary, #2563eb); outline-offset: 2px; }",
  ".hijri { margin-top: 0.375rem; font-size: 0.8125rem; color: #6b7280; }"
].join("\n");

export class OBDatePicker extends HTMLElement {
  static get observedAttributes(): string[] { return ["value", "label", "hijri"]; }
  private _root: ShadowRoot;
  private _input: HTMLInputElement | null = null;

  constructor() {
    super();
    this._root = this.attachShadow({ mode: "open" });
  }

  connectedCallback(): void {
    if (!this.hasAttribute("dir")) this.setAttribute("dir", "rtl");
    this._render();
  }

  attributeChangedCallback(): void { this._render(); }

  get value(): string { return this.getAttribute("value") || ""; }
  set value(v: string) { this.setAttribute("value", v); }

  private _render(): void {
    if (!this._root) return;
    const label = this.getAttribute("label") || "";
    const value = this.value;
    let hijriText = "";
    if (this.hasAttribute("hijri") && value) {
      try {
        const d = new Date(value);
        if (!isNaN(d.getTime())) hijriText = toHijri(d).formatted;
      } catch {}
    }
    const html = "<style>" + CSS + "</style>"
      + (label ? "<label>" + label + "</label>" : "")
      + "<input type=\"date\" value=\"" + value + "\">"
      + (hijriText ? "<div class=\"hijri\">" + hijriText + "</div>" : "");
    this._root.innerHTML = html;
    this._input = this._root.querySelector("input") as HTMLInputElement;
    if (this._input) {
      this._input.addEventListener("change", () => {
        this.setAttribute("value", this._input!.value);
        this.dispatchEvent(new CustomEvent("ob-change", { detail: this._input!.value, bubbles: true }));
      });
    }
  }
}

if (!customElements.get("ob-date-picker")) customElements.define("ob-date-picker", OBDatePicker);
