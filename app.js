const questions = [
  {
    subject: "MATHEMATICS",
    type: "single",
    prompt: "Choose the best answer.",
    question: "If f(x) = x², what is f′(x)?",
    options: ["2x", "x", "x²", "2"],
    answer: [0],
    explanation: "By the power rule, d(xⁿ)/dx = nxⁿ⁻¹, so d(x²)/dx = 2x.",
  },
  {
    subject: "PHYSICS",
    type: "single",
    prompt: "Choose the best answer.",
    question: "What is the SI unit of work?",
    options: ["Watt", "Joule", "Newton", "Pascal"],
    answer: [1],
    explanation: "Work is measured in joules (J). One joule is the work done by a one-newton force over one metre.",
  },
  {
    subject: "CHEMISTRY",
    type: "multiple",
    prompt: "Select all that apply.",
    question: "Which of these are state functions in thermodynamics?",
    options: ["Internal energy", "Heat", "Enthalpy", "Work"],
    answer: [0, 2],
    explanation: "Internal energy and enthalpy depend only on the current state. Heat and work depend on the path taken.",
  },
  {
    subject: "PROGRAMMING",
    type: "single",
    prompt: "Choose the best answer.",
    question: "What is the value of 7 % 3 in C?",
    options: ["2", "2.33", "1", "0"],
    answer: [2],
    explanation: "The % operator returns the integer remainder. Dividing 7 by 3 leaves a remainder of 1.",
  },
  {
    subject: "ELECTRICAL",
    type: "fill",
    prompt: "Type the missing unit.",
    question: "The SI unit of electrical resistance is the ____.",
    answerText: ["ohm", "ohms", "Ω", "omega"],
    displayAnswer: "ohm (Ω)",
    explanation: "Electrical resistance is measured in ohms, symbolized by the Greek letter omega (Ω).",
  },
  {
    subject: "MATHEMATICS",
    type: "single",
    prompt: "Choose the best answer.",
    question: "What is the determinant of the 2 × 2 matrix [[a, b], [c, d]]?",
    options: ["ad − bc", "ab − cd", "ac − bd", "a + d − b − c"],
    answer: [0],
    explanation: "For a 2 × 2 matrix, the determinant is the product of the main diagonal minus the product of the other diagonal: ad − bc.",
  },
  {
    subject: "PHYSICS",
    type: "multiple",
    prompt: "Select all that apply.",
    question: "Which statements about a simple pendulum are true for small oscillations?",
    options: [
      "Its period depends on the bob's mass.",
      "Its period increases with the square root of its length.",
      "Its period decreases as gravitational acceleration increases.",
      "Its period is independent of the amplitude.",
    ],
    answer: [1, 2, 3],
    explanation: "For small oscillations, T = 2π√(L/g): the period depends on length and gravity, not mass or amplitude.",
  },
  {
    subject: "CHEMISTRY",
    type: "fill",
    prompt: "Enter the chemical symbol.",
    question: "What is the chemical symbol for sodium?",
    answerText: ["na"],
    displayAnswer: "Na",
    explanation: "Sodium's symbol is Na, from its Latin name, natrium.",
  },
  {
    subject: "PROGRAMMING",
    type: "single",
    prompt: "Choose the best answer.",
    question: "Which loop is guaranteed to execute its body at least once in C?",
    options: ["for", "while", "do-while", "None of these"],
    answer: [2],
    explanation: "A do-while loop checks its condition after executing the body, so the body always runs at least once.",
  },
  {
    subject: "ELECTRICAL",
    type: "single",
    prompt: "Choose the best answer.",
    question: "For a purely resistive AC circuit, the phase difference between voltage and current is:",
    options: ["0°", "90°", "180°", "45°"],
    answer: [0],
    explanation: "In a pure resistor, voltage and current are in phase, so the phase difference is zero.",
  },
  {
    subject: "MATHEMATICS",
    type: "fill",
    prompt: "Type the value.",
    question: "What is the integral of cos(x) with respect to x?",
    answerText: ["sin(x)", "sin x", "sinx", "sin(x)+c", "sin x+c", "sinx+c"],
    displayAnswer: "sin(x) + C",
    explanation: "Since the derivative of sin(x) is cos(x), its indefinite integral is sin(x) + C.",
  },
  {
    subject: "PHYSICS",
    type: "multiple",
    prompt: "Select all that apply.",
    question: "Which are vector quantities?",
    options: ["Speed", "Displacement", "Force", "Energy"],
    answer: [1, 2],
    explanation: "Displacement and force have both magnitude and direction. Speed and energy are scalars.",
  },
];

