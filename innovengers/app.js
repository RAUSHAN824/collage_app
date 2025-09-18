const classForm = document.getElementById("classForm");
const classList = document.getElementById("classList");
const timetableDiv = document.getElementById("timetable");
const generateBtn = document.getElementById("generateBtn");

let classes = [];

classForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("code").value;
  const name = document.getElementById("name").value;
  const duration = parseInt(document.getElementById("duration").value);

  const newClass = { id: Date.now(), code, name, duration };
  classes.push(newClass);
  renderClassList();

  classForm.reset();
});

function renderClassList() {
  classList.innerHTML = "";
  classes.forEach((cls) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${cls.code} - ${cls.name} (Duration: ${cls.duration})</span>
      <button onclick="removeClass(${cls.id})">Delete</button>
    `;
    classList.appendChild(li);
  });
}

function removeClass(id) {
  classes = classes.filter((c) => c.id !== id);
  renderClassList();
}

generateBtn.addEventListener("click", () => {
  generateTimetable();
});

function generateTimetable() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const shifts = ["Morning", "Evening"];
  const slotsPerShift = 4;

  // Build empty grid
  const grid = {};
  days.forEach((d) => {
    grid[d] = shifts.map(() => Array(slotsPerShift).fill(null));
  });

  // Greedy placement
  classes.sort((a, b) => b.duration - a.duration);
  classes.forEach((cls) => {
    let placed = false;
    for (const day of days) {
      for (let s = 0; s < shifts.length; s++) {
        for (let slot = 0; slot < slotsPerShift; slot++) {
          if (canPlace(grid, day, s, slot, cls.duration)) {
            place(grid, day, s, slot, cls);
            placed = true;
            break;
          }
        }
        if (placed) break;
      }
      if (placed) break;
    }
  });

  renderTimetable(grid, days, shifts, slotsPerShift);
}

function canPlace(grid, day, shiftIndex, slotIndex, duration) {
  const arr = grid[day][shiftIndex];
  if (slotIndex + duration > arr.length) return false;
  for (let i = slotIndex; i < slotIndex + duration; i++) {
    if (arr[i]) return false;
  }
  return true;
}

function place(grid, day, shiftIndex, slotIndex, cls) {
  for (let i = slotIndex; i < slotIndex + cls.duration; i++) {
    grid[day][shiftIndex][i] = cls;
  }
}

function renderTimetable(grid, days, shifts, slotsPerShift) {
  let html = "<table><thead><tr><th>Day/Shift</th>";
  for (let i = 0; i < slotsPerShift; i++) {
    html += `<th>Slot ${i + 1}</th>`;
  }
  html += "</tr></thead><tbody>";

  days.forEach((day) => {
    shifts.forEach((shift, sidx) => {
      html += `<tr><td>${day} - ${shift}</td>`;
      for (let slot = 0; slot < slotsPerShift; slot++) {
        const cell = grid[day][sidx][slot];
        html += `<td>${cell ? cell.name : "—"}</td>`;
      }
      html += "</tr>";
    });
  });

  html += "</tbody></table>";
  timetableDiv.innerHTML = html;
}
