import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./stepper.scss?inline";

export class MyStepper extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <div class="stepper">
        <div class="stepper__bullet-container">
          <div class="stepper__bullet stepper--complete"></div>
        </div>
        <div class="stepper__information-container">
          <h2 class="stepper__title">Step 1</h2>
          <p class="stepper__description">7 April</p>
        </div>
      </div>

      <div class="stepper">
        <div class="stepper__bullet-container">
          <div class="stepper__bullet stepper--active"></div>
        </div>
        <div class="stepper__information-container">
          <h2 class="stepper__title">Step 2</h2>
          <p class="stepper__description">14 April</p>
        </div>
      </div>

      <div class="stepper">
        <div class="stepper__bullet-container">
          <div class="stepper__bullet stepper--incomplete"></div>
        </div>
        <div class="stepper__information-container">
          <h2 class="stepper__title">Step 3</h2>
          <p class="stepper__description">21 April</p>
        </div>
      </div>
    `;
  }
}

customElements.define("my-stepper", MyStepper);
