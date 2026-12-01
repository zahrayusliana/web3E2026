// indikator bahwa file JS berhasil dimuat
console.log("javaScript Poliban Digicraft Studio Siap Digunakan.");


/* A. LOGIKA UNTUK HALAMAN PRODUK (produk.html) */

// 1. Fungsi Konfirmasi Pemesanan Paket Layanan
function pesanpaket(namaPaket, harga) {
    let Konfirmasi = confirm(
        "Anda Memilih Paket: " + namaPaket + " (" + harga +")n/" +
        "Apakah Anda Ingin Melanjutkan Ke Halaman Formulir Kontak?"
    );

    if (Konfirmasi) {
        // Redirect Ke halaman kontak jika pengguna menyetujui 
        window.location.href = "kontak.html";
    }
}

// 2. Fungsi Simulasi Hitung Estimasi Biaya 
function hitungEstimasi () {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");
    
    // Validasi Pemilihan Paket Dasar 
    if (!paketSelect.value) {
        alert("peringatan: silakan pilih salah satu paket layanan terlebih ")
        return;
    } 

    let hargadasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargadasar + biayaTambahan;

    // Tampilkan hasil  ke DOM dengan format Rupiah 
    hasilText.innerText = "Rp" + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080"; // Aksen warna Teal Poliban 
}

/* B. LOGIKA UNTUK HALAMAN KONTAK (kontal.html) = DYNAMIC FROM INPUT */

// Hitungan Index untuk penomoran field dinamis
let jumlahLink = 1;

// Fungsi Menambah inputan Link Referensi Baru
function tambahinputLink () {
    jumlahLink++;

    // 1. Ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. Buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // 3. Masukkan template HTML untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
        <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahLink}.com" class="input-dynamic">
        <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">Hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("Input link referensi ke-" + jumlahLink + " berhasil ditambahkan.");
}

// Fungsi Menghapus Baris Input Tertentu
function hapusInputLink(rowId) {
    let barisTarget = document.getElementById(rowId);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Elemen " + rowId + " berhasil dihapus.");
    }
}