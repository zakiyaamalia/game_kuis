// --- 1. DATA SOAL LENGKAP (Bank Soal) ---
const PG_SOAL_DATA = [
    { q: "Kipas angin seharga Rp250.000 mendapat diskon 20%. Berapa harga yang harus dibayar?", options: ["Rp200.000", "Rp210.000", "Rp180.000", "Rp190.000"], answer: "A" },
    { q: "Harga topi Rp80.000 dijual dengan potongan Rp16.000. Berapa persen diskon yang diberikan?", options: ["15%", "20%", "25%", "10%"], answer: "B" },
    { q: "Setelah mendapat diskon 50%, harga tas menjadi Rp150.000. Berapa harga aslinya?", options: ["Rp250.000", "Rp200.000", "Rp300.000", "Rp275.000"], answer: "C" },
    { q: "Buku seharga Rp80.000 mendapat diskon 15%. Berapa Rupiah potongan harganya?", options: ["Rp10.000", "Rp8.000", "Rp15.000", "Rp12.000"], answer: "D" },
    { q: "Harga kemeja Rp200.000 diskon 30%. Berapa harga yang harus dibayar?", options: ["Rp140.000", "Rp160.000", "Rp170.000", "Rp70.000"], answer: "A" },
    { q: "Sepatu harga Rp400.000 mendapat diskon 10%. Berapa nilai diskonnya?", options: ["Rp40.000", "Rp360.000", "Rp36.000", "Rp4.000"], answer: "A" },
    { q: "Jika harga akhir barang Rp90.000 dan diskon 25%, berapa harga awalnya?", options: ["Rp100.000", "Rp115.000", "Rp120.000", "Rp130.000"], answer: "C" },
    { q: "Sebuah blender mendapat potongan Rp150.000 dari harga awal Rp500.000. Berapa persen diskon yang diberikan?", options: ["20%", "25%", "30%", "40%"], answer: "C" },
    { q: "Sebuah kalkulator mendapat diskon 30%, harga akhir menjadi Rp70.000. Berapa harga awalnya?", options: ["Rp90.000", "Rp100.000", "Rp110.000", "Rp120.000"], answer: "B" },
    // PERBAIKAN SINTAKSIS DI SINI: Harga awal harus berupa string
    { q: "Jika harga akhir seragam sekolah Rp80.000 dan diskon 20%, berapa harga awalnya?", options: ["Rp120.000", "Rp110.000", "Rp100.000", "Rp90.000"], answer: "C" }, 
];

const ESAI_SOAL_DATA = [
    { q: "Harga jaket Rp300.000 diskon 20%. Berapa nilai potongan harga (diskon) yang kamu dapatkan?", answer: 60000, id: "esaiQ1" },
    { q: "Harga celana jeans Rp150.000 diskon 10%. Berapa harga yang harus dibayar setelah diskon?", answer: 135000, id: "esaiQ2" },
    { q: "Setelah mendapat diskon 50%, harga laptop mini menjadi Rp150.000. Berapa harga aslinya sebelum mendapat diskon?", answer: 300000, id: "esaiQ3" },
    { q: "Harga sepatu Rp450.000 diskon 30%. Berapa harga yang harus dibayar?", answer: 315000, id: "esaiQ4" },
    { q: "Harga buku Rp50.0000 diskon 5%. Berapa harga buku yang harus di bayar?", answer: 47500, id: "esaiQ5" },
    { q: "Sebuah TV mendapat diskon 25%, harga akhir Rp3.000.000. Berapa harga awal TV tersebut?", answer: 4000000, id: "esaiQ6" },
    { q: "Berapa yang harus dibayar jika tas seharga Rp200.000 mendapat diskon 15%?", answer: 170000, id: "esaiQ7" }, // Catatan: Saya asumsikan ini harusnya harga bayar, bukan nilai diskon (30000)
    { q: "Setelah diskon 10%, harga kemeja adalah Rp180.000. Berapa harga awalnya?", answer: 200000, id: "esaiQ8" },
    { q: "Harga awal buku adalah Rp75.000 diskon 20%. Berapa harga akhirnya?", answer: 60000, id: "esaiQ9" },
    { q: "Kamu mendapat diskon 50% untuk barang seharga Rp120.000. Berapa Rupiah potongan yang didapat?", answer: 60000, id: "esaiQ10" },
];

// --- 2. VARIABEL STATE GLOBAL ---
let pgState = {
    currentIndex: 0,
    shuffledQuestions: [],
    score: 0,
    answered: false
};

