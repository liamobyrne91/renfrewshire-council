import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./radio.scss?inline";

export class MyRadio extends LitElement {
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
    this.label = "Johnstone";
    this.quantity = "6";
    this.showQuantity = true;
  }

  render() {
    return html`
      <label class="radio">
        <input class="radio__input" type="radio" name="radio" />
        <span class="radio__button">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="13"
            viewBox="0 0 12 13"
          >
            <circle cx="6" cy="6.5" r="6"></circle>
          </svg>
        </span>
        <span class="radio__label">${this.label}</span>
        ${this.showQuantity
          ? html` <span class="radio__quantity">(${this.quantity})</span> `
          : ""}
      </label>
    `;
  }
}

customElements.define("my-radio", MyRadio);
