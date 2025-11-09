// --- 1. DATA GAME ---
const ITEMS = [
    { name: "Jaket Premium", price: 300000 },
    { name: "Sepatu Sport", price: 450000 },
    { name: "Headset Gaming", price: 250000 },
    { name: "Tas Ransel", price: 180000 },
    { name: "Buku Novel", price: 80000 },
    { name: "Jam Tangan", price: 150000 },
    { name: "Kemeja", price: 120000 },
    { name: "Seragam Sekolah", price: 100000 },
    { name: "Bola Basket", price: 70000 },
    { name: "Kerudung", price: 50000 },
    { name: "Topi", price: 20000 },
    { name: "Sendal", price: 30000 },
    { name: "Kulkas", price: 700000 },
    { name: "lemari Baju", price: 200000 }
];

// Persentase yang dihasilkan Kotak (D8)
const DISCOUNTS = [5, 10, 20, 25, 30, 40, 50, 60];

// --- 2. VARIABEL STATE GLOBAL ---
let playerName = '';
let totalScore = 0;
let playerLives = 3; 
let currentRound = 0;
let zonkRisk = 0.0; 
const ZONK_RISK_INCREMENT = 0.10;
const OWNER_RESET_CODE = "INOVASI2025"; // <-- KODE RAHASIA ANDA! UBAH INI JIKA PERLU

// --- 3. FUNGSI UTILITAS ---
function formatRupiah(number) {
    if (typeof number !== 'number' || isNaN(number) || number < 0) {
        number = 0;
    }
    return 'Rp' + Math.floor(number).toLocaleString('id-ID');
}

function livesToHearts(lives) {
    return '❤️'.repeat(lives) + '💔'.repeat(3 - lives);
}

function getRandomItem() {
    return ITEMS[Math.floor(Math.random() * ITEMS.length)];
}

function rollDiscountDice() {
    return DISCOUNTS[Math.floor(Math.random() * DISCOUNTS.length)];
}

function updateScoreboard(score, risk, lives) {
    document.getElementById('lives-display').textContent = livesToHearts(lives);
    document.getElementById('current-score').textContent = formatRupiah(score);
    document.getElementById('risk-level').textContent = (risk * 100).toFixed(0) + '%';
}

// --- 4. LOGIKA UTAMA GAME ---

function startGame() {
    const nameInput = document.getElementById('player-name-input');
    playerName = nameInput.value.trim();
    
    if (playerName === '') return;

    totalScore = 0;
    currentRound = 0;
    zonkRisk = 0.0;
    playerLives = 3; 
    
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'none';
    document.getElementById('main-game-area').style.display = 'block';
    
    document.getElementById('current-player-name').textContent = playerName;
    document.getElementById('game-message').textContent = "Pilih kotak mana pun untuk memulai ronde 1!";
    
    updateScoreboard(totalScore, zonkRisk, playerLives);
    resetRoundDisplay();
    enableBoxSelection();
}

function resetRoundDisplay() {
    document.getElementById('round-result').style.display = 'none';
    
    // Memastikan decision-area diisi ulang dengan tombol yang memiliki class CSS yang benar
    const decisionArea = document.getElementById('decision-area');
    decisionArea.innerHTML = `
        <button class="btn-lanjut" onclick="lanjutRound()">Lanjut Buka Kotak (Ambil Risiko)</button>
        <button class="btn-selesai" onclick="endGame('Ambil Hadiah')">Ambil Hadiah & Selesai</button>
    `;
    decisionArea.style.display = 'none';
}

function enableBoxSelection(enable = true) {
    const boxButtons = document.querySelectorAll('.box-btn');
    boxButtons.forEach(btn => {
        btn.disabled = !enable;
        btn.classList.toggle('disabled', !enable);
    });
}

