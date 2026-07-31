const STORAGE_KEY = "habit-tracker-data";

/** @typedef {{ id: string, name: string, dates: string[] }} Habit */

/** @type {Habit[]} */
let habits = load();

const listEl = document.getElementById("habit-list");
const emptyEl = document.getElementById("empty-state");
const formEl = document.getElementById("add-form");
const inputEl = document.getElementById("habit-input");
const templateEl = document.getElementById("habit-template");
const todayLabelEl = document.getElementById("today-label");

todayLabelEl.textContent = new Date().toLocaleDateString("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function toISODate(d) {
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

function todayISO() {
  return toISODate(new Date());
}

function last7Dates() {
  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(toISODate(d));
  }
  return dates;
}

function calcStreak(habit) {
  const doneSet = new Set(habit.dates);
  let streak = 0;
  let cursor = new Date();
  if (!doneSet.has(todayISO())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (doneSet.has(toISODate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function streakLabel(streak) {
  if (streak === 0) return "Sem sequência ainda";
  if (streak === 1) return "1 dia de sequência";
  return `${streak} dias de sequência`;
}

function render() {
  listEl.innerHTML = "";
  emptyEl.style.display = habits.length === 0 ? "block" : "none";

  const today = todayISO();
  const weekDates = last7Dates();
  const weekdayFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "narrow" });

  for (const habit of habits) {
    const node = templateEl.content.cloneNode(true);
    const card = node.querySelector(".habit-card");
    const checkBtn = node.querySelector(".check-btn");
    const nameEl = node.querySelector(".habit-name");
    const streakEl = node.querySelector(".habit-streak");
    const deleteBtn = node.querySelector(".delete-btn");
    const weekGrid = node.querySelector(".week-grid");

    nameEl.textContent = habit.name;
    const doneToday = habit.dates.includes(today);
    checkBtn.classList.toggle("done", doneToday);
    checkBtn.addEventListener("click", () => toggleDate(habit.id, today));

    streakEl.textContent = streakLabel(calcStreak(habit));

    deleteBtn.addEventListener("click", () => deleteHabit(habit.id, habit.name));

    for (const iso of weekDates) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "day-cell";
      const d = new Date(iso + "T00:00:00");
      cell.textContent = weekdayFmt.format(d).toUpperCase();
      if (iso === today) cell.classList.add("today");
      if (habit.dates.includes(iso)) cell.classList.add("filled");
      cell.title = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
      cell.addEventListener("click", () => toggleDate(habit.id, iso));
      weekGrid.appendChild(cell);
    }

    listEl.appendChild(node);
  }
}

function toggleDate(habitId, iso) {
  const habit = habits.find((h) => h.id === habitId);
  if (!habit) return;
  const idx = habit.dates.indexOf(iso);
  if (idx >= 0) {
    habit.dates.splice(idx, 1);
  } else {
    habit.dates.push(iso);
  }
  save();
  render();
}

function deleteHabit(habitId, name) {
  if (!confirm(`Excluir o hábito "${name}"?`)) return;
  habits = habits.filter((h) => h.id !== habitId);
  save();
  render();
}

function addHabit(name) {
  habits.push({
    id: crypto.randomUUID(),
    name,
    dates: [],
  });
  save();
  render();
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = inputEl.value.trim();
  if (!name) return;
  addHabit(name);
  inputEl.value = "";
  inputEl.focus();
});

render();