const screens = {
  welcome: document.querySelector("#welcome-screen"),
  quiz: document.querySelector("#quiz-screen"),
  results: document.querySelector("#results-screen"),
};
const answerArea = document.querySelector("#answer-area");
const submitButton = document.querySelector("#submit-button");
const nextButton = document.querySelector("#next-button");
const feedback = document.querySelector("#feedback");
const answers = [];
let currentIndex = 0;
let score = 0;
let selectedOptions = new Set();
let hasSubmitted = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  selectedOptions = new Set();
  answers.length = 0;
  document.querySelector("#live-score").textContent = "00";
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentIndex];
  const questionNumber = String(currentIndex + 1).padStart(2, "0");
  document.querySelector("#question-index-label").textContent = `${questionNumber} / ${questions.length}`;
  document.querySelector("#question-subject").textContent = question.subject;
  document.querySelector("#question-title").textContent = question.question;
  document.querySelector("#question-prompt").textContent = question.prompt;
  document.querySelector("#question-type").textContent =
    question.type === "multiple" ? "MULTIPLE SELECT" : question.type === "fill" ? "FILL IN THE BLANK" : "SINGLE SELECT";
  const progress = document.querySelector(".progress-track");
  progress.setAttribute("aria-valuenow", String(currentIndex + 1));
  progress.setAttribute("aria-valuetext", `Question ${currentIndex + 1} of ${questions.length}`);
  document.querySelector("#progress-fill").style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  document.querySelector("#live-score").textContent = String(score).padStart(2, "0");
  answerArea.replaceChildren();
  feedback.hidden = true;
  feedback.className = "feedback";
  submitButton.hidden = false;
  nextButton.hidden = true;
  submitButton.disabled = true;
  hasSubmitted = false;
  selectedOptions = new Set();

  if (question.type === "fill") {
    const input = document.createElement("input");
    input.className = "fill-input";
    input.type = "text";
    input.autocomplete = "off";
    input.setAttribute("aria-label", "Your answer");
    input.placeholder = "Type your answer here...";
    input.addEventListener("input", () => { submitButton.disabled = !input.value.trim(); });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !submitButton.disabled) submitAnswer();
    });
    answerArea.append(input);
  } else {
    if (question.type === "multiple") answerArea.classList.add("multiple-select");
    else answerArea.classList.remove("multiple-select");
    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.setAttribute("aria-pressed", "false");
      button.innerHTML = `<span class="option-marker">${String.fromCharCode(65 + index)}</span><span class="option-text"></span>`;
      button.querySelector(".option-text").textContent = option;
      button.addEventListener("click", () => selectOption(index));
      answerArea.append(button);
    });
  }
  document.querySelector("#question-title").focus();
}

