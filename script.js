document.getElementById("playerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let jersey = document.getElementById("jersey").value.trim();
  let type = document.getElementById("type").value;

  let output = document.getElementById("output");

  // Validation
  if (name === "" || jersey === "" || type === "") {
    alert("Please fill all fields!");
    return;
  }

  if (jersey <= 0) {
    alert("Jersey number must be positive!");
    return;
  }

  // Display result
  output.style.display = "block";
  output.innerHTML = `
    Player Registered Successfully! <br><br>
    Name: ${name} <br>
    Jersey Number: ${jersey} <br>
    Player Type: ${type}
  `;

  // Reset form
  document.getElementById("playerForm").reset();
});