import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./input.scss?inline";

export class MyInput extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    disabled: { type: Boolean },
    error: { type: Boolean },
  };

  constructor() {
    super();
    this.disabled = false;
    this.error = false;
  }

  render() {
    return html`
      <input
        aria-disabled=${this.disabled ? "true" : "false"}
        aria-invalid=${this.error ? "true" : "false"}
        aria-label="Input"
        class="form-field__input ${this.error
          ? `form-field__input--error`
          : ""}"
        ?disabled=${this.disabled}
        type="text"
      />
    `;
  }
}

customElements.define("my-input", MyInput);
