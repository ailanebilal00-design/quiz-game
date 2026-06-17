// بنك الأسئلة الفعلي والموثق (يمكنك زيادة الأسئلة هنا مستقبلاً بسهولة)
const questionBank = [
    {
        question: "ما هو نظام التشغيل مفتوح المصدر الذي يعتمد عليه نظام أندرويد وتطبيق Termux؟",
        options: ["ويندوز", "لينكس (Linux)", "ماك أو إس", "آي أو إس"],
        answer: "لينكس (Linux)"
    },
    {
        question: "أي مما يلي يُعد من أشهر ثغرات تطبيقات الويب وتحدث بسبب عدم فحص مدخلات المستخدم بدقة؟",
        options: ["SQL Injection", "Phishing", "DDoS Attack", "Bluejacking"],
        answer: "SQL Injection"
    },
    {
        question: "ما هو الكوكب الذي يُعرف في النظامext الشمسي بالكوكب الأحمر؟",
        options: ["المشتري", "المريخ", "عطارد", "الزهرة"],
        answer: "المريخ"
    },
    {
        question: "ما هي لغة البرمجة الأساسية المستخدمة لإضافة التفاعل والحركة في صفحات الويب؟",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "كم عدد قارات العالم؟",
        options: ["5 قارات", "6 قارات", "7 قارات", "8 قارات"],
        answer: "7 قارات"
    },
    {
        question: "ما هو أطول نهر في العالم؟",
        options: ["نهر الأمازون", "نهر النيل", "نهر الميسيسيبي", "نهر اليانغتشي"],
        answer: "نهر النيل"
    },
    {
        question: "من هو العالم العربي المؤسس لعلم الجبر؟",
        options: ["ابن سينا", "الخوارزمي", "الحسن بن الهيثم", "جابر بن حيان"],
        answer: "الخوارزمي"
    },
    {
        question: "ما هو العنصر الكيميائي الأكثر وفرة في الغلاف الجوي للأرض؟",
        options: ["الأكسجين", "الهيدروجين", "النيتروجين", "ثاني أكسيد الكربون"],
        answer: "النيتروجين"
    },
    {
        question: "في أي قارة تقع صحراء ناميب؟",
        options: ["آسيا", "أفريقيا", "أستراليا", "أمريكا الجنوبية"],
        answer: "أفريقيا"
    },
    {
        question: "ما هي وحدة قياس المقاومة الكهربائية؟",
        options: ["الفولت", "الأمبير", "الوات", "الأوم"],
        answer: "الأوم"
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let totalQuestionsToPlay = 10;

// عناصر الواجهة
const setupScreen = document.getElementById('setup-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionCountInput = document.getElementById('question-count');
const questionNumberText = document.getElementById('question-number');
const scoreText = document.getElementById('score');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const finalScoreText = document.getElementById('final-score');

// ضبط الحد الأقصى للمدخلات بناءً على بنك الأسئلة المتوفر
questionCountInput.max = questionBank.length;
questionCountInput.placeholder = `1 - ${questionBank.length}`;

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartBtn.addEventListener('click', () => {
    resultScreen.classList.add('hide');
    setupScreen.classList.remove('remove');
    setupScreen.classList.remove('hide');
});

function startQuiz() {
    // تحديد عدد الأسئلة المطلوبة والتحقق منها
    let userCount = parseInt(questionCountInput.value);
    if (isNaN(userCount) || userCount < 1) userCount = 5;
    if (userCount > questionBank.length) userCount = questionBank.length;
    
    totalQuestionsToPlay = userCount;
    score = 0;
    currentQuestionIndex = 0;
    scoreText.innerText = `النقاط: ${score}`;

    // خلط الأسئلة عشوائياً واختيار العدد المطلوب فقط
    shuffledQuestions = [...questionBank].sort(() => Math.random() - 0.5).slice(0, totalQuestionsToPlay);

    setupScreen.classList.add('hide');
    quizScreen.classList.remove('hide');
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
    } else {
        showResult();
    }
}

function showQuestion(questionObj) {
    questionNumberText.innerText = `السؤال ${currentQuestionIndex + 1} من ${totalQuestionsToPlay}`;
    questionText.innerText = questionObj.question;

    // خلط الخيارات عشوائياً حتى لا يكون الجواب الصحيح في نفس المكان دائماً
    const shuffledOptions = [...questionObj.options].sort(() => Math.random() - 0.5);

    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, questionObj.answer));
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hide');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

function selectAnswer(selectedButton, correctAnswer) {
    const allButtons = optionsContainer.querySelectorAll('.btn');
    
    allButtons.forEach(button => {
        button.disabled = true; // منع الضغط على خيارات أخرى
        if (button.innerText === correctAnswer) {
            button.style.backgroundColor = '#2ecc71'; // تلوين الإجابة الصحيحة بالأخضر
            button.style.color = 'white';
        }
    });

    if (selectedButton.innerText === correctAnswer) {
        score++;
        scoreText.innerText = `النقاط: ${score}`;
    } else {
        selectedButton.style.backgroundColor = '#e74c3c'; // تلوين الإجابة الخاطئة بالأحمر
        selectedButton.style.color = 'white';
    }

    nextBtn.classList.remove('hide');
}

function showResult() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    finalScoreText.innerText = `لقد حصلت على ${score} من ${totalQuestionsToPlay}`;
}
