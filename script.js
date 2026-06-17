const questionsBank = {
    history: [
        { q: "من هو القائد المسلم الذي فتح الأندلس؟", options: ["صلاح الدين الأيوبي", "طارق بن زياد", "عقبة بن نافع", "خالد بن الوليد", "موسى بن نصير"], answer: 1 },
        { q: "في أي عام وقعت معركة بدر الكبرى؟", options: ["1 هـ", "2 هـ", "3 هـ", "4 هـ", "5 هـ"], answer: 1 }
    ],
    geography: [
        { q: "ما هي عاصمة جمهورية الجزائر؟", options: ["وهران", "قسنطينة", "الجزائر", "تلمسان", "عنابة"], answer: 2 },
        { q: "ما هو أطول نهر في العالم؟", options: ["نهر الأمازون", "نهر النيل", "نهر المسيسيبي", "نهر اليانغتسي", "نهر السند"], answer: 1 }
    ],
    science: [
        { q: "ما هو الكوكب الأقرب إلى الشمس؟", options: ["الأرض", "المريخ", "الزهرة", "عطارد", "المشتري"], answer: 3 },
        { q: "ما هو العنصر الكيميائي الذي يرمز له بالرمز O؟", options: ["الهيدروجين", "النيتروجين", "الأكسجين", "الكربون", "الحديد"], answer: 2 }
    ],
    sports: [
        { q: "كم عدد لاعبي فريق كرة القدم داخل الملعب؟", options: ["9 لاعبين", "10 لاعبين", "11 لاعب", "12 لاعب", "8 لاعبين"], answer: 2 }
    ],
    islamic: [
        { q: "ما هي أطول سورة في القرآن الكريم？", options: ["سورة آل عمران", "سورة النساء", "سورة المائدة", "سورة البقرة", "سورة الأعراف"], answer: 3 }
    ],
    general: [
        { q: "ما هو الشيء الذي يكتب ولا يقرأ؟", options: ["الكتاب", "القلم", "الورقة", "العقل", "الحبر"], answer: 1 }
    ]
};

let players = [];
let currentQuestions = [];
let currentQuestionIndex = 0;
let timerInterval;
let timeLeft = 15;
let selectedWinnerIndex = null;

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultsScreen = document.getElementById('results-screen');
const themeToggle = document.getElementById('theme-toggle');
const playersInputsContainer = document.getElementById('players-inputs');
const addPlayerBtn = document.getElementById('add-player-btn');
const startGameBtn = document.getElementById('start-game-btn');
const categorySelect = document.getElementById('category-select');

const qNumberText = document.getElementById('question-number');
const qTimerText = document.getElementById('timer');
const qCategoryText = document.getElementById('question-category');
const qText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const gmPlayersButtonsContainer = document.getElementById('gm-players-buttons');
const nextBtn = document.getElementById('next-btn');

const leaderboardBody = document.getElementById('leaderboard-body');
const restartBtn = document.getElementById('restart-btn');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

addPlayerBtn.addEventListener('click', () => {
    const playerNum = playersInputsContainer.children.length + 1;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'player-input';
    input.placeholder = `اسم اللاعب ${playerNum}`;
    playersInputsContainer.appendChild(input);
});

startGameBtn.addEventListener('click', () => {
    players = [];
    const inputs = document.querySelectorAll('.player-input');
    inputs.forEach(input => {
        if(input.value.trim() !== "") {
            players.push({ name: input.value.trim(), score: 0, streak: 0 });
        }
    });

    if(players.length === 0) {
        alert("الرجاء إدخال اسم لاعب واحد على الأقل!");
        return;
    }

    const selectedCat = categorySelect.value;
    let pool = [];
    if(selectedCat === 'all') {
        Object.keys(questionsBank).forEach(cat => {
            pool = pool.concat(questionsBank[cat].map(q => ({...q, catName: cat})));
        });
    } else {
        pool = questionsBank[selectedCat].map(q => ({...q, catName: selectedCat}));
    }

    currentQuestions = pool.sort(() => 0.5 - Math.random()).slice(0, 20);
    currentQuestionIndex = 0;

    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    showQuestion();
});

function showQuestion() {
    clearInterval(timerInterval);
    selectedWinnerIndex = null;
    nextBtn.classList.add('hidden');
    
    if(currentQuestionIndex >= currentQuestions.length || currentQuestionIndex >= 20) {
        showResults();
        return;
    }

    const qData = currentQuestions[currentQuestionIndex];
    qNumberText.innerText = `السؤال: ${currentQuestionIndex + 1} / ${Math.min(currentQuestions.length, 20)}`;
    qCategoryText.innerText = getCategoryTranslation(qData.catName);
    qText.innerText = qData.q;

    optionsContainer.innerHTML = '';
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = `${index + 1}. ${opt}`;
        btn.onclick = () => {
            if(index === qData.answer) {
                btn.style.backgroundColor = "#28a745";
                btn.style.color = "white";
            } else {
                btn.style.backgroundColor = "#dc3545";
                btn.style.color = "white";
            }
        };
        optionsContainer.appendChild(btn);
    });

    updateGMButtons();

    timeLeft = 15;
    qTimerText.innerText = timeLeft;
    timerInterval = setInterval(() => {
        timeLeft--;
        qTimerText.innerText = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(timerInterval);
        }
    }, 1000);
}

function updateGMButtons() {
    gmPlayersButtonsContainer.innerHTML = '';
    players.forEach((player, index) => {
        const btn = document.createElement('button');
        btn.className = `gm-p-btn ${selectedWinnerIndex === index ? 'active-winner' : ''}`;
        btn.innerText = `${player.name} (${player.score} ن)`;
        
        btn.onclick = () => {
            if(selectedWinnerIndex === null) {
                selectedWinnerIndex = index;
                clearInterval(timerInterval);
                
                let speedBonus = timeLeft * 10; 
                let totalEarned = 50 + speedBonus;
                
                player.streak += 1;
                if(player.streak >= 5) {
                    totalEarned *= 3;
                } else if(player.streak >= 3) {
                    totalEarned *= 2;
                }

                player.score += totalEarned;
                btn.classList.add('active-winner');
                
                players.forEach((p, idx) => {
                    if(idx !== index) p.streak = 0;
                });

                nextBtn.classList.remove('hidden');
            }
        };
        gmPlayersButtonsContainer.appendChild(btn);
    });
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

function getCategoryTranslation(cat) {
    const trans = {
        history: "📜 تاريخ وحضارات",
        geography: "🌍 جغرافيا ومعالم",
        science: "🧬 علوم وتكنولوجيا",
        sports: "⚽ رياضة وألعاب",
        islamic: "🕌 ثقافة إسلامية وأدب",
        general: "💡 ذكاء ومعلومات عامة"
    };
    return trans[cat] || "عام";
}

function showResults() {
    gameScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');

    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
    leaderboardBody.innerHTML = '';
    sortedPlayers.forEach((player, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${index + 1}</td><td>${player.name}</td><td>${player.score} نقطة</td>`;
        leaderboardBody.appendChild(tr);
    });
}

restartBtn.addEventListener('click', () => {
    resultsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});
