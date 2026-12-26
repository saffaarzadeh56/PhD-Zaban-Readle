const lessonData = {
    title: "هوش مصنوعی و شهود انسانی",
    sentences: [
        {
            en: "Artificial intelligence has catalyzed profound transformations across diverse scientific domains in recent years.",
            fa: "هوش مصنوعی در سال‌های اخیر تحولات عمیقی را در حوزه‌های مختلف علمی کاتالیزور (تسریع) کرده است."
        },
        {
            en: "Despite monumental algorithmic advancements, replicating human intuition remains a fundamental empirical challenge.",
            fa: "علیرغم پیشرفت‌های عظیم الگوریتمی، بازسازی شهود انسانی همچنان یک چالش تجربی بنیادی باقی مانده است."
        },
        {
            en: "Researchers contend that large language models lack genuine cognitive comprehension of abstract phenomenological concepts.",
            fa: "پژوهشگران استدلال می‌کنند که مدل‌های زبانی بزرگ فاقد درک شناختی واقعی از مفاهیم انتزاعی پدیدارشناختی هستند."
        },
        {
            en: "Consequently, hybrid intelligence frameworks are emerging to bridge the gap between computational speed and intuitive reasoning.",
            fa: "در نتیجه، چارچوب‌های هوش مصنوعی ترکیبی برای پر کردن شکاف میان سرعت محاسباتی و استدلال شهودی در حال ظهور هستند."
        }
    ],
    vocabularies: [
        { word: "Catalyze", meaning: "تسریع کردن، موجب شدن", example: "The policy catalyzed economic growth." },
        { word: "Monumental", meaning: "عظیم، یادمانی، بسیار بزرگ", example: "A monumental achievement in science." },
        { word: "Empirical", meaning: "تجربی، مبتنی بر آزمایش", example: "Empirical evidence supports this theory." },
        { word: "Contend", meaning: "ادعا کردن، بحث کردن", example: "Some experts contend that..." }
    ],
    exam: [
        {
            id: 1,
            question: "Hardly ________ the laboratory when the power outage occurred.",
            options: ["had he entered", "he had entered", "did he entered", "has he entered"],
            answer: 0,
            type: "Grammar"
        },
        {
            id: 2,
            question: "The committee decided to ________ the implementation of the new project due to budget constraints.",
            options: ["accelerate", "postpone", "terminate", "cultivate"],
            answer: 1,
            type: "Vocabulary"
        }
    ]
};

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-indigo-600', 'text-white', 'shadow-md');
        btn.classList.add('text-gray-400');
    });

    document.getElementById(`tab-${tabId}`).classList.remove('hidden');
    const activeBtn = document.getElementById(`btn-${tabId}`);
    activeBtn.classList.add('bg-indigo-600', 'text-white', 'shadow-md');
    activeBtn.classList.remove('text-gray-400');
}

function renderLesson() {
    // رندر جملات ریدینگ
    const container = document.getElementById('sentences-container');
    container.innerHTML = lessonData.sentences.map((item, index) => `
        <div onclick="playSentence(${index})" class="sentence-card bg-gray-900/80 border border-gray-700 p-5 rounded-2xl shadow-md" id="sentence-${index}">
            <p class="text-lg font-semibold text-gray-100 mb-2">${item.en}</p>
            <p class="text-sm text-indigo-300 font-light hidden" id="fa-${index}"><i class="fas fa-language ml-1"></i> ${item.fa}</p>
        </div>
    `).join('');

    // رندر واژگان
    const vocabContainer = document.getElementById('vocab-container');
    vocabContainer.innerHTML = lessonData.vocabularies.map(v => `
        <div class="bg-gray-900/80 border border-gray-700 p-4 rounded-2xl">
            <div class="flex justify-between items-center mb-1">
                <span class="font-bold text-indigo-400 text-lg">${v.word}</span>
            </div>
            <p class="text-sm text-white mb-2">${v.meaning}</p>
            <p class="text-xs text-gray-400 italic">مثال: ${v.example}</p>
        </div>
    `).join('');

    // رندر نمونه سوالات آزمون
    const examContainer = document.getElementById('exam-questions-container');
    examContainer.innerHTML = lessonData.exam.map((q, qIdx) => `
        <div class="bg-gray-900/80 border border-gray-700 p-5 rounded-2xl">
            <span class="text-xs font-bold text-indigo-400 bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800">${q.type}</span>
            <p class="text-base font-semibold text-white mt-3 mb-4">${qIdx + 1}. ${q.question}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${q.options.map((opt, oIdx) => `
                    <label class="flex items-center space-x-3 space-x-reverse bg-gray-800/60 p-3 rounded-xl border border-gray-700 hover:border-indigo-500 cursor-pointer transition-all">
                        <input type="radio" name="q-${q.id}" value="${oIdx}" class="text-indigo-600 focus:ring-indigo-500">
                        <span class="text-sm text-gray-200">${opt}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function playSentence(index) {
    // پاک کردن استایل فعال قبلی
    document.querySelectorAll('.sentence-card').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('[id^="fa-"]').forEach(el => el.classList.add('hidden'));

    // فعال کردن کارت جاری
    document.getElementById(`sentence-${index}`).classList.add('active');
    document.getElementById(`fa-${index}`).classList.remove('hidden');

    // پخش صوتی طبیعی با Web Speech API
    const text = lessonData.sentences[index].en;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // سرعت استاندارد و ملایم یادگیری
        window.speechSynthesis.speak(utterance);
    }
}

function submitExam() {
    let score = 0;
    lessonData.exam.forEach(q => {
        const selected = document.querySelector(`input[name="q-${q.id}"]:checked`);
        if (selected && parseInt(selected.value) === q.answer) {
            score++;
        }
    });

    const resultBox = document.getElementById('exam-result-box');
    resultBox.classList.remove('hidden');
    resultBox.innerHTML = `
        <h3 class="text-2xl font-black text-white mb-2">کارنامه آزمون</h3>
        <p class="text-lg text-indigo-400 font-bold mb-1">تعداد پاسخ‌های درست: ${score} از ${lessonData.exam.length}</p>
        <p class="text-sm text-gray-300">درصد عملکرد شما: ${(score / lessonData.exam.length) * 100}%</p>
    `;
    resultBox.scrollIntoView({ behavior: 'smooth' });
}

window.onload = renderLesson;
