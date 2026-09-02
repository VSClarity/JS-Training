const array1 = new Array();
const array2 = Array();
const array3 = [];

const users = [
  { id: 1, name: "Test", age: 17 },
  { id: 2, name: "Ivo", age: 25 },
];

console.log("Масив users", users);
console.log(users[0]);
console.log("Кількість елементів userts:", users.length);

const monthTask = [
  { december: "Грудень" },
  { january: "Січень" },
  { february: "Лютий" },
];
console.log(monthTask);

const monthTask1 = ["Грудень", "Січень", "Лютий"];
console.log(monthTask1);

for (let i = 0; i < monthTask1.length; i++) {
  console.log(monthTask1[i]);
}

for (let q = 0; q < monthTask.length; q++) {
  console.log(monthTask[q]);
}

document.write("<h1>Lol</h1>");

document.write("<ul>");

for (let i = 0; i < monthTask1.length; i++) {
  document.write(`<li>${monthTask1[i]}</li>`);
}

document.write("</ul>");

for (let i = 0; i < users.length; i++) {
  document.write(`<li>${users[i].id} ${users[i].name}`);
}

document.write("</ul>");

const numbers = [-1, -33, 55, 909, -77];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    console.log(numbers[i]);
  }
}
document.write("<ul>");
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    document.write(`<li>${numbers[i]}</li>`);
  }
}
document.write("</ul>");

const numbers1 = [1, 34, 22, Math.random()];
console.log(numbers1);

const sumOfNumbers1 = calcSum(numbers1);
console.log(sumOfNumbers1);

function calcSum(numbs) {
  let sum = 0;
  for (let i = 0; i < numbs.length; i++) {
    sum += numbs[i];
  }
  return sum;
}

for (const index in monthTask1) {
  console.log(index, monthTask1[index]);
}
for (const item of monthTask1) {
  console.log(item);
}

for (const itemTask of users) {
  console.log(itemTask.name);
}

const numbers2 = [1, 2, 3];

const numbers2Copy1 = Array.from(numbers2);
const numbers2Copy2 = [...numbers2];

const numbers3 = [10, 22, 25];
numbers3.push(45);
console.log(numbers3);

// const elementCount = Number(prompt("Input count:"));
// const elements = [];

// for (let i = 0; i < elementCount; i++) {
//   const elem = +prompt("Input number:");
//   elements.push(elem);
// }

// console.log(elements);

// const removedElement = numbers3.pop();
// console.log(removedElement);

// numbers3.shift();
// numbers3.unshift(50);
// console.log(numbers3);

const numbers4 = [100, 200, 300, 400];

const numbers4Copy = numbers4.slice();
console.log(numbers4Copy);
const numbers4Part1 = numbers4.slice(2);
console.log(numbers4Part1);
const numbers4Part2 = numbers4.slice(1, 3);
console.log(numbers4Part2);
numbers4.splice(2, 1);
console.log(numbers4);

const numbers5 = [100, 200, 300, 400];
numbers5.splice(0, 1);
console.log(numbers5);
let numbers6 = numbers5.slice(numbers5.length - 2);
console.log(numbers6);

const arr10 = [5, 6, 7];
const arr20 = [1, 2, 3];
const arr30 = arr10.concat(arr20);
console.log("arr", arr30);

const arr40 = [...arr10, ...arr20];
console.log(arr40);

const arr100 = [1, 2, 3, 4, 5, 6];

function printItem(item, index, array) {
  console.log(`item[${index}] = ${item}`);
  console.log(array);
}

arr100.forEach(printItem);

// for(let i = 0, i<arr100.length; i++)

function toSqr(item) {
  return item * 5;
}

const arr100Mapped = arr100.map(toSqr);
console.log(arr100Mapped);

function taskSqr(item) {
  return item * 1;
}

const arr100Task1 = arr100.map(taskSqr);
console.log(arr100Task1);

function getName(user) {
  return user.name;
}
const names = users.map(getName);
console.log(names);

const arr200 = [1, 5, -10, 15, 0, 9];

function isOdd(item) {
  return item % 2 === 1;
}

const arrOdd = arr200.filter(isOdd);

console.log(arrOdd);

function isAdult(user) {
  retuчс   rn user.age >= 18;
}

const adultUsers = users.filter(isAdult);
console.log(adultUsers);

function isSixteen(item) {
  return item === 9;
}

const findIndex = arr200.findIndex(isSixteen);
console.log(findIndex);

arr200.splice(findIndex, 1);
