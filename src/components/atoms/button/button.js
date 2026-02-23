import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./button.scss?inline";

export class MyButton extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    disabled: { type: Boolean },
    label: { type: String },
    variant: { type: String },
  };

  constructor() {
    super();
    this.disabled = false;
    this.label = "Button";
    this.variant = "primary";
  }

  render() {
    return html`
      <button class="button button--${this.variant}" ?disabled=${this.disabled}>
        ${this.label}
      </button>
    `;
  }
}

customElements.define("my-button", MyButton);
