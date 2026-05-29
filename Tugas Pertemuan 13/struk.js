// A. Function tanpa parameter & dengan return value
// Menggenerasi ID struk acak setiap kali dipanggil
function generateReceiptId() {
  const date = new Date().getTime();
  const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TRX-${date}-${randomStr}`;
}

// B. Function dengan parameter & return value
// Menghitung total pajak dari harga dasar
function hitungPajak(hargaDasar, persentasePajak) {
  return hargaDasar * (persentasePajak / 100);
}

// C. Function dengan parameter, tanpa return value (Void)
// Menjalankan perintah cetak ke console
function printService(namaItem, hargaDasar) {
  const receiptId = generateReceiptId(); // Memanggil fungsi A
  const pajak = hitungPajak(hargaDasar, 11); // Memanggil fungsi B (Pajak 11%)
  const totalBayar = hargaDasar + pajak;

  console.log("===============================");
  console.log(`RECEIPT ID : ${receiptId}`);
  console.log("===============================");
  console.log(`Item       : ${namaItem}`);
  console.log(`Harga      : Rp${hargaDasar}`);
  console.log(`Pajak (11%): Rp${pajak}`);
  console.log("-------------------------------");
  console.log(`TOTAL      : Rp${totalBayar}`);
  console.log("===============================");
}

// Cara Penggunaan:
printService("Aki Motor GS Astra", 250000);