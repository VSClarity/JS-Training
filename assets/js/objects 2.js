const user = {
  firstName: "Test",
  lastName: "Testovych",
  age: 26,
  password: "qwerty",
  // getFullName: function () {
  //   return `${this.firstName} ${this.lastName}`;
  // },
  // changePassword: function (newPassw) {
  //   this.password = newPassw;
  // },
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  changePassword(newPassw) {
    this.password = newPassw;
  },
};

const userFullName = user.getFullName();
console.log(userFullName);

user.changePassword("123");
console.log(user);

// Task 1
const machine = {
  brand: "Tesla",
  model: "Y",
  year: 2023,
  numberMachine: "AX1832YA",
  color: "Gray",
  changeColor(newColor) {
    this.color = newColor;
  },
};

console.log(machine);

const property = "firstName";
console.log(user[property]);

// const userProp = prompt("Input property");
// console.log(user[userProp]);

for (key in user) {
  console.log("key", key, user[key]);
}

for (key in machine) {
  console.log(`${key} = , ${machine[key]}`);
}

console.dir(machine);
console.dir(function f(q) {});

const human = {
  name: "wew",
  physParams: {
    height: 1.8,
    weight: 75,
  },
};

console.log(human);
console.log(human.physParams.height);

function User(firstName, lastName, age, password) {
  this.name = firstName;
  this.surname = lastName;
  this.age = age;
  this.passw = password;
  this.makeOlder = function () {
    this.age++;
  };
}

const userProto = {};
userProto.changePassword = function (newPassw) {
  this.password = newPassw;
};
User.prototype = userProto;

const userProto2 = {};
userProto2.changePassword2 = function (newPassw2) {
  this.password = newPassw2;
};

User.prototype = userProto2;

const user1 = new User("Test1", "Testovych1", 26, "qwerty");
console.log("user1", user1);

const user2 = new User("Test2", "Testovych2", 36, "1211");
console.log("user2", user2);

user1.makeOlder();
console.log(user1);
