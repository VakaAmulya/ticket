let ticketCount = 1;

function createTicket() {
  const desc = document.getElementById("desc").value;
  const priority = document.getElementById("priority").value;

  if (!desc || !priority) {
    alert("Please fill all fields");
    return;
  }

  const row = `
    <tr>
      <td>TCK-${ticketCount++}</td>
      <td>${desc}</td>
      <td>${priority}</td>
      <td>Open</td>
    </tr>
  `;

  document.getElementById("ticketBody").innerHTML += row;

  document.getElementById("emptyState").style.display = "none";
  document.getElementById("ticketTable").style.display = "table";

  closeForm();
  document.getElementById("desc").value = "";
  document.getElementById("priority").value = "";
}
