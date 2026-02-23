import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./hero.scss?inline";
import "../../atoms/tag/tag.js";

export class MyHero extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    amount: { type: String },
    closing: { type: String },
    heading: { type: String },
    opening: { type: String },
    status: { type: String },
    who: { type: String },
  };

  constructor() {
    super();
    this.amount = "£20,000";
    this.closing = "28 August 2025";
    this.heading = "Culture, Heritage and Events Fund (CHEF)";
    this.opening = "26 June 2025";
    this.status = "open";
    this.who = "Business";
  }

  render() {
    const tagLabel = this.status === "closed" ? "Closed" : "Open";

    return html`
      <div class="hero">
        <div class="hero__container">
          <div class="hero__title">
            <h1 class="hero__heading">${this.heading}</h1>
          </div>
          <div class="hero__content">
            <div class="hero__who">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM7.07 18.28C7.5 17.38 10.12 16.5 12 16.5C13.88 16.5 16.51 17.38 16.93 18.28C15.57 19.36 13.86 20 12 20C10.14 20 8.43 19.36 7.07 18.28ZM18.36 16.83C16.93 15.09 13.46 14.5 12 14.5C10.54 14.5 7.07 15.09 5.64 16.83C4.62 15.49 4 13.82 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 13.82 19.38 15.49 18.36 16.83ZM12 6C10.06 6 8.5 7.56 8.5 9.5C8.5 11.44 10.06 13 12 13C13.94 13 15.5 11.44 15.5 9.5C15.5 7.56 13.94 6 12 6ZM12 11C11.17 11 10.5 10.33 10.5 9.5C10.5 8.67 11.17 8 12 8C12.83 8 13.5 8.67 13.5 9.5C13.5 10.33 12.83 11 12 11Z"
                  fill="#ffffff"
                />
              </svg>
              <div class="hero__information">
                <h2 class="hero__placeholder">Who it's for</h2>
                <label class="hero__value">${this.who}</label>
              </div>
            </div>
            <div class="hero__amount">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
                  fill="#ffffff"
                />
                <path
                  d="M11.3174 13.5557C11.3174 14.0334 11.2478 14.4496 11.1035 14.7998H15.2002V16.2002H8.7998V14.7998H9.49023C9.5396 14.7571 9.60016 14.6743 9.65723 14.5186L9.71484 14.3281C9.76543 14.1265 9.79492 13.888 9.80078 13.6104V13.5684L9.76758 12.5752H8.7998V11.2998H9.71875L9.67383 9.64746V9.6416C9.67391 8.79825 9.92334 8.10345 10.4395 7.5791V7.57812C10.9552 7.05488 11.6321 6.7998 12.4482 6.7998C13.2223 6.79982 13.8577 7.0271 14.3311 7.49902C14.8036 7.97016 15.0321 8.59542 15.0322 9.35156V9.35254L15.0312 9.5V9.69922H13.5273V9.35156C13.5273 9.00772 13.4425 8.74507 13.2871 8.54688L13.2168 8.46582C13.0174 8.26198 12.7371 8.15044 12.3506 8.15039C12.0051 8.15039 11.7338 8.27741 11.5215 8.54004L11.5225 8.54102C11.3073 8.808 11.1904 9.1686 11.1904 9.63965L11.2363 11.2998H13.3535V12.5752H11.2959L11.3174 13.5518V13.5557Z"
                  fill="#ffffff"
                  stroke="#ffffff"
                  stroke-width="0.4"
                />
              </svg>
              <div class="hero__information">
                <h2 class="hero__placeholder">Amount</h2>
                <label class="hero__value">${this.amount}</label>
              </div>
            </div>
            <div class="hero__status">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M10.01 21.01C10.01 22.11 10.9 23 12 23C13.1 23 13.99 22.11 13.99 21.01H10.01ZM12 6C14.76 6 17 8.24 17 11V18H7V11C7 8.24 9.24 6 12 6ZM12 1.5C11.17 1.5 10.5 2.17 10.5 3V4.17C7.36 4.85 5 7.65 5 11V17L3 19V20H21V19L19 17V11C19 7.65 16.64 4.85 13.5 4.17V3C13.5 2.17 12.83 1.5 12 1.5Z"
                  fill="#ffffff"
                />
              </svg>
              <div class="hero__information">
                <h2 class="hero__placeholder">Status</h2>
                <label class="hero__status-value"
                  ><my-tag .label=${tagLabel} .status=${this.status}></my-tag
                ></label>
              </div>
            </div>
            <div class="hero__opening">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z"
                  fill="#ffffff"
                />
              </svg>
              <div class="hero__information">
                <h2 class="hero__placeholder">Opening date</h2>
                <label class="hero__value">${this.opening}</label>
              </div>
            </div>
            <div class="hero__closing">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z"
                  fill="#ffffff"
                />
              </svg>
              <div class="hero__information">
                <h2 class="hero__placeholder">Closing date</h2>
                <label class="hero__value">${this.closing}</label>
              </div>
            </div>
          </div>
        </div>
        <div class="hero__image">
          <img alt="" src="https://picsum.photos/584/521" />
        </div>
      </div>
    `;
  }
}

customElements.define("my-hero", MyHero);
