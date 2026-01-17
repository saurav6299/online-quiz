const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Mark Language",
            "None"
        ],
        answer: 0
    },
    {
        question: "Which is used for styling web pages?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: 1
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next");

loadQuestion();

function loadQuestion() {
    questionEl.innerText = quizData[currentQuestion].question;
    optionBtns.forEach((btn, index) => {
        btn.innerText = quizData[currentQuestion].options[index];
    });
    nextBtn.style.display = "none";
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }
    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".quiz-box").innerHTML =
        `<h2>Your Score: ${score}/${quizData.length}</h2>`;
}
