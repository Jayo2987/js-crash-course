// Dry = Don't repeat yourself
// let count = 1;

// while (count <= 100) {
//   console.log(count);
//   count = count + 1;
// }

// for (let i = 0; i < 100; i++) {
//   console.log(i + 1);
// }

// for (let i = 0; i <= 20; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
// console.log(`${i} -> Frontend Simplified`);
//   }
//   else if (i % 3 === 0) {
//     console.log(`${i} -> Frontend`);
//   }
//   else if (i % 5 === 0) {
//     console.log(`${i} -> Simplified`);
//   }
//   else {
//     console.log(`${i} -> ${i}`);
//   }
// }

// const str = "Jonathan Oxendine"

// for (let i = 0; i < str.length; i++) {
//   console.log(str[i]);

// }Function definition
// function welcomePersonToFES(firstName, lastName) {
//     console.log(`Welcome to Culinary School, ${firstName} ${lastName}`);
// }
// // call the function
// welcomePersonToFES(`David`, `Oxendine`);
// welcomePersonToFES(`Jonathan`, `Oxendine`);
// welcomePersonToFES(`Mark`, `Smith`);

// example of return key word

// function sumOfTwoNumbers(num1, num2) {
//     return num1 + num2
// }

// console.log(sumOfTwoNumbers(10, 10));

// function convertCelsiusToFahrenheit(celsius) {
//     return celsius * 1.8 + 32;
// }

// console.log(convertCelsiusToFahrenheit(30));
// console.log(convertCelsiusToFahrenheit(10));
// console.log(convertCelsiusToFahrenheit(0));

// const convertFahrenheitToCelsius = (celsius) => {
//     return celsius * 1.8 + 32;
// }

// console.log(convertFahrenheitToCelsius(0));

// Arrays Example

// let arr = [20, 30, 40, 50, 100]
// // first element of array
// console.log(arr[0])
// // last element of array
// console.log(arr[arr.length - 1])
// // add element onto the end of array
// arr.push(200)

// console.log(arr);

// let newArr = arr.filter(element => element >= 50)

// console.log(newArr)

// let grades = ['A+', 'A', 'Fail']
// let goodGrades = []

// for (let i = 0; i < grades.length; ++i) {
//     if (grades[i] !== 'Fail') {
//         goodGrades.push(grades[i]);
//     }
// }
// console.log(goodGrades);

// let arr = [1, 4, 9, 16]

// let newArray = arr.map((element) => {
//     console.log(element)
//     return undefined;
// })
// Map method of array

// let dollars = [1, 5, 10, 3]

// let newDollars = dollars.map(element => element * 100)
// console.log(newDollars)

// let dollars = [0, 10, 20]

// let cents = dollars.map(element => element * 100)
// console.log(cents)

// let dollars = [0, 10, 20]

// let cents = []

// for (let i = 0; i < dollars.length; i++) {
//     cents.push(dollars[i] * 100);
// }
// console.log(cents);
