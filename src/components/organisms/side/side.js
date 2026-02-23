import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./side.scss?inline";

export class MySide extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <nav aria-labelledby="side-heading" class="side">
        <h2 class="side__heading" id="side-heading">On this page</h2>
        <ul class="side__list">
          <li>
            <a class="side__link" href="#">What the Recovery Change Fund is</a>
          </li>
          <li><a class="side__link" href="#">Who can apply</a></li>
          <li>
            <span aria-current="page" class="side__current-link">
              How much you could get
            </span>
          </li>
          <li>
            <a class="side__link" href="#"
              >What the funding can and can't be used for</a
            >
          </li>
          <li><a class="side__link" href="#">Before you apply</a></li>
          <li><a class="side__link" href="#">How and when you can apply</a></li>
          <li>
            <a class="side__link" href="#"
              >How we assess and decide on your application</a
            >
          </li>
          <li>
            <a class="side__link" href="#"
              >If you need more information about the fund</a
            >
          </li>
        </ul>
      </nav>
    `;
  }
}

customElements.define("my-side", MySide);
