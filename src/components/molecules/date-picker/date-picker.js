import { LitElement, html, css, unsafeCSS } from "lit";
import { DatePickerDialog } from "./date-picker-dialog.js";
import styles from "./date-picker.scss?inline";

export class MyDatePicker extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  static properties = {
    value: { type: String },
  };

  constructor() {
    super();
    this.value = "";
  }

  firstUpdated() {
    DatePickerDialog(this.renderRoot, {
      onSelect: (date) => {
        this.value = date;

        this.dispatchEvent(
          new CustomEvent("date-selected", {
            detail: { date },
            bubbles: true,
            composed: true,
          }),
        );
      },
    });
  }

  render() {
    return html`
      <input
        aria-label="Date-picker"
        class="date-picker__input"
        type="text"
        .value=${this.value}
      />

      <button
        aria-haspopup="dialog"
        aria-label="Choose date"
        class="date-picker__button"
        type="button"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
        >
          <path
            d="M16.6666 3.33329H15.8333V1.66663L14.1666 1.66663V3.33329L5.83329 3.33329V1.66663L4.16663 1.66663V3.33329H3.33329C2.41663 3.33329 1.66663 4.08329 1.66663 4.99996L1.66663 16.6666C1.66663 17.5833 2.41663 18.3333 3.33329 18.3333L16.6666 18.3333C17.5833 18.3333 18.3333 17.5833 18.3333 16.6666L18.3333 4.99996C18.3333 4.08329 17.5833 3.33329 16.6666 3.33329ZM16.6666 16.6666H3.33329L3.33329 9.16663L16.6666 9.16663V16.6666ZM16.6666 7.49996L3.33329 7.49996L3.33329 4.99996L16.6666 4.99996V7.49996Z"
            fill="#ffffff"
          />
        </svg>
      </button>

      <div
        aria-label="Choose Date"
        aria-modal="true"
        class="date-picker__dialog"
        role="dialog"
        hidden
      >
        <div class="date-picker__header">
          <button
            aria-label="Previous year"
            class="date-picker__previous-year-button"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M12.41 7.41L11 6L5 12L11 18L12.41 16.59L7.83 12L12.41 7.41Z"
                fill="#141F26"
              />
              <path
                d="M19.0001 7.41L17.5901 6L11.5901 12L17.5901 18L19.0001 16.59L14.4201 12L19.0001 7.41Z"
                fill="#141F26"
              />
            </svg>
          </button>
          <button
            aria-label="Previous month"
            class="date-picker__previous-month-button"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
                fill="#141F26"
              />
            </svg>
          </button>

          <h2 aria-live="polite" class="date-picker__month-year"></h2>

          <button
            aria-label="Next month"
            class="date-picker__next-month-button"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M9.99997 6L8.58997 7.41L13.17 12L8.58997 16.59L9.99997 18L16 12L9.99997 6Z"
                fill="#141F26"
              />
            </svg>
          </button>
          <button
            aria-label="Next year"
            class="date-picker__next-year-button"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M11.5899 16.59L12.9999 18L18.9999 12L12.9999 6L11.5899 7.41L16.1699 12L11.5899 16.59Z"
                fill="#141F26"
              />
              <path
                d="M4.99988 16.59L6.40988 18L12.4099 12L6.40988 6L4.99988 7.41L9.57988 12L4.99988 16.59Z"
                fill="#141F26"
              />
            </svg>
          </button>
        </div>

        <div class="date-picker__table">
          <table class="date-picker__dates" role="grid">
            <thead>
              <tr>
                <th>Su</th>
                <th>Mo</th>
                <th>Tu</th>
                <th>We</th>
                <th>Th</th>
                <th>Fr</th>
                <th>Sa</th>
              </tr>
            </thead>
            <tbody class="date-picker__calendar-body"></tbody>
          </table>
        </div>

        <div aria-live="polite" class="dialog-message"></div>
      </div>
    `;
  }
}

customElements.define("my-date-picker", MyDatePicker);
