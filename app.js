// Easter Daily Readings (example schedule)
// You can change/add dates and readings here.
//
// IMPORTANT: Bible *text* can be copyrighted depending on translation.
// To keep this example safe/portable, we show references + a short summary.
// If you want full verse text, consider linking to a Bible site/API.

const READINGS_BY_DATE = {
  // Example: Holy Week / Easter week (EDIT THESE to your preferred plan)
  "2026-03-29": {
    title: "Palm Sunday",
    ref: "Matthew 21:1–11",
    summary: "Jesus enters Jerusalem as crowds shout 'Hosanna'."
  },
  "2026-03-30": {
    title: "Monday of Holy Week",
    ref: "Mark 11:12–25",
    summary: "Jesus curses the fig tree and cleanses the temple."
  },
  "2026-03-31": {
    title: "Tuesday of Holy Week",
    ref: "Matthew 22:15–46",
    summary: "Jesus teaches in the temple and answers challenges."
  },
  "2026-04-01": {
    title: "Wednesday of Holy Week",
    ref: "Matthew 26:14–25",
    summary: "Judas agrees to betray Jesus; Passover approaches."
  },
  "2026-04-02": {
    title: "Maundy Thursday",
    ref: "John 13:1–17, 34–35",
    summary: "Jesus washes the disciples’ feet and gives the command to love."
  },
  "2026-04-03": {
    title: "Good Friday",
    ref: "John 19:16–30",
    summary: "Jesus is crucified; he gives his life for the world."
  },
  "2026-04-04": {
    title: "Holy Saturday",
    ref: "Matthew 27:57–66",
    summary: "Jesus is buried; the tomb is sealed and guarded."
  },
  "2026-04-05": {
    title: "Easter Sunday",
    ref: "John 20:1–18",
    summary: "The tomb is empty; Jesus is risen and appears to Mary Magdalene."
  },

  // Since your current date is 2026-03-25, here’s an entry for today too:
  "2026-03-25": {
    title: "Today’s Reading",
    ref: "Luke 24:1–12",
    summary: "Women find the empty tomb and the disciples begin to believe."
  }
};

const DEFAULT_READING = (isoDate) => ({
  title: "No reading configured",
  ref: "",
  summary:
    `There isn't a Bible reading set for ${isoDate} yet.\n\nEdit READINGS_BY_DATE in app.js to add one.`
});

function toISODate(d) {
  // Local date -> YYYY-MM-DD (local timezone safe)
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatHuman(d) {
  return d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

let viewDate = new Date(); // starts at today

function render() {
  const iso = toISODate(viewDate);
  const reading = READINGS_BY_DATE[iso] ?? DEFAULT_READING(iso);

  document.getElementById("todayDate").textContent = formatHuman(viewDate);
  document.getElementById("readingTitle").textContent = reading.title;
  document.getElementById("readingRef").textContent = reading.ref || "";
  document.getElementById("readingText").textContent = reading.summary;

  const note = document.getElementById("note");
  if (READINGS_BY_DATE[iso]) {
    note.textContent = `Showing reading for ${iso}.`;
  } else {
    note.textContent = `Tip: Add an entry for ${iso} in READINGS_BY_DATE (app.js).`;
  }
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

document.getElementById("prevBtn").addEventListener("click", () => {
  viewDate = addDays(viewDate, -1);
  render();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  viewDate = addDays(viewDate, 1);
  render();
});

document.getElementById("todayBtn").addEventListener("click", () => {
  viewDate = new Date();
  render();
});

render();