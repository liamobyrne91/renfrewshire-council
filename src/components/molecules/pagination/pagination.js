import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./pagination.scss?inline";

export class MyPagination extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <nav class="pagination">
        <div class="pagination__previous">
          <a class="pagination__link" href="#" rel="prev">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
            >
              <path
                d="M7.50001 15.8334L8.67501 14.6584L4.85834 10.8334L18.3333 10.8334V9.16675L4.85834 9.16675L8.68334 5.34175L7.50001 4.16675L1.66667 10.0001L7.50001 15.8334Z"
                fill="#d01678"
              />
            </svg>
            <span class="pagination__link-title">Previous</span>
          </a>
        </div>
        <ul class="pagination__list">
          <li class="pagination__item">
            <a aria-label="Page 1" class="pagination__link" href="#">1</a>
          </li>
          <li class="pagination__item pagination__item--ellipsis">...</li>
          <li class="pagination__item">
            <a aria-label="Page 6" class="pagination__link" href="#">6</a>
          </li>
          <li class="pagination__item pagination__item--current">
            <a
              aria-current="page"
              aria-label="Page 7"
              class="pagination__link"
              href="#"
            >
              7
            </a>
          </li>
          <li class="pagination__item">
            <a aria-label="Page 8" class="pagination__link" href="#">8</a>
          </li>
          <li class="pagination__item pagination__item--ellipsis">...</li>
          <li class="pagination__item">
            <a aria-label="Page 13" class="pagination__link" href="#">13</a>
          </li>
        </ul>
        <div class="pagination__next">
          <a class="pagination__link" href="#" rel="next">
            <span class="pagination__link-title">Next</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
            >
              <path
                d="M12.5 4.16675L11.325 5.34175L15.1417 9.16675L1.66669 9.16675L1.66669 10.8334L15.1417 10.8334L11.3167 14.6584L12.5 15.8334L18.3334 10.0001L12.5 4.16675Z"
                fill="#d01678"
              />
            </svg>
          </a>
        </div>
      </nav>
    `;
  }
}

customElements.define("my-pagination", MyPagination);
