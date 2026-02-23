import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./list.scss?inline";

export class MyList extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    variant: { type: String },
  };

  constructor() {
    super();
    this.variant = "bulleted";
  }

  render() {
    return html`
      <ul class="list list--${this.variant}">
        <li class="list__item">List item 1</li>
        <li class="list__item">List item 2</li>
        <li class="list__item">List item 3</li>
      </ul>
    `;
  }
}

customElements.define("my-list", MyList);
