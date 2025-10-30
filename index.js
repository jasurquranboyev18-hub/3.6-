// 1 Masala

// class myshift {
//    static getshift(arr) {
//     if (arr.length === 0) return undefined;
//     let first = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//       arr[i - 1] = arr[i];
//     }
//     arr.length--
//     return first
//   }
// }

// console.log(myshift.getshift([10,20,30,40]));

// 2 masala

// class mystr {
//    static getrev (str) {
//         let res = ""
//         for (let i = str.length -1; i >= 0; i--) {

//             res += str[i]
//         }
//         return res
//     }

// }
// console.log(mystr.getrev("salom"));

// 3 masala

// String.prototype.hi = function () {
//     console.log(`Salom ${this}`);

// }
// "qaxramon".hi()

// // 4 masala

// function User(name, age) {
//   this.name = name;
//   this.age = age;
// }

// User.prototype.sayHi = function() {
//   console.log(`Salom, mening ismim ${this.name}`);
// };

// let u1 = new User("Qudrat", 17);
// let u2 = new User("Ali", 18);
// let u3 = new User("Vali", 19);

// // u1.sayHi();
// u2.sayHi();
// u3.sayHi();

// 5 masala

// Array.prototype.myconcat = function(arr) {
//     return [...this,...arr]
// }
// let arr1 = [1,2,3,45]
// let arr2 = [121,31,21]
// console.log(arr1.myconcat(arr2));

// 6 masala

// Object.prototype.myKeys = function () {
//   let result = [];
//   for (let key in this) {
//     if (this.hasOwnProperty(key)) {
//       result.push(key);
//     }
//   }
//   return result;
// };

// let obj = { name: "jasur", age: 17, now: "student" };
// console.log(obj.myKeys());

// // 7 masala
// Object.prototype.sayHi = function () {
//   return this;
// };

// let user = { name: "jasur" };
// let car = { model: "BMW" };

// console.log(user.sayHi());
// console.log(car.sayHi());

// delete Object.prototype.sayHi;

// 8 masala

// String.prototype.firstLetter = function(){
//     for (let i = 0; i < this.length; i++) {
//         if (this[i] !== " ") {
//             return this[i]
//         }
//     }
// }
// console.log("salom".firstLetter());

// 9 masala 

// Array.prototype.double = function() {
//   return this.map(num => num * 2);
// };

// let numbers = [1, 2, 3, 4];
// console.log(numbers.double()); 

// 10 masala 

// Object.prototype.getValues = function() {
//   let result = [];
//   for (let key in this) {
//     if (this.hasOwnProperty(key)) {
//       result.push(this[key]);
//     }
//   }
//   return result;
// };

// let user = { name: "jasur", age: 17, hobby: "coding" };

// console.log(user.getValues());



