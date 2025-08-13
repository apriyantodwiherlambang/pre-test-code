function compareTriplets(alice, bob) {
  let alicePoints = 0;
  let bobPoints = 0;

  for (let i = 0; i < alice.length; i++) {
    if (alice[i] > bob[i]) {
      alicePoints++;
    } else if (alice[i] < bob[i]) {
      bobPoints++;
    }
    // kalau sama, tidak dapat poin
  }

  return {
    Alice: alicePoints,
    Bob: bobPoints,
  };
}

// Contoh penggunaan:
const alice = [5, 6, 7, 11];
const bob = [3, 6, 10, 12];

const hasil = compareTriplets(alice, bob);
console.log("Hasil perbandingan:", hasil);
// Output: { Alice: 1, Bob: 1 }
