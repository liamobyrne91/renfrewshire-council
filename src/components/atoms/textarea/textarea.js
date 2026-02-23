import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./textarea.scss?inline";

export class MyTextarea extends LitElement {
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
      <textarea
        aria-disabled=${this.disabled}
        aria-invalid=${this.error}
        aria-label="Textarea"
        class="form-field__textarea ${this.error
          ? `form-field__textarea--error`
          : ""}"
        cols="30"
        ?disabled=${this.disabled}
        rows="5"
      ></textarea>
    `;
  }
}

customElements.define("my-textarea", MyTextarea);
