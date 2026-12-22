// Ganti dengan nomor WhatsApp admin travel.
// Gunakan kode negara 62 tanpa tanda +.
const WHATSAPP_ADMIN = "6282140490944";

const form = document.getElementById("bookingForm");
const tanggalInput = document.getElementById("tanggal");
const nohpPengirimInput = document.getElementById("nohpPengirim");
const nohpPenerimaInput = document.getElementById("nohpPenerima");
const formMessage = document.getElementById("formMessage");

// TANGGAL MINIMAL HARI INI
const today = new Date();
const tahun = today.getFullYear();
const bulan = String(today.getMonth() + 1).padStart(2, "0");
const hari = String(today.getDate()).padStart(2, "0");
tanggalInput.min = `${tahun}-${bulan}-${hari}`;

// VALIDASI INPUT NOMOR HP (Hanya angka dan +)
function filterNomorHP(inputEl) {
    inputEl.addEventListener("input", function() {
        this.value = this.value.replace(/[^\d+]/g, "");
        this.setCustomValidity("");
    });
}
filterNomorHP(nohpPengirimInput);
filterNomorHP(nohpPenerimaInput);

// FORMAT TANGGAL
function formatTanggal(tanggal) {
    const [tahun, bulan, hari] = tanggal.split("-");

    const namaBulan = [
        "Januari", "Februari", "Maret",
        "April", "Mei", "Juni",
        "Juli", "Agustus", "September",
        "Oktober", "November", "Desember"
    ];

    return `${hari} ${namaBulan[Number(bulan) - 1]} ${tahun}`;
}

// KIRIM PEMESANAN
form.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent = "";

    const tanggal = tanggalInput.value;
    const jadwal = document.getElementById("jadwal").value;

    const namaPengirim = document.getElementById("namaPengirim").value.trim();
    const nohpPengirim = nohpPengirimInput.value.trim();
    const alamatPengirim = document.getElementById("alamatPengirim").value.trim();

    const namaPenerima = document.getElementById("namaPenerima").value.trim();
    const nohpPenerima = nohpPenerimaInput.value.trim();
    const alamatPenerima = document.getElementById("alamatPenerima").value.trim();

    const ukuranPaket = document.getElementById("ukuranPaket").value.trim();
    const isiPaket = document.getElementById("isiPaket").value.trim();

    // Periksa nomor HP pengirim & penerima
    const polaHP = /^(08\d{8,11}|\+?628\d{8,11})$/;

    if (!polaHP.test(nohpPengirim)) {
        nohpPengirimInput.setCustomValidity("Masukkan nomor HP pengirim yang valid.");
        nohpPengirimInput.reportValidity();
        return;
    }

    if (!polaHP.test(nohpPenerima)) {
        nohpPenerimaInput.setCustomValidity("Masukkan nomor HP penerima yang valid.");
        nohpPenerimaInput.reportValidity();
        return;
    }

    if (!namaPengirim || !alamatPengirim || !namaPenerima || !alamatPenerima || !ukuranPaket || !isiPaket) {
        formMessage.textContent = "Semua kolom tidak boleh kosong.";
        return;
    }

    // Periksa nomor admin
    if (!/^62\d{8,13}$/.test(WHATSAPP_ADMIN)) {
        formMessage.textContent = "Nomor WhatsApp admin belum diatur.";
        return;
    }

    // FORMAT PESAN WHATSAPP
    const pesan =
        `Tanggal : ${formatTanggal(tanggal)}
Rute & Waktu : ${jadwal}

Nama Pengirim : ${namaPengirim}
No HP Pengirim : ${nohpPengirim}
Alamat Pengirim : ${alamatPengirim}

Nama Penerima : ${namaPenerima}
No HP Penerima : ${nohpPenerima}
Alamat Penerima : ${alamatPenerima}

Ukuran Paket (P x L x T) : ${ukuranPaket}
Isi Paket : ${isiPaket}`;

    const url =
        `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;

    // Buka WhatsApp
    window.location.href = url;
});