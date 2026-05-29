// 1. Memanggil modul bawaan Node.js untuk membaca input dari terminal
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 2. Fungsi logika kasir (sama seperti sebelumnya)
function prosesPembayaranKasir(totalBelanja, statusMember, metodePembayaran) {
  let diskon = 0;
  let totalAkhir = 0;

  if (statusMember === "VIP" && totalBelanja >= 500000) {
    diskon = 0.2;
  } else if (statusMember === "VIP" && totalBelanja < 500000) {
    diskon = 0.1;
  } else if (statusMember === "Reguler" && totalBelanja >= 300000) {
    diskon = 0.05;
  }

  totalAkhir = totalBelanja - (totalBelanja * diskon);
  console.log(`\nTotal setelah diskon: Rp${totalAkhir}`);

  switch (metodePembayaran) {
    case "Tunai":
      console.log("Mohon siapkan laci uang tunai dan cetak struk fisik.\n");
      break;
    case "Kartu Kredit":
    case "Kartu Debit":
      console.log("Aktifkan mesin EDC dan tunggu verifikasi PIN/Tanda Tangan.\n");
      break;
    case "QRIS":
      console.log("Tampilkan barcode QRIS di layar pelanggan. Tunggu notifikasi masuk.\n");
      break;
    default:
      console.log("Metode pembayaran tidak valid. Transaksi dibatalkan.\n");
  }
}

// 3. Fungsi Asinkronus untuk memberikan pertanyaan secara berurutan
async function mulaiAplikasi() {
  console.log("=== SISTEM KASIR SEDERHANA ===");
  
  // Menunggu input pengguna menggunakan Promise
  const inputTotal = await new Promise(resolve => readline.question("Masukkan total belanja (angka): ", resolve));
  const statusMember = await new Promise(resolve => readline.question("Status Member (VIP/Reguler/Bukan): ", resolve));
  const metodePembayaran = await new Promise(resolve => readline.question("Metode Pembayaran (Tunai/Kartu Kredit/QRIS): ", resolve));

  // Mengubah input total belanja dari teks menjadi angka
  const angkaTotal = parseFloat(inputTotal);

  console.log("\n--- Memproses Transaksi ---");
  // Memasukkan data yang diketik pengguna ke dalam fungsi
  prosesPembayaranKasir(angkaTotal, statusMember, metodePembayaran);

  // Menutup jalur input agar terminal selesai bekerja
  readline.close();
}

// 4. Jalankan aplikasinya
mulaiAplikasi();