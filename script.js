function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
}

function hitungBelanja() {
    let harga = Number(document.getElementById("harga").value);
    let jumlah = Number(document.getElementById("jumlah").value);

    if (harga <= 0 || jumlah <= 0) {
        document.getElementById("hasil").innerHTML =
            "Masukkan harga dan jumlah barang dengan benar!";
        return;
    }

    let total = harga * jumlah;
    let diskon = 0;

    if (total >= 100000) {
        diskon = total * 0.1;
        alert("Selamat! Anda mendapatkan diskon 10%");
    }

    let totalBayar = total - diskon;

    document.getElementById("hasil").innerHTML =
        "Harga Barang: Rp " + formatRupiah(harga) + "<br>" +
        "Jumlah Barang: " + jumlah + "<br>" +
        "Total Belanja: Rp " + formatRupiah(total) + "<br>" +
        "Diskon: Rp " + formatRupiah(diskon) + "<br>" +
        "Total Bayar: Rp " + formatRupiah(totalBayar);
}

function resetForm() {
    document.getElementById("harga").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("hasil").innerHTML = "Hasil akan muncul di sini.";
}