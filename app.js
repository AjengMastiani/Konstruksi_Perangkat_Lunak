// code smells: long function, poor naming
function prosesData(x, y, z) {
    let a = x + y;
    let b = a * z;
    console.log("Hasil: " + b);
    if (b > 100) {
        console.log("Nilai besar");
    } else {
        console.log("Nilai kecil");
    }
    // duplikasi logika
    if (b % 2 === 0) {
        console.log("Genap");
    } else {
        console.log("Ganjil");
    }
}
