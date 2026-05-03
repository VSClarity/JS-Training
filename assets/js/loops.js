// let sideCount = 1;
// const TOTAL_SIDE_AMOUNT = 4;

// while (sideCount <= TOTAL_SIDE_AMOUNT) {
//   console.log("Пройти вперед");
//   console.log("Повернуть влево");
//   sideCount++;
// }

// // let currentPage = 1;
// // const TOTAL_PAGE_AMOUNT = 5;

// // while (currentPage <= TOTAL_PAGE_AMOUNT) {
// //     console.log(currentPage);
// //     currentPage++;
// // }

// // let currentPage = 1;
// // const TOTAL_PAGE_AMOUNT = 10;

// // while (currentPage <= TOTAL_PAGE_AMOUNT) {
// //   if (currentPage % 2 === 0) {
// //     console.log(currentPage);
// //   }
// //   currentPage++;
// // }

// // const n = Number(prompt("Input value:"));

// // while (!Number.isFinite(n)) {
// //   n = Number(prompt("Input value:"));
// // }

// // console.log(n * n);

// let n = null;
// do {
//   n = Number(prompt("Input value:"));
// } while (!Number.isFinite(n));

// console.log(n * n);

// let currentPage =  0;
// const TOTAL_PAGE_AMOUNT = 10;

// do {
// currentPage++;
// console.log(currentPage);
// } while (currentPage < TOTAL_PAGE_AMOUNT);

// let i = 1;
// let sum = 0;
// while (i <= 20) {
//   sum + i;
//   i++;
// }

// let t = 1;
// let sumValue_t = 1;

// while (i <= 10) {
//   sumValue_t = sumValue_t * t;
//   ++t;
// }

// console.log(sumValue_t);

// const TOTAL_PAGE_AMOUNT = 15;

// for (let currentPage = 1; currentPage <= TOTAL_PAGE_AMOUNT; currentPage++) {
//   console.log(currentPage);
// }

// for (let i = 1; i <= 20; i++) {
//   console.log(i);
// }

for (let a = 10; a <= 20; a = a + 2) {
  console.log(a);
}

for (let b = 10; b <= 100; b = b + 10) {
  console.log(b);
}

for (let c = 1000; c <= 10000; c = c + 1000) {
  console.log(c);
}

for (let d = 5; d >= -5; d = d - 0.5) {
  console.log(d);
}

let sum = 0;
// debugger;
for (let e = 3; e <= 11; e = e += 2) {
  sum += e;
}
console.log("avg = ", sum / 5);

let sumValue_f = 0;
for (let f = -5; f <= 10; f++) {
  sumValue_f = sumValue_f * f;
}
console.log("avg = ", sumValue_f);
