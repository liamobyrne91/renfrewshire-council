import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./notification.scss?inline";

export class MyNotification extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    showDescription: { type: Boolean },
    showLink: { type: Boolean },
    type: { type: String },
  };

  constructor() {
    super();
    this.showDescription = true;
    this.showLink = true;
    this.type = "information";
  }

  get icon() {
    const icons = {
      information: html`<svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 7V9H11V7H13ZM13 17V11H11V17H13Z"
        ></path>
      </svg>`,
      warning: html`<svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M12 2L1 21H23L12 2ZM11 10V14H13V10H11ZM11 18V16H13V18H11Z"
        />
      </svg>`,
      severe: html`<svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M2 2V22H22V2H2ZM10.3333 6L10.6667 13.3333H13.3333L13.6667 6H10.3333ZM10.6667 18V15.3333H13.3333V18H10.6667Z"
        />
      </svg>`,
    };
    return icons[this.type] ?? html``;
  }

  render() {
    return html`
      <div class="notification notification--${this.type}">
        <div class="notification__icon">${this.icon}</div>
        <div
          class="notification__separator notification__separator--${this.type}"
        ></div>
        <div class="notification__content">
          <h2 class="notification__content--title">
            Brown bin garden waste permit required
          </h2>
          ${this.showDescription
            ? html`<p class="notification__content--description">
                From 1 June 2023, you'll need a permit if you want to continue
                putting garden waste in your brown bin at home.
              </p>`
            : ""}
          ${this.showLink
            ? html`<a class="notification__content--link" href="#">
                Apply for a permit
              </a>`
            : ""}
        </div>
      </div>
    `;
  }
}

customElements.define("my-notification", MyNotification);
