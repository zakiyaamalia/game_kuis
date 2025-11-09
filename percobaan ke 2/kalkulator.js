document.getElementById('hitungButton').addEventListener('click', hitungDiskon);

// Fungsi untuk memformat angka menjadi format Rupiah yang mudah dibaca
function formatRupiah(angka) {
    // Pastikan angka adalah string dan sudah dibulatkan jika perlu
    const numberString = angka.toString();
    
    // Gunakan regex untuk menambahkan titik sebagai pemisah ribuan
    return 'Rp ' + numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function hitungDiskon() {
    // 1. Ambil nilai dari input dan konversi ke float/angka
    const hargaAwalInput = document.getElementById('hargaAwal').value;
    const persenDiskonInput = document.getElementById('persenDiskon').value;
    
    const hargaAwal = parseFloat(hargaAwalInput);
    const persenDiskon = parseFloat(persenDiskonInput);

    // 2. Validasi Input (Pastikan input adalah angka valid)
    if (isNaN(hargaAwal) || isNaN(persenDiskon) || hargaAwal < 0 || persenDiskon < 0 || persenDiskon > 100) {
        alert("Mohon masukkan Harga Awal (Rp) dan Persen Diskon (0-100%) yang valid.");
        document.getElementById('hasilHitungan').style.display = 'none';
        return;
    }

    // 3. Hitung Diskon
    const nilaiDiskon = hargaAwal * (persenDiskon / 100);
    const hargaAkhir = hargaAwal - nilaiDiskon;

    // 4. Tampilkan Hasil (Pembulatan ke nol desimal untuk Rupiah)
    document.getElementById('nilaiPotongan').textContent = formatRupiah(Math.round(nilaiDiskon));
    document.getElementById('hargaAkhir').textContent = formatRupiah(Math.round(hargaAkhir));
    
    // Tampilkan box hasil
    document.getElementById('hasilHitungan').style.display = 'block';
}

// Tambahkan event listener saat DOM (HTML) sudah siap
document.addEventListener('DOMContentLoaded', () => {
    // Pastikan tombol di halaman kalkulator memiliki ID 'hitungButton'
    const hitungBtn = document.getElementById('hitungButton');
    if (hitungBtn) {
        hitungBtn.addEventListener('click', hitungDiskon);
    }
});