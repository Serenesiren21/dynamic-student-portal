// Dynamic Student Portal - script.js (Labs 7 to 10)

// ---------- Lab 10: Student class ----------
class Student {
  constructor(name, email, course, year = null) {
    this.name = name;
    this.email = email;
    this.course = course;
    this.year = year;
  }

  getSummary() {
    const year = this.year ? `, Year ${this.year}` : "";
    return `${this.name} (${this.email}) - ${this.course}${year}`;
  }
}

// ---------- Lab 10: validation patterns ----------
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const namePattern = /^[A-Za-z ]+$/;

// ---------- Lab 8 and 9: student list ----------
function addStudentToPage(student) {
  const item = document.createElement("li");
  item.textContent = student.getSummary();
  document.getElementById("student-list").appendChild(item);
}

function displayAllStudents(students) {
  document.getElementById("student-list").innerHTML = ""; // clear first so repeated clicks never duplicate
  students.forEach(addStudentToPage);
  document.getElementById("student-count").textContent = "Registered Students: " + students.length;
}

// Lab 9: fetch JSON and turn each record into a Student object
async function loadStudents() {
  const response = await fetch("students.json");
  if (!response.ok) {
    throw new Error("Server returned " + response.status);
  }
  const data = await response.json();
  return data.map((s) => new Student(s.name, s.email, s.course, s.year));
}

function initHomePage() {
  // Lab 7: welcome alert, console output, conditionals and loops
  alert("Welcome to the Dynamic Student Portal!");
  console.log("Portal loaded.");

  const studentName = "Amina";
  const yearOfStudy = 2;
  if (yearOfStudy === 1) {
    console.log(studentName + " is a first-year student.");
  } else if (yearOfStudy <= 3) {
    console.log(studentName + " is a continuing student.");
  } else {
    console.log(studentName + " is a final-year student.");
  }
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }

  // Lab 8 and 9: button loads and displays the students
  document.getElementById("show-students").addEventListener("click", async () => {
    const errorBox = document.getElementById("load-error");
    errorBox.textContent = "";
    try {
      displayAllStudents(await loadStudents());
    } catch (error) {
      errorBox.textContent = "Could not load students: " + error.message + ". Open the site with Live Server rather than double-clicking the file.";
    }
  });
}

// ---------- Lab 7 and 10: registration form validation ----------
function initRegisterPage() {
  const form = document.getElementById("register-form");
  const message = document.getElementById("form-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;
    const errors = [];

    if (name === "") {
      errors.push("Name cannot be empty.");
    } else if (!namePattern.test(name)) {
      errors.push("Name can only contain letters and spaces.");
    }
    if (!emailPattern.test(email)) {
      errors.push("Enter a valid email address, for example name@example.com.");
    }
    if (course === "") {
      errors.push("Choose a course of study.");
    }
    if (!document.getElementById("terms").checked) {
      errors.push("You must agree to the terms.");
    }

    if (errors.length > 0) {
      message.className = "error";
      message.textContent = errors.join(" ");
      return;
    }

    const student = new Student(name, email, course);
    message.className = "success";
    message.textContent = "Registration received: " + student.getSummary();
    form.reset();
  });
}

// ---------- Run the code that belongs to the current page ----------
if (document.getElementById("student-list")) initHomePage();
if (document.getElementById("register-form")) initRegisterPage();
