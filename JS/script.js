var b = 10; // ES5 -> 2009

// ES6 -> 2015
let c = "Hello, World!"; 
const d = "This is a constant string.";

var age = 20;
var age = 30;
var age = "Hello, World!";
console.log(age);
// var -> re-assignment is allowed, re-declaration is allowed;

let place = "New York";
place = "Los Angeles";
place = 20;

// let -> re-assignment is allowed, re-declaration is not allowed;

const pi = 3.14;
// re-assignment and re-declaration is not allowed for const variables;

// variable name -> starts with a letter, underscore, or dollar sign
// contains letters, numbers, underscores, or dollar signs
// keywords cannot be used as variable names
let sample = 200;
{
    let sample = 300;
    console.log("Inner", sample);

    var b = 500;
}

console.log(b);

// typeof

// camelCase
// PascalCase
// snake_case
// kebab-case

// typeof operator -> returns the data type of a variable
const user = 40;

const userType = typeof user;

console.log(userType);

console.log(1 === "1");
console.log(1 !== "1");

console.log(true === 1);
console.log(true === "1");