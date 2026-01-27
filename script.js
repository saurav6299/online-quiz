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
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next");

loadQuestion();

/* Load question */
function loadQuestion() {
    questionEl.innerText = quizData[currentQuestion].question;

    optionBtns.forEach((btn, index) => {
        btn.innerText = quizData[currentQuestion].options[index];
        btn.classList.remove("selected");
        btn.disabled = false;
    });

    selectedOption = null;
    nextBtn.style.display = "none";
}

/* Handle option click */
optionBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        // Remove previous selection
        optionBtns.forEach(b => b.classList.remove("selected"));

        // Mark current selection
        btn.classList.add("selected");
        selectedOption = index;

        checkAnswer(index);
    });
});

/* Check answer */
function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }

    // Disable options after selection
    optionBtns.forEach(btn => btn.disabled = true);

    nextBtn.style.display = "block";
}

/* Next question */
function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

/* Show result */
function showResult() {
    document.querySelector(".quiz-box").innerHTML =
        `<h2>Your Score: ${score}/${quizData.length}</h2>`;
}
