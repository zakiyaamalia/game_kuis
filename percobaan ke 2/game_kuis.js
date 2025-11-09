// --- 1. DATA GAME ---
const ITEMS = [
    { name: "Jaket Premium", price: 300000 },
    { name: "Sepatu Sport", price: 450000 },
    { name: "Headset Gaming", price: 250000 },
    { name: "Tas Ransel", price: 180000 },
    { name: "Buku Novel", price: 80000 },
    { name: "Jam Tangan", price: 150000 }
];

// Persentase yang dihasilkan Dadu (D6)
const DISCOUNTS = [10, 20, 30, 40, 50, 60];

// --- 2. VARIABEL STATE GLOBAL ---
let totalScore = 0; // Akumulasi Nilai Diskon Rupiah yang diamankan
let currentRound = 0;
let zonkRisk = 0.0; // Risiko Zonk (misalnya, dimulai dari 0%)
const ZONK_RISK_INCREMENT = 0.10; // Penambahan risiko 10% setiap Lanjut

// --- 3. FUNGSI UTILITAS ---
function formatRupiah(number) {
    return 'Rp' + number.toLocaleString('id-ID');
}

function getRandomItem() {
    return ITEMS[Math.floor(Math.random() * ITEMS.length)];
}

function rollDiscountDice() {
    return DISCOUNTS[Math.floor(Math.random() * DISCOUNTS.length)];
}

function updateScoreboard(score, risk) {
    document.getElementById('current-score').textContent = formatRupiah(score);
    document.getElementById('risk-level').textContent = (risk * 100).toFixed(0) + '%';
}

// --- 4. LOGIKA UTAMA GAME ---

function startGame() {
    totalScore = 0;
    currentRound = 0;
    zonkRisk = 0.0;
    
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'none';
    document.getElementById('main-game-area').style.display = 'block';
    document.getElementById('game-message').textContent = "Pilih kotak mana pun untuk memulai ronde 1!";
    
    updateScoreboard(totalScore, zonkRisk);
    resetRoundDisplay();
    enableBoxSelection();
}

function resetRoundDisplay() {
    document.getElementById('round-result').style.display = 'none';
    document.getElementById('decision-area').style.display = 'none';
    
    // Reset data di display
    document.getElementById('item-name').textContent = '';
    document.getElementById('item-price').textContent = '';
    document.getElementById('item-discount-percent').textContent = '';
    document.getElementById('item-discount-value').textContent = '';
}

function enableBoxSelection(enable = true) {
    const boxButtons = document.querySelectorAll('.box-btn');
    boxButtons.forEach(btn => {
        btn.disabled = !enable;
        btn.classList.toggle('disabled', !enable);
    });
}

function openBox() {
    if (checkZonk()) {
        return; // Game Over karena Zonk
    }
    
    currentRound++;
    enableBoxSelection(false);
    document.getElementById('game-message').textContent = `Ronde ${currentRound} - Menunggu keputusan...`;

    const item = getRandomItem();
    const discountPercent = rollDiscountDice();
    const discountValue = item.price * (discountPercent / 100);

    // Tampilkan hasil di layar
    document.getElementById('item-name').textContent = item.name;
    document.getElementById('item-price').textContent = formatRupiah(item.price);
    document.getElementById('item-discount-percent').textContent = discountPercent + '%';
    document.getElementById('item-discount-value').textContent = formatRupiah(discountValue);
    
    document.getElementById('round-result').style.display = 'block';
    document.getElementById('decision-area').style.display = 'flex';
    
    // Simpan nilai diskon ronde ini untuk diproses di langkah berikutnya
    document.getElementById('item-discount-value').dataset.value = discountValue;
}

function checkZonk() {
    const rand = Math.random(); // Angka acak antara 0.00 hingga 0.99
    
    if (rand < zonkRisk) {
        // ZONK KELUAR!
        const zonkLoss = totalScore * 0.5;
        totalScore -= zonkLoss;
        updateScoreboard(totalScore, zonkRisk);

        document.getElementById('final-score-display').innerHTML = `
            <p style="color: red; font-size: 1.2em; font-weight: bold;">🚨 KOTAK ZONK KELUAR! 🚨</p>
            <p>Kamu kehilangan 50% skor kamu (senilai ${formatRupiah(zonkLoss)})!</p>
            <h2 style="color: blue;">SKOR AKHIR: ${formatRupiah(totalScore)}</h2>
        `;
        document.getElementById('main-game-area').style.display = 'none';
        document.getElementById('end-screen').style.display = 'block';
        return true;
    }
    return false;
}


function lanjutRound() {
    // 1. Amankan skor ronde sebelumnya
    const lastDiscountValue = parseFloat(document.getElementById('item-discount-value').dataset.value || 0);
    totalScore += lastDiscountValue;
    
    // 2. Tingkatkan risiko ZONK
    zonkRisk += ZONK_RISK_INCREMENT;
    
    // 3. Update tampilan skor
    updateScoreboard(totalScore, zonkRisk);
    
    document.getElementById('game-message').textContent = "Diskon diamankan! Pilih kotak lagi untuk melanjutkan petualangan!";

    // 4. Mulai ronde baru
    resetRoundDisplay();
    enableBoxSelection(true);
}

function endGame() {
    // 1. Amankan skor ronde terakhir
    const lastDiscountValue = parseFloat(document.getElementById('item-discount-value').dataset.value || 0);
    totalScore += lastDiscountValue;
    
    // 2. Tampilkan skor akhir
    updateScoreboard(totalScore, zonkRisk);

    document.getElementById('final-score-display').innerHTML = `
        <p style="color: green; font-size: 1.2em; font-weight: bold;">✅ HADIAH DIAMANKAN! ✅</p>
        <p>Kamu berhasil mengamankan hadiah kamu sebelum ZONK muncul.</p>
        <h2 style="color: blue;">SKOR AKHIR: ${formatRupiah(totalScore)}</h2>
    `;
    
    document.getElementById('main-game-area').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
}

// --- INISIALISASI ---
document.addEventListener('DOMContentLoaded', () => {
    // Kosongkan, karena startGame dipanggil via tombol di HTML
});