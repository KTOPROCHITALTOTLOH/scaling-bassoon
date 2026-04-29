// js/dashboard.js

const currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
  location.href = "index.html";
}

const cardsKey = `cards_${currentUser}`;

const cardsBox = document.getElementById("cardsBox");
const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const saveBtn = document.getElementById("saveBtn");
const closeBtn = document.getElementById("closeBtn");

const frontInput = document.getElementById("front");
const backInput = document.getElementById("back");

const search = document.getElementById("search");
const filter = document.getElementById("filter");
const sort = document.getElementById("sort");

const count = document.getElementById("count");
const logoutBtn = document.getElementById("logoutBtn");
const studyBtn = document.getElementById("studyBtn");

const timerEl = document.getElementById("timer");

let cards = JSON.parse(localStorage.getItem(cardsKey)) || [];
let editId = null;

// TIMER
let seconds = 0;
setInterval(() => {
  seconds++;
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  timerEl.textContent = `${m}:${s}`;
}, 1000);

// SAVE
function save() {
  localStorage.setItem(cardsKey, JSON.stringify(cards));
}

// RENDER
function render() {
  let data = [...cards];

  // search
  const q = search.value.toLowerCase();
  if (q) {
    data = data.filter(
      (c) =>
        c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q),
    );
  }

  // filter
  if (filter.value === "learned") {
    data = data.filter((c) => c.learned);
  }
  if (filter.value === "not") {
    data = data.filter((c) => !c.learned);
  }

  // sort
  if (sort.value === "az") {
    data.sort((a, b) => a.front.localeCompare(b.front));
  }

  cardsBox.innerHTML = "";

  data.forEach((card) => {
    cardsBox.innerHTML += `
      <div class="glass p-5 rounded-2xl">
        <h3 class="text-xl font-bold">${card.front}</h3>
        <p class="text-gray-300 mt-2">${card.back}</p>

        <div class="flex gap-2 mt-4 flex-wrap">

          <button onclick="toggleLearn('${card.id}')"
          class="px-3 py-2 rounded-lg bg-green-500 text-sm">
            ${card.learned ? "Learned" : "Not"}
          </button>

          <button onclick="editCard('${card.id}')"
          class="px-3 py-2 rounded-lg bg-blue-500 text-sm">
            Edit
          </button>

          <button onclick="deleteCard('${card.id}')"
          class="px-3 py-2 rounded-lg bg-red-500 text-sm">
            Delete
          </button>

        </div>
      </div>
    `;
  });

  count.textContent = cards.length;
}

// ADD
addBtn.onclick = () => {
  modal.classList.add("show");
  editId = null;
};

closeBtn.onclick = () => {
  modal.classList.remove("show");
};

// SAVE CARD
saveBtn.onclick = () => {
  const front = frontInput.value.trim();
  const back = backInput.value.trim();

  if (!front || !back) return;

  if (editId) {
    const c = cards.find((c) => c.id === editId);
    c.front = front;
    c.back = back;
  } else {
    cards.push({
      id: "c_" + Date.now(),
      front,
      back,
      learned: false,
      difficulty: "easy",
    });
  }

  save();
  render();

  frontInput.value = "";
  backInput.value = "";
  modal.classList.remove("show");
};

// DELETE
window.deleteCard = (id) => {
  cards = cards.filter((c) => c.id !== id);
  save();
  render();
};

// TOGGLE LEARNED
window.toggleLearn = (id) => {
  const c = cards.find((c) => c.id === id);
  c.learned = !c.learned;
  save();
  render();
};

// EDIT
window.editCard = (id) => {
  const c = cards.find((c) => c.id === id);
  frontInput.value = c.front;
  backInput.value = c.back;
  editId = id;
  modal.classList.add("show");
};

// SEARCH/FILTER/SORT
search.oninput = render;
filter.onchange = render;
sort.onchange = render;

// LOGOUT
logoutBtn.onclick = () => {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
};

// STUDY PAGE
studyBtn.onclick = () => {
  location.href = "study.html";
};

render();
