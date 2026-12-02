// १. Daily Study To-Do Tracker साठी JavaScript लॉजिक
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a study task first!");
        return;
    }

    // नवीन लिस्ट आयटम (li) तयार करणे
    const li = document.createElement("li");
    li.textContent = taskText;

    // टास्क काढण्यासाठी Delete बटण तयार करणे
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Done";
    deleteBtn.style.backgroundColor = "#10b981";
    deleteBtn.style.padding = "6px 12px";
    deleteBtn.style.fontSize = "0.85rem";

    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = ""; // इनपुट बॉक्स रिकामा करणे
});

// २. Coding Quiz Game साठी JavaScript लॉजिक
const quizData = [
    {
        question: "1. Python koani banavle?",
        options: ["Guido van Rossum", "Elon Musk", "Bill Gates"],
        answer: "Guido van Rossum"
    },
    {
        question: "2. Python madhe List sathi konte brackets vapartat?",
        options: ["( )", "[ ]", "{ }"],
        answer: "[ ]"
    },
    {
        question: "3. Website la design denyasathi konti bhasha vapartat?",
        options: ["HTML", "CSS", "Python"],
        answer: "CSS"
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const quizResult = document.getElementById("quiz-result");

function loadQuestion() {
    optionsContainer.innerHTML = "";
    quizResult.textContent = "";

    if (currentQuestion < quizData.length) {
        const q = quizData[currentQuestion];
        questionText.textContent = q.question;

        q.options.forEach(function (option) {
            const btn = document.createElement("button");
            btn.textContent = option;
            btn.addEventListener("click", function () {
                checkAnswer(option);
            });
            optionsContainer.appendChild(btn);
        });
    } else {
        questionText.textContent = "Quiz Completed!";
        quizResult.style.color = "#4f46e5";
        quizResult.textContent = `Shabbas Nikita! Tumcha final score aahe: ${score} / ${quizData.length}`;
    }
}

function checkAnswer(selectedOption) {
    const correctAnswer = quizData[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
        score++;
        quizResult.style.color = "green";
        quizResult.textContent = "Barobar uttar! +1 point";
    } else {
        quizResult.style.color = "red";
        quizResult.textContent = `Chukiche! Barobar uttar: ${correctAnswer}`;
    }

    currentQuestion++;
    setTimeout(loadQuestion, 1200); // १.२ सेकंदानंतर पुढचा प्रश्न येईल
}

// पेज उघडताच पहिला प्रश्न लोड करणे
loadQuestion();
