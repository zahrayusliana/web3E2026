// Indikator bahwa file JS berhasil dimuat 
console.log("javaScript Poliban DigiCraft Studio Siap digunakan.");


/* A. LOGIKA UNTUK HALAMAN PRODUK (produk.html) */

// 1. Fungsi Konfirmasi Pemesanan Paket Layanan 
function pesanpaket(namapaket, harga) {
    let Konfirmasi = confirm(
        "Anda memilih paket: " + namapaket + " (" + harga + ")\n" +
        "Apakah Anda ingin Melanjutkan ke halaman formulir kontak?"
    );

    if (Konfirmasi) {
        // Redirect ke  halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

// 2. Fungsi Simulasi Hitung Estimasi Biaya
function hitungEstimasi() {
    let paketselect = document.getElementById("pilihan-paket");
    let addonselect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // Validasi pemilihan paket dasar 
    if (!paketselect.value) {
        alert("Peringatan: Silahkan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }

    let hargadasar = parseInt(paketselect.value);
    let biayaTambahan = parseInt(addonselect.value);
    let total = hargadasar + biayaTambahan;

    // Tampilkan hasil ke DOM dengan format Rupiah
    hasilText.innerText = "Rp " + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080"; // Aksen warna Teal Poliban
}

/* B. LOGIKA UNTUK HALAMAN KONTAK (kontak.html) - DYNAMIC FROM INPUT */

// Hitungan indeks untuk penomoran field dinamis
let jumlahLink = 1;

// fungsi menambah inputan link Referensi Baru 
function tambahinputLink() {
    jumlahLink++;

    // 1. Ambil elemen wadah penampung 
    let container = document.getElementById("wadah-referensi");

    // 2. Buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // 3. Masukkan template HTML untuk inputan baru beserta tombol hapus 
    divBaru.innerHTML = `
        <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan${jumlahLink}.com" class="input-dynamic">
        <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("Input Link Referensi ke-" + jumlahLink + " berhasil ditambahkan.");
}

// Fungsi menghapus baris inputan Tertentu
function hapusInputLink(rowid) {
    let barisTarget = document.getElementById(rowid);
    if (barisTarget) {
        barisTarget.remove();
        console.log("elemen " + rowid + " berhasil dihapus.");
    }
}