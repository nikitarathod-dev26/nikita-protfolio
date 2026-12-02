// १. ड्रॉपडाऊन मेनू (☰) उघडणे आणि बंद करणे
function toggleDropdown() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

window.onclick = function(e) {
    if (!e.target.matches('.hamburger-btn')) {
        const menu = document.getElementById("dropdownMenu");
        if (menu && menu.style.display === "block") {
            menu.style.display = "none";
        }
    }
};

// २. Home किंवा My Journey वर क्लिक केल्यावर डाव्या कार्डवर स्क्रोल करणे
function switchMainView(view) {
    const leftCard = document.getElementById("leftCard");
    leftCard.scrollIntoView({ behavior: "smooth" });
    if (view === 'journey') {
        leftCard.style.border = "2px solid #2563eb";
        setTimeout(() => leftCard.style.border = "1px solid #e2e8f0", 1500);
    }
}

// ३. उजव्या कार्डमधील टॅब्स बदलणे (Practice / Notes / Message)
function openRightTab(tabName) {
    document.getElementById("dropdownMenu").style.display = "none";
    
    document.getElementById("view-practice").style.display = "none";
    document.getElementById("view-notes").style.display = "none";
    document.getElementById("view-support").style.display = "none";

    document.getElementById("tab-practice").classList.remove("active");
    document.getElementById("tab-notes").classList.remove("active");
    document.getElementById("tab-support").classList.remove("active");

    document.getElementById("view-" + tabName).style.display = "block";
    document.getElementById("tab-" + tabName).classList.add("active");
}

// ४. Checklist टास्क पूर्ण झाल्यावर टिक करणे
function toggleTask(row) {
    const cb = row.querySelector("input");
    const span = row.querySelector("span");
    cb.checked = !cb.checked;
    span.classList.toggle("done-text", cb.checked);
}

// ५. क्विझ डेटा आणि लॉजिक (Korean, Python & English)
const quizList = [
    { 
        q: "1. [Korean] What does '감사합니다' (Gamsahamnida) mean?", 
        opts: ["Hello", "Thank You", "Goodbye"], 
        ans: "Thank You" 
    },
    { 
        q: "2. [Python] Which brackets are used for a Tuple?", 
        opts: ["[ ]", "{ }", "( )"], 
        ans: "( )" 
    },
    { 
        q: "3. [English] Identify the correct verb: 'Nikita ___ coding daily.'", 
        opts: ["practice", "practices", "practicing"], 
        ans: "practices" 
    }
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

// पेज लोड होताच क्विझ सुरू करणे
loadQuiz();

// ६. मेसेज फॉर्म लॉजिक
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
    alert("Thank you! Your message has been added to Nikita's page.");
}

// ७. Stroop Color Game लॉजिक
const words = ["YELLOW", "BLACK", "RED", "GREEN", "BLUE"];
const colors = ["blue", "green", "red", "black", "orange"];

function nextStroopWord() {
    const wordEl = document.getElementById("stroopWord");
    // रँडम शब्द आणि रँडम रंग निवडणे
    const randomWord = words[Math.floor(Math.random() * words.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    wordEl.textContent = randomWord;
    wordEl.style.color = randomColor;
}

// ८. English Reading निबंध दाखवण्याचे लॉजिक
function showArticle(topic) {
    const display = document.getElementById("articleDisplay");
    if (topic === "india") {
        display.textContent = "India is a beautiful and colorful country with a rich culture, different traditions, and amazing places to visit. Traveling helps us learn about different cultures and meet new people.";
    } else if (topic === "listening") {
        display.textContent = "Listening is not just about hearing words; it is about understanding feelings. Put your phone away, make eye contact, and give someone your full attention.";
    } else if (topic === "consistency") {
        display.textContent = "Success doesn't come from working hard for just one day. It comes from showing up every day. Small daily efforts create a big difference over time.";
    }
}