function selectOption(index) {
  if (hasSubmitted) return;
  const question = questions[currentIndex];
  if (question.type === "multiple") {
    if (selectedOptions.has(index)) selectedOptions.delete(index);
    else selectedOptions.add(index);
  } else {
    selectedOptions = new Set([index]);
  }
  [...answerArea.querySelectorAll(".option")].forEach((button, optionIndex) => {
    const selected = selectedOptions.has(optionIndex);
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  submitButton.disabled = selectedOptions.size === 0;
}

function submitAnswer() {
  if (hasSubmitted) return;
  const question = questions[currentIndex];
  let userAnswer;
  let isCorrect;
  if (question.type === "fill") {
    userAnswer = answerArea.querySelector("input").value.trim();
    const normalized = normalize(userAnswer);
    isCorrect = question.answerText.some((answer) => normalize(answer) === normalized);
  } else {
    userAnswer = [...selectedOptions].sort((a, b) => a - b);
    isCorrect = userAnswer.length === question.answer.length &&
      userAnswer.every((option, index) => option === [...question.answer].sort((a, b) => a - b)[index]);
  }
  hasSubmitted = true;
  answers.push({ userAnswer, isCorrect });
  if (isCorrect) score += 1;
  document.querySelector("#live-score").textContent = String(score).padStart(2, "0");
  displayFeedback(question, isCorrect);
  submitButton.hidden = true;
  nextButton.hidden = false;
  nextButton.querySelector("span").textContent = currentIndex === questions.length - 1 ? "↗" : "→";
  nextButton.firstChild.textContent = currentIndex === questions.length - 1 ? "See your results " : "Next question ";
  nextButton.focus();
}

function normalize(value) {
  return value.toLowerCase().trim().replace(/\s+/g, "").replace(/[+\-−]/g, "");
}

function displayFeedback(question, isCorrect) {
  feedback.hidden = false;
  feedback.classList.add(isCorrect ? "correct" : "incorrect");
  document.querySelector("#feedback-icon").textContent = isCorrect ? "✓" : "×";
  document.querySelector("#feedback-title").textContent = isCorrect ? "That's right." : "Not quite.";
  document.querySelector("#feedback-explanation").textContent = question.explanation;
  answerArea.querySelectorAll("button").forEach((button, index) => {
    button.disabled = true;
    if (question.answer.includes(index)) button.classList.add("selected");
  });
  const input = answerArea.querySelector("input");
  if (input) input.disabled = true;
}

function nextQuestion() {
  if (currentIndex === questions.length - 1) {
    showResults();
    return;
  }
  currentIndex += 1;
  renderQuestion();
}

function answerLabel(question, answer) {
  if (question.type === "fill") return answer || "No answer";
  if (!answer.length) return "No answer";
  return answer.map((index) => question.options[index]).join(", ");
}

function showResults() {
  showScreen("results");
  const percentage = Math.round((score / questions.length) * 100);
  document.querySelector("#final-score").textContent = String(score).padStart(2, "0");
  document.querySelector("#result-percent").textContent = `${percentage}%`;
  let heading = "Good first pass.";
  let message = "You have the foundations. Review the tricky ones, then come back and make them yours.";
  if (percentage >= 90) {
    heading = "Brilliantly engineered.";
    message = "A seriously strong showing. You're connecting the dots across disciplines like a pro.";
  } else if (percentage >= 70) {
    heading = "Solid thinking.";
    message = "You've got a strong handle on the fundamentals. A little review will take you even further.";
  } else if (percentage < 40) {
    heading = "Every expert starts somewhere.";
    message = "The best engineers stay curious. Check your answers, revisit the concepts, and give it another go.";
  }
  document.querySelector("#result-heading").textContent = heading;
  document.querySelector("#result-message").textContent = message;

  const subjectScores = new Map();
  questions.forEach((question, index) => {
    const row = subjectScores.get(question.subject) || { correct: 0, total: 0 };
    row.total += 1;
    if (answers[index]?.isCorrect) row.correct += 1;
    subjectScores.set(question.subject, row);
  });
  const breakdown = document.querySelector("#result-breakdown");
  breakdown.replaceChildren();
  subjectScores.forEach((result, subject) => {
    const row = document.createElement("div");
    row.className = "breakdown-row";
    row.innerHTML = `<span class="breakdown-label"></span><span class="breakdown-score"></span><div class="breakdown-track"><span></span></div>`;
    row.querySelector(".breakdown-label").textContent = subject;
    row.querySelector(".breakdown-score").textContent = `${result.correct} / ${result.total}`;
    row.querySelector(".breakdown-track span").style.width = `${(result.correct / result.total) * 100}%`;
    breakdown.append(row);
  });

  const review = document.querySelector("#review-list");
  review.replaceChildren();
  questions.forEach((question, index) => {
    const result = answers[index];
    const item = document.createElement("article");
    item.className = "review-item";
    const head = document.createElement("div");
    head.className = "review-item-head";
    head.innerHTML = `<span></span><span class="review-status"></span>`;
    head.querySelector("span").textContent = `${String(index + 1).padStart(2, "0")} / ${question.subject}`;
    const status = head.querySelector(".review-status");
    status.textContent = result.isCorrect ? "CORRECT" : "REVIEW";
    status.classList.add(result.isCorrect ? "correct" : "incorrect");
    const title = document.createElement("p");
    title.className = "review-question";
    title.textContent = question.question;
    const answer = document.createElement("div");
    answer.className = "review-answer";
    const yourAnswer = document.createElement("div");
    yourAnswer.innerHTML = "<b>Your answer:</b> ";
    yourAnswer.append(document.createTextNode(answerLabel(question, result.userAnswer)));
    answer.append(yourAnswer);
    if (!result.isCorrect) {
      const correctAnswer = document.createElement("div");
      correctAnswer.innerHTML = "<b>Correct:</b> ";
      const correct = question.type === "fill" ? question.displayAnswer : answerLabel(question, question.answer);
      correctAnswer.append(document.createTextNode(correct));
      answer.append(correctAnswer);
    }
    item.append(head, title, answer);
    review.append(item);
  });
  document.querySelector("#result-heading").focus();
}

document.querySelector("#start-button").addEventListener("click", startQuiz);
submitButton.addEventListener("click", submitAnswer);
nextButton.addEventListener("click", nextQuestion);
document.querySelector("#restart-button").addEventListener("click", startQuiz);
document.querySelector("#quit-button").addEventListener("click", () => {
  showScreen("welcome");
  document.querySelector("#start-button").focus();
});
