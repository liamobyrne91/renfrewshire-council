import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./tag.scss?inline";

export class MyTag extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    label: { type: String },
    status: { type: String },
  };

  constructor() {
    super();
    this.label = "Tag";
    this.status = "open";
  }

  render() {
    return html`
      <span class="tag tag--${this.status}">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
        >
          <path
            d="M10 4C6.685 4 4 6.685 4 10C4 13.315 6.685 16 10 16C13.315 16 16 13.315 16 10C16 6.685 13.315 4 10 4Z"
          />
        </svg>
        <span class="tag__text">${this.label}</span>
      </span>
    `;
  }
}

customElements.define("my-tag", MyTag);