function openBox() {
    resetRoundDisplay();
    
    if (checkZonk()) {
        return; 
    }
    
    currentRound++;
    enableBoxSelection(false);
    document.getElementById('game-message').textContent = `Ronde ${currentRound} - HITUNG DISKON RUPIAHNYA!`;

    const item = getRandomItem();
    const discountPercent = rollDiscountDice();
    const correctDiscountValue = item.price * (discountPercent / 100);

    // Tampilkan Input Jawaban
    document.getElementById('round-result').innerHTML = `
        <h4>🎉 Hasil Kotak Terbuka!</h4>
        <p>Barang: <strong id="item-name">${item.name}</strong> (Harga Awal: <strong id="item-price">${formatRupiah(item.price)}</strong>)</p>
        <p>Kotak Diskon: <strong id="item-discount-percent">${discountPercent}%</strong></p>
        <hr>
        
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px;">
            <p style="margin-bottom: 5px;">Berapa nilai diskon (Rupiah) yang kamu dapatkan?</p>
            <div style="display: flex; gap: 10px; align-items: center;">
                <label>Rp:</label>
                <input type="number" id="user-discount-input" placeholder="Masukkan angka Rupiah" style="padding: 8px; width: 150px;">
                <button class="btn-primary" onclick="checkDiscountAnswer()" id="check-answer-btn">Cek Jawaban</button>
            </div>
        </div>
        <div id="answer-feedback" style="margin-top: 10px; font-weight: bold;"></div>
    `;

    document.getElementById('round-result').dataset.correctValue = correctDiscountValue;
    document.getElementById('round-result').dataset.discountValue = 0; 
    document.getElementById('round-result').style.display = 'block';
}

function checkDiscountAnswer() {
    const inputEl = document.getElementById('user-discount-input');
    const feedbackEl = document.getElementById('answer-feedback');
    const correctValue = parseFloat(document.getElementById('round-result').dataset.correctValue);
    const userAnswer = parseFloat(inputEl.value);
    
    if (isNaN(userAnswer) || !inputEl.value.trim()) {
        feedbackEl.textContent = "Masukkan angka yang valid!";
        feedbackEl.style.color = 'red';
        return;
    }
    
    inputEl.disabled = true;
    document.getElementById('check-answer-btn').disabled = true;

    if (userAnswer === correctValue) {
        feedbackEl.innerHTML = `✅ Jawaban Tepat! Diskon senilai ${formatRupiah(correctValue)} berhasil kamu amankan.`;
        feedbackEl.style.color = 'green';
        document.getElementById('round-result').dataset.discountValue = correctValue;
    } else {
        playerLives--;
        updateScoreboard(totalScore, zonkRisk, playerLives);
        
        feedbackEl.innerHTML = `❌ Jawaban Salah. Diskon ronde ini (${formatRupiah(correctValue)}) HANGUS! Nyawa berkurang! Sisa Nyawa: ${playerLives} ${livesToHearts(playerLives)}`;
        feedbackEl.style.color = 'red';
        document.getElementById('round-result').dataset.discountValue = 0; 
        
        if (playerLives <= 0) {
            endGame('Nyawa Habis');
            return;
        }
    }
    
    document.getElementById('decision-area').style.display = 'flex';
    document.getElementById('game-message').textContent = "Jawaban sudah dikoreksi. Amankan skor atau lanjut ambil risiko?";
}

function checkZonk() {
    const rand = Math.random(); 
    
    if (rand < zonkRisk) {
        endGame('ZONK');
        return true;
    }
    return false;
}

function lanjutRound() {
    const lastDiscountValue = parseFloat(document.getElementById('round-result').dataset.discountValue || 0);
    totalScore += lastDiscountValue;
    
    zonkRisk += ZONK_RISK_INCREMENT;
    
    updateScoreboard(totalScore, zonkRisk, playerLives);
    
    document.getElementById('game-message').textContent = "Diskon diamankan! Pilih kotak lagi untuk melanjutkan petualangan!";

    resetRoundDisplay();
    enableBoxSelection(true);
}