let esaiState = {
    currentIndex: 0,
    shuffledQuestions: [],
    score: 0,
};

const JUMLAH_PG_TAMPIL = 5;
const JUMLAH_ESAI_TAMPIL = 3;

// --- 3. FUNGSI UTILITAS ---
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getApresiasiMessage(score, total) {
    let message = "";
    if (score === total) {
        message = "👑 JUARA DISKON! Sempurna! Kamu luar biasa! Terus belajar ya 💪";
    } else if (score >= total / 2) {
        message = "👍 Cerdas! Skor sudah bagus! Sedikit lagi menuju nilai sempurna!";
    } else {
        message = "🌱 Jangan patah semangat! Belajar Diskon itu seru! Coba ulangi Materi dan Videonya!";
    }

    let resultHTML = `
        <h2 style="margin-top:0;">Hasil Latihanmu</h2>
        <p>Kamu berhasil menjawab ${score} dari ${total} soal dengan benar.</p>
        <div class="apresiasi-box" style="padding: 15px; margin-top: 20px;">
            <p style="font-weight: bold; margin: 0;">${message}</p>
        </div>
    `;
    return resultHTML;
}

// --- 4. LOGIKA UTAMA (START & NAVIGASI) ---

function startQuiz(type) {
    if (type === 'pg') {
        // Menyembunyikan dan menampilkan layar
        document.getElementById('pg-start-screen').style.display = 'none';
        document.getElementById('pg-quiz-area').style.display = 'block';

        // Reset dan mulai kuis
        pgState.shuffledQuestions = shuffleArray([...PG_SOAL_DATA]).slice(0, JUMLAH_PG_TAMPIL);
        pgState.currentIndex = 0;
        pgState.score = 0;
        loadQuestion('pg');
    } else if (type === 'esai') {
        // Menyembunyikan dan menampilkan layar
        document.getElementById('esai-start-screen').style.display = 'none';
        document.getElementById('esai-quiz-area').style.display = 'block';

        // Reset dan mulai kuis
        esaiState.shuffledQuestions = shuffleArray([...ESAI_SOAL_DATA]).slice(0, JUMLAH_ESAI_TAMPIL);
        esaiState.currentIndex = 0;
        esaiState.score = 0;
        loadQuestion('esai');
    }
}

function loadQuestion(type) {
    const state = type === 'pg' ? pgState : esaiState;
    const questions = state.shuffledQuestions;
    const contentEl = document.getElementById(`${type}-question-content`);
    const statusEl = document.getElementById(`${type}-status`);
    // Feedback box PG berada di luar contentEl
    const feedbackElPG = document.getElementById('pg-feedback-box');

    // --- LOGIKA PG ---
    if (type === 'pg') {
        if (state.currentIndex >= questions.length) { showResult('pg'); return; }

        const currentQ = questions[state.currentIndex];
        statusEl.textContent = `Soal ${state.currentIndex + 1} dari ${questions.length}`;
        state.answered = false;
        if (feedbackElPG) feedbackElPG.innerHTML = ''; // Bersihkan feedback PG

        let optionsHTML = currentQ.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i);
            return `<button class="pg-btn option-button" onclick="checkPGAnswer('${letter}')">${letter}. ${opt}</button>`;
        }).join('');

        contentEl.innerHTML = `
            <h3>${currentQ.q}</h3>
            <div class="options-grid">${optionsHTML}</div>
        `;
        document.getElementById('pg-next-btn').textContent = (state.currentIndex === questions.length - 1) ? 'Selesai Latihan 🎉' : 'Lanjut Soal →';
        document.getElementById('pg-next-btn').disabled = true;

    // --- LOGIKA ESAI (Sudah dikoreksi) ---
    } else if (type === 'esai') {
        if (state.currentIndex >= questions.length) { showResult('esai'); return; }

        const currentQ = questions[state.currentIndex];
        const inputId = `esaiInput-${currentQ.id}`;
        statusEl.textContent = `Soal ${state.currentIndex + 1} dari ${questions.length}`;

        // Injecting the question, input, dan tombol ke dalam contentEl.
        contentEl.innerHTML = `
            <h3>${currentQ.q}</h3>
            <div class="input-check" style="display: flex; gap: 20px; align-items: center;">
                <label for="${inputId}">Jawaban:</label>
                <input type="number" id="${inputId}" class="esai-input" placeholder="Masukkan angka Rupiah (tanpa titik)" style="flex-grow: 1; padding: 7px;">
                <button id="esai-check-btn" class="btn-primary" onclick="checkEsaiAnswer('${currentQ.id}')">Cek Jawaban</button>
            </div>
            <div id="esai-question-feedback" class="feedback-box"></div> 
            `;

        // Reset Next Button
        document.getElementById('esai-next-btn').textContent = (state.currentIndex === questions.length - 1) ? 'Selesai Latihan 🎉' : 'Lanjut Soal →';
        document.getElementById('esai-next-btn').disabled = true;
    }
}

function nextSoal(type) {
    const state = type === 'pg' ? pgState : esaiState;

    if (state.currentIndex < state.shuffledQuestions.length - 1) {
        state.currentIndex++;
        loadQuestion(type);
    } else {
        showResult(type);
    }
}

function showResult(type) {
    const state = type === 'pg' ? pgState : esaiState;
    document.getElementById(`${type}-quiz-area`).style.display = 'none';
    const resultScreen = document.getElementById(`${type}-result-screen`);
    resultScreen.style.display = 'block';

    const resultHTML = getApresiasiMessage(state.score, state.shuffledQuestions.length);

    document.getElementById(`${type}-score`).innerHTML = resultHTML;

    // **PERBAIKAN:** Menambahkan kembali tombol untuk lanjut ke Esai jika selesai PG
    if (type === 'pg') {
        document.getElementById('pg-score').innerHTML += `
            <hr>
        `;
    }
}

// --- 5. FUNGSI CEK JAWABAN ---

function checkPGAnswer(pilihan) {
    if (pgState.answered) return;

    const currentQ = pgState.shuffledQuestions[pgState.currentIndex];
    const feedbackEl = document.getElementById('pg-feedback-box');
    const optionsGrid = document.querySelector('#pg-question-content .options-grid');

    pgState.answered = true;

    optionsGrid.querySelectorAll('.pg-btn').forEach(btn => {
        btn.disabled = true;
        const letter = btn.textContent.charAt(0);

        if (letter === currentQ.answer) {
            btn.classList.add('correct');
        }
        if (letter === pilihan && pilihan !== currentQ.answer) {
            btn.classList.add('incorrect');
        }
    });

    if (pilihan === currentQ.answer) {
        feedbackEl.innerHTML = `<span style="color:green; font-weight: bold;">✅ Tepat!</span>`;
        feedbackEl.style.backgroundColor = '#E8F5E9';
        pgState.score++;
    } else {
        feedbackEl.innerHTML = `<span style="color:red; font-weight: bold;">❌ Salah. Jawaban yang benar adalah **${currentQ.answer}**.</span>`;
        feedbackEl.style.backgroundColor = '#FFEBEE';
    }
    document.getElementById('pg-next-btn').disabled = false;
}

function checkEsaiAnswer(questionId) {
    const currentQ = esaiState.shuffledQuestions.find(q => q.id === questionId);
    const inputId = `esaiInput-${questionId}`;
    const inputEl = document.getElementById(inputId);
    // Menggunakan ID yang di-inject di dalam contentEl
    const feedbackEl = document.getElementById('esai-question-feedback');
    const checkBtn = document.getElementById('esai-check-btn');

    if (!inputEl || !inputEl.value.trim()) {
        if (feedbackEl) {
             feedbackEl.innerHTML = `<span style="color:red; font-weight: bold;">❌ Masukkan jawaban dulu!</span>`;
             feedbackEl.style.backgroundColor = '#FFEEF5';
        }
        return;
    }

    const userAnswer = parseFloat(inputEl.value);

    // Kunci elemen setelah dicek
    checkBtn.disabled = true;
    inputEl.disabled = true;
    document.getElementById('esai-next-btn').disabled = false;

    // Cek Jawaban
    if (userAnswer === currentQ.answer) {
        feedbackEl.innerHTML = `
            <span style="color:green; font-weight: bold; font-size: 1.1em;">✅ Betul! Jawaban kamu tepat.</span>
        `;
        feedbackEl.style.backgroundColor = '#E8F5E9';
        esaiState.score++;
    } else {
        // Hanya menampilkan salah (sesuai permintaan)
        feedbackEl.innerHTML = `
            <span style="color:red; font-weight: bold; font-size: 1.1em;">❌ Salah. Jawabanmu belum tepat.</span>
        `;
        feedbackEl.style.backgroundColor = '#FFEBEE';
    }
}

// --- INISIALISASI ---
document.addEventListener('DOMContentLoaded', () => {
    // Tidak ada init karena startQuiz dipanggil dari tombol HTML
});