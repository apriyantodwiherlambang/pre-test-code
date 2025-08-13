// 1. Pisahkan ganjil dan genap dari angka 1 s/d 100
// 2. carilah bilangan prima dari angka 1 s/d 100
// 3. carilah bilangan Fibonacci 10 kali
// 4. Andi menabung dengan uang 750.000 dibulan pertama dan mendapatkan bunga sebesar 6% pada bulan berikutnya, setiap bulan berrikutnya andi menyisihkan 3% dari tabungannya dan maksimal yang disisihkan 3% dari 800.00 berapakah total tabungan andi selama 1 tahun?
// 5. Array(1,4,5,3,2,5,3,4,8,5,4,3,6,0,4,3,2,1,5,9,9,4,3,1,3,0,2,2,4,6,2,4,6,2,4,7,4)
// pertanyaan :
// - tampillkan angka secara tunggal dan total angka apabila ditunggalkan
// - tampilkan total dari masing-masing angka

// 1. Pisahkan ganjil dan genap dari angka 1 s/d 100
const ganjil = [];
const genap = [];
for (let i = 1; i <= 100; i++) {
  i % 2 === 0 ? genap.push(i) : ganjil.push(i);
}
console.log("Ganjil:", ganjil);
console.log("Genap:", genap);

// 2. Carilah bilangan prima dari angka 1 s/d 100
const prima = [];
for (let i = 2; i <= 100; i++) {
  let isPrime = true;
  for (let j = 2; j <= Math.sqrt(i); j++) {
    if (i % j === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) prima.push(i);
}
console.log("Bilangan Prima:", prima);

// 3. Carilah bilangan Fibonacci 10 kali
const fibonacci = [0, 1];
for (let i = 2; i < 10; i++) {
  fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}
console.log("10 Bilangan Fibonacci:", fibonacci);

// 4. Tabungan Andi selama 12 bulan
let tabungan = 750000;
let total = tabungan;
for (let i = 2; i <= 12; i++) {
  tabungan += tabungan * 0.06; // bunga 6%
  let sisihkan = tabungan * 0.03;
  if (sisihkan > 800000 * 0.03) sisihkan = 800000 * 0.03; // maksimal 3% dari 800rb
  tabungan -= sisihkan;
  total += tabungan;
}
console.log("Total tabungan Andi selama 1 tahun:", total.toFixed(2));

// 5. Analisis Array
const arr = [
  1, 4, 5, 3, 2, 5, 3, 4, 8, 5, 4, 3, 6, 0, 4, 3, 2, 1, 5, 9, 9, 4, 3, 1, 3, 0,
  2, 2, 4, 6, 2, 4, 6, 2, 4, 7, 4,
];

// - tampilkan angka secara tunggal dan total angka apabila ditunggalkan
const unique = [...new Set(arr)];
const totalUnique = unique.reduce((sum, val) => sum + val, 0);
console.log("Angka tunggal (unique):", unique);
console.log("Total angka setelah ditunggalkan:", totalUnique);

// - tampilkan total dari masing-masing angka
const countMap = {};
arr.forEach((num) => {
  countMap[num] = (countMap[num] || 0) + 1;
});
console.log("Jumlah masing-masing angka:");
for (const key in countMap) {
  console.log(`Angka ${key} muncul sebanyak ${countMap[key]} kali`);
}