function endGame(reason) {
    let finalScoreBeforeSave = totalScore;
    
    if (reason === 'Ambil Hadiah' && document.getElementById('round-result').dataset.discountValue) {
        const lastDiscountValue = parseFloat(document.getElementById('round-result').dataset.discountValue || 0);
        finalScoreBeforeSave += lastDiscountValue;
    }
    
    let finalMessage = '';
    if (reason === 'ZONK') {
        const zonkLoss = finalScoreBeforeSave * 0.5;
        finalScoreBeforeSave -= zonkLoss;
        finalMessage = `<p style="color: red; font-size: 1.2em; font-weight: bold;">🚨 KOTAK ZONK KELUAR! 🚨</p>
                        <p>Kamu kehilangan 50% skor kamu (senilai ${formatRupiah(zonkLoss)})!</p>`;
    } else if (reason === 'Nyawa Habis') {
        finalMessage = `<p style="color: red; font-size: 1.2em; font-weight: bold;">💔 NYAWA HABIS! 💔</p>
                        <p>Kamu gagal menghitung 3 kali. Permainan berakhir.</p>`;
    } else {
        finalMessage = `<p style="color: green; font-size: 1.2em; font-weight: bold;">✅ HADIAH DIAMANKAN! ✅</p>
                        <p>Kamu berhasil mengamankan hadiah kamu sebelum ZONK muncul.</p>`;
    }
    
    totalScore = Math.max(0, finalScoreBeforeSave);
    
    saveScore(playerName, totalScore);
    displayLeaderboard(); 

    document.getElementById('final-score-display').innerHTML = `
        ${finalMessage}
        <h2 style="color: blue;">SKOR AKHIR: ${formatRupiah(totalScore)}</h2>
    `;
    
    document.getElementById('main-game-area').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
}

// --- 5. LOGIKA PAPAN PERINGKAT (LOCAL STORAGE) & RESET KHUSUS ---

const LEADERBOARD_KEY = 'mysteryBoxLeaderboard';

function saveScore(name, score) {
    let scores = getLeaderboardScores();
    
    if (score > 0) {
        scores.push({ name: name, score: score, date: new Date().toLocaleString('id-ID') });
    }
    
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 50);

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores));
}

function getLeaderboardScores() {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    return data ? JSON.parse(data) : [];
}

function displayLeaderboard() {
    const scores = getLeaderboardScores();
    const listEl = document.getElementById('leaderboard-list'); 

    if (!listEl) return;

    listEl.innerHTML = '';
    
    const maxEntries = 10;

    if (scores.length === 0) {
        listEl.innerHTML = '<p style="text-align: center; color: #777; margin-top: 10px;">Belum ada skor yang tercatat.</p>';
        return;
    }

    const topScore = scores[0].score;
    const topPlayer = scores[0].name;

    let leaderboardHTML = scores.slice(0, maxEntries).map((entry, index) => {
        const rank = index + 1;
        let rankStyle = '';
        if (rank === 1) rankStyle = 'style="font-weight: bold; color: #FFD700;"';
        else if (rank === 2) rankStyle = 'style="font-weight: bold; color: #C0C0C0;"';
        else if (rank === 3) rankStyle = 'style="font-weight: bold; color: #CD7F32;"';

        return `
            <div class="leaderboard-item">
                <span ${rankStyle}>${rank}. ${entry.name}</span>
                <span>${formatRupiah(entry.score)}</span>
            </div>
        `;
    }).join('');

    listEl.innerHTML = `
        <h4 style="margin: 5px 0 10px 0;">
            <span style="color: #FFD700; font-size: 1.2em;">🥇</span> SKOR TERTINGGI: ${formatRupiah(topScore)} (${topPlayer})
        </h4>
        <div style="max-width: 450px; margin: 0 auto; text-align: left;">
            <p style="font-weight: bold; text-align: center; margin-bottom: 5px;">10 Peringkat Teratas:</p>
            ${leaderboardHTML}
        </div>
    `;
}

/**
 * Meminta kode rahasia dari pemilik sebelum mereset papan peringkat.
 */
function promptResetLeaderboard() {
    const userCode = prompt("Masukkan KODE RAHASIA Pemilik untuk mereset Papan Peringkat:");
    
    if (userCode === OWNER_RESET_CODE) {
        const confirmReset = confirm("Kode BENAR. Apakah Anda yakin ingin menghapus SEMUA data Papan Peringkat?");
        if (confirmReset) {
            localStorage.removeItem(LEADERBOARD_KEY);
            displayLeaderboard();
            alert("✅ Papan Peringkat berhasil direset dan dikosongkan!");
        }
    } else if (userCode !== null && userCode !== "") {
        alert("❌ Kode RAHASIA SALAH. Operasi reset dibatalkan.");
    }
    // Jika user menekan Cancel (null), tidak ada peringatan ditampilkan
}

// --- 6. INISIALISASI ---

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('player-name-input');
    const startButton = document.getElementById('start-game-btn');
    
    nameInput.addEventListener('input', () => {
        startButton.disabled = nameInput.value.trim() === '';
    });
    
    displayLeaderboard();
});