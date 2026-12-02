// १. ड्रॉपडाऊन मेनू (☰) उघडणे आणि बंद करणे
function toggleDropdown() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

window.onclick = function(e) {
    if (!e.target.matches('.hamburger-btn')) {
        const menu = document.getElementById("dropdownMenu");
        if (menu && menu.style.display === "block") menu.style.display = "none";
    }
};

// २. Home / My Journey नेव्हिगेशन
function switchMainView(view) {
    const leftCard = document.getElementById("leftCard");
    leftCard.scrollIntoView({ behavior: "smooth" });
    if (view === 'journey') {
        leftCard.style.border = "2px solid #2563eb";
        setTimeout(() => leftCard.style.border = "1px solid #e2e8f0", 1500);
    }
}

// ३. उजव्या कार्डमधील टॅब्स बदलणे
function openRightTab(tabName) {
    document.getElementById("dropdownMenu").style.display = "none";
    const tabs = ['practice', 'speaking', 'notes', 'support'];
    tabs.forEach(t => {
        document.getElementById("view-" + t).style.display = "none";
        document.getElementById("tab-" + t).classList.remove("active");
    });
    document.getElementById("view-" + tabName).style.display = "block";
    document.getElementById("tab-" + tabName).classList.add("active");
}

// ४. Checklist टास्क टिक करणे
function toggleTask(row) {
    const cb = row.querySelector("input");
    const span = row.querySelector("span");
    cb.checked = !cb.checked;
    span.classList.toggle("done-text", cb.checked);
}

// ५. Stroop Color Game लॉजिक
const stroopWords = ["YELLOW", "BLACK", "RED", "GREEN", "BLUE"];
const stroopColors = ["#2563eb", "#16a34a", "#dc2626", "#0f172a", "#d97706"];

function nextStroopWord() {
    const el = document.getElementById("stroopWord");
    const w = stroopWords[Math.floor(Math.random() * stroopWords.length)];
    const c = stroopColors[Math.floor(Math.random() * stroopColors.length)];
    el.textContent = w;
    el.style.color = c;
}

// ६. ५ इंग्रजी निबंध वाचन लॉजिक
const articles = {
    india: "<strong>A Day in India:</strong> India is a beautiful and colorful country with a rich culture, different traditions, and amazing places to visit. Every part of India has something special to offer. Traveling helps us learn about different cultures, meet new people, and understand the beauty of the world.",
    listening: "<strong>The Art of Active Listening:</strong> Listening is not just about hearing words; it is about understanding feelings. When someone talks to you, put your phone away, make eye contact, and let them finish. Giving someone your full attention is the greatest gift you can offer.",
    dream: "<strong>My Dream Life:</strong> Achieving dreams requires discipline, dedication, and patience. My dream life is about living a peaceful and meaningful life, supporting my family, learning continuously, and exploring the world with confidence.",
    consistency: "<strong>The Power of Consistency:</strong> Success doesn't come from working hard for just one day. It comes from showing up every day. Read one page, learn five new words, or write code daily—small daily efforts create big results over time.",
    communication: "<strong>Communication:</strong> Communication means talking, listening, reading, and writing clearly. Good communication helps us work, study, and build confidence. Speak to express yourself, and listen to understand others."
};

function readTopic(key) {
    const box = document.getElementById("articleBox");
    box.style.display = "block";
    box.innerHTML = articles[key];
}

// ७. क्विझ लॉजिक
const quizList = [
    { q: "1. [Korean] What does '감사합니다' (Gamsahamnida) mean?", opts: ["Hello", "Thank You", "Goodbye"], ans: "Thank You" },
    { q: "2. [Preposition] She goes ___ school daily.", opts: ["at", "to", "on"], ans: "to" },
    { q: "3. [Python] Which brackets are used for a Tuple?", opts: ["[ ]", "{ }", "( )"], ans: "( )" }
];
let currentIdx = 0;
let quizScore = 0;

function loadQuiz() {
    const qText = document.getElementById("qText");
    const qOpts = document.getElementById("qOptions");
    const qRes = document.getElementById("qResult");
    if (!qText) return;
    qOpts.innerHTML = "";
    qRes.textContent = "";

    if (currentIdx < quizList.length) {
        const item = quizList[currentIdx];
        qText.textContent = item.q;
        item.opts.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt";
            btn.textContent = opt;
            btn.onclick = () => {
                if (opt === item.ans) {
                    quizScore++;
                    qRes.style.color = "green";
                    qRes.textContent = "Correct! +1 Point";
                } else {
                    qRes.style.color = "red";
                    qRes.textContent = "Answer: " + item.ans;
                }
                currentIdx++;
                setTimeout(loadQuiz, 1100);
            };
            qOpts.appendChild(btn);
        });
    } else {
        qText.textContent = "Daily Quiz Completed! 🎉";
        qRes.style.color = "#2563eb";
        qRes.textContent = `Final Score: ${quizScore} / ${quizList.length}`;
    }
}
loadQuiz();

// ८. मेसेज फॉर्म लॉजिक
function setTopic(topic) {
    document.getElementById("topicInput").value = "Focus: " + topic;
}

function postMessage() {
    const name = document.getElementById("visitorName").value.trim() || "Well-Wisher";
    const msg = document.getElementById("visitorMsg").value.trim();
    const topic = document.getElementById("topicInput").value.trim();

    if (!msg) {
        alert("Please write a short message first!");
        return;
    }

    const list = document.getElementById("messageList");
    const div = document.createElement("div");
    div.className = "supporter-item";
    div.innerHTML = `<strong>${name}</strong> ${topic ? '(' + topic + ')' : ''}: ${msg}`;
    list.prepend(div);

    document.getElementById("visitorName").value = "";
    document.getElementById("visitorMsg").value = "";
    document.getElementById("topicInput").value = "";
    alert("Thank you! Your message has been added.");
}
