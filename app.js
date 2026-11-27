function jami(...sonlar) {
  let natija = 0;
  for (const n of sonlar) natija += n;
  return natija;
}

console.log(jami(1, 2, 3));      // 6
console.log(jami(10, 20, 30, 40)); // 100