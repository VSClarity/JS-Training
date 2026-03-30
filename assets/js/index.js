// alert("Hello World");
console.log("lol0_0");

let Login = "testLogin";
let Password = "LetMeDie";

console.log("login", Login);
console.log("password", Password);

Login = 34;
console.log(Login);

const StringValue1 = "String";
const StringValue2 = "String";
const StringValue3 = `String
                      value`;

console.log(StringValue3);
console.log('store "AliExpress"');
console.log("\u{1F60D}");

const a = 345.33;
console.log(a);

const bigintValue = 1982n;
console.log(bigintValue);

const boolean = true;
console.log(boolean);

const nullValue = null;
console.log(nullValue);

let value;
console.log(value);

const symbolValue = Symbol();
console.log(symbolValue);

const objValue = {};
console.log(objValue);

console.log("typeof 2", typeof 2);
console.log("typeof objValue", typeof objValue);
console.log("typeof undefined", typeof undefined);

console.log("typeof 11n", typeof 11n);
console.log("typeof true", typeof true);
console.log("typeof null", typeof null);

const name = "Ivan";
let year = 18;
console.log(name);
console.log(year);

let b = 10;
b = 0;

let c = 10 + 15;
console.log(c);

let d = 5 + 3;
console.log(d);

let e = 3 + 2.5;
console.log(e);

let f = 3 / 2;
console.log(f);

let g = 10 % 7;
console.log(g);

let h = 10 ** 2;
console.log(h);

const you = "You are ";
const orientation = prompt("old or litle?");
console.log(you + orientation + " good");

let sum = 5;
sum += 5;
console.log(sum);
sum *= 10;
console.log(sum);
sum++;
console.log(sum);

// const a1 = prompt("Введите первое число");
// // const a2 = prompt("Введите второе число");
// const sumOut = a1 + a1;
// console.log(sumOut);

const res1 = Number("10");
console.log(res1);

const res2 = Number(null);
console.log(res2);

const res3 = String(100);
console.log(typeof res3);

// const op1 = +prompt("Введите первое число:");
// const op2 = Number(prompt("Введите второе число:"));
// const sumOp = op1 + op2;
// console.log(sumOp);


const opAdd1 = +prompt("Введите первое число");
const opAdd2 = +prompt("Введите второе число");
const opAdd3 = +prompt("Введите третье число");
const sumOpAdd = opAdd1 + opAdd2 + opAdd3;
console.log(sumOpAdd);