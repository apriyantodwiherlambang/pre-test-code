function ganjilGenap() {
  let ganjil = [];
  let genap = [];

  for (let i = 1; i <= 100; i++) {
    i % 2 === 0 ? genap.push(i) : ganjil.push(i);
  }
  console.log("Ganjil:", ganjil);
  console.log("Genap:", genap);
}

ganjilGenap();
