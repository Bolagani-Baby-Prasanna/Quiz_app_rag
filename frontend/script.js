const generateBtn = document.getElementById("generateBtn");
const quizContainer = document.getElementById("quizContainer");
const submitSection = document.getElementById("submitSection");
const submitQuizBtn = document.getElementById("submitQuizBtn");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

let quizData = [];

generateBtn.addEventListener("click", () => {

    const file =
        document.getElementById("pdfFile").files[0];

    if (!file) {
        alert("Please upload a PDF");
        return;
    }

    loading.classList.remove("hidden");

    setTimeout(() => {

        quizData = [
            {
                question:
                    "What is Machine Learning?",

                options: [
                    "AI Technique",
                    "Database",
                    "Network",
                    "Compiler"
                ],

                answer: "AI Technique"
            },

            {
                question:
                    "Which learning uses labelled data?",

                options: [
                    "Supervised",
                    "Unsupervised",
                    "Reinforcement",
                    "None"
                ],

                answer: "Supervised"
            }
        ];

        displayQuiz();

        loading.classList.add("hidden");

    }, 1000);

});

function displayQuiz() {

    quizContainer.innerHTML = "";

    quizData.forEach((q, index) => {

        let html = `
            <div class="question-card">
                <div class="question">
                    ${index + 1}. ${q.question}
                </div>
        `;

        q.options.forEach(option => {

            html += `
                <div class="option">
                    <input
                        type="radio"
                        name="q${index}"
                        value="${option}"
                    >
                    ${option}
                </div>
            `;
        });

        html += `</div>`;

        quizContainer.innerHTML += html;
    });

    submitSection.classList.remove("hidden");
}

submitQuizBtn.addEventListener("click", () => {

    let score = 0;

    quizData.forEach((q, index) => {

        const selected =
            document.querySelector(
                `input[name="q${index}"]:checked`
            );

        if (
            selected &&
            selected.value === q.answer
        ) {
            score++;
        }

    });

    result.innerHTML =
        `Score: ${score}/${quizData.length}`;
});