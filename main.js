// 1. Data Pertanyaan (Bisa kamu tambah sendiri nanti)
const questions = [
    {
        question: "Apa ibukota Indonesia?",
        answers: ["Jakarta", "Bandung", "Surabaya", "Medan"],
        correct: 0
    },
    {
        question: "Siapa penemu lampu pijar?",
        answers: ["Nikola Tesla", "Thomas Alva Edison", "Albert Einstein", "Graham Bell"],
        correct: 1
    },
    {
        question: "Planet terbesar di tata surya adalah...",
        answers: ["Mars", "Bumi", "Jupiter", "Saturnus"],
        correct: 2

    },
    {
        question: "Bahasa pemrograman yang digunakan untuk membuat website adalah...",
        answers: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },  
];

let currentQuestionIndex = 0;
let score = 0;


const container = document.querySelector('.container');
const startBtn = document.getElementById('start-btn');


startBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
});


function showQuestion() {
    const q = questions[currentQuestionIndex];
    
    container.innerHTML = `
        <h2>Pertanyaan ${currentQuestionIndex + 1}</h2>
        <p>${q.question}</p>
        <div class="options-container">
            ${q.answers.map((ans, index) => `
                <button class="option-btn" onclick="checkAnswer(${index})">${ans}</button>
            `).join('')}
        </div>
    `;
}


window.checkAnswer = (index) => {
    if (index === questions[currentQuestionIndex].correct) {
        score++;
        alert("Benar! 🎉");
    } else {
        alert("Salah! ❌");
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};


function showResult() {
    container.innerHTML = `
        <h1>Kuis Selesai!</h1>
        <p>Skor kamu: <strong>${score}</strong> dari ${questions.length}</p>
        <button id="start-btn" onclick="location.reload()">Ulangi Kuis</button>
    `;
}