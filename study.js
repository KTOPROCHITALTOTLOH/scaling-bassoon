// js/study.js

const currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
  location.href = "index.html";
}

const cardsKey = `cards_${currentUser}`;

let cards = JSON.parse(localStorage.getItem(cardsKey)) || [];

const swiperWrapper = document.getElementById("swiperWrapper");
const progress = document.getElementById("progress");

const flipBtn = document.getElementById("flipBtn");
const rightBtn = document.getElementById("rightBtn");
const wrongBtn = document.getElementById("wrongBtn");
const speakBtn = document.getElementById("speakBtn");

let currentIndex = 0;

// SWIPER
const swiper = new Swiper(".mySwiper", {
  spaceBetween: 20,
  allowTouchMove: true,
  on: {
    slideChange: () => {
      currentIndex = swiper.activeIndex;
      updateProgress();
    },
  },
});

// LOAD CARDS
function loadCards() {
  swiperWrapper.innerHTML = "";

  if (cards.length === 0) {
    swiperWrapper.innerHTML = `
      <div class="glass p-8 rounded-3xl text-center">
        Hech qanday karta yo‘q 😕
      </div>
    `;
    return;
  }

  cards.forEach((card) => {
    swiperWrapper.innerHTML += `
      <div class="swiper-slide">
        <div class="glass rounded-3xl p-10 text-center card" id="${card.id}">
          
          <div class="face front text-3xl font-bold">
            ${card.front}
          </div>

          <div class="face back text-2xl mt-6 text-green-300">
            ${card.back}
          </div>

        </div>
      </div>
    `;
  });

  swiper.update();
  updateProgress();
}

// FLIP
function flipCard() {
  const activeSlide = swiper.slides[currentIndex];
  const card = activeSlide.querySelector(".card");
  card.classList.toggle("flipped");
}

// TTS
function speak() {
  const text = cards[currentIndex]?.front;
  if (!text) return;

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speechSynthesis.speak(speech);
}

// UPDATE PROGRESS
function updateProgress() {
  progress.textContent = `${currentIndex + 1}/${cards.length}`;
}

// MARK RIGHT
function markRight() {
  cards[currentIndex].learned = true;
  save();
}

// MARK WRONG
function markWrong() {
  cards[currentIndex].learned = false;
  save();
}

// SAVE
function save() {
  localStorage.setItem(cardsKey, JSON.stringify(cards));
}

// EVENTS
flipBtn.onclick = flipCard;
speakBtn.onclick = speak;

rightBtn.onclick = () => {
  markRight();
  swiper.slideNext();
};

wrongBtn.onclick = () => {
  markWrong();
  swiper.slideNext();
};

// KEYBOARD
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") flipCard();
  if (e.code === "ArrowRight") rightBtn.click();
  if (e.code === "ArrowLeft") wrongBtn.click();
  if (e.code === "KeyS") speak();
});

// INIT
loadCards();
