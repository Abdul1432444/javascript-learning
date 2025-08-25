// funtion work in this chapter
// first is simple function
// function myName() {
//   console.log("Abdul Wahab");
// }
// myName();

// printing counting

// function printCounting() {
//   for (let i = 1; i <= 100; i++) {
//     console.log(i);
//   }
// }
// printCounting();

// adding parameter in function

// function myAge(string) {
//   console.log(string);
// }
// myAge(24);

// function myName(string) {
//   console.log(string);
// }
// myName("Abdul Wahab");

// function myAverage(num1, num2) {
//   avg = (num1 + num2) / 2;
//   console.log("Average is" + " " + avg);
// }
// myAverage(5, 25);

// return function
// function mySum(a, b, c) {
//   let sum = a + b + c;
//   return sum;
// }

// let ans = mySum(1, 5, 7);
// console.log("my Num is :" + ans);

// function getMyName(first, last) {
//   getMyName = first + " " + last;
//   return getMyName;
// }
// let fullName = getMyName("Abdul", "wahab");

// function getMyAge(num) {
//   getMyAge = num;
//   return getMyAge;
// }
// let myAge = getMyAge(24);
// console.log(`My Name is ${fullName} and My Age is ${myAge}`);

function myName(a, b) {
  let Name = a + b;
  return Name;
}
let ans = myName(3, 5);
console.log(ans);
