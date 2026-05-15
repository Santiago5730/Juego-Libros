const board = document.getElementById("board");
const input = document.getElementById("guessInput");
const button = document.getElementById("guessBtn");
const message = document.getElementById("message");
const hint = document.getElementById("hint");
const image = document.getElementById("bookImage");
const restartBtn = document.getElementById("restartBtn");

let selectedBook;
let answer;
let attempts = 0;
const maxAttempts = 6;

function startGame() {

  board.innerHTML = "";
  message.textContent = "";
  input.value = "";

  attempts = 0;

  selectedBook = books[Math.floor(Math.random() * books.length)];

  answer = selectedBook.title.toUpperCase();

  hint.textContent = "📖 Pista: " + selectedBook.hint;
  image.src = selectedBook.image;

  restartBtn.classList.add("hidden");

}

function createRow(guess) {

  const row = document.createElement("div");
  row.classList.add("row");

  const answerArray = answer.split("");

  for (let i = 0; i < answer.length; i++) {

    const tile = document.createElement("div");
    tile.classList.add("tile");

    const letter = guess[i] || "";

    tile.textContent = letter;

    if (letter === answer[i]) {
      tile.classList.add("correct");
    }

    else if (answerArray.includes(letter)) {
      tile.classList.add("present");
    }

    else {
      tile.classList.add("absent");
    }

    row.appendChild(tile);
  }

  board.appendChild(row);

}

button.addEventListener("click", () => {

  const guess = input.value.toUpperCase().trim();

  if (!guess) return;

  if (guess.length !== answer.length) {

    message.textContent =
      `⚠️ El título tiene ${answer.length} letras`;

    return;
  }

  attempts++;

  createRow(guess);

  if (guess === answer) {

    message.textContent =
      "🎉 ¡Correcto!";

    image.style.filter = "blur(0px)";

    restartBtn.classList.remove("hidden");

    button.disabled = true;

    return;
  }

  if (attempts >= maxAttempts) {

    message.textContent =
      `❌ Perdiste. Era "${answer}"`;

    image.style.filter = "blur(0px)";

    restartBtn.classList.remove("hidden");

    button.disabled = true;
  }

  input.value = "";

});

restartBtn.addEventListener("click", () => {

  button.disabled = false;

  image.style.filter = "blur(8px)";

  startGame();

});

startGame();