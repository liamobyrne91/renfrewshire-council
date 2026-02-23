import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./accordion.scss?inline";

export class MyAccordion extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    heading: { type: String },
    paragraph: { type: String },
  };

  constructor() {
    super();
    this.heading = "Accordion heading";
    this.paragraph = "Accordion paragraph.";
  }

  render() {
    return html`
      <details>
        <summary>
          ${this.heading}
          <span aria-hidden="true" class="icon-down">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="10"
              viewBox="0 0 16 10"
            >
              <path
                d="M7.37821 9.45233L0.257567 2.33165C-0.0858556 1.98823 -0.0858556 1.43145 0.257567 1.08807L1.08808 0.257558C1.43091 -0.085278 1.98655 -0.0859375 2.33019 0.256093L8.00002 5.89935L13.6698 0.256093C14.0134 -0.0859375 14.5691 -0.085278 14.9119 0.257558L15.7424 1.08807C16.0859 1.43149 16.0859 1.98826 15.7424 2.33165L8.62183 9.45233C8.27841 9.79572 7.72163 9.79572 7.37821 9.45233Z"
              />
            </svg>
          </span>
        </summary>
        <div class="accordion-content">
          <p class="accordion-content__paragraph">${this.paragraph}</p>
        </div>
      </details>
    `;
  }
}

customElements.define("my-accordion", MyAccordion);
