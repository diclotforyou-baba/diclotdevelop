
document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector(".home-calendar-section");
  const clock = document.getElementById("homeCalendarClock");
  const dateDisplay = document.getElementById("homeDateLong");
  const zoneSelect = document.getElementById("homeCalendarZone");
  const monthLabel = document.getElementById("homeMonthLabel");
  const calendarDays = document.getElementById("homeCalendarDays");

  const prevButton = document.getElementById("homePrevMonth");
  const nextButton = document.getElementById("homeNextMonth");

  const lightButton = document.getElementById("lightMode");
  const darkButton = document.getElementById("darkMode");
  const brightness = document.getElementById("brightnessControl");

  if (!section || !clock || !zoneSelect || !calendarDays) {
    console.error("Calendar section elements are missing.");
    return;
  }

  let currentMonth = new Date();
  let currentYear = currentMonth.getFullYear();

  function getDateParts(timeZone) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric"
    }).formatToParts(new Date());

    const result = {};
    parts.forEach(part => {
      if (part.type !== "literal") {
        result[part.type] = Number(part.value);
      }
    });

    return result;
  }

  function updateClock() {
    const zone = zoneSelect.value;
    const now = new Date();

    clock.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);

    dateDisplay.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);

    const parts = getDateParts(zone);

    if (
      parts.year !== currentYear ||
      parts.month - 1 !== currentMonth.getMonth()
    ) {
      currentYear = parts.year;
      currentMonth = new Date(parts.year, parts.month - 1, 1);
      renderCalendar();
    } else {
      highlightToday(parts);
    }
  }

  function highlightToday(parts) {
    calendarDays.querySelectorAll(".calendar-day").forEach(day => {
      const isToday =
        Number(day.dataset.day) === parts.day &&
        currentMonth.getMonth() === parts.month - 1 &&
        currentYear === parts.year;

      day.classList.toggle("today", isToday);
    });
  }

  function renderCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    monthLabel.textContent = new Intl.DateTimeFormat("en", {
      month: "long",
      year: "numeric"
    }).format(new Date(year, month, 1));

    calendarDays.innerHTML = "";

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(day => {
      const span = document.createElement("span");
      span.textContent = day;
      span.className = "weekday";
      calendarDays.appendChild(span);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      calendarDays.appendChild(document.createElement("span"));
    }

    for (let day = 1; day <= totalDays; day++) {
      const span = document.createElement("span");

      span.textContent = day;
      span.className = "calendar-day";
      span.dataset.day = day;

      calendarDays.appendChild(span);
    }

    highlightToday(getDateParts(zoneSelect.value));
  }

  prevButton.addEventListener("click", function () {
    currentMonth.setMonth(currentMonth.getMonth() - 1);
    renderCalendar();
  });

  nextButton.addEventListener("click", function () {
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    renderCalendar();
  });

  zoneSelect.addEventListener("change", function () {
    const parts = getDateParts(zoneSelect.value);
    currentYear = parts.year;
    currentMonth = new Date(parts.year, parts.month - 1, 1);

    updateClock();
    renderCalendar();
  });

  lightButton.addEventListener("click", function () {
    section.classList.remove("dark-mode");
  });

  darkButton.addEventListener("click", function () {
    section.classList.add("dark-mode");
  });

  brightness.addEventListener("input", function () {
    section.style.filter = `brightness(${brightness.value}%)`;
  });

  // Start the clock
  updateClock();
  renderCalendar();

  // Update every second
  setInterval(updateClock, 1000);

});
