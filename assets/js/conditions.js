// const loggedUser = false;
// console.log("Привет");

// if (loggedUser) {
//   console.log("Авторизация успешна");
// } else {
//   console.log("Авторизоваться не вышло, проверьте введенные данные");
// }

// const payment = false;
// if (payment) {
//   console.log("Платеж прошел успешно");
// } else {
//   console.log("Платеж отклонен");
// }

// const age = 17;

// console.log(age > 18);
// console.log(age < 18);
// console.log(age >= 18);
// console.log(age <= 18);

// const ageUser = Number(prompt("Введите ваш возраст"));
// if (ageUser >= 18) {
//   console.log("Доступ к ресурсу разрешен");
// } else {
//   console.log("Доступ запрещен");
// }

// const yearUser = Number(prompt("Сколько вам лет?"));

// if (yearUser < 18) {
//   console.log("Доступ ограничен");
// }

// console.log("Приветствуем на нашем сайте!");

const num1 = Number(prompt("Введите первое число"));
const num2 = Number(prompt("Введите второе число"));
const operator = prompt("Введите ваш активный оператор");

if (operator === "+") {
  console.log("Сумма: ", num1 + num2);
} else if (operator === "*") {
  console.log("Умножение: ", num1 * num2);
} else {
  console.log("Разница ", num1 - num2);
}

const q = "";
// if (q !== '' || q !== undefined || q !== null) {
if (q) {
  console.log("Значение коректное!");
}

const day = "saturday";
const date = 10;
if (day === "saturday" && date === 10) {
  console.log("Поздравляем, вам начислено скидку 10%");
}

const adult = false;
if (!adult) {
  console.log("Ваш доступ был ограничен");
}
