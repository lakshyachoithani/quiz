const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Colorful Style Syntax", "Creative Style System", "Computer Style Sheet"],
    answer: "Cascading Style Sheets"
  }
];

let score = 0;
let currentQuestionIndex = 0;

const questionE = document.getElementById("question");
const optionsE = document.getElementById("options");
const buttonE = document.getElementById("next-btn");
const scoreE = document.getElementById("score");

function loadquestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionE.textContent = currentQuestion.question;
  optionsE.innerHTML = "";

currentQuestion.options.forEach(option => {
  const button = document.createElement("button");
  button.textContent = option;
  button.classList.add("option");
  button.onclick = () => checkkaro(option);
  optionsE.append(button)
});

}

function checkkaro (answerbatao) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  if (answerbatao === correctAnswer) {
    score++;
    scoreE.textContent = `Score ${score}`;
    alert("Correct")
  }
  else {
    alert("Wrong Answer")
  }
}

buttonE.addEventListener("click", () => {
  currentQuestionIndex++;

  if(currentQuestionIndex < questions.length) {
    loadquestion();
  } else {
    questionE.textContent = "Quiz Finished";
    optionsE.innerHTML = "";
    buttonE.style.display = "none";
  }
});

loadquestion();