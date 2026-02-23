import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./checkbox.scss?inline";

export class MyCheckbox extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    description: { type: String },
    label: { type: String },
    quantity: { type: String },
    showDescription: { type: Boolean },
    showQuantity: { type: Boolean },
  };

  constructor() {
    super();
    this.description = "Elderslie, Kilbarchan, Howwood and Lochwinnoch";
    this.label = "Johnstone";
    this.quantity = "4";
    this.showDescription = true;
    this.showQuantity = true;
  }

  render() {
    return html`
      <label class="checkbox" for="checkbox">
        <input id="checkbox" type="checkbox" />
        <span class="checkbox__box">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
          >
            <path
              d="M7.50001 13.475L4.02501 9.99999L2.84167 11.175L7.50001 15.8333L17.5 5.83333L16.325 4.65833L7.50001 13.475Z"
            />
          </svg>
        </span>
        <span class="checkbox__text">
          <span class="checkbox__label"
            >${this.label}${this.showQuantity
              ? html`<span class="checkbox__quantity">(${this.quantity})</span>`
              : ""}</span
          >
          ${this.showDescription
            ? html`<span class="checkbox__description"
                >${this.description}</span
              >`
            : ""}
        </span>
      </label>
    `;
  }
}

customElements.define("my-checkbox", MyCheckbox);
