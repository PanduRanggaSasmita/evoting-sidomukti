// 1. simulasi login pemilih (index.html)
const formLoginPemilih = document.getElementById("formLoginPemilih");

if (formLoginPemilih) {
  formLoginPemilih.addEventListener("submit", function (e) {
    e.preventDefault();

    const nik = document.getElementById("inputNik").value.trim();
    const kodeDpt = document.getElementById("inputKodeDpt").value.trim();
    const alertLogin = document.getElementById("alertLogin");

    // cek input kosong atau NIK bukan 16 angka
    if (nik.length !== 16 || isNaN(nik) || kodeDpt === "") {
      alertLogin.textContent = "NIK harus 16 digit angka dan Kode DPT wajib diisi.";
      alertLogin.classList.remove("d-none");
      return;
    }

    // contoh simulasi warga yang sudah memilih
    if (nik === "3301010101010002") {
      alertLogin.innerHTML = 'Hak suara Anda sudah digunakan. <a href="quick-count.html" class="alert-link">Lihat hasil sementara</a>.';
      alertLogin.classList.remove("d-none");
      return;
    }

    // jika lolos, masuk ke bilik suara
    window.location.href = "bilik-suara.html";
  });
}

// 2. modal konfirmasi di bilik suara (bilik-suara.html)
function bukaKonfirmasi(nomor, nama, foto) {
  document.getElementById("modalFotoCalon").src = foto;
  document.getElementById("modalNomorCalon").textContent = "Calon " + nomor;
  document.getElementById("modalNamaCalon").textContent = nama;
  document.getElementById("modalDeskripsi").textContent =
    "Anda memilih Calon " + nomor + " - " + nama + ". Setelah dikunci, pilihan tidak dapat diubah.";

  const modal = new bootstrap.Modal(document.getElementById("modalKonfirmasi"));
  modal.show();
}

// 3. simulasi login panitia (login-admin.html)
const formLoginAdmin = document.getElementById("formLoginAdmin");

if (formLoginAdmin) {
  formLoginAdmin.addEventListener("submit", function (e) {
    e.preventDefault();

    const idPanitia = document.getElementById("idPanitia").value.trim();
    const passPanitia = document.getElementById("passPanitia").value.trim();
    const alertAdmin = document.getElementById("alertAdmin");

    if (idPanitia === "" || passPanitia === "") {
      alertAdmin.textContent = "ID Panitia dan Kata Sandi wajib diisi.";
      alertAdmin.classList.remove("d-none");
      return;
    }

    window.location.href = "admin-dpt.html";
  });
}

// 4. notifikasi simpan pura-pura di halaman admin
function notifSimpan(pesan) {
  alert(pesan);
}

// 5. pratinjau foto calon saat pilih file gambar (admin-calon.html)
function gantiPreviewFoto(input, idGambar) {
  if (input.files && input.files[0]) {
    document.getElementById(idGambar).src = URL.createObjectURL(input.files[0]);
  }
}