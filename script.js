const words = [
  {
    word: "Hola",
    translation: "Hello"
  },
  {
    word: "Gracias",
    translation: "Thank You"
  },
  {
    word: "Amigo",
    translation: "Friend"
  }
];

let currentWord = 0;

function loadWord() {
  document.getElementById("word").innerText =
    words[currentWord].word;

  document.getElementById("translation").innerText = "";
}

function showTranslation() {
  document.getElementById("translation").innerText =
    words[currentWord].translation;
}

function nextWord() {
  currentWord++;

  if (currentWord >= words.length) {
    currentWord = 0;
  }

  loadWord();
}

loadWord();