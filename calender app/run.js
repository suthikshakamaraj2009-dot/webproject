const daysContainer = document.getElementById("days");
const monthYear = document.getElementById("month-year");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Store marked dates in local storage
let markedDates = JSON.parse(localStorage.getItem("markedDates")) || {};

function renderCalendar() {
  daysContainer.innerHTML = "";

  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);

  const firstDayIndex = firstDay.getDay();
  const lastDate = lastDay.getDate();

  monthYear.textContent = `${months[currentMonth]} ${currentYear}`;

  // Previous month's last few days
  const prevLastDay = new Date(currentYear, currentMonth, 0);
  const prevDays = prevLastDay.getDate();

  for (let x = firstDayIndex; x > 0; x--) {
    const div = document.createElement("div");
    div.classList.add("inactive");
    div.textContent = prevDays - x + 1;
    daysContainer.appendChild(div);
  }

  // Current month days
  for (let i = 1; i <= lastDate; i++) {
    const div = document.createElement("div");
    const isToday =
      i === new Date().getDate() &&
      currentMonth === new Date().getMonth() &&
      currentYear === new Date().getFullYear();

    const key = `${currentYear}-${currentMonth}-${i}`;
    const isMarked = markedDates[key];

    if (isToday) div.classList.add("today");
    if (isMarked) div.classList.add("marked");

    div.textContent = i;
    div.dataset.day = i;

    // Click to mark/unmark date
    div.addEventListener("click", () => {
      const key = `${currentYear}-${currentMonth}-${i}`;
      if (markedDates[key]) {
        delete markedDates[key];
        div.classList.remove("marked");
      } else {
        markedDates[key] = true;
        div.classList.add("marked");
      }
      localStorage.setItem("markedDates", JSON.stringify(markedDates));
    });

    daysContainer.appendChild(div);
  }

  // Next month's starting days
  const totalCells = firstDayIndex + lastDate;
  const nextDays = 7 - (totalCells % 7);
  if (nextDays < 7) {
    for (let j = 1; j <= nextDays; j++) {
      const div = document.createElement("div");
      div.classList.add("inactive");
      div.textContent = j;
      daysContainer.appendChild(div);
    }
  }
}

renderCalendar();

prevBtn.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
});

nextBtn.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
});
