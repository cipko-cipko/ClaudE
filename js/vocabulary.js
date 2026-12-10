// Flashcard vocabulary trainer.
// Progress ("known" words) is kept in the browser's localStorage,
// so it is per-device/per-browser and is not shared between visitors.

(function () {
  var WORDS = [
    { en: "hello", ua: "привіт", example: "Hello! Nice to meet you." },
    { en: "friend", ua: "друг / подруга", example: "She is my best friend." },
    { en: "family", ua: "сім'я", example: "I love spending time with my family." },
    { en: "school", ua: "школа", example: "I go to school every weekday." },
    { en: "teacher", ua: "вчитель / вчителька", example: "Our teacher explains everything clearly." },
    { en: "book", ua: "книга", example: "This book is very interesting." },
    { en: "water", ua: "вода", example: "Can I have a glass of water?" },
    { en: "house", ua: "будинок", example: "They live in a small house." },
    { en: "today", ua: "сьогодні", example: "What are you doing today?" },
    { en: "tomorrow", ua: "завтра", example: "We will meet tomorrow." },
    { en: "happy", ua: "щасливий", example: "I am happy to see you." },
    { en: "beautiful", ua: "красивий / гарний", example: "What a beautiful day!" },
    { en: "to learn", ua: "вчитися / вивчати", example: "I want to learn English." },
    { en: "to work", ua: "працювати", example: "She works in a hospital." },
    { en: "to travel", ua: "подорожувати", example: "They like to travel every summer." },
    { en: "important", ua: "важливий", example: "This is an important lesson." },
    { en: "question", ua: "питання", example: "I have a question for you." },
    { en: "answer", ua: "відповідь", example: "Please write the correct answer." }
  ];

  var STORAGE_KEY = "englishstart_vocab_known_v1";
  var order = [];
  var index = 0;
  var known = {};

  var flashcard = document.getElementById("flashcard");
  var wordFront = document.getElementById("wordFront");
  var wordBack = document.getElementById("wordBack");
  var wordExample = document.getElementById("wordExample");
  var statLine = document.getElementById("statLine");
  var progressFill = document.getElementById("progressFill");

  function loadKnown() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      known = raw ? JSON.parse(raw) : {};
    } catch (e) {
      known = {};
    }
  }

  function saveKnown() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(known));
    } catch (e) {
      /* localStorage unavailable — progress just won't persist */
    }
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function render() {
    var word = WORDS[order[index]];
    flashcard.classList.remove("is-flipped");
    wordFront.textContent = word.en;
    wordBack.textContent = word.ua;
    wordExample.textContent = word.example;

    var knownCount = Object.keys(known).length;
    statLine.textContent = "Вивчено: " + knownCount + " / " + WORDS.length +
      "  ·  Картка " + (index + 1) + " з " + WORDS.length;
    progressFill.style.width = Math.round((knownCount / WORDS.length) * 100) + "%";
  }

  function flip() {
    flashcard.classList.toggle("is-flipped");
  }

  function go(step) {
    index = (index + step + order.length) % order.length;
    render();
  }

  function markKnown() {
    var word = WORDS[order[index]];
    known[word.en] = true;
    saveKnown();
    render();
    go(1);
  }

  function resetProgress() {
    known = {};
    saveKnown();
    render();
  }

  flashcard.addEventListener("click", flip);
  flashcard.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  });

  document.getElementById("nextBtn").addEventListener("click", function () { go(1); });
  document.getElementById("prevBtn").addEventListener("click", function () { go(-1); });
  document.getElementById("knowBtn").addEventListener("click", markKnown);
  document.getElementById("shuffleBtn").addEventListener("click", function () {
    order = shuffle(order);
    index = 0;
    render();
  });
  document.getElementById("resetBtn").addEventListener("click", function () {
    if (confirm("Скинути прогрес вивчених слів у цьому браузері?")) {
      resetProgress();
    }
  });

  // init
  loadKnown();
  order = WORDS.map(function (_, i) { return i; });
  render();
})();
