//DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestion = [
    {
        question: "Apa arti dari HTML?",
        answers: [
            { text: "HyperText Markup Language", correct: true },
            { text: "HighText Machine Language", correct: false },
            { text: "HyperText Machine Language", correct: false },
            { text: "HighText Markup Language", correct: false }
        ]
    },{
        question: "Apa fungsi dari CSS?",
        answers: [
            { text: "Membuat struktur halaman web", correct: false },
            { text: "Menambahkan gaya dan tata letak pada halaman web", correct: true },
            { text: "Menambahkan interaktivitas pada halaman web", correct: false },
            { text: "Menyimpan data pengguna", correct: false }
        ]
    },{
        question: "Apa itu JavaScript?",
        answers: [
            { text: "Bahasa pemrograman untuk membuat halaman web statis", correct: false },
            { text: "Bahasa pemrograman untuk membuat halaman web dinamis", correct: true },
            { text: "Bahasa pemrograman untuk membuat aplikasi desktop", correct: false },
            { text: "Bahasa pemrograman untuk membuat aplikasi mobile", correct: false }
        ]
    },{
        question: "Apa itu DOM?",
        answers: [
            { text: "Document Object Model", correct: true },
            { text: "Data Object Model", correct: false },
            { text: "Document Oriented Model", correct: false },
            { text: "Data Oriented Model", correct: false }
        ]
    },{
        question: "Apa itu API?",
        answers: [
            { text: "Application Programming Interface", correct: true },
            { text: "Application Programming Integration", correct: false },
            { text: "Application Programming Interchange", correct: false },
            { text: "Application Programming Interaction", correct: false }
        ]
    },{
        question: "Apa itu JSON?",
        answers: [
            { text: "JavaScript Object Notation", correct: true },
            { text: "JavaScript Object Network", correct: false },
            { text: "JavaScript Object Node", correct: false },
            { text: "JavaScript Object Name", correct: false }
        ]
    },{
        question: "Apa itu AJAX?",
        answers: [
            { text: "Asynchronous JavaScript and XML", correct: true },
            { text: "Asynchronous JavaScript and JSON", correct: false },
            { text: "Asynchronous JavaScript and Network", correct: false },
            { text: "Asynchronous JavaScript and Node", correct: false }
        ]
    },{
        question: "Apa itu Framework?",
        answers: [
            { text: "Kerangka kerja untuk membangun aplikasi", correct: true },
            { text: "Bahasa pemrograman untuk membangun aplikasi", correct: false },
            { text: "Perpustakaan untuk membangun aplikasi", correct: false },
            { text: "Alat untuk membangun aplikasi", correct: false }
        ]
    },{
        question: "Apa itu Library?",
        answers: [
            { text: "Perpustakaan untuk membangun aplikasi", correct: true },
            { text: "Kerangka kerja untuk membangun aplikasi", correct: false },
            { text: "Bahasa pemrograman untuk membangun aplikasi", correct: false },
            { text: "Alat untuk membangun aplikasi", correct: false }
        ]
    },{
        question: "Apa itu Version Control System?",
        answers: [
            { text: "Sistem untuk mengelola perubahan kode sumber", correct: true },
            { text: "Sistem untuk mengelola database", correct: false },
            { text: "Sistem untuk mengelola server", correct: false },
            { text: "Sistem untuk mengelola jaringan", correct: false }
        ]
    }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = quizQuestion.length;

maxScoreSpan.textContent = quizQuestion.length;

// Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

// Functions
function startQuiz() {
    currentQuestionIndex = 0
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    answerDisabled = false;

    const currentQuestion = quizQuestion[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    const progressPercent = ((currentQuestionIndex) / quizQuestion.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if (answerDisabled) return;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        button.disabled = true;
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        // move to next question
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestion.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
};

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    
    finalScoreSpan.textContent = score;
    if (score === quizQuestion.length) {
        resultMessage.textContent = "Selamat! Anda mendapatkan skor sempurna!";
    } else if (score >= quizQuestion.length / 2) {
        resultMessage.textContent = "Bagus! Anda mendapatkan skor di atas rata-rata!";
    } else {
        resultMessage.textContent = "Jangan khawatir! Coba lagi untuk meningkatkan skor Anda!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}