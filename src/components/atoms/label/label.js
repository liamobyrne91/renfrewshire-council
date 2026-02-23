import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./label.scss?inline";

export class MyLabel extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    error: { type: Boolean },
    errorText: { type: String },
    hintText: { type: String },
    label: { type: String },
    optionalText: { type: String },
    showHintText: { type: Boolean },
    showOptionalText: { type: Boolean },
  };

  constructor() {
    super();
    this.error = false;
    this.errorText = "Error text";
    this.hintText = "Hint text";
    this.label = "Form label";
    this.optionalText = "Optional";
    ((this.showHintText = true), (this.showOptionalText = true));
  }

  render() {
    return html`
      <div class="label-group ${this.error ? `label-group--error` : ""}">
        <div class="label-group__label-row">
          <label class="label-group__label">${this.label}</label>
          ${this.showOptionalText
            ? html`<span class="label-group__optional"
                >(${this.optionalText})</span
              >`
            : ""}
        </div>

        ${this.showHintText
          ? html`<div class="label-group__hint">${this.hintText}</div>`
          : ""}
        ${this.error
          ? html`<div class="label-group__error">
              <span aria-hidden="true" class="label-group__error-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="15"
                  viewBox="0 0 17 15"
                >
                  <path
                    clip-rule="evenodd"
                    fill-rule="evenodd"
                    d="M8.25 0L0 14.25L16.5 14.25L8.25 0ZM7.5 6V9H9L9 6H7.5ZM7.5 12L7.5 10.5H9V12H7.5Z"
                  />
                </svg>
              </span>
              <span class="label-group__error-text">${this.errorText}</span>
            </div>`
          : ""}
      </div>
    `;
  }
}

customElements.define("my-label", MyLabel);
