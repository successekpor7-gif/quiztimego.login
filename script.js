// Dom elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questiontext = document.getElementById("question-text");
const answerscontainer = document.getElementById("answers-container");
const currentquestionSpan = document.getElementById("current-question");
const totalquestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const submitButton = document.getElementById("submit-btn");
const playerNameInput = document.getElementById("player-name");
const playerNameDisplay = document.getElementById("player-name-display");
const statusMessage = document.getElementById("status-message");
const confirmOverlay = document.getElementById("confirm-overlay");
const confirmYesButton = document.getElementById("confirm-yes");
const confirmNoButton = document.getElementById("confirm-no");

const quizQuestions = [
  {
    question: "what is vowel sound?",
    answer: [
      { text: "Are sounds inplace of a noun", correct: false },
      { text: "Are sounds pronounced without obstruction", correct: true },
      { text: "Are sounds eaisly to pronounce", correct: false },
      { text: "it can be pronounced", correct: false },
    ],
  },
  {
    question: "which is one classification of monopthong",
    answer: [
      { text: "/i/", correct: true },
      { text: "/d/", correct: false },
      { text: "/g/", correct: false },
      { text: "/f/", correct: false },
    ],
  },
  {
    question: "which is ine classification of dipthongs",
    answer: [
      { text: "/ei/", correct: true },
      { text:"/fg/", correct: false },
      { text: "/gh/ ", correct: false },
      { text: "/bt/", correct: false },
    ],
  },
  {
    question: "who is his junior bro",
    answer: [
      { text: " David ndarake", correct: false },
      { text: " Sampson Ndarake", correct: true },
      { text: "Professor Muhammadu Buhari", correct: false },
      { text: " Goodluck Ndarake", correct: false },
    ],
  },
  {
    question: "who is Their Last born",
    answer: [
      { text: " Sampson Ndarake", correct: false },
      { text: "Professor Fransica Bassey", correct: false },
      { text: "Goodluck Ndarake", correct: false },
      { text: " David ndarake", correct: true },
    ],
  },
  {
    question: "who created This website",
    answer: [
      { text: "Professor Success Ndarake", correct: true },
      { text: "Professor Fransica Bassey", correct: false },
      { text: "Professor Muhammadu Buhari", correct: false },
      { text: "Professor Benedict ayade", correct: false },
    ],
  },
  {
    question: "Where is he based",
    answer: [
      { text: "Cross River State", correct: true },
      { text: "Akaw ibom State", correct: false },
      { text: "Anambra State", correct: false },
      { text: "Benue", correct: false },
    ],
  },
  {
    question: "who is his junior bro",
    answer: [
      { text: " David ndarake", correct: false },
      { text: " Sampson Ndarake", correct: true },
      { text: "Professor Muhammadu Buhari", correct: false },
      { text: " Goodluck Ndarake", correct: false },
    ],
  },
  {
    question: "who is Their Last born",
    answer: [
      { text: " Sampson Ndarake", correct: false },
      { text: "Professor Fransica Bassey", correct: false },
      { text: "Goodluck Ndarake", correct: false },
      { text: " David ndarake", correct: true },
    ],
  },
  {
    question: "who created This website",
    answer: [
      { text: "Professor Success Ndarake", correct: true },
      { text: "Professor Fransica Bassey", correct: false },
      { text: "Professor Muhammadu Buhari", correct: false },
      { text: "Professor Benedict ayade", correct: false },
    ],
  },
  {
    question: "Where is he based",
    answer: [
      { text: "Cross River State", correct: true },
      { text: "Akaw ibom State", correct: false },
      { text: "Anambra State", correct: false },
      { text: "Benue", correct: false },
    ],
  },
  {
    question: "who is his junior bro",
    answer: [
      { text: " David ndarake", correct: false },
      { text: " Sampson Ndarake", correct: true },
      { text: "Professor Muhammadu Buhari", correct: false },
      { text: " Goodluck Ndarake", correct: false },
    ],
  },
  {
    question: "who is Their Last born",
    answer: [
      { text: " Sampson Ndarake", correct: false },
      { text: "Professor Fransica Bassey", correct: false },
      { text: "Goodluck Ndarake", correct: false },
      { text: " David ndarake", correct: true },
    ],
  },
];

