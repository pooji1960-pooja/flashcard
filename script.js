let flashcards = JSON.parse(localStorage.getItem("cards")) || [
  { question: "What is HTML?", answer: "HyperText Markup Language" }
];

let currentIndex = 0;
let showAnswer = false;

function saveToStorage() {
  localStorage.setItem("cards", JSON.stringify(flashcards));
}

function displayCard() {
  if (flashcards.length === 0) {
    document.getElementById("question").innerText = "No cards available";
    document.getElementById("answer").innerText = "";
    return;
  }

  let card = flashcards[currentIndex];

  document.getElementById("question").innerText = card.question;
  document.getElementById("answer").innerText = showAnswer ? card.answer : "";
}

function toggleAnswer() {
  showAnswer = !showAnswer;
  displayCard();
}

function nextCard() {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    showAnswer = false;
    displayCard();
  }
}

function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    showAnswer = false;
    displayCard();
  }
}

function addCard() {
  let q = document.getElementById("newQuestion").value;
  let a = document.getElementById("newAnswer").value;

  if (q && a) {
    flashcards.push({ question: q, answer: a });
    saveToStorage();
    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";
    displayCard();
  }
}

function editCard() {
  let q = document.getElementById("newQuestion").value;
  let a = document.getElementById("newAnswer").value;

  if (q && a) {
    flashcards[currentIndex] = { question: q, answer: a };
    saveToStorage();
    displayCard();
  }
}

function deleteCard() {
  if (flashcards.length > 0) {
    flashcards.splice(currentIndex, 1);
    if (currentIndex > 0) currentIndex--;
    saveToStorage();
    displayCard();
  }
}

displayCard();