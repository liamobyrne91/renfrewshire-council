import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./search.scss?inline";
import "../../atoms/input/input.js";
import "../../atoms/button/button.js";

export class MySearch extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <div class="search">
        <my-input></my-input>
        <my-button label="Search"></my-button>
      </div>
    `;
  }
}

customElements.define("my-search", MySearch);
