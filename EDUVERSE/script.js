const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("login-section");
const dashboard = document.getElementById("dashboard");
const welcome = document.getElementById("welcome");
const menu = document.getElementById("menu");
const content = document.getElementById("content");

// Simulated role-based features
const roleFeatures = {
  student: ["Assignments", "Projects", "Exams", "Attendance", "Faculty Profiles", "HOD Profiles", "Notifications"],
  parent: ["Attendance Overview", "Assignments & Exams", "Notifications", "Faculty & HOD Directory"],
  faculty: ["Class Schedule", "Take Attendance", "Add Assignments/Projects", "Student Directory", "Notifications"],
  hod: ["Faculty Performance", "Timetable Management", "Exam Management", "Notices"],
  admin: ["AI Timetable Scheduler", "Faculty & Student Management", "Attendance Oversight", "Room Allocation", "Notices"]
};

// Simulated data
let assignments = [];
let attendance = [];

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const role = document.getElementById("role").value;
  const user = document.getElementById("userid").value;

  loginSection.style.display = "none";
  dashboard.style.display = "block";
  welcome.textContent = `Welcome ${role.toUpperCase()} (${user})`;

  menu.innerHTML = "";
  roleFeatures[role].forEach(f => {
    const li = document.createElement("li");
    li.textContent = f;
    li.onclick = () => showContent(role, f);
    menu.appendChild(li);
  });
});

function logout() {
  dashboard.style.display = "none";
  loginSection.style.display = "block";
  document.getElementById("userid").value = "";
  document.getElementById("password").value = "";
  content.innerHTML = "<p>Select a section from the menu</p>";
}

function showContent(role, feature) {
  content.innerHTML = "";
  if(feature === "Assignments" || feature === "Add Assignments/Projects") {
    const form = document.createElement("form");
    form.innerHTML = `
      <input type="text" id="assignmentTitle" placeholder="Title" required>
      <textarea id="assignmentDesc" placeholder="Description" required></textarea>
      <button type="button" id="addAssignmentBtn">Add</button>
    `;
    content.appendChild(form);
    document.getElementById("addAssignmentBtn").onclick = () => {
      const title = document.getElementById("assignmentTitle").value;
      const desc = document.getElementById("assignmentDesc").value;
      assignments.push({title, desc});
      alert("Assignment Added!");
      showContent(role, feature);
    }

    if(assignments.length > 0) {
      const list = document.createElement("ul");
      assignments.forEach(a => {
        const li = document.createElement("li");
        li.textContent = `${a.title}: ${a.desc}`;
        list.appendChild(li);
      });
      content.appendChild(list);
    }
  } else if(feature === "Attendance" || feature === "Take Attendance") {
    const table = document.createElement("table");
    table.border = "1";
    table.style.width = "80%";
    table.style.margin = "auto";
    let html = `<tr><th>Student</th><th>Status</th></tr>`;
    const students = ["Student1","Student2","Student3"];
    students.forEach(s => {
      html += `<tr><td>${s}</td><td><select><option>Present</option><option>Absent</option></select></td></tr>`;
    });
    table.innerHTML = html;
    content.appendChild(table);
  } else {
    content.innerHTML = `<h3>${feature}</h3><p>Content for ${feature} will appear here.</p>`;
  }
}
