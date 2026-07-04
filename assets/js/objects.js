const firstName = "Test";
const lastName = "Testovych";
const age = 26;

const obj1 = {};
const obj2 = Object();
// const obj3 new Object();

console.log(obj1);

const user = {
  firstName: "Test",
  lastName: "Testovych",
  age: 26,
  password: "qwerty",
};

console.log("user", user);

const userName = user.firstName;
console.log("userName", userName);

user.age = 256;
console.log("user", user);

user.email = "test@mail.com";
console.log("user", user);

delete user.password;
console.log("user", user);

// Task 1

const machine = {
  brand: "Tesla",
  model: "Y",
  year: 2023,
  numberMachine: "AX1832YA",
  color: "Gray",
};

console.log("machine", machine);

machine.color = "Red";
delete machine.year;

machine.firstLastName = "Igor Stepanov";
console.log("machine", machine);

//

const numberValue1 = 5;
const numberValue2 = 5;
console.log(numberValue1 === numberValue2);

const objValue1 = {};
const objValue2 = {};
console.log(objValue1 === objValue2);

const user2 = Object.assign({}, user);
console.log(user2);
console.log(user2 === user);

const user3 = { ...user };
console.log(user3);
console.log(user3 === user);

const machine1 = { ...machine };
console.log(machine1);