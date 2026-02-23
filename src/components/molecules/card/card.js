import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./card.scss?inline";

export class MyCard extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    description: { type: String },
    heading: { type: String },
    variant: { type: String },
  };

  constructor() {
    super();
    this.description =
      "Several roads which were closed over the weekend due to localised flooding have been reopened.";
    this.heading = "Gleniffer High School";
    this.variant = "horizontal";
  }

  get source() {
    switch (this.variant) {
      case "horizontal":
        return "https://picsum.photos/100";
      case "vertical":
        return "https://picsum.photos/465/179";
      default:
        return "";
    }
  }

  render() {
    return html`
      <article class="card card--${this.variant}">
        <a class="card__link" href="#">
          ${this.variant !== "listing"
            ? html`<img
                alt="Card image"
                class="card__image"
                src="${this.source}"
              />`
            : ""}

          <div class="card__container">
            <div class="card__information">
              <h2 class="card__heading">${this.heading}</h2>
              <p class="card__description">${this.description}</p>
            </div>

            <div class="card__chevron">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
              >
                <path
                  d="M13.3334 8L11.4534 9.88L17.56 16L11.4534 22.12L13.3334 24L21.3334 16L13.3334 8Z"
                />
              </svg>
            </div>
          </div>
        </a>
      </article>
    `;
  }
}

customElements.define("my-card", MyCard);
