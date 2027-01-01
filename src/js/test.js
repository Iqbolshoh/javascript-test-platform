document.addEventListener("DOMContentLoaded", () => {
  const gameCard = document.getElementById("game-card");
  const quizContainer = document.getElementById("quiz-text");
  const optionsContainer = document.getElementById("options");

  let lessons = [];
  let currentIndex = 0;
  let mistakeCount = 0;
  let totalScore = 0;
  let isProcessing = false;
  let timer;
  let timeLeft = 15;

  async function loadLessons() {
    try {
      const response = await fetch("./src/json/data.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      lessons = await response.json();
      gameCard.classList.remove("d-none");
      resetGame();
    } catch (error) {
      console.error("Error:", error);
      gameCard.classList.remove("d-none");
      quizContainer.textContent =
        "Could not load the questions. Serve the folder over HTTP (see README).";
    }
  }

  loadLessons();

  function loadQuestion() {
    if (currentIndex >= lessons.length) {
      clearInterval(timer);
      isProcessing = true;
      Swal.fire({
        title: "🎉 Excellent result!",
        text: `All questions completed! Total score: ${totalScore}`,
        icon: "success",
        confirmButtonText: "Play again",
        backdrop: false,
        position: "top",
      }).then(resetGame);
      return;
    }

    const currentLesson = lessons[currentIndex];
    quizContainer.textContent = `${currentIndex + 1}) ${capitalize(
      currentLesson.question
    )}`;
    updateTimerDisplay();
    generateOptions(currentLesson);
    startTimer();
  }

  function generateOptions(currentLesson) {
    let options = [
      currentLesson["option-1"],
      currentLesson["option-2"],
      currentLesson["option-3"],
      currentLesson["option-4"],
    ];

    options = shuffle(options);

    optionsContainer.replaceChildren(
      ...options.map((option) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "btn btn-outline-primary";
        button.textContent = option;
        button.addEventListener("click", () =>
          checkAnswer(option, currentLesson["option-1"])
        );
        return button;
      })
    );
  }

  function checkAnswer(selected, correctAnswer) {
    if (isProcessing) return;
    isProcessing = true;

    if (selected === correctAnswer) {
      totalScore += 10;
      clearInterval(timer);
      showResult("Correct!", `Score: ${totalScore}`, "success", () => {
        currentIndex++;
        timeLeft = 15;
        isProcessing = false;
        loadQuestion();
      });
    } else {
      mistakeCount++;
      if (mistakeCount >= 3) {
        clearInterval(timer);
        Swal.fire({
          title: "Too many mistakes!",
          text: "Do you want to restart the game?",
          icon: "warning",
          confirmButtonText: "OK, restart!",
          showCancelButton: false,
          backdrop: false,
          position: "top",
        }).then(() => {
          resetGame();
        });
      } else {
        showResult("Incorrect!", "", "error", () => {
          isProcessing = false;
        });
      }
    }
  }

  function resetGame() {
    clearInterval(timer);
    currentIndex = mistakeCount = 0;
    totalScore = 0;
    timeLeft = 15;
    isProcessing = false;
    loadQuestion();
  }

  function showResult(title, text, icon, callback) {
    Swal.fire({
      title,
      text,
      icon,
      timer: 1000,
      showConfirmButton: icon !== "success",
      position: "top",
      backdrop: false,
    }).then(callback);
  }

  function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function shuffle(array) {
    let shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    updateTimerDisplay();

    timer = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();

      if (timeLeft <= 0) {
        clearInterval(timer);
        isProcessing = true;
        showResult("⏳ Time's up!", "Loading next question...", "info", () => {
          currentIndex++;
          isProcessing = false;
          loadQuestion();
        });
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const totalQuestions = lessons.length;
    const livesLeft = "❤️".repeat(3 - mistakeCount) + "🖤".repeat(mistakeCount);

    const parts = [
      `⏰ ${minutes}:${seconds.toString().padStart(2, "0")}`,
      `📘 ${currentIndex + 1}/${totalQuestions}`,
      `⭐ ${totalScore}`,
      livesLeft,
    ];
    const titles = ["Time left", "Question", "Score", "Lives"];

    document.getElementById("status-bar").replaceChildren(
      ...parts.map((text, i) => {
        const item = document.createElement("span");
        item.className = "status-item";
        item.title = titles[i];
        item.textContent = text;
        return item;
      })
    );
  }
});
