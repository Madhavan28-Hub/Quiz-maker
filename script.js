let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

async function startQuiz() {
  const category = document.getElementById("category").value;
  const difficulty = document.getElementById("difficulty").value;

  const response = await fetch(
    `https://opentdb.com/api.php?amount=5&category=${category}&difficulty=${difficulty}&type=multiple`
  );

  const data = await response.json();
  questions = data.results;

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  resetTimer();
  startTimer();

  const questionData = questions[currentQuestionIndex];
  document.getElementById("question").innerHTML = questionData.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  const answers = [...questionData.incorrect_answers, questionData.correct_answer];
  answers.sort(() => Math.random() - 0.5);

  answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer;
    button.onclick = () => selectAnswer(button, questionData.correct_answer);
    answersDiv.appendChild(button);
  });
}

function selectAnswer(button, correctAnswer) {
  clearInterval(timer);

  const buttons = document.querySelectorAll("#answers button");
  buttons.forEach(btn => {
    if (btn.innerHTML === correctAnswer) {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (button.innerHTML === correctAnswer) {
    score++;
  }
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
  document.getElementById("result-text").innerText =
    `You scored ${score} out of ${questions.length}`;
}

function startTimer() {
  timeLeft = 15;
  document.getElementById("timer").innerText = `Time: ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = `Time: ${timeLeft}`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
}