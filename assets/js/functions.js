function newFunction(userName) {
  //   console.log(`lol, ${userName}`);
  const userGreeting = "Hello, ${userName}";
  return userGreeting;
}

newFunction("LOL");
newFunction("hihi");

const a = newFunction("ekw");
console.log("a", a);

function sum(par1, par2) {
  return par1 + par2;
}

const result = sum(4, 5);
console.log("result", result);

function task(a, b) {
  return a ** b;
}

let result_ab = task(2, 2);
console.log(result_ab);

function task2(n1, n2) {
  let sum_task = 0;
  for (let i = n1; i <= n2; i++) {
    sum_task += i;
  }
  return sum_task;
}

let result_n1n2 = task2(2, 3);
console.log("task2", task2(5, 122));

function checkAge(af1) {
  if (af1 >= 18) {
    return true;
  } else {
    return false;
  }
}

const checkAgeFunction = checkAge(16);
console.log(checkAgeFunction);

function checkAge2(af1) {
  return number >= 18 ? true : false;
}

const checkAgeFunction2 = checkAge(19);
console.log(checkAgeFunction2);

const calcSum = function (a, b) {
  return a + b;
};

console.log("calcSum", calcSum(55, 22));

const powCalc = function (c, d) {
  return c ** d;
};

console.log("powCalc", powCalc(15, 1));

// const value = prompt("Input number", 122);
// console.log("value", value);

/**
 *
 * @param {number} a - First summand
 * @param {number} [b = 1 ] b   Second summand
 * @returns - Summ of arguments
 */

function sum2(a, b = 1) {
  return a + b;
}

console.log("sum2 =", sum2(2, 3));
console.log("sum2 =", sum2(2));

function myFunction(to, from = 1) {
  let lol = 0;
  for (let iw = from; iw <= to; iw++) {
    lol += iw;
  }
  return lol;
}

let sumto1 = myFunction(10, -10);
console.log(sumto1);
let sumto10 = myFunction(10);
console.log(sumto10);
