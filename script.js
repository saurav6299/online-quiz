// Quiz Questions (10 Questions)
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Java", "Python"],
        correct: 1
    },
    {
        question: "Which is not a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        correct: 2
    },
    {
        question: "JavaScript is mainly used for?",
        options: [
            "Structure of web pages",
            "Styling of web pages",
            "Adding interactivity to web pages",
            "Database management"
        ],
        correct: 2
    },
    {
        question: "Which tag is used to insert JavaScript in HTML?",
        options: ["<javascript>", "<script>", "<js>", "<code>"],
        correct: 1
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["font-color", "text-color", "color", "fgcolor"],
        correct: 2
    },
    {
        question: "Which method is used to select an element by ID in JavaScript?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryElements()",
            "selectById()"
        ],
        correct: 0
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which CSS property is used to control layout?",
        options: ["display", "position", "margin", "All of the above"],
        correct: 3
    },
    {
        question: "Where is JavaScript executed?",
        options: [
            "On the server",
            "In the database",
            "In the browser",
            "In the operating system"
        ],
        correct: 2
    }
];

// Variables
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

// DOM Elements
const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const timeEl = document.getElementById("time");
const nextBtn = document.getElementById("nextBtn");

// Load Question
function loadQuestion() {
    clearInterval(timer);
    timeLeft = 30;
    timeEl.innerText = timeLeft;
    startTimer();

    const current = quizData[currentQuestion];
    questionEl.innerText = current.question;

    options.forEach((btn, index) => {
        btn.innerText = current.options[index];
        btn.style.background = "#edf2f7";
        btn.disabled = false;
    });
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

// Option Click Event
options.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        clearInterval(timer);

        if (index === quizData[currentQuestion].correct) {
            btn.style.background = "#48bb78"; // green
            score++;
        } else {
            btn.style.background = "#f56565"; // red
        }

        options.forEach(b => b.disabled = true);
    });
});

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        localStorage.setItem("quizScore", score);
        window.location.href = "result.html";
    }
}

nextBtn.addEventListener("click", nextQuestion);

// Initial Call
loadQuestion();
