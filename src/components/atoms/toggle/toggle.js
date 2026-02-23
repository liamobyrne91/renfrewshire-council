import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./toggle.scss?inline";

export class MyToggle extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    label: { type: String },
    quantity: { type: String },
    showQuantity: { type: Boolean },
  };

  constructor() {
    super();
    this.label = "Toggle label";
    this.quantity = "7";
    this.showQuantity = true;
  }

  render() {
    return html`
      <label class="toggle" for="toggle">
        <input class="toggle__input" id="toggle" type="checkbox" />
        <span class="toggle__label">${this.label}</span>
        ${this.showQuantity
          ? html`<span class="toggle__quantity">(${this.quantity})</span>`
          : ""}
      </label>
    `;
  }
}

customElements.define("my-toggle", MyToggle);
