import { LitElement, html, css, unsafeCSS } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import TomSelect from "tom-select";
import styles from "./select.scss?inline";

export class MySelect extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  constructor() {
    super();
    this.selectRef = createRef();
    this.tomSelect = null;
  }

  firstUpdated() {
    this.tomSelect = new TomSelect(this.selectRef.value, {
      searchField: [],
      controlInput: null,
    });

    const labelId = this.selectRef.value.getAttribute("aria-labelledby");

    if (labelId) {
      this.tomSelect.control.setAttribute("aria-labelledby", labelId);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.tomSelect?.destroy();
  }

  render() {
    return html`
      <label class="visually-hidden" id="select-label">Label</label>
      <select
        aria-labelledby="select-label"
        class="form-field__select"
        ${ref(this.selectRef)}
      >
        <option value="item-one" selected>Item 1</option>
        <option value="item-two">Item 2</option>
        <option value="item-three">Item 3</option>
      </select>
    `;
  }
}

customElements.define("my-select", MySelect);
