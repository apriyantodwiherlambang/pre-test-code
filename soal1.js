// nilai tukar data dari variable yang tersedia

function test() {
  var a = 1;
  var b = 2;
  console.log("a awal = ", a);
  console.log("b awal = ", b);

  //coding
  // bagaimana cara merubah nilai a menjadi b
  // dan nilai b menjadi a
  // tanpa menggunakan variable tambahan/baru

  a -= b; // a = 1 - 2 = -1
  b += a; // b = 2 + (-1) = 1
  a = b - a; // a = 1 - (-1) = 2

  //   b = a
  //   a = b + b

  console.log("a final = ", a);
  console.log("b final = ", b);
}

test();
