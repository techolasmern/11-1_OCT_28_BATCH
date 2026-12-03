// var b = 10; // ES5 -> 2009

// // ES6 -> 2015
// let c = "Hello, World!";
// const d = "This is a constant string.";

// var age = 20;
// var age = 30;
// var age = "Hello, World!";
// console.log(age);
// // var -> re-assignment is allowed, re-declaration is allowed;

// let place = "New York";
// place = "Los Angeles";
// place = 20;

// // let -> re-assignment is allowed, re-declaration is not allowed;

// const pi = 3.14;
// // re-assignment and re-declaration is not allowed for const variables;

// // variable name -> starts with a letter, underscore, or dollar sign
// // contains letters, numbers, underscores, or dollar signs
// // keywords cannot be used as variable names
// let sample = 200;
// {
//     let sample = 300;
//     console.log("Inner", sample);

//     var b = 500;
// }

// console.log(b);

// // typeof

// // camelCase
// // PascalCase
// // snake_case
// // kebab-case

// // typeof operator -> returns the data type of a variable
// const user = 40;

// const userType = typeof user;

// console.log(userType);

// console.log(1 === "1");
// console.log(1 !== "1");

// console.log(true === 1);
// console.log(true === "1");

console.log(1 + +"1"); // string 11
console.log(2 - "2");
console.log(2 * 4);
console.log(2 / 4);
console.log(2 ** 4);
console.log(5 % 3);

let n = 10;
let b = ++n; // pre increment

console.log(b); // 11
console.log(n); // 11

console.log(20 < 20);
console.log(20 <= 20);
console.log(10 > 20);
console.log(10 >= 10);

console.log(10 == 10 && 10 == 10);

// 18 - 60 -> AND &&
// trainer , admin, manager -> OR, ||
// -> data = 0

// false

// 0 -> true -> !data -> true

console.log(10 == 20 || 20 < 30);

// "", null, undefined, 0, false
console.log(!"");


if (10 < 20) {
    console.log("OK");
}

const age = 18;

if (age > 18) {
    console.log("Age is greater than or equal to 18");
} else {
    console.log("Age is 18");
}

// 3 values -> greater
const v1 = 100000;
const v2 = 2000;
const v3 = 300;
const v4 = 40

if (v1 > v2 && v1 > v3 && v1 > v4) {
    console.log("v1 is gt");
} else if (v2 > v3 && v2 > v4) {
    console.log("v2 is gt");
} else if (v3 > v4) {
    console.log("v3 is gt")
} else {
    console.log("v4 is gt");
}

// switch;

switch (10) {
    case 5:
        console.log(5);
        break;
    case 10:
        console.log(10);
        break;
    case 15:
        console.log(15);
        break;
    default:
        console.log("Invalid");
}

// even

const num = 99;

switch (num % 2) {
    case 0:
        console.log("Even number");
        break;
    case 1:
        console.log("Odd Number");
}