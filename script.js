// Menunggu hingga seluruh konten DOM dimuat sebelum menjalankan kode
document.addEventListener('DOMContentLoaded', function() {
    // Mengambil elemen input untuk angka pertama dan kedua
    const angkaPertamaInput = document.getElementById('angkaPertama');
    const angkaKeduaInput = document.getElementById('angkaKedua');
    
    // Mengambil elemen untuk menampilkan hasil dan container hasil
    const hasilDisplay = document.getElementById('hasil');
    const resultContainer = document.querySelector('.result-container');
    
    // Mengambil semua tombol operasi
    const addBtn = document.getElementById('addBtn');
    const subtractBtn = document.getElementById('subtractBtn');
    const multiplyBtn = document.getElementById('multiplyBtn');
    const divideBtn = document.getElementById('divideBtn');
    
    // Fungsi untuk menampilkan pesan error
    function showError(message) {
        // Menampilkan pesan error di elemen hasil
        hasilDisplay.textContent = message;
        // Menambahkan class 'error' untuk styling error
        resultContainer.classList.add('error');
        
        // Menghilangkan error setelah 3 detik
        setTimeout(() => {
            resultContainer.classList.remove('error');
            hasilDisplay.textContent = '0'; // Reset ke nilai default
        }, 3000);
    }
    
    // Fungsi utama untuk melakukan perhitungan
    function calculate(operation) {
        // Mengambil nilai dari input dan mengkonversi ke float
        const angkaPertama = parseFloat(angkaPertamaInput.value);
        const angkaKedua = parseFloat(angkaKeduaInput.value);
        
        // Validasi input: jika bukan angka, tampilkan error
        if (isNaN(angkaPertama) || isNaN(angkaKedua)) {
            showError('Masukkan kedua angka dengan benar!');
            return; // Hentikan eksekusi
        }
        
        let result; // Variabel untuk menyimpan hasil perhitungan
        
        // Melakukan operasi matematika berdasarkan parameter
        switch(operation) {
            case 'add':
                result = angkaPertama + angkaKedua; // Penjumlahan
                break;
            case 'subtract':
                result = angkaPertama - angkaKedua; // Pengurangan
                break;
            case 'multiply':
                result = angkaPertama * angkaKedua; // Perkalian
                break;
            case 'divide':
                // Validasi pembagian dengan nol
                if (angkaKedua === 0) {
                    showError('Tidak bisa membagi dengan nol!');
                    return; // Hentikan eksekusi
                }
                result = angkaPertama / angkaKedua; // Pembagian
                break;
        }
        
        // Menampilkan hasil: bilangan bulat tanpa desimal, bilangan desimal dengan 2 angka di belakang koma
        if (Number.isInteger(result)) {
            hasilDisplay.textContent = result;
        } else {
            hasilDisplay.textContent = result.toFixed(2);
        }
    }
    
    // Event listener untuk tombol operasi
    addBtn.addEventListener('click', () => calculate('add'));    // Penjumlahan
    subtractBtn.addEventListener('click', () => calculate('subtract')); // Pengurangan
    multiplyBtn.addEventListener('click', () => calculate('multiply')); // Perkalian
    divideBtn.addEventListener('click', () => calculate('divide'));     // Pembagian
    
    // Event listener untuk tombol Enter pada input angka kedua
    angkaKeduaInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculate('add'); // Default operasi penjumlahan saat Enter ditekan
        }
    });
    
    // Event listener untuk menghapus error saat input berubah
    angkaPertamaInput.addEventListener('input', function() {
        if (resultContainer.classList.contains('error')) {
            resultContainer.classList.remove('error');
            hasilDisplay.textContent = '0'; // Reset ke nilai default
        }
    });
    
    angkaKeduaInput.addEventListener('input', function() {
        if (resultContainer.classList.contains('error')) {
            resultContainer.classList.remove('error');
            hasilDisplay.textContent = '0'; // Reset ke nilai default
        }
    });
});