// ---------- Add a new expense ----------
function addExpense() {

    // 1. Get the values typed by the user
    var details = document.getElementById("details").value;
    var amount = document.getElementById("amount").value;
    var category = document.getElementById("category").value;

    // 2. Check that the user filled in everything
    if (details.trim() === "") {
        alert("Please enter the expense details.");
        return;
    }

    if (amount === "" || Number(amount) <= 0) {
        alert("Please enter a valid amount greater than 0.");
        return;
    }

    // 3. Add a new row at the end of the table
    var table = document.getElementById("expenseTable");
    var row = table.insertRow(-1);

    // 4. Create the four cells of the row
    var detailsCell = row.insertCell(0);
    var categoryCell = row.insertCell(1);
    var amountCell = row.insertCell(2);
    var actionCell = row.insertCell(3);

    // 5. Put the data inside the cells
    detailsCell.textContent = details;
    categoryCell.textContent = category;
    amountCell.textContent = amount;
    actionCell.innerHTML = '<button type="button" class="delete-btn" onclick="deleteExpense(this)">Delete</button>';

    // 6. Update the total
    updateTotal();

    // 7. Clear the input boxes for the next expense
    document.getElementById("details").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").selectedIndex = 0;
}

// ---------- Delete an expense ----------
function deleteExpense(button) {

    // The button is inside a cell, and the cell is inside a row
    var row = button.parentNode.parentNode;

    // Remove that row from the table
    row.remove();

    // Update the total
    updateTotal();
}

// ---------- Calculate and show the total ----------
function updateTotal() {
    var table = document.getElementById("expenseTable");
    var total = 0;

    // Start from 1 to skip the heading row
    for (var i = 1; i < table.rows.length; i++) {
        var amount = Number(table.rows[i].cells[2].textContent);
        total = total + amount;
    }

    // Show the total with at most 2 decimal places
    document.getElementById("totalAmount").textContent = Number(total.toFixed(2));
}
