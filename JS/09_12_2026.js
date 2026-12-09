// global scope -> access anywhere
// block scope -> access only within the block where it is declared
// function scope -> access only within the function where it is declared

var a = 20;

function sample() {
    console.log(a);
}

sample();

// let, const -> block scope

let b = 100;

if(true){
    let b = 10;
    console.log(b);
}

console.log(b);

var n = 50;

if (true) {
    var n = 500;
}
console.log(n) // 500

function display() {
    var n = 1000;
    console.log(n)
}

console.log(n);

display()

// @module.js

// Hoisting -> variables are moved to the top of the scope
// let, const -> 
console.log(value);

var value = 20; // undefined

// let, const -> reference error -> TDZ

// working -> 2 phase -> memory allocation -> execution

const str = "Hello World.!  "; // 0-max

console.log(str[13]);
console.log(str.length);

const array = [10, 20, 30, 40];

console.log(array[3]) // index -> 0, max
console.log(array.length);


//

const string = "abcdefghijklmnopqrstuvwxyz";
const v = "aeiou";

let count = 0;

for (let i = 0; i < string.length; i++){ // 0, 1, 2, 3, 4
    const val = string[i]; // e
    for (let j = 0; j < v.length; j++){ 
        const val2 = v[j]; // e
        if (val == val2) { // e == e
            count++;
            break;
        }
    }
}

console.log("Vowels Count: " + count);

const s = "abcdef";
let rev = "";

// a - 0
// b - 1
// c - 2

// i == 0 & s.length - 1 - 0 = 2
// i == 1 & s.length - 1 - 1 = 1
// i == 2 & s.length - 1 - 2 = 0

for (let i = s.length - 1; i >= 0; i--){
    rev = rev + s[i]; // ccc 
}
console.log(rev);

// malayalam -> 