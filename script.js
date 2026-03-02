const paitentRecords = document.querySelector(".paitentRecords");

paitentRecords.innerHTML = `
<h2>Patient Record Form</h2>

<form method="post" id="paitentForm">
  <label for="paitentID">Patient ID:</label>
  <input id="paitentID" type="text" required />

  <label for="paitentName">Patient Name:</label>
  <input id="paitentName" type="text" required />

  <label for="paitentAge">Patient Age:</label>
  <input id="paitentAge" type="number" required />

  <label for="paitentSex">Patient Sex:</label>
  <select id="paitentSex" required>
    <option value="">Select sex</option>
    <option value="male">Male</option>
    <option value="female">Female</option>
  </select>

  <label for="paitentStatus">Patient Status:</label>
  <select id="paitentStatus" required>
    <option value="">Select status</option>
    <option value="admitted">Admitted</option>
    <option value="discharged">Discharged</option>
  </select>

  <button type="submit">Save Record</button>
</form>
`;

const body = document.querySelector("body");
body.innerHTML += `<div id="recordsTable"></div>`;

const form = document.getElementById("paitentForm");
const tableContainer = document.getElementById("recordsTable");

let patients = JSON.parse(localStorage.getItem("patients")) || [];

displayPatients();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const paitentId = document.getElementById("paitentID").value;
  const paitentName = document.getElementById("paitentName").value;
  const paitentAge = document.getElementById("paitentAge").value;
  const paitentSex = document.getElementById("paitentSex").value;
  const paitentStatus = document.getElementById("paitentStatus").value;

  if (paitentName.length < 5) {
    alert("Enter Full Name");
    return;
  }
  if (paitentAge <= 1) {
    alert("Enter Correct Age");
    return;
  }

  let patient = {
    id: paitentId,
    name: paitentName,
    age: paitentAge,
    sex: paitentSex,
    status: paitentStatus,
  };

  patients.push(patient);

  localStorage.setItem("patients", JSON.stringify(patients));

  displayPatients();

  form.reset();
});

function displayPatients() {
  tableContainer.innerHTML = `
    
    <table border="1" cellpadding="10">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>Sex</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
      ${patients
        .map(
          (p, index) => `
        <tr>
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td>${p.age}</td>
          <td>${p.sex}</td>
          <td>${p.status}</td>
          <td>
            <button onclick="editPatient(${index})">Edit</button>
            <button style="background: red; color: white" onclick="deletePatient(${index})">Delete</button>
            

          

          </td>
        </tr>
      `,
        )
        .join("")}
    </table>
  `;
}

function deletePatient(index) {
  patients.splice(index, 1);
  localStorage.setItem("patients", JSON.stringify(patients));
  displayPatients();
}
function editPatient(index) {
  // 1. Get the patient from the array
  const patient = patients[index];

  // 2. Fill the form with existing data
  document.getElementById("paitentID").value = patient.id;
  document.getElementById("paitentName").value = patient.name;
  document.getElementById("paitentAge").value = patient.age;
  document.getElementById("paitentSex").value = patient.sex;
  document.getElementById("paitentStatus").value = patient.status;

  // 3. Change the form button to "Update" instead of "Save"
  const submitButton = form.querySelector("button[type='submit']");
  submitButton.textContent = "Update Record";

  // 4. Remove previous event listener so we can add update logic
  form.onsubmit = function (e) {
    e.preventDefault();

    // Update patient data in the array
    patient.id = document.getElementById("paitentID").value;
    patient.name = document.getElementById("paitentName").value;
    patient.age = document.getElementById("paitentAge").value;
    patient.sex = document.getElementById("paitentSex").value;
    patient.status = document.getElementById("paitentStatus").value;

    // Refresh table
    displayPatients();

    // Reset form and button
    form.reset();
    submitButton.textContent = "Save Record";

    // Restore normal submit behavior
    form.onsubmit = handleFormSubmit;
  };
  patients.splice(index, 1);
}
