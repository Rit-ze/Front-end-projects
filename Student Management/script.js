function addStudent() {
  let name = document.getElementById("name").value;
  let roll = document.getElementById("roll").value;

  if (name === "" || roll === "") {
    alert("Please fill all fields");
    return;
  }

  let li = document.createElement("li");
  li.textContent = name + " - " + roll;
  document.getElementById("studentList").appendChild(li);

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
}
