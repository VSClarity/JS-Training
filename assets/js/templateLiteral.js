const summand1 = 4;
const summand2 = 5;
console.log(
  String(summand1) + "+" + String(summand2) + "=" + String(summand1 + summand2),
);

console.log(`Summand1: ${summand1}`);
console.log(`${summand1} + ${summand2} = ${summand1 + summand2}`);

// const greeting = "Hello";
// const userName = prompt("Enter your name:");
// console.log(`${greeting}, ${userName}`);

const TRY_LIMIT = 4;
const PASSWORD_PATTERN = "qwerty";

let currentTry = 1;
let password = "";
let isPasswordCorrect = false;

do {
  isPasswordCorrect = prompt("Input password:") === PASSWORD_PATTERN;
} while (++currentTry <= TRY_LIMIT && !isPasswordCorrect);

console.log(`Password is ${isPasswordCorrect ? "correct" : "incorrect"}`);

// if (isPasswordCorrect) {
//   console.log("Password is correct");
// } else {
//   console.log("Password is incorrect");
// }

const age = prompt("Введите ваш возраст:");
const resultString = age >= 18 ? "Вы совершеннолетний" : "Вы не совершеннолетний";
console.log(resultString);