// quiz state vars
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];
let playerName = "";
const STORAGE_KEY = "quizTimeDB";

function getDB() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"quizEnabled":true,"users":[]}');
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function setStatus(text, type = "info") {
  statusMessage.textContent = text;
  statusMessage.className = `status-message ${type}`;
}

totalquestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENT LISTENERS
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
prevButton.addEventListener("click", goToPreviousQuestion);
nextButton.addEventListener("click", goToNextQuestion);
submitButton.addEventListener("click", showSubmitConfirmation);
confirmYesButton.addEventListener("click", confirmSubmitQuiz);
confirmNoButton.addEventListener("click", hideSubmitConfirmation);

function startQuiz() {
  const db = getDB();
  playerName = playerNameInput.value.trim();

  if (!playerName) {
    setStatus("Please enter your name before starting the quiz.", "error");
    return;
  }

  if (!db.quizEnabled) {
    setStatus("The quiz is currently disabled by the admin.", "error");
    return;
  }

  const existingUser = db.users.find((entry) => entry.name.toLowerCase() === playerName.toLowerCase());
  if (existingUser && existingUser.status !== "cancelled") {
    setStatus("This user is already registered. Please ask the admin to cancel the old entry before logging in again.", "error");
    return;
  }

  currentQuestionIndex = 0;
  score = 0;
  selectedAnswers = new Array(quizQuestions.length).fill(null);
  scoreSpan.textContent = score;
  hideSubmitConfirmation();
  playerNameDisplay.textContent = `Name: ${playerName}`;

  if (!existingUser) {
    db.users.push({ name: playerName, status: "active", score: 0, attempts: 0, lastSubmittedAt: null });
    saveDB(db);
  } else {
    existingUser.status = "active";
    existingUser.score = 0;
    existingUser.attempts += 1;
    existingUser.lastSubmittedAt = null;
    saveDB(db);
  }

  setStatus(`Welcome ${playerName}. Good luck!`, "success");
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  resultScreen.classList.remove("active");

  showQuestions();
}

function showQuestions() {
  if (!quizQuestions.length) return;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentquestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent =
    ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questiontext.textContent = currentQuestion.question;
  prevButton.disabled = currentQuestionIndex === 0;
  nextButton.disabled = currentQuestionIndex === quizQuestions.length - 1;

  answerscontainer.innerHTML = "";

  currentQuestion.answer.forEach((answer, answerIndex) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    if (selectedAnswers[currentQuestionIndex] === answerIndex) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => selectAnswer(answerIndex));
    answerscontainer.appendChild(button);
  });
}

function selectAnswer(answerIndex) {
  selectedAnswers[currentQuestionIndex] = answerIndex;
  showQuestions();
}

function goToPreviousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestions();
  }
}

function goToNextQuestion() {
  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex++;
    showQuestions();
  }
}

function showSubmitConfirmation() {
  confirmOverlay.classList.remove("hidden");
}

function hideSubmitConfirmation() {
  confirmOverlay.classList.add("hidden");
}

function confirmSubmitQuiz() {
  hideSubmitConfirmation();

  score = quizQuestions.reduce((total, question, index) => {
    return total + (selectedAnswers[index] !== null && question.answer[selectedAnswers[index]].correct ? 1 : 0);
  }, 0);

  const db = getDB();
  const user = db.users.find((entry) => entry.name.toLowerCase() === playerName.toLowerCase());
  if (user) {
    user.score = score;
    user.status = "completed";
    user.lastSubmittedAt = new Date().toLocaleString();
    user.attempts += 1;
    saveDB(db);
  }

  scoreSpan.textContent = score;
  showResults();
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Hey! This needs more practice";
  } else {
    resultMessage.textContent = "Ba Ba sporty!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
  hideSubmitConfirmation();
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswers = [];
  playerName = "";
  playerNameInput.value = "";
  playerNameDisplay.textContent = "";
  setStatus("", "info");
  scoreSpan.textContent = score;
  finalScoreSpan.textContent = "";
  resultMessage.textContent = "";
}