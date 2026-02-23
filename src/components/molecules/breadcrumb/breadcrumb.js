import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./breadcrumb.scss?inline";

export class MyBreadcrumb extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <nav aria-label="Breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb__link">
            <a href="#">Link 1</a>
          </li>
          <li class="breadcrumb__link">
            <a href="#">Link 2</a>
          </li>
          <li class="breadcrumb__link">
            <span aria-current="page">Link 3</span>
          </li>
        </ol>
      </nav>
    `;
  }
}

customElements.define("my-breadcrumb", MyBreadcrumb);
