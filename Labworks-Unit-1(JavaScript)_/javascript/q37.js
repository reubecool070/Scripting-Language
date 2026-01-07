function addRow() {
  const table = document.getElementById("productTable").getElementsByTagName("tbody")[0];
  const rows = table.getElementsByTagName("tr");
  const lastRow = rows[rows.length - 1];
  const newRow = lastRow.cloneNode(true);

  // Clear inputs and update row number
  const newIndex = rows.length + 1;
  newRow.querySelector(".rowNo").textContent = newIndex;
  newRow.querySelector("select").selectedIndex = 0;
  newRow.querySelector("input").value = "";

  table.appendChild(newRow);
}

function removeRow(el) {
  const row = el.closest("tr");
  const table = row.parentNode;
  table.removeChild(row);

  // Re-number remaining rows
  const rows = table.querySelectorAll("tr");
  rows.forEach((r, i) => {
    r.querySelector(".rowNo").textContent = i + 1;
  });
}