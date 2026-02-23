import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./table.scss?inline";

export class MyTable extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <div class="table-container" tabindex="0">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Recipient</th>
              <th scope="col">Project</th>
              <th scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Recipient">Bushes Primary School</td>
              <td data-label="Project">Bushes Community Craft</td>
              <td data-label="Amount">&pound;3,000.00</td>
            </tr>
            <tr>
              <td data-label="Recipient">Dates n Mates</td>
              <td data-label="Project">Dates n Mates Drama Club</td>
              <td data-label="Amount">&pound;2,130.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
}

customElements.define("my-table", MyTable);
