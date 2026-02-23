export function DatePickerDialog(root, { onSelect }) {
  const datepickerDialog = root.querySelector(".date-picker__dialog");
  const datepickerButton = root.querySelector(".date-picker__button");
  const datepickerInput = root.querySelector(".date-picker__input");
  const datepickerCalendarBody = root.querySelector(
    ".date-picker__calendar-body",
  );
  const datepickerMonthYear = root.querySelector(".date-picker__month-year");
  const datepickerPreviousMonthButton = root.querySelector(
    ".date-picker__previous-month-button",
  );
  const datepickerNextMonthButton = root.querySelector(
    ".date-picker__next-month-button",
  );
  const datepickerPreviousYearButton = root.querySelector(
    ".date-picker__previous-year-button",
  );
  const datepickerNextYearButton = root.querySelector(
    ".date-picker__next-year-button",
  );

  let activeDate = new Date();
  let selectedDate = null;
  let selectedCell = null;

  datepickerButton.addEventListener("click", () => {
    datepickerDialog.hidden = false;
    renderCalendar();
    setTimeout(() => focusSelectedOrFirst(), 0);
  });

  function closeDialog() {
    datepickerDialog.hidden = true;
    datepickerButton.focus();
  }

  datepickerDialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeDialog();
    }
  });

  document.addEventListener("mousedown", (e) => {
    if (datepickerDialog.hidden) return;
    const path = e.composedPath();
    if (!path.includes(datepickerDialog) && !path.includes(datepickerButton)) {
      closeDialog();
    }
  });

  function renderCalendar() {
    datepickerCalendarBody.innerHTML = "";

    const year = activeDate.getFullYear();
    const month = activeDate.getMonth();

    datepickerMonthYear.textContent = activeDate.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let row = document.createElement("tr");
    datepickerCalendarBody.appendChild(row);

    for (let i = 0; i < firstDay; i++) {
      const td = document.createElement("td");
      td.classList.add("disabled");
      row.appendChild(td);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      if (row.children.length === 7) {
        row = document.createElement("tr");
        datepickerCalendarBody.appendChild(row);
      }

      const dateObj = new Date(year, month, day);
      const td = document.createElement("td");

      td.textContent = day;
      td.tabIndex = -1;
      td.dataset.date = dateObj.toISOString();
      td.setAttribute("role", "gridcell");

      if (
        selectedDate &&
        dateObj.toDateString() === selectedDate.toDateString()
      ) {
        td.setAttribute("aria-selected", "true");
        td.tabIndex = 0;
        selectedCell = td;
      }

      td.addEventListener("click", () => selectDate(td));
      td.addEventListener("keydown", onGridKeyDown);

      row.appendChild(td);
    }
  }

  function selectDate(cell) {
    if (selectedCell) {
      selectedCell.removeAttribute("aria-selected");
      selectedCell.tabIndex = -1;
    }

    selectedCell = cell;
    selectedDate = new Date(cell.dataset.date);

    cell.setAttribute("aria-selected", "true");
    cell.tabIndex = 0;

    const formatted = formatDate(selectedDate);

    datepickerInput.value = formatted;
    onSelect?.(formatted);

    setTimeout(() => closeDialog(), 0);
  }

  function focusSelectedOrFirst() {
    const first = datepickerCalendarBody.querySelector("td:not(.disabled)");
    (selectedCell || first)?.focus();
  }

  datepickerPreviousMonthButton.onclick = () => changeMonth(-1);
  datepickerNextMonthButton.onclick = () => changeMonth(1);
  datepickerPreviousYearButton.onclick = () => changeYear(-1);
  datepickerNextYearButton.onclick = () => changeYear(1);

  function changeMonth(delta) {
    activeDate.setMonth(activeDate.getMonth() + delta);
    renderCalendar();
    focusSelectedOrFirst();
  }

  function changeYear(delta) {
    activeDate.setFullYear(activeDate.getFullYear() + delta);
    renderCalendar();
    focusSelectedOrFirst();
  }

  function onGridKeyDown(e) {
    const cell = e.target;
    const cells = [
      ...datepickerCalendarBody.querySelectorAll("td:not(.disabled)"),
    ];
    const index = cells.indexOf(cell);
    let newIndex = index;

    switch (e.key) {
      case "ArrowRight":
        newIndex++;
        break;
      case "ArrowLeft":
        newIndex--;
        break;
      case "ArrowDown":
        newIndex += 7;
        break;
      case "ArrowUp":
        newIndex -= 7;
        break;
      case "Home":
        newIndex -= index % 7;
        break;
      case "End":
        newIndex += 6 - (index % 7);
        break;

      case "PageUp":
        e.preventDefault();
        e.shiftKey ? changeYear(-1) : changeMonth(-1);
        return;

      case "PageDown":
        e.preventDefault();
        e.shiftKey ? changeYear(1) : changeMonth(1);
        return;

      case "Enter":
      case " ":
        e.preventDefault();
        selectDate(cell);
        return;

      default:
        return;
    }

    e.preventDefault();
    if (cells[newIndex]) {
      cells[newIndex].focus();
    }
  }

  function formatDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy}`;
  }
}
