function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('bg-indigo-600', 'text-white', 'shadow');
        el.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
    });

    document.getElementById('tab-' + tabName).classList.remove('hidden');
    const activeBtn = document.getElementById('btn-' + tabName);
    activeBtn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
    activeBtn.classList.add('bg-indigo-600', 'text-white', 'shadow');
}

// سیستم صوت طبیعی با موتور مرورگر (Natural Web Speech API)
function playSentence(element) {
    const text = element.textContent.trim();
    const translation = element.getAttribute('data-fa');

    // نمایش ترجمه
    const transBox = document.getElementById('translation-box');
    const transText = document.getElementById('trans-text');
    transText.textContent = translation;
    transBox.classList.remove('hidden');

    // پخش صوت طبیعی انگلیسی
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // توقف صوت قبلی
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // سرعت استاندارد و ملایم برای یادگیری
        window.speechSynthesis.speak(utterance);
    }
}

// سیستم تصحیح آزمون
function submitExam() {
    let score = 0;
    let total = 2; // تعداد سوالات نمونه در این پکیج

    const cards = document.querySelectorAll('.question-card');
    cards.forEach((card, index) => {
        const correctAnswer = card.getAttribute('data-answer');
        const selected = card.querySelector(`input[name="q${index+1}"]:checked`);
        
        if (selected && selected.value === correctAnswer) {
            score++;
            card.classList.add('border-emerald-500', 'bg-emerald-50/30');
        } else {
            card.classList.add('border-rose-500', 'bg-rose-50/30');
        }
    });

    const resultBox = document.getElementById('result-box');
    resultBox.classList.remove('hidden');
    resultBox.textContent = `نتیجه آزمون شما: ${score} پاسخ درست از ${total} سوال (${Math.round((score/total)*100)}%)`;
}
