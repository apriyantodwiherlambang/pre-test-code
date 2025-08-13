function faktorial(n) {
  if (n === 0 || n === 1) return 1;
  let hasil = 1;
  for (let i = 2; i <= n; i++) {
    hasil *= i;
  }
  return hasil;
}

console.log("Faktorial dari 5 adalah:", faktorial(5)); // Output: 120

function isAngkaPalindrom(angka) {
  const str = angka.toString();
  const balik = str.split("").reverse().join("");
  return str === balik;
}

console.log("Apakah 12321 palindrom?", isAngkaPalindrom(12321)); // true
console.log("Apakah 12345 palindrom?", isAngkaPalindrom(12345)); // false

function isKataPalindrom(kata) {
  const str = kata.toLowerCase();
  const balik = str.split("").reverse().join("");
  return str === balik;
}

console.log("Apakah 'Katak' palindrom?", isKataPalindrom("Katak")); // true
console.log("Apakah 'Halo' palindrom?", isKataPalindrom("Halo")); // false
