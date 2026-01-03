let studentData = JSON.parse(localStorage.getItem("studentData")) || [];
let editIndex = null;

const name = document.getElementById("name");
const email = document.getElementById("email");
const course = document.getElementById("course");
const round = document.getElementById("round");
const status = document.getElementById("status");
const deadline = document.getElementById("deadline");

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");
const filterStatus = document.getElementById("filterStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();
 console.log("Form submitted");
  const student = {
    name: name.value,
    email: email.value,
    course: course.value,
    round: round.value,
    status: status.value,
    deadline: deadline.value
  };
  console.log(student);


  if (editIndex === null) {
    studentData.push(student);
  } else {
    studentData[editIndex] = student;
    editIndex = null;
  }

  localStorage.setItem("studentData", JSON.stringify(studentData));
  form.reset();
  displaystudentData();
});

function displaystudentData() {
  table.innerHTML = "";

  let filtered = studentData.filter(s =>
    s.name.toLowerCase().includes(search.value.toLowerCase())
  );

  if (filterStatus.value) {
    filtered = filtered.filter(s => s.status === filterStatus.value);
  }

  filtered.forEach((student, index) => {
    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>${student.round}</td>
        <td>${student.status}</td>
        <td>${student.deadline}</td>
        <td class="actions">
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function editStudent(index) {
  const s = studentData[index];
  name.value = s.name;
  email.value = s.email;
  course.value = s.course;
  round.value = s.round;
  status.value = s.status;
  deadline.value = s.deadline;
  editIndex = index;
}

function deleteStudent(index) {
  studentData.splice(index, 1);
  localStorage.setItem("studentData", JSON.stringify(studentData));
  displaystudentData();
}

search.addEventListener("input", displaystudentData
);
filterStatus.addEventListener("change", displaystudentData);

displaystudentData();

