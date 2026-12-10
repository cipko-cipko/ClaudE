// Multiple-choice quiz with scoring. Best result is stored in localStorage
// (per browser/device) to simulate a simple LMS-style progress record.

(function () {
  var QUESTIONS = [
    {
      q: "Як перекласти 'Good morning' українською?",
      options: ["Добрий вечір", "Доброго ранку", "До побачення", "Дякую"],
      correct: 1
    },
    {
      q: "Оберіть правильну форму дієслова to be: 'She ___ a teacher.'",
      options: ["am", "are", "is", "be"],
      correct: 2
    },
    {
      q: "Яке число відповідає слову 'seventeen'?",
      options: ["7", "17", "70", "13"],
      correct: 1
    },
    {
      q: "Як англійською буде 'сестра'?",
      options: ["brother", "mother", "sister", "daughter"],
      correct: 2
    },
    {
      q: "Оберіть правильний варіант: 'They ___ from Ukraine.'",
      options: ["is", "am", "be", "are"],
      correct: 3
    },
    {
      q: "Який колір позначає слово 'blue'?",
      options: ["червоний", "синій", "жовтий", "зелений"],
      correct: 1
    },
    {
      q: "Виберіть правильну форму Present Simple: 'He ___ football every Sunday.'",
      options: ["play", "plays", "playing", "played"],
      correct: 1
    },
    {
      q: "Як перекласти 'Nice to meet you'?",
      options: ["До зустрічі", "Приємно познайомитись", "На добраніч", "Будь ласка"],
      correct: 1
    },
    {
      q: "Яке слово означає 'книга'?",
      options: ["house", "book", "water", "school"],
      correct: 1
    },
    {
      q: "Оберіть правильний варіант: 'I ___ a student.'",
      options: ["is", "am", "are", "be"],
      correct: 1
    }
  ];

  var STORAGE_KEY = "englishstart_quiz_best_v1";
  var box = document.getElementById("quizBox");
  var current = 0;
  var score = 0;
  var answered = false;

  function bestScore() {
    try {
      return parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      var prev = bestScore();
      if (value > prev) {
        localStorage.setItem(STORAGE_KEY, String(value));
      }
    } catch (e) {
      /* ignore if storage is unavailable */
    }
  }

  function renderQuestion() {
    answered = false;
    var item = QUESTIONS[current];
    var html = '';
    html += '<div class="quiz-meta"><span>Запитання ' + (current + 1) + ' з ' + QUESTIONS.length + '</span><span>Рахунок: ' + score + '</span></div>';
    html += '<p class="quiz-question">' + item.q + '</p>';
    html += '<p class="quiz-feedback" id="quizFeedback"></p>';
    html += '<ul class="quiz-options" id="quizOptions">';
    item.options.forEach(function (opt, i) {
      html += '<li><button type="button" data-index="' + i + '">' + opt + '</button></li>';
    });
    html += '</ul>';
    box.innerHTML = html;

    var buttons = box.querySelectorAll(".quiz-options button");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var chosen = parseInt(btn.getAttribute("data-index"), 10);
        var feedback = document.getElementById("quizFeedback");

        buttons.forEach(function (b) { b.disabled = true; });

        if (chosen === item.correct) {
          btn.classList.add("correct");
          score++;
          feedback.textContent = "Правильно!";
          feedback.className = "quiz-feedback correct-text";
        } else {
          btn.classList.add("wrong");
          buttons[item.correct].classList.add("correct");
          feedback.textContent = "Неправильно. Правильна відповідь виділена.";
          feedback.className = "quiz-feedback wrong-text";
        }

        setTimeout(function () {
          current++;
          if (current < QUESTIONS.length) {
            renderQuestion();
          } else {
            renderResult();
          }
        }, 1100);
      });
    });
  }

  function renderResult() {
    saveBestScore(score);
    var percent = Math.round((score / QUESTIONS.length) * 100);
    var passed = percent >= 80;

    var html = '<div class="quiz-result">';
    html += '<h3>Результат тесту</h3>';
    html += '<p class="quiz-score">' + score + ' / ' + QUESTIONS.length + '</p>';
    html += '<p>Це ' + percent + '% правильних відповідей.</p>';

    if (passed) {
      html += '<div class="certificate"><strong>Вітаємо</strong>Ви успішно пройшли тест і отримуєте сертифікат «Базовий рівень англійської — A1».</div>';
    } else {
      html += '<p class="notice">Поки що результат нижче 80%. Повторіть розділ «Уроки» та спробуйте ще раз.</p>';
    }

    html += '<p class="stat-line" style="margin-top:14px;">Найкращий результат у цьому браузері: ' + bestScore() + ' / ' + QUESTIONS.length + '</p>';
    html += '<p style="margin-top:18px;"><button type="button" class="btn btn-ink" id="restartBtn">Пройти тест ще раз</button></p>';
    html += '</div>';

    box.innerHTML = html;
    document.getElementById("restartBtn").addEventListener("click", function () {
      current = 0;
      score = 0;
      renderQuestion();
    });
  }

  renderQuestion();
})();
