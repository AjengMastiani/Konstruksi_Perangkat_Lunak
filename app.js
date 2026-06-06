function hitungNilai(total, faktor) {
    return total * faktor;
}

function tampilkanKategori(nilai) {
    console.log(nilai > 100 ? "Nilai besar" : "Nilai kecil");
}

function tampilkanParity(nilai) {
    console.log(nilai % 2 === 0 ? "Genap" : "Ganjil");
}

function prosesData(x, y, z) {
    const jumlah = x + y;
    const hasil = hitungNilai(jumlah, z);
    console.log("Hasil: " + hasil);
    tampilkanKategori(hasil);
    tampilkanParity(hasil);
}

