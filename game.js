const emojis = [
  "🍎","🍌","🍇","🍉","🍒","🥝",
  "🍎","🍌","🍇","🍉","🍒","🥝"
];

let game = document.getElementById("game");
let scoreEl = document.getElementById("score");
let timeEl = document.getElementById("time");

let matchSound = document.getElementById("matchSound");
let wrongSound = document.getElementById("wrongSound");

let firstCard = null;
let secondCard = null;
let lock = false;
let score = 0;
let time = 0;
let timer;

function startGame() {
  game.innerHTML = "";
  score = 0;
  time = 0;
  scoreEl.innerText = score;
  timeEl.innerText = time;

  let shuffled = [...emojis].sort(() => 0.5 - Math.random());

  shuffled.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = emoji;

    card.addEventListener("click", () => flipCard(card, emoji));
    game.appendChild(card);
  });

  clearInterval(timer);
  timer = setInterval(() => {
    time++;
    timeEl.innerText = time;
  }, 1000);
}

function flipCard(card, emoji) {
  if (lock || card.classList.contains("flipped")) return;

  card.innerText = emoji;
  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    lock = true;

    if (firstCard.dataset.value === secondCard.dataset.value) {
      score++;
      scoreEl.innerText = score;
      matchSound.play();

      firstCard = null;
      secondCard = null;
      lock = false;
    } else {
      wrongSound.play();

      setTimeout(() => {
        firstCard.innerText = "";
        secondCard.innerText = "";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        firstCard = null;
        secondCard = null;
        lock = false;
      }, 800);
    }
  }
}

function restartGame() {
  startGame();
}

startGame();